export type StreamTransport = "ws" | "sse";

export type StreamFrame = {
    t: number;
    dir: "→" | "←";
    kind: string;
    detail: unknown;
};

export type StreamDemo = {
    transport: StreamTransport;
    method: string;
    path: string;
    timeline: StreamFrame[];
    summary: Record<string, unknown>;
};

export function isStreamDemo(value: unknown): value is StreamDemo {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const demo = value as Partial<StreamDemo>;
    return (
        (demo.transport === "ws" || demo.transport === "sse") &&
        typeof demo.method === "string" &&
        typeof demo.path === "string" &&
        Array.isArray(demo.timeline) &&
        demo.summary !== null &&
        typeof demo.summary === "object"
    );
}

export function formatTimeline(frames: StreamFrame[]): string {
    if (frames.length === 0) {
        return "(empty)";
    }
    return frames
        .map((frame) => {
            const payload = typeof frame.detail === "string" ? frame.detail : JSON.stringify(frame.detail);
            return `+${String(frame.t).padStart(4, " ")}ms  ${frame.dir} ${frame.kind.padEnd(6, " ")}  ${payload}`;
        })
        .join("\n");
}

export function formatOpen(demo: StreamDemo): string {
    if (demo.transport === "sse") {
        return `GET ${demo.path}\nAccept: text/event-stream`;
    }
    return `WebSocket ${demo.path}\n(JSON-RPC stream over WS — fetch capture не видит кадры)`;
}

export async function collectTicks<T>(source: AsyncIterable<T>, limit: number): Promise<T[]> {
    const items: T[] = [];
    for await (const item of source) {
        items.push(item);
        if (items.length >= limit) {
            break;
        }
    }
    return items;
}

export async function collectTimed<T>(
    source: AsyncIterable<T>,
    limit: number,
): Promise<{ items: T[]; elapsed: number[] }> {
    const items: T[] = [];
    const elapsed: number[] = [];
    const started = performance.now();
    for await (const item of source) {
        items.push(item);
        elapsed.push(Math.round(performance.now() - started));
        if (items.length >= limit) {
            break;
        }
    }
    return {items, elapsed};
}
