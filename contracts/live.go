package contracts

import (
	"context"

	"demo/contracts/dto"
)

// Live — стриминговый контракт: WebSocket (JSON-RPC streaming profile) и SSE для server-stream.
//
// @tg http-prefix=api/v1
// @tg ws-server sse-server log metrics
// @tg ws-path=/ws/live
type Live interface {
	// Subscribe — server-stream: params + explicit header + out chan + final count.
	// @tg stream=server
	// @tg sse-path=/sse/live/subscribe
	// @tg http-headers=token|X-Live-Token|explicit
	// @tg summary=`Subscribe to ticks`
	Subscribe(ctx context.Context, symbol string, token string) (ticks <-chan dto.Tick, count int, err error)

	// Ingest — client-stream: params + in chan + multi result.
	// @tg stream=client
	// @tg summary=`Ingest samples`
	Ingest(ctx context.Context, batchID string, samples <-chan dto.Sample) (accepted int, rejected int, err error)

	// Chat — bidi-stream: params + in/out chan.
	// @tg stream=bidi
	// @tg summary=`Bidirectional chat`
	Chat(ctx context.Context, room string, in <-chan dto.ChatIn) (out <-chan dto.ChatOut, err error)
}

// LiveMapping — матрица HTTP-маппингов на stream=server (WS upgrade + SSE).
//
// @tg http-prefix=api/v1
// @tg ws-server sse-server log metrics
// @tg ws-path=/ws/live-mapping/:room
// @tg desc=`Stream mapping modes: header/cookie/query/path`
type LiveMapping interface {
	// HeaderExplicit — token только из header (json:"-").
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/header
	// @tg http-headers=token|X-Map-Token|explicit
	// @tg summary=`Stream explicit header`
	HeaderExplicit(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error)

	// HeaderBody — token в params и может быть переопределён header overlay.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/header-body
	// @tg http-headers=token|X-Map-Token
	// @tg summary=`Stream body header`
	HeaderBody(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error)

	// HeaderImplicit — locale скрыт от клиентского exchange.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/header-implicit
	// @tg http-headers=locale|X-Map-Locale|implicit
	// @tg summary=`Stream implicit header`
	HeaderImplicit(ctx context.Context, room string, locale string, symbol string) (ticks <-chan dto.Tick, err error)

	// CookieExplicit — session только из cookie.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/cookie
	// @tg http-cookies=session|LiveSession|explicit
	// @tg summary=`Stream explicit cookie`
	CookieExplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error)

	// CookieBody — ref в params + cookie overlay.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/cookie-body
	// @tg http-cookies=ref|LiveRef
	// @tg summary=`Stream body cookie`
	CookieBody(ctx context.Context, room string, ref string, symbol string) (ticks <-chan dto.Tick, err error)

	// CookieImplicit — session скрыт от клиентского exchange.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/cookie-implicit
	// @tg http-cookies=session|LiveSession|implicit
	// @tg summary=`Stream implicit cookie`
	CookieImplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error)

	// QueryExplicit — filter из query.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/query
	// @tg http-args=filter|filter|explicit
	// @tg summary=`Stream explicit query`
	QueryExplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)

	// QueryBody — filter в params и может быть переопределён query overlay.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/query-body
	// @tg http-args=filter|filter
	// @tg summary=`Stream body query`
	QueryBody(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)

	// QueryImplicit — filter скрыт от клиентского exchange.
	// @tg stream=server
	// @tg sse-path=/sse/live-mapping/:room/query-implicit
	// @tg http-args=filter|filter|implicit
	// @tg summary=`Stream implicit query`
	QueryImplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)
}
