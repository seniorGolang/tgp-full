// RPC — контракт только JSON-RPC: все аспекты (метод без/с параметрами, batch, ошибки).
export class RPCClient {
    constructor(_baseClient) {
        this.baseClient = _baseClient;
        this.client = _baseClient.getRpcClient();
    }
    // Do — метод без параметров.
    async do() {
        const params = {};
        const execResult = await this.client.exec("RPC.do", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        return;
    }
    // Do — метод без параметров.
    reqDo(callback) {
        const params = {};
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.do",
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
                        callback(rpcErr);
                    }
                    if (rpcResponse && !rpcResponse.error) {
                        callback(null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // Echo — один параметр.
    async echo(msg) {
        const params = { msg: msg
        };
        const execResult = await this.client.exec("RPC.echo", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.out;
    }
    // Echo — один параметр.
    reqEcho(callback, msg) {
        const params = { msg: msg
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.echo",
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
    // Add — несколько параметров.
    async add(a, b) {
        const params = { a: a,
            b: b
        };
        const execResult = await this.client.exec("RPC.add", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.sum;
    }
    // Add — несколько параметров.
    reqAdd(callback, a, b) {
        const params = { a: a,
            b: b
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.add",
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
                        callback(result.sum, null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(null, error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // InlineSingle — один результат, enableInlineSingle (result без обёртки).
    async inlineSingle() {
        const params = {};
        const execResult = await this.client.exec("RPC.inlineSingle", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result;
    }
    // InlineSingle — один результат, enableInlineSingle (result без обёртки).
    reqInlineSingle(callback) {
        const params = {};
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.inlineSingle",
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
                        callback(result, null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(null, error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
    async returnsError() {
        const params = {};
        const execResult = await this.client.exec("RPC.returnsError", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        return;
    }
    // ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
    reqReturnsError(callback) {
        const params = {};
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.returnsError",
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
                        callback(rpcErr);
                    }
                    if (rpcResponse && !rpcResponse.error) {
                        callback(null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // EchoAnnotated — JSON-RPC с аннотированным DTO.
    async echoAnnotated(payload) {
        const params = { payload: payload
        };
        const execResult = await this.client.exec("RPC.echoAnnotated", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.out;
    }
    // EchoAnnotated — JSON-RPC с аннотированным DTO.
    reqEchoAnnotated(callback, payload) {
        const params = { payload: payload
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.echoAnnotated",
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
    // EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
    async echoComposite(payload) {
        const params = { payload: payload
        };
        const execResult = await this.client.exec("RPC.echoComposite", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.out;
    }
    // EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
    reqEchoComposite(callback, payload) {
        const params = { payload: payload
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.echoComposite",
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
    // ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
    async returnsErrorWithData(id) {
        const params = { id: id
        };
        const execResult = await this.client.exec("RPC.returnsErrorWithData", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        return;
    }
    // ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
    reqReturnsErrorWithData(callback, id) {
        const params = { id: id
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.returnsErrorWithData",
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
                        callback(rpcErr);
                    }
                    if (rpcResponse && !rpcResponse.error) {
                        callback(null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // ReturnsInternal — errs.Internal с разделением (Internal(err)): message+data
    // внутренней формы на wire не идут, код подставляется из Code().
    async returnsInternal() {
        const params = {};
        const execResult = await this.client.exec("RPC.returnsInternal", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        return;
    }
    // ReturnsInternal — errs.Internal с разделением (Internal(err)): message+data
    // внутренней формы на wire не идут, код подставляется из Code().
    reqReturnsInternal(callback) {
        const params = {};
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.returnsInternal",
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
                        callback(rpcErr);
                    }
                    if (rpcResponse && !rpcResponse.error) {
                        callback(null);
                    }
                }
                if (error || !rpcResponse) {
                    callback(error || new Error("unknown error"));
                }
            };
        }
        return _request;
    }
    // SecretGreeting — log-skip на аргументе метода.
    async secretGreeting(secret, name) {
        const params = { secret: secret,
            name: name
        };
        const execResult = await this.client.exec("RPC.secretGreeting", params);
        if (execResult.type !== "success") {
            throw this.baseClient.decodeRPCError(execResult.error);
        }
        const result = execResult.result;
        return result.greeting;
    }
    // SecretGreeting — log-skip на аргументе метода.
    reqSecretGreeting(callback, secret, name) {
        const params = { secret: secret,
            name: name
        };
        const _request = { rpcRequest: { jsonrpc: "2.0",
                method: "RPC.secretGreeting",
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
                        callback(result.greeting, null);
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
//# sourceMappingURL=rpc.js.map