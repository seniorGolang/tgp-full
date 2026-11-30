package contracts

import (
	"context"

	"demo/contracts/dto"
)

// Modes — режимы маппинга http-headers / http-cookies / http-args.
//
// @tg http-prefix=api/v1
// @tg http-server log metrics
// @tg log-skip=token,session,ref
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

	// ExplicitHeader — header в режиме explicit.
	//
	// @tg http-method=GET
	// @tg http-path=/modes/explicit-header
	// @tg http-headers=token|X-Token|explicit
	// @tg summary=`Explicit header mode`
	ExplicitHeader(ctx context.Context, token string) (ok bool, err error)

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

	// ImplicitCookie — cookie в режиме implicit.
	//
	// @tg http-method=GET
	// @tg http-path=/modes/implicit-cookie
	// @tg http-cookies=session|SessionRef|implicit
	// @tg summary=`Implicit cookie mode`
	ImplicitCookie(ctx context.Context, session string) (ok bool, err error)

	// BodyCookie — cookie в режиме body (overlay в JSON body).
	//
	// @tg http-method=POST
	// @tg http-path=/modes/body-cookie
	// @tg http-cookies=ref|SessionRef
	// @tg summary=`Body mode cookie`
	BodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error)

	// ExplicitArgs — query в режиме explicit.
	//
	// @tg http-method=GET
	// @tg http-path=/modes/explicit-query
	// @tg http-args=q|q|explicit
	// @tg summary=`Explicit query mode`
	ExplicitArgs(ctx context.Context, q string) (value string, err error)

	// ImplicitArgs — query в режиме implicit.
	//
	// @tg http-method=GET
	// @tg http-path=/modes/implicit-query
	// @tg http-args=filter|filter|implicit
	// @tg summary=`Implicit query mode`
	ImplicitArgs(ctx context.Context, filter string) (value string, err error)

	// BodyArgs — query/arg в режиме body (overlay).
	//
	// @tg http-method=POST
	// @tg http-path=/modes/body-query
	// @tg http-args=q|q
	// @tg summary=`Body mode query`
	BodyArgs(ctx context.Context, q string, body dto.Item) (ok bool, err error)

	// Combined — header, cookie и query в одном методе (все explicit).
	//
	// @tg http-method=GET
	// @tg http-path=/modes/combined
	// @tg http-headers=token|X-Token|explicit
	// @tg http-cookies=session|SessionRef|explicit
	// @tg http-args=q|q|explicit
	// @tg summary=`Header, cookie and query together`
	Combined(ctx context.Context, token string, session string, q string) (value string, err error)

	// CombinedBody — header, cookie и query в body-режиме поверх JSON body.
	//
	// @tg http-method=POST
	// @tg http-path=/modes/combined-body
	// @tg http-headers=token|X-Token
	// @tg http-cookies=session|SessionRef
	// @tg http-args=q|q
	// @tg summary=`Header, cookie and query overlay on body`
	CombinedBody(ctx context.Context, token string, session string, q string, body dto.Item) (ok bool, err error)
}
