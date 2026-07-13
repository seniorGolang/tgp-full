package contracts

import "context"

// Overrides — кастомные fiber handler и http-response writer.
//
// @tg http-prefix=api/v1
// @tg http-server log metrics
// @tg desc=`Демонстрация handler= и http-response= аннотаций`
type Overrides interface {
	// CustomPing — полностью свой обработчик маршрута.
	//
	// @tg http-method=GET
	// @tg http-path=/overrides/ping
	// @tg handler=demo/internal/fiberhooks:PingHandler
	// @tg summary=`Custom fiber handler`
	CustomPing(ctx context.Context) (message string, err error)

	// CustomEcho — кастомная запись HTTP-ответа через http-response.
	//
	// @tg http-method=GET
	// @tg http-path=/overrides/echo
	// @tg http-args=text|text
	// @tg http-response=demo/internal/fiberhooks:EchoResponseHandler
	// @tg summary=`Custom http-response writer`
	CustomEcho(ctx context.Context, text string) (echo string, err error)
}
