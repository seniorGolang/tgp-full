// LiveMapping — матрица HTTP-маппингов на stream=server (WS upgrade + SSE).
export class LiveMappingClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
    }
    websocketURL(streamPath, query) {
        const url = new URL(this.baseClient.resolveURL(streamPath, query));
        url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
        return url.toString();
    }
    openWebSocket(streamPath, query, signal) {
        return new Promise((resolve, reject) => {
            if (signal?.aborted) {
                reject(signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
                return;
            }
            const socket = new WebSocket(this.websocketURL(streamPath, query));
            const onAbort = () => {
                socket.close();
                reject(signal?.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
            };
            signal?.addEventListener("abort", onAbort, {
                once: true
            });
            socket.addEventListener("open", () => {
                signal?.removeEventListener("abort", onAbort);
                resolve(socket);
            }, {
                once: true
            });
            socket.addEventListener("error", () => {
                signal?.removeEventListener("abort", onAbort);
                reject(new Error("WebSocket connection failed"));
            }, {
                once: true
            });
        });
    }
    async *streamWebSocket(streamPath, method, params, input, query, signal, onReady, expectsAck) {
        if (signal?.aborted) {
            throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
        }
        const socket = await this.openWebSocket(streamPath, query, signal);
        onReady?.();
        const id = crypto.randomUUID();
        const maxBufferedMessages = 32;
        const messages = [];
        let done = false;
        let acked = false;
        let ackResult = undefined;
        let closed = false;
        let overflowed = false;
        let wake;
        const onAbort = () => {
            socket.close();
            wake?.();
        };
        signal?.addEventListener("abort", onAbort, {
            once: true
        });
        const onSocketClosed = () => {
            closed = true;
            wake?.();
        };
        socket.addEventListener("close", onSocketClosed);
        socket.addEventListener("error", onSocketClosed);
        socket.addEventListener("message", (event) => {
            if (messages.length >= maxBufferedMessages) {
                overflowed = true;
                socket.close();
                wake?.();
                return;
            }
            try {
                messages.push(JSON.parse(String(event.data)));
            }
            catch (_error) {
                closed = true;
                socket.close();
                wake?.();
                return;
            }
            wake?.();
        });
        socket.send(JSON.stringify({
            id: id,
            jsonrpc: "2.0",
            method: method,
            params: params
        }));
        if (input) {
            void (async () => {
                for await (const item of input) {
                    if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
                        return;
                    }
                    socket.send(JSON.stringify({
                        jsonrpc: "2.0",
                        method: "$/stream",
                        params: {
                            id: id,
                            item: item
                        }
                    }));
                }
                if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
                    return;
                }
                socket.send(JSON.stringify({
                    jsonrpc: "2.0",
                    method: "$/stream.end",
                    params: {
                        id: id
                    }
                }));
            })();
        }
        try {
            while (!done) {
                if (signal?.aborted) {
                    throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
                }
                if (messages.length === 0) {
                    if (closed) {
                        throw new Error(overflowed ? "WebSocket incoming buffer overflow" : "WebSocket closed");
                    }
                    await new Promise((resolve) => {
                        wake = resolve;
                        if (messages.length > 0 || closed) {
                            resolve();
                        }
                    });
                    wake = undefined;
                    continue;
                }
                for (const message of messages.splice(0)) {
                    const rpc = message;
                    if (rpc.method === "$/stream" && rpc.params?.id === id) {
                        yield rpc.params.item;
                        continue;
                    }
                    if (rpc.id === id) {
                        if (rpc.error) {
                            throw this.baseClient.decodeRPCError(rpc.error);
                        }
                        if (expectsAck && !acked) {
                            ackResult = rpc.result;
                            acked = true;
                            continue;
                        }
                        done = true;
                    }
                }
            }
        }
        finally {
            signal?.removeEventListener("abort", onAbort);
            socket.close();
        }
        return ackResult;
    }
    async *streamSSE(streamPath, method, params, query, extraHeaders, signal, onReady) {
        const response = await fetch(this.baseClient.resolveURL(streamPath, query), {
            method: "POST",
            headers: {
                ...(await this.baseClient.getHeaders()), Accept: "text/event-stream",
                "Content-Type": "application/json",
                ...(extraHeaders ?? {})
            },
            body: JSON.stringify({
                id: crypto.randomUUID(),
                jsonrpc: "2.0",
                method: method,
                params: params
            }),
            signal: signal
        });
        if (!response.ok || !response.body) {
            await response.body?.cancel();
            throw new Error("SSE request failed: " + String(response.status));
        }
        onReady?.();
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let acked = false;
        let ackResult = undefined;
        try {
            while (true) {
                const next = await reader.read();
                if (next.done) {
                    return ackResult;
                }
                buffer += decoder.decode(next.value, {
                    stream: true
                });
                if (buffer.length > 1048576) {
                    await reader.cancel();
                    throw new Error("SSE event too large");
                }
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? "";
                for (const line of lines) {
                    if (!line.startsWith("data:")) {
                        continue;
                    }
                    let rpc = null;
                    try {
                        rpc = JSON.parse(line.slice(5).trim());
                    }
                    catch (_error) {
                        continue;
                    }
                    if (rpc.error) {
                        throw this.baseClient.decodeRPCError(rpc.error);
                    }
                    if (rpc.method === "$/stream") {
                        yield rpc.params?.item;
                        continue;
                    }
                    if (!acked && rpc.result !== undefined) {
                        ackResult = rpc.result;
                        acked = true;
                    }
                }
            }
        }
        finally {
            try {
                await reader.cancel();
            }
            catch {
            }
        }
    }
    async *headerBody(room, token, symbol, signal, onReady) {
        const params = { token: token,
            symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.headerBody", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *headerBodySSE(room, token, symbol, signal, onReady) {
        const params = { token: token,
            symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/header-body").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.headerBody", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *headerImplicit(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.headerImplicit", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *headerImplicitSSE(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/header-implicit").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.headerImplicit", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *cookieBody(room, ref, symbol, signal, onReady) {
        const params = { ref: ref,
            symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.cookieBody", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *cookieBodySSE(room, ref, symbol, signal, onReady) {
        const params = { ref: ref,
            symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/cookie-body").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.cookieBody", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *cookieImplicit(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.cookieImplicit", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *cookieImplicitSSE(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/cookie-implicit").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.cookieImplicit", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *queryExplicit(room, filter, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryExplicit", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *queryExplicitSSE(room, filter, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/query").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.queryExplicit", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *queryBody(room, filter, symbol, signal, onReady) {
        const params = { filter: filter,
            symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryBody", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *queryBodySSE(room, filter, symbol, signal, onReady) {
        const params = { filter: filter,
            symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/query-body").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.queryBody", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *queryImplicit(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryImplicit", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *queryImplicitSSE(room, symbol, signal, onReady) {
        const params = { symbol: symbol
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/query-implicit").split(":room").join(encodeURIComponent(String(room)));
        const query = undefined;
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.queryImplicit", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
    async *combined(room, token, session, filter, signal, onReady) {
        const params = { token: token,
            session: session,
            filter: filter
        };
        const streamPath = ("/api/v1/ws/live-mapping/:room").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        for await (const item of this.streamWebSocket(streamPath, "liveMapping.combined", params, undefined, query, signal, onReady, false)) {
            yield item;
        }
    }
    async *combinedSSE(room, token, session, filter, signal, onReady) {
        const params = { token: token,
            session: session,
            filter: filter
        };
        const streamPath = ("/api/v1/sse/live-mapping/:room/combined").split(":room").join(encodeURIComponent(String(room)));
        const query = { filter: String(filter)
        };
        const extraHeaders = undefined;
        for await (const item of this.streamSSE(streamPath, "liveMapping.combined", params, query, extraHeaders, signal, onReady)) {
            yield item;
        }
    }
}
//# sourceMappingURL=live-mapping.js.map