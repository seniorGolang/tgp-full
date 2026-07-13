package main

import (
	"context"
	"os"
	"os/signal"
	"syscall"

	_ "github.com/KimMachineGun/automemlimit"
	"github.com/rs/zerolog/log"

	"demo/internal/transport"
	"demo/internal/transport/logger"

	"demo/internal/services/rpc"

	"demo/internal/config"
	"demo/internal/services/http"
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

	svcHttp := http.New()
	svcRpc := rpc.New()

	services := []transport.Option{
		transport.WithRequestID(headerRequestID),
		transport.Rpc(svcRpc),
		transport.Http(svcHttp),
		transport.Hybrid(svcRpc),
		transport.Modes(svcHttp),
		transport.Overrides(svcHttp),
		transport.Annotations(svcHttp),
		transport.Shapes(svcRpc),
	}

	srv := transport.New(serverLogger, services...).WithLog().WithMetrics()

	srv.ServeMetrics(serverLogger, "/", config.Service().MetricsBind)

	readinessSrv := transport.ServeHealth(serverLogger, "/readiness", config.Service().ReadinessBind, "ok")
	defer readinessSrv.Stop()

	go func() {
		log.Info().Str("bind", config.Service().Bind).Msg("listen on")
		if err := srv.Fiber().Listen(config.Service().Bind); err != nil {
			log.Panic().Err(err).Stack().Msg("server error")
		}
	}()

	<-shutdown
	readinessSrv.Stop()
}
