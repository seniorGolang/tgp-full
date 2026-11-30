package errs

import (
	"context"

	"github.com/rs/zerolog/log"
)

func PanicOnError(ctx context.Context, err error, msg string) {

	if err != nil {
		log.Ctx(ctx).Panic().Err(err).Msg(msg)
	}
}
