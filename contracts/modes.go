package contracts

import (
	"context"

	"demo/contracts/dto"
)

// Modes — режимы маппинга http-headers / http-cookies / http-args.
//
// @tg http-prefix=api/v1
// @tg http-server log metrics
// @tg tagOmitemptyAll
// @tg desc=`Демонстрация explicit, implicit и body режимов транспорта`
type Modes interface {
	// BodyHeader — header в режиме body (overlay в JSON body, режим по умолчанию).
	//
	// @tg http-method=POST
	// @tg http-path=/modes/body-header
	// @tg http-headers=token|X-Token
	// @tg summary=`Body mode header`
	BodyHeader(ctx context.Context, token string, body dto.Item) (ok bool, err error)

	// ImplicitHeader — header в режиме implicit (скрыт от клиентского exchange).
	//
	// @tg http-method=GET
	// @tg http-path=/modes/implicit-header
	// @tg http-headers=locale|X-Locale|implicit
	// @tg summary=`Implicit header mode`
	ImplicitHeader(ctx context.Context, locale string) (value string, err error)

	// ExplicitCookie — cookie в режиме explicit.
	//
	// @tg http-method=GET
	// @tg http-path=/modes/explicit-cookie
	// @tg http-cookies=session|SessionRef|explicit
	// @tg summary=`Explicit cookie mode`
	ExplicitCookie(ctx context.Context, session string) (ok bool, err error)

	// BodyCookie — cookie в режиме body (overlay в JSON body).
	//
	// @tg http-method=POST
	// @tg http-path=/modes/body-cookie
	// @tg http-cookies=ref|SessionRef
	// @tg summary=`Body mode cookie`
	BodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error)
}
