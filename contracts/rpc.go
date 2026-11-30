package contracts

import (
	"context"

	"demo/contracts/dto"
)

// RPC — контракт только JSON-RPC: все аспекты (метод без/с параметрами, batch, ошибки).
//
// @tg http-prefix=api/v1
// @tg jsonRPC-server log metrics trace
type RPC interface {
	// Do — метод без параметров.
	Do(ctx context.Context) (err error)

	// Echo — один параметр.
	Echo(ctx context.Context, msg string) (out string, err error)

	// Add — несколько параметров.
	Add(ctx context.Context, a int, b int) (sum int, err error)

	// InlineSingle — один результат, enableInlineSingle (result без обёртки).
	// @tg enableInlineSingle
	InlineSingle(ctx context.Context) (value string, err error)

	// ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
	ReturnsError(ctx context.Context) (err error)

	// EchoAnnotated — JSON-RPC с аннотированным DTO.
	//
	// @tg summary=`Echo annotated DTO`
	// @tg desc=`Передаёт dto.Annotated в params и result`
	EchoAnnotated(ctx context.Context, payload dto.Annotated) (out dto.Annotated, err error)

	// EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
	//
	// @tg summary=`Echo composite DTO`
	// @tg desc=`Проверяет desc в variableToSchema, allOf-обёртку на $ref и desc на массиве`
	EchoComposite(ctx context.Context, payload dto.Composite) (out dto.Composite, err error)

	// ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
	ReturnsErrorWithData(ctx context.Context, id string) (err error)

	// ReturnsInternal — errs.Internal с разделением (Internal(err)): message+data
	// внутренней формы на wire не идут, код подставляется из Code().
	ReturnsInternal(ctx context.Context) (err error)

	// SecretGreeting — log-skip на аргументе метода.
	//
	// @tg log-skip=secret
	// @tg name.desc=`Display name for greeting`
	SecretGreeting(ctx context.Context, secret string, name string) (greeting string, err error)
}
