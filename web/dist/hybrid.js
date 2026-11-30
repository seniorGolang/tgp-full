// Hybrid — контракт с jsonRPC-server и http-server на одном интерфейсе.
export class HybridClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
        this.client = _baseClient.getRpcClient();
    }
    // RpcPing — только JSON-RPC (без http-method).
    async rpcPing() {
        const params = {};
        const execResult = await this.client.exec("hybrid.rpcPing", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.message;
    }
    // RpcPing — только JSON-RPC (без http-method).
    reqRpcPing(callback) {
        const params = {};
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "hybrid.rpcPing",
                params: params,
                id: this.baseClient.getRpcClient().generateId()
            },
            retHandler: undefined
        };
        if (callback) {
            _request.retHandler = (error, rpcResponse) => {
                if (error === null && rpcResponse) {
                    if (rpcResponse.error) {
                        const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
                        callback(null, rpcErr);
                    }
                    if (rpcResponse && !rpcResponse.error) {
                        const result = rpcResponse.result;
                        callback(result.message, null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(null, error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    async execBatch(calls) {
        return this.client.callBatch(calls);
    }
}
//# sourceMappingURL=hybrid.js.map