package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	_ "github.com/KimMachineGun/automemlimit"
	"github.com/rs/zerolog/log"
	"go.opentelemetry.io/otel"

	"demo/internal/billing/server"
	"demo/internal/config"
	"demo/internal/mcp"
	"demo/internal/publisher"
	"demo/internal/services/billing"
	"demo/internal/services/kafka"
	"demo/internal/services/live"
	mcpsvc "demo/internal/services/mcp"
	"demo/internal/services/rest"
	"demo/internal/services/rpc"
	"demo/internal/subscriber"
	"demo/internal/transport"
	"demo/internal/transport/logger"
	"demo/pkg/errs"
	"demo/webui"
)

const (
	serviceName     = "demo-service"
	headerRequestID = "X-Request-Id"
)

var version = "local"

func main() {

	cfg := config.Service()
	log.Logger = cfg.Logger().With().
		Str("version", version).
		Str("service", serviceName).
		Logger()
	ctx, stop := signal.NotifyContext(log.Logger.WithContext(context.Background()), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	serverLogger := logger.NewZerolog(log.Logger)

	log.Ctx(ctx).Info().Msg("start service")
	defer log.Info().Msg("shutdown service")

	livenessSrv := transport.ServeHealth(serverLogger, "/liveness", cfg.LivenessBind)
	defer livenessSrv.Stop()

	svcRPC := rpc.New()
	svcREST := rest.New()
	svcLive := live.New()
	svcMCP := mcpsvc.New()
	svcBilling := billing.New()

	services := []transport.Option{
		transport.WithRequestID(headerRequestID),
		transport.RPC(svcRPC),
		transport.Live(svcLive),
		transport.REST(svcREST),
		transport.Shapes(svcRPC),
		transport.Enums(svcRPC),
		transport.Hybrid(svcRPC),
		transport.Modes(svcREST),
		transport.Matrix(svcREST),
		transport.Overrides(svcREST),
		transport.LiveMapping(svcLive),
	}

	auth := config.Auth()
	if auth.Enabled() {
		if auth.Audience == "" {
			log.Panic().Msg("AUTH_AUDIENCE required when AUTH_AUTHORIZATION_SERVER is set")
		}
		resource := auth.Resource
		if resource == "" {
			resource = "http://127.0.0.1" + cfg.Bind
		}
		services = append(services, transport.Auth(
			transport.AuthorizationServer(auth.AuthorizationServer),
			transport.Resource(resource),
			transport.Audience(auth.Audience),
		))
		log.Info().
			Str("authorizationServer", auth.AuthorizationServer).
			Str("resource", resource).
			Str("audience", auth.Audience).
			Msg("bearer auth enabled")
	}
	if cfg.OTELEndpoint != "" {
		services = append(services, transport.TraceInsecure())
	}

	// Billing — отдельный app2app-сервер взаиморасчётов: bearer always-on, fail-closed.
	billingAuth := config.Auth()
	if !billingAuth.Enabled() {
		log.Panic().Msg("AUTH_AUTHORIZATION_SERVER required: billing app2app server is fail-closed")
	}
	if billingAuth.Audience == "" {
		log.Panic().Msg("AUTH_AUDIENCE required when AUTH_AUTHORIZATION_SERVER is set")
	}
	billingResource := billingAuth.Resource
	if billingResource == "" {
		billingResource = "http://127.0.0.1" + cfg.BillingBind
	}
	billingSrv := server.New(serverLogger,
		server.Billing(svcBilling),
		server.Auth(
			server.AuthorizationServer(billingAuth.AuthorizationServer),
			server.Resource(billingResource),
			server.Audience(billingAuth.Audience),
		),
	).WithLog().WithMetrics()

	srv := transport.New(serverLogger, services...)
	srv = srv.WithLog().WithMetrics()
	if cfg.OTELEndpoint != "" {
		srv = srv.WithTrace(ctx, serviceName, cfg.OTELEndpoint)
		log.Info().Str("otel", cfg.OTELEndpoint).Msg("otel trace enabled")
	}
	webui.Mount(srv.Fiber())

	srv.ServeMetrics(serverLogger, "/", cfg.MetricsBind, billingSrv.MetricsRegistry())

	kafkaLog := slog.Default()
	traceOpt := publisher.Trace(otel.GetTracerProvider())
	subTraceOpt := subscriber.Trace(otel.GetTracerProvider())
	var err error
	var pub *publisher.Client
	var sub *subscriber.Client

	if config.Publisher().Enabled() {
		opts := append(config.Publisher().Options(), traceOpt)
		if pub, err = kafka.NewPublisher(kafkaLog, opts...); err != nil {
			log.Panic().Err(err).Msg("kafka publisher start failed")
		}
		log.Info().Strs("brokers", config.Publisher().Brokers).Msg("kafka publisher started")
	}

	if config.Subscriber().Enabled() {
		opts := append(config.Subscriber().Options(), subTraceOpt)
		if sub, err = kafka.NewSubscriber(kafkaLog, opts...); err != nil {
			log.Panic().Err(err).Msg("kafka subscriber start failed")
		}
		// Poison pill / сетевой сбой не останавливает группу навсегда (S-2):
		// Run перезапускается с экспоненциальным backoff.
		go func() {
			backoff := time.Second
			for {
				runErr := sub.Run(ctx)
				if ctx.Err() != nil {
					return
				}
				log.Error().Err(runErr).Dur("backoff", backoff).Msg("kafka subscriber stopped; restarting")
				select {
				case <-ctx.Done():
					return
				case <-time.After(backoff):
				}
				backoff *= 2
				if backoff > time.Minute {
					backoff = time.Minute
				}
			}
		}()
		log.Info().Strs("brokers", config.Subscriber().Brokers).Str("group", config.Subscriber().Group).Msg("kafka subscriber started")
	}

	go func() {
		log.Info().Str("bind", cfg.Bind).Msg("listen on")
		log.Info().Str("playground", "http://localhost"+cfg.Bind+webui.Prefix).Msg("http playground")
		if listenErr := srv.Fiber().Listen(cfg.Bind); listenErr != nil {
			errs.PanicOnError(ctx, listenErr, "server listen error")
		}
	}()

	go func() {
		log.Info().Str("bind", cfg.BillingBind).Msg("billing listen on")
		if listenErr := billingSrv.Fiber().Listen(cfg.BillingBind); listenErr != nil {
			errs.PanicOnError(ctx, listenErr, "billing listen error")
		}
	}()

	var mcpHTTP *http.Server
	if cfg.MCPBind != "" {
		mcpSrv := mcp.New(mcp.DemoMCP(svcMCP))
		mcpHTTP = &http.Server{Addr: cfg.MCPBind, Handler: mcpSrv.Handler(), ReadHeaderTimeout: 30 * time.Second}
		go func() {
			log.Info().Str("bind", cfg.MCPBind).Str("mcp", "http://localhost"+cfg.MCPBind+"/mcp").Msg("mcp server started")
			if listenErr := mcpHTTP.ListenAndServe(); listenErr != nil && !errors.Is(listenErr, http.ErrServerClosed) {
				errs.PanicOnError(ctx, listenErr, "mcp listen error")
			}
		}()
	}

	readinessSrv := transport.ServeHealth(serverLogger, "/readiness", cfg.ReadinessBind)

	<-ctx.Done()

	// Порядок закрытия фиксирован: приём нового трафика останавливается до
	// Kafka — in-flight сообщения успевают обработаться (S-3).
	if mcpHTTP != nil {
		shutdownCtx, cancelShutdown := context.WithTimeout(context.WithoutCancel(ctx), cfg.ShutdownTimeout)
		if shutdownErr := mcpHTTP.Shutdown(shutdownCtx); shutdownErr != nil {
			log.Error().Err(shutdownErr).Msg("mcp shutdown error")
		}
		cancelShutdown()
	}
	readinessSrv.Stop()
	if shutdownErr := srv.ShutdownWithTimeout(cfg.ShutdownTimeout); shutdownErr != nil {
		log.Error().Err(shutdownErr).Msg("shutdown error")
	}
	if shutdownErr := billingSrv.Shutdown(); shutdownErr != nil {
		log.Error().Err(shutdownErr).Msg("billing shutdown error")
	}
	if sub != nil {
		sub.Close()
	}
	if pub != nil {
		pub.Close()
	}
	stop()
}
