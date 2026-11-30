package contracts

import (
	"context"

	"demo/contracts/dto"
)

// Enums — матрица типизированных enum и annotation-path для голых скаляров.
//
// @tg http-prefix=api/v1
// @tg swaggerTags=enums
// @tg jsonRPC-server http-server log metrics
// @tg desc=`Проверка typed enum (ASTG Type.Enums) и @tg enums на голом string`
type Enums interface {
	// EchoPayload — DTO с Role/Priority, *Role и []Role.
	//
	// @tg http-method=POST
	// @tg http-path=/enums/payload
	// @tg summary=`Echo enum payload`
	EchoPayload(ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error)

	// EchoRole — arg и result именованного string enum.
	//
	// @tg http-method=POST
	// @tg http-path=/enums/role
	// @tg summary=`Echo typed Role`
	EchoRole(ctx context.Context, role dto.Role) (out dto.Role, err error)

	// EchoBare — голый string + sub-annotation enums (без named type).
	//
	// @tg http-method=POST
	// @tg http-path=/enums/bare
	// @tg summary=`Echo bare string with enums annotation`
	// @tg kind.enums=alpha,beta,gamma
	// @tg kind.desc=`Bare string closed set`
	EchoBare(ctx context.Context, kind string) (out string, err error)
}
