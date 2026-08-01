import {type Case} from "./catalog";
import {expect, makeClient} from "./fixtures";
import {collectTimed, type StreamDemo, type StreamFrame} from "./streams";

const liveWSPath = "/api/v1/ws/live";
const liveSSEPath = "/api/v1/sse/live/subscribe";

function subscribeDemo(
    transport: "ws" | "sse",
    method: string,
    path: string,
    symbol: string,
    token: string,
    ticks: { symbol: string; price: number; meta?: string }[],
    elapsed: number[],
): StreamDemo {
    const timeline: StreamFrame[] = [
        {t: 0, dir: "→", kind: "open", detail: path},
        {t: 0, dir: "→", kind: "call", detail: {method, params: {symbol, token}}},
    ];
    for (let i = 0; i < ticks.length; i++) {
        timeline.push({
            t: elapsed[i] ?? 0,
            dir: "←",
            kind: "event",
            detail: {seq: i, ...ticks[i]},
        });
    }
    const lastAt = elapsed[elapsed.length - 1] ?? 0;
    timeline.push({t: lastAt, dir: "←", kind: "result", detail: {count: ticks.length}});
    return {
        transport,
        method,
        path,
        timeline,
        summary: {
            symbol,
            ticks: ticks.length,
            prices: ticks.map((tick) => tick.price),
            durationMs: lastAt,
        },
    };
}

