import {readFileSync} from "node:fs";
import {toError} from "./capture";
import {highlight} from "./highlight";
import {formatOpen, formatTimeline, isStreamDemo, type StreamDemo} from "./streams";

export function run(fixturesPath: string): void {
    const fixtures = readFileSync(fixturesPath, "utf8");
    if (fixtures.includes('id: "entity-1"')) {
        throw new Error("fixtures still use invalid entity-1 id");
    }
    if (!/function sampleEntity[\s\S]*?id:\s*"550e8400-e29b-41d4-a716-446655440000"/.test(fixtures)) {
        throw new Error("sampleEntity must use a valid UUID id");
    }

    const goSrc =
        "// @tg http-path=/shapes/entity\n" +
        "PostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error)";
    const goHtml = highlight(goSrc, "go");
    if (goHtml.includes("class=<") || /"(tok-[a-z]+)">/.test(goHtml.replace(/<[^>]+>/g, ""))) {
        throw new Error(`go highlight broke spans: ${goHtml}`);
    }
    const goPlain = goHtml.replace(/<[^>]+>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
    if (goPlain !== goSrc) {
        throw new Error(`go highlight changed text\nwant:\n${goSrc}\ngot:\n${goPlain}`);
    }

    const tsSrc = "await client.shapesHTTP().postEntity(\"x\")";
    const tsHtml = highlight(tsSrc, "typescript");
    if (tsHtml.includes("class=<") || /"(tok-[a-z]+)">/.test(tsHtml.replace(/<[^>]+>/g, ""))) {
        throw new Error(`ts highlight broke spans: ${tsHtml}`);
    }

    const rpcErr = toError({code: -32602, message: "invalid UUID length: 8"});
    if (rpcErr.message !== "-32602: invalid UUID length: 8") {
        throw new Error(`toError rpc: ${rpcErr.message}`);
    }
    if (toError("boom").message !== "boom") {
        throw new Error("toError plain failed");
    }
    if (toError(new Error("keep")).message !== "keep") {
        throw new Error("toError Error failed");
    }

    const demo: StreamDemo = {
        transport: "ws",
        method: "live.subscribe",
        path: "/api/v1/ws/live",
        timeline: [
            {t: 0, dir: "→", kind: "open", detail: "/api/v1/ws/live"},
            {t: 12, dir: "←", kind: "event", detail: {seq: 0, symbol: "BTC", price: 1}},
            {t: 55, dir: "←", kind: "result", detail: {count: 1}},
        ],
        summary: {ticks: 1, durationMs: 55},
    };
    if (!isStreamDemo(demo)) {
        throw new Error("isStreamDemo rejected valid demo");
    }
    if (isStreamDemo({timeline: []}) || isStreamDemo(null) || isStreamDemo("x")) {
        throw new Error("isStreamDemo accepted invalid value");
    }
    const timeline = formatTimeline(demo.timeline);
    if (!timeline.includes("→ open") || !timeline.includes("+  12ms") || !timeline.includes("← event")) {
        throw new Error(`formatTimeline unexpected: ${timeline}`);
    }
    if (formatTimeline([]) !== "(empty)") {
        throw new Error("formatTimeline empty failed");
    }
    const openWS = formatOpen(demo);
    if (!openWS.includes("WebSocket /api/v1/ws/live")) {
        throw new Error(`formatOpen ws: ${openWS}`);
    }
    const openSSE = formatOpen({...demo, transport: "sse", path: "/api/v1/sse/live/subscribe"});
    if (!openSSE.includes("Accept: text/event-stream") || !openSSE.startsWith("GET ")) {
        throw new Error(`formatOpen sse: ${openSSE}`);
    }
}
