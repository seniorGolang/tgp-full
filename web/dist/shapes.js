// Shapes — матрица DTO: алиасы, цепочки, внешние импорты.
export class ShapesClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
        this.client = _baseClient.getRpcClient();
    }
    // EchoEntity — JSON-RPC round-trip struct с алиасами.
    async echoEntity(entity) {
        const params = { entity: entity
        };
        const execResult = await this.client.exec("shapes.echoEntity", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.out;
    }
    // EchoEntity — JSON-RPC round-trip struct с алиасами.
    reqEchoEntity(callback, entity) {
        const params = { entity: entity
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "shapes.echoEntity",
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
                        callback(result.out, null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(null, error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
    async parseFilter(filter) {
        const params = { filter: filter
        };
        const execResult = await this.client.exec("shapes.parseFilter", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.ok;
    }
    // ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
    reqParseFilter(callback, filter) {
        const params = { filter: filter
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "shapes.parseFilter",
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
                        callback(result.ok, null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(null, error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // ParseFilterDirect — прямой внешний тип в аргументе.
    async parseFilterDirect(filter) {
        const params = { filter: filter
        };
        const execResult = await this.client.exec("shapes.parseFilterDirect", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.ok;
    }
    // ParseFilterDirect — прямой внешний тип в аргументе.
    reqParseFilterDirect(callback, filter) {
        const params = { filter: filter
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "shapes.parseFilterDirect",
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
                        callback(result.ok, null);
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
//# sourceMappingURL=shapes.js.map