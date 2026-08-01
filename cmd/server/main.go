package main

import (
	"context"
	"log/slog"
	"os"
	"os/signal"
	"syscall"

	_ "github.com/KimMachineGun/automemlimit"
	"github.com/rs/zerolog/log"

	"demo/internal/config"
	"demo/internal/publisher"
	"demo/internal/services/kafka"
	"demo/internal/services/live"
	"demo/internal/services/rest"
	"demo/internal/services/rpc"
	"demo/internal/subscriber"
	"demo/internal/transport"
	"demo/internal/transport/logger"
	"demo/webui"
)

const (
	serviceName     = "demo-service"
	headerRequestID = "X-Request-Id"
)

func main() {

	log.Logger = config.Service().Logger().With().Str("service", serviceName).Logger()
	ctx := log.Logger.WithContext(context.Background())

	serverLogger := logger.NewZerolog(log.Logger)

	shutdown := make(chan os.Signal, 1)
	signal.Notify(shutdown, syscall.SIGINT)

	log.Ctx(ctx).Info().Msg("start service")
	defer log.Info().Msg("shutdown server")

	livenessSrv := transport.ServeHealth(serverLogger, "/liveness", config.Service().LivenessBind, "ok")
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

	srv := transport.New(serverLogger, services...).WithLog().WithMetrics()
	webui.Mount(srv.Fiber())

	srv.ServeMetrics(serverLogger, "/", config.Service().MetricsBind)

	kafkaCtx, kafkaCancel := context.WithCancel(ctx)
	defer kafkaCancel()
	kafkaLog := slog.Default()

	var err error
	if config.Publisher().Enabled() {
		var pub *publisher.Client
		if pub, err = kafka.NewPublisher(kafkaLog, config.Publisher().Options()...); err != nil {
			log.Panic().Err(err).Msg("kafka publisher start failed")
		}
		defer pub.Close()
		log.Info().Strs("brokers", config.Publisher().Brokers).Msg("kafka publisher started")
	}

	if config.Subscriber().Enabled() {
		var sub *subscriber.Client
		if sub, err = kafka.NewSubscriber(kafkaLog, config.Subscriber().Options()...); err != nil {
			log.Panic().Err(err).Msg("kafka subscriber start failed")
		}
		defer sub.Close()
		go func() {
			if runErr := sub.Run(kafkaCtx); runErr != nil && kafkaCtx.Err() == nil {
				log.Error().Err(runErr).Msg("kafka subscriber stopped")
			}
		}()
		log.Info().Strs("brokers", config.Subscriber().Brokers).Str("group", config.Subscriber().Group).Msg("kafka subscriber started")
	}

	go func() {
		log.Info().Str("bind", config.Service().Bind).Msg("listen on")
		log.Info().Str("playground", "http://localhost"+config.Service().Bind+webui.Prefix).Msg("http playground")
		if listenErr := srv.Fiber().Listen(config.Service().Bind); listenErr != nil {
			log.Panic().Err(listenErr).Stack().Msg("server error")
		}
	}()

	readinessSrv := transport.ServeHealth(serverLogger, "/readiness", config.Service().ReadinessBind, "ok")
	defer readinessSrv.Stop()

	<-shutdown
	kafkaCancel()
}
