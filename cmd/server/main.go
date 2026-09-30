package main

import (
	"context"
	"log/slog"
	"os/signal"
	"syscall"

	_ "github.com/KimMachineGun/automemlimit"
	"github.com/rs/zerolog/log"
	"go.opentelemetry.io/otel"

	"demo/internal/config"
	"demo/internal/publisher"
	"demo/internal/services/kafka"
	"demo/internal/services/live"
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

	srv := transport.New(serverLogger, services...)
	srv = srv.WithLog().WithMetrics()
	if cfg.OTELEndpoint != "" {
		srv = srv.WithTrace(ctx, serviceName, cfg.OTELEndpoint)
		log.Info().Str("otel", cfg.OTELEndpoint).Msg("otel trace enabled")
	}
	webui.Mount(srv.Fiber())

	srv.ServeMetrics(serverLogger, "/", cfg.MetricsBind)
	defer func() {
		if shutdownErr := srv.ShutdownWithTimeout(cfg.ShutdownTimeout); shutdownErr != nil {
			log.Error().Err(shutdownErr).Msg("shutdown error")
		}
	}()

	kafkaLog := slog.Default()
	traceOpt := publisher.Trace(otel.GetTracerProvider())
	subTraceOpt := subscriber.Trace(otel.GetTracerProvider())
	var err error

	if config.Publisher().Enabled() {
		opts := append(config.Publisher().Options(), traceOpt)
		var pub *publisher.Client
		if pub, err = kafka.NewPublisher(kafkaLog, opts...); err != nil {
			log.Panic().Err(err).Msg("kafka publisher start failed")
		}
		defer pub.Close()
		log.Info().Strs("brokers", config.Publisher().Brokers).Msg("kafka publisher started")
	}

	if config.Subscriber().Enabled() {
		opts := append(config.Subscriber().Options(), subTraceOpt)
		var sub *subscriber.Client
		if sub, err = kafka.NewSubscriber(kafkaLog, opts...); err != nil {
			log.Panic().Err(err).Msg("kafka subscriber start failed")
		}
		defer sub.Close()
		go func() {
			if runErr := sub.Run(ctx); runErr != nil && ctx.Err() == nil {
				log.Error().Err(runErr).Msg("kafka subscriber stopped")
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

	readinessSrv := transport.ServeHealth(serverLogger, "/readiness", cfg.ReadinessBind)
	defer readinessSrv.Stop()

	<-ctx.Done()
	stop()
}
