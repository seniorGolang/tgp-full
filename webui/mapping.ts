import {type Case} from "./catalog";
import {withCookie} from "./cookies";
import {expect, makeClient} from "./fixtures";
import {collectTicks} from "./streams";

async function oneTickMeta(
    endpoint: string,
    run: (
        client: ReturnType<typeof makeClient>,
        signal: AbortSignal,
    ) => AsyncIterable<{ meta: string; symbol: string }>,
    headers: Record<string, string> = {},
): Promise<{ meta: string; symbol: string }> {
    const ticks = await collectTicks((signal) => run(makeClient(endpoint, headers), signal), 1);
    expect(ticks.length === 1, "expected one tick");
    return ticks[0]!;
}

export const mappingCases: Case[] = [
    {
        id: "liveMapping.headerExplicit",
        contractId: "LiveMapping",
        title: "SSE explicit header",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/header",
        detail:
            "Токен стрима нельзя класть в params. " +
            "explicit header X-Map-Token читается только из заголовка; client передаёт token аргументом SSE-метода.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/header\n" +
            "// @tg http-headers=token|X-Map-Token|explicit\n" +
            "HeaderExplicit(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().headerExplicitSSE(room, token, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(endpoint, (c, signal) =>
                c.liveMapping().headerExplicitSSE("r1", "tok", "BTC", signal),
            );
            expect(tick.meta === "header-explicit:r1:tok", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.headerBody",
        contractId: "LiveMapping",
        title: "SSE body header",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/header-body",
        detail:
            "Токен может быть в params и при необходимости перекрываться заголовком. " +
            "Режим body (по умолчанию) для http-headers на stream=server.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/header-body\n" +
            "// @tg http-headers=token|X-Map-Token\n" +
            "HeaderBody(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().headerBodySSE(room, token, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(endpoint, (c, signal) =>
                c.liveMapping().headerBodySSE("r1", "tok", "BTC", signal),
            );
            expect(tick.meta === "header-body:r1:tok", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.headerImplicit",
        contractId: "LiveMapping",
        title: "SSE implicit header",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/header-implicit",
        detail:
            "Locale задаётся на уровне ClientOptions, а не каждого stream-вызова. " +
            "implicit убирает locale из сигнатуры клиента; playground передаёт X-Map-Locale в headers.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/header-implicit\n" +
            "// @tg http-headers=locale|X-Map-Locale|implicit\n" +
            "HeaderImplicit(ctx context.Context, room string, locale string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().headerImplicitSSE(room, symbol, signal) // + X-Map-Locale",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(
                endpoint,
                (c, signal) => c.liveMapping().headerImplicitSSE("r1", "BTC", signal),
                {"X-Map-Locale": "ru"},
            );
            expect(tick.meta === "header-implicit:r1:ru", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.cookieExplicit",
        contractId: "LiveMapping",
        title: "SSE explicit cookie",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/cookie",
        detail:
            "Сессия стрима только из cookie LiveSession. " +
            "explicit + document.cookie в playground; аргумент session остаётся в typed API.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/cookie\n" +
            "// @tg http-cookies=session|LiveSession|explicit\n" +
            "CookieExplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().cookieExplicitSSE(room, session, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await withCookie("LiveSession", "sess-1", () =>
                oneTickMeta(endpoint, (c, signal) =>
                    c.liveMapping().cookieExplicitSSE("r1", "sess-1", "BTC", signal),
                ),
            );
            expect(tick.meta === "cookie-explicit:r1:sess-1", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.cookieBody",
        contractId: "LiveMapping",
        title: "SSE body cookie",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/cookie-body",
        detail:
            "Ссылка ref может идти в params и дублироваться cookie LiveRef. " +
            "Режим body для cookies на stream.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/cookie-body\n" +
            "// @tg http-cookies=ref|LiveRef\n" +
            "CookieBody(ctx context.Context, room string, ref string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().cookieBodySSE(room, ref, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await withCookie("LiveRef", "ref-1", () =>
                oneTickMeta(endpoint, (c, signal) =>
                    c.liveMapping().cookieBodySSE("r1", "ref-1", "BTC", signal),
                ),
            );
            expect(tick.meta === "cookie-body:r1:ref-1", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.cookieImplicit",
        contractId: "LiveMapping",
        title: "SSE implicit cookie",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/cookie-implicit",
        detail:
            "Сессия уже в cookie jar — не тащить её в каждый вызов клиента. " +
            "implicit: session только из LiveSession, в сигнатуре client-ts её нет.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/cookie-implicit\n" +
            "// @tg http-cookies=session|LiveSession|implicit\n" +
            "CookieImplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "document.cookie=LiveSession=...; client.liveMapping().cookieImplicitSSE(..., signal)",
        run: async ({endpoint}) => {
            const tick = await withCookie("LiveSession", "sess-2", () =>
                oneTickMeta(endpoint, (c, signal) =>
                    c.liveMapping().cookieImplicitSSE("r1", "BTC", signal),
                ),
            );
            expect(tick.meta === "cookie-implicit:r1:sess-2", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.queryExplicit",
        contractId: "LiveMapping",
        title: "SSE explicit query",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/query",
        detail:
            "Фильтр должен быть только в query string, не в JSON params. " +
            "http-args с explicit мапит filter→query на SSE/WS upgrade.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/query\n" +
            "// @tg http-args=filter|filter|explicit\n" +
            "QueryExplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().queryExplicitSSE(room, filter, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(endpoint, (c, signal) =>
                c.liveMapping().queryExplicitSSE("r1", "f1", "BTC", signal),
            );
            expect(tick.meta === "query-explicit:r1:f1", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.queryBody",
        contractId: "LiveMapping",
        title: "SSE body query",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/query-body",
        detail:
            "Фильтр в params с возможным query overlay. " +
            "Режим body для http-args на stream=server.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/query-body\n" +
            "// @tg http-args=filter|filter\n" +
            "QueryBody(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().queryBodySSE(room, filter, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(endpoint, (c, signal) =>
                c.liveMapping().queryBodySSE("r1", "f2", "BTC", signal),
            );
            expect(tick.meta === "query-body:r1:f2", `meta=${tick.meta}`);
            return tick;
        },
    },
    {
        id: "liveMapping.queryImplicit",
        contractId: "LiveMapping",
        title: "SSE implicit query",
        method: "SSE",
        path: "/api/v1/sse/live-mapping/:room/query-implicit",
        detail:
            "Фильтр задаёт окружение запроса, а не каждый вызов SDK. " +
            "implicit скрывает filter из client exchange; в демо без внешнего query значение пустое — проверяем префикс meta.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live-mapping/:room/query-implicit\n" +
            "// @tg http-args=filter|filter|implicit\n" +
            "QueryImplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
        clientCall: "client.liveMapping().queryImplicitSSE(room, symbol, signal)",
        run: async ({endpoint}) => {
            const tick = await oneTickMeta(endpoint, (c, signal) =>
                c.liveMapping().queryImplicitSSE("r1", "BTC", signal),
            );
            expect(tick.meta.startsWith("query-implicit:r1:"), `meta=${tick.meta}`);
            return tick;
        },
    },
];
