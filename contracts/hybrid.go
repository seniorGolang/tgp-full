package contracts

import "context"

// Hybrid — контракт с jsonRPC-server и http-server на одном интерфейсе.
//
// @tg http-prefix=api/v1
// @tg jsonRPC-server http-server log metrics
// @tg desc=`Гибридный контракт: JSON-RPC и HTTP на одном интерфейсе`
type Hybrid interface {
	// RpcPing — только JSON-RPC (без http-method).
	RpcPing(ctx context.Context) (message string, err error)

	// HttpEcho — явный HTTP-метод на том же интерфейсе.
	//
	// @tg http-method=GET
	// @tg http-path=/hybrid/echo
	// @tg http-args=msg|msg
	// @tg summary=`Hybrid HTTP echo`
	HttpEcho(ctx context.Context, msg string) (out string, err error)
}