export const liveCases: Case[] = [
    {
        id: "live.subscribe",
        contractId: "Live",
        title: "WS server-stream subscribe",
        method: "WS",
        path: liveWSPath,
        demo: "stream",
        detail:
            "Котировки стримятся клиенту по WebSocket: три тика с растущей ценой, затем count. " +
            "stream=server → AsyncGenerator; X-Live-Token explicit не попадает в JSON params. " +
            "Отмена — AbortSignal (закрывает сокет).",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live/subscribe\n" +
            "// @tg http-headers=token|X-Live-Token|explicit\n" +
            "Subscribe(ctx context.Context, symbol string, token string) (ticks <-chan dto.Tick, count int, err error)",
        clientCall: 'for await (const tick of client.live().subscribe("BTC", "tok", signal))',
        run: async ({endpoint}) => {
            const {items, elapsed} = await collectTimed(
                (signal) => makeClient(endpoint).live().subscribe("BTC", "tok", signal),
                3,
            );
            expect(items.length === 3, `expected 3 ticks, got ${items.length}`);
            expect(items[0]!.symbol === "BTC" && items[0]!.meta === "tok", "tick mismatch");
            expect(items[0]!.price < items[1]!.price && items[1]!.price < items[2]!.price, "prices should rise");
            return subscribeDemo("ws", "live.subscribe", liveWSPath, "BTC", "tok", items, elapsed);
        },
    },
    {
        id: "live.subscribeSSE",
        contractId: "Live",
        title: "SSE server-stream subscribe",
        method: "SSE",
        path: liveSSEPath,
        demo: "stream",
        detail:
            "Тот же server-stream по SSE: в панели «Поток» видны event-кадры с Δt, в «Транспорт» — HTTP. " +
            "sse-path задаёт отдельный маршрут рядом с WS. AbortSignal отменяет fetch и reader.",
        contract:
            "// @tg stream=server\n" +
            "// @tg sse-path=/sse/live/subscribe\n" +
            "// @tg http-headers=token|X-Live-Token|explicit\n" +
            "Subscribe(ctx context.Context, symbol string, token string) (ticks <-chan dto.Tick, count int, err error)",
        clientCall: 'for await (const tick of client.live().subscribeSSE("ETH", "tok", signal))',
        run: async ({endpoint}) => {
            const {items, elapsed} = await collectTimed(
                (signal) => makeClient(endpoint).live().subscribeSSE("ETH", "tok", signal),
                3,
            );
            expect(items.length === 3, `expected 3 ticks, got ${items.length}`);
            expect(items[0]!.symbol === "ETH", "symbol mismatch");
            expect(items[0]!.price < items[2]!.price, "prices should rise");
            return subscribeDemo("sse", "live.subscribe", liveSSEPath, "ETH", "tok", items, elapsed);
        },
    },
    {
        id: "live.ingest",
        contractId: "Live",
        title: "WS client-stream ingest",
        method: "WS",
        path: liveWSPath,
        demo: "stream",
        detail:
            "Клиент шлёт поток samples; сервер отвечает accepted/rejected. " +
            "В timeline: исходящие → sample и финальный ← result. AbortSignal закрывает WS.",
        contract:
            "// @tg stream=client\n" +
            "Ingest(ctx context.Context, batchID string, samples <-chan dto.Sample) (accepted int, rejected int, err error)",
        clientCall: "await client.live().ingest(batchID, samples, signal)",
        run: async ({endpoint}) => {
            const samples = [
                {name: "a", value: 1},
                {name: "", value: 2},
            ];

            async function* source() {
                for (const sample of samples) {
                    yield sample;
                }
            }

            const ac = new AbortController();
            const started = performance.now();
            let result: { accepted: number; rejected: number };
            try {
                result = await makeClient(endpoint).live().ingest("batch-1", source(), ac.signal);
            } finally {
                ac.abort();
            }
            const durationMs = Math.round(performance.now() - started);
            expect(result.accepted === 1 && result.rejected === 1, `unexpected ${JSON.stringify(result)}`);
            const timeline: StreamFrame[] = [
                {t: 0, dir: "→", kind: "open", detail: liveWSPath},
                {t: 0, dir: "→", kind: "call", detail: {method: "live.ingest", params: {batchID: "batch-1"}}},
                {t: 0, dir: "→", kind: "sample", detail: samples[0]},
                {t: 0, dir: "→", kind: "sample", detail: samples[1]},
                {t: durationMs, dir: "←", kind: "result", detail: result},
            ];
            return {
                transport: "ws",
                method: "live.ingest",
                path: liveWSPath,
                timeline,
                summary: {...result, batchID: "batch-1", durationMs},
            } satisfies StreamDemo;
        },
    },
    {
        id: "live.chat",
        contractId: "Live",
        title: "WS bidi chat",
        method: "WS",
        path: liveWSPath,
        demo: "stream",
        detail:
            "Двусторонний чат на одном WS: → сообщения клиента, ← echo с префиксом room. " +
            "stream=bidi связывает in/out каналы. AbortSignal останавливает producer и закрывает сокет.",
        contract:
            "// @tg stream=bidi\n" +
            "Chat(ctx context.Context, room string, in <-chan dto.ChatIn) (out <-chan dto.ChatOut, err error)",
        clientCall: "for await (const out of client.live().chat(room, input, signal))",
        run: async ({endpoint}) => {
            const inputs = [{text: "hi"}, {text: "ping"}];

            async function* source() {
                for (const msg of inputs) {
                    yield msg;
                }
            }

            const {items, elapsed} = await collectTimed(
                (signal) => makeClient(endpoint).live().chat("room1", source(), signal),
                2,
            );
            expect(items.length === 2, `expected 2 chat outs, got ${items.length}`);
            expect(items[0]!.text === "room1:hi" && items[0]!.echo === true, `unexpected ${JSON.stringify(items[0])}`);
            expect(items[1]!.text === "room1:ping", `unexpected ${JSON.stringify(items[1])}`);
            const timeline: StreamFrame[] = [
                {t: 0, dir: "→", kind: "open", detail: liveWSPath},
                {t: 0, dir: "→", kind: "call", detail: {method: "live.chat", params: {room: "room1"}}},
            ];
            for (let i = 0; i < inputs.length; i++) {
                timeline.push({t: elapsed[i] ?? 0, dir: "→", kind: "msg", detail: inputs[i]});
                timeline.push({t: elapsed[i] ?? 0, dir: "←", kind: "echo", detail: items[i]});
            }
            return {
                transport: "ws",
                method: "live.chat",
                path: liveWSPath,
                timeline,
                summary: {room: "room1", messages: items.length, durationMs: elapsed[elapsed.length - 1] ?? 0},
            } satisfies StreamDemo;
        },
    },
];
