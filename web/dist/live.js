// Live — стриминговый контракт: WebSocket (JSON-RPC streaming profile) и SSE для server-stream.
export class LiveClient {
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
    async streamWebSocketResult(streamPath, method, params, input, query, signal, onReady) {
        if (signal?.aborted) {
            throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
        }
        const socket = await this.openWebSocket(streamPath, query, signal);
        onReady?.();
        const id = crypto.randomUUID();
        return new Promise((resolve, reject) => {
            let settled = false;
            let onAbort = () => {
                return;
            };
            let failClosed = () => {
                return;
            };
            const settle = (action) => {
                if (settled) {
                    return;
                }
                settled = true;
                signal?.removeEventListener("abort", onAbort);
                socket.removeEventListener("close", failClosed);
                socket.removeEventListener("error", failClosed);
                action();
            };
            onAbort = () => {
                settle(() => {
                    socket.close();
                    reject(signal?.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
                });
            };
            signal?.addEventListener("abort", onAbort, {
                once: true
            });
            failClosed = () => {
                settle(() => {
                    reject(new Error("WebSocket closed"));
                });
            };
            socket.addEventListener("close", failClosed);
            socket.addEventListener("error", failClosed);
            socket.addEventListener("message", (event) => {
                let rpc = null;
                try {
                    rpc = JSON.parse(String(event.data));
                }
                catch (_error) {
                    socket.close();
                    failClosed();
                    return;
                }
                if (!rpc || rpc.id !== id) {
                    return;
                }
                settle(() => {
                    socket.close();
                    if (rpc.error) {
                        reject(this.baseClient.decodeRPCError(rpc.error));
                        return;
                    }
                    resolve(rpc.result);
                });
            });
            socket.send(JSON.stringify({
                id: id,
                jsonrpc: "2.0",
                method: method,
                params: params
            }));
            void (async () => {
                try {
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
                }
                catch (error) {
                    settle(() => {
                        socket.close();
                        reject(error);
                    });
                }
            })();
        });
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
    async *subscribe(symbol, token, signal, onReady) {
        const params = { symbol: symbol,
            token: token
        };
        const streamPath = "/api/v1/ws/live";
        const query = undefined;
        const ack = yield* this.streamWebSocket(streamPath, "live.subscribe", params, undefined, query, signal, onReady, true);
        return ack.count;
    }
    async *subscribeSSE(symbol, token, signal, onReady) {
        const params = { symbol: symbol,
            token: token
        };
        const streamPath = "/api/v1/sse/live/subscribe";
        const query = undefined;
        const extraHeaders = undefined;
        const ack = yield* this.streamSSE(streamPath, "live.subscribe", params, query, extraHeaders, signal, onReady);
        return ack.count;
    }
    async ingest(batchID, samples, signal, onReady) {
        const params = { batchID: batchID
        };
        const streamPath = "/api/v1/ws/live";
        const query = undefined;
        return this.streamWebSocketResult(streamPath, "live.ingest", params, samples, query, signal, onReady);
    }
    async *chat(room, input, signal, onReady) {
        const params = { room: room
        };
        const streamPath = "/api/v1/ws/live";
        const query = undefined;
        for await (const item of this.streamWebSocket(streamPath, "live.chat", params, input, query, signal, onReady, false)) {
            yield item;
        }
    }
}
//# sourceMappingURL=live.js.map