import { EnumsClient } from './enums';
import { EnumsHTTPClient } from './enums-http';
import { defaultErrorDecoder, defaultHTTPErrorDecoder } from './error';
import { buildClientHeaders } from './headers';
import { HybridClient } from './hybrid';
import { HybridHTTPClient } from './hybrid-http';
import { resolveDefaultClientName } from './identity';
import { JsonRpcClient } from './jsonrpc/client';
import { LiveClient } from './live';
import { LiveMappingClient } from './live-mapping';
import { MatrixHTTPClient } from './matrix-http';
import { ModesHTTPClient } from './modes-http';
import { OverridesHTTPClient } from './overrides-http';
import { RESTHTTPClient } from './rest-http';
import { RPCClient } from './rpc';
import { ShapesClient } from './shapes';
import { ShapesHTTPClient } from './shapes-http';
export class Client {
    constructor(endpoint, opts) {
        this.endpoint = endpoint;
        const defaultOptions = { url: endpoint,
            clientName: resolveDefaultClientName(),
            idGeneratorFn: () => {
                return crypto.randomUUID();
            },
            errorDecoder: defaultErrorDecoder,
            httpErrorDecoder: defaultHTTPErrorDecoder
        };
        this.options = Object.assign({}, defaultOptions, opts || {});
        this.rpcClient = new JsonRpcClient(this.options);
    }
    getRpcClient() {
        return this.rpcClient;
    }
    getEndpoint() {
        return this.endpoint;
    }
    resolveURL(path, query) {
        const url = new URL(this.endpoint);
        const route = path.startsWith("/") ? path : ("/" + path);
        url.pathname = this.joinEndpointPath(url.pathname, route);
        url.search = "";
        if (query) {
            for (const [key, value] of Object.entries(query)) {
                url.searchParams.set(key, value);
            }
        }
        return url.toString();
    }
    joinEndpointPath(basePath, routePath) {
        const base = this.splitEndpointPath(basePath);
        const route = this.splitEndpointPath(routePath);
        const overlap = this.endpointPathOverlap(base, route);
        const out = base.slice(0, base.length - overlap).concat(route);
        if (out.length === 0) {
            return "/";
        }
        return "/" + out.join("/");
    }
    splitEndpointPath(raw) {
        const segments = [];
        for (const part of raw.split("/")) {
            if (part === "") {
                continue;
            }
            segments.push(part);
        }
        return segments;
    }
    endpointPathOverlap(base, route) {
        let max = base.length;
        if (route.length < max) {
            max = route.length;
        }
        for (let n = max; n >= 1; n--) {
            if (this.endpointPathSegmentsEqual(base.slice(base.length - n), route.slice(0, n))) {
                return n;
            }
        }
        return 0;
    }
    endpointPathSegmentsEqual(left, right) {
        if (left.length !== right.length) {
            return false;
        }
        for (let i = 0; i < left.length; i++) {
            if (left[i] !== right[i]) {
                return false;
            }
        }
        return true;
    }
    decodeRPCError(errData) {
        return this.options.errorDecoder(errData);
    }
    decodeHTTPError(statusCode, contentType, body) {
        return this.options.httpErrorDecoder(statusCode, contentType, body);
    }
    // Gets headers for the request, supporting both static headers and dynamic header functions
    async getHeaders() {
        return buildClientHeaders(this.options);
    }
    async batch(requests) {
        const rpcRequests = [];
        const callbacks = new Map();
        const requestIDs = new Set();
        for (const request of requests) {
            if (requestIDs.has(request.rpcRequest.id)) {
                throw new Error("duplicate batch request id: " + String(request.rpcRequest.id));
            }
            requestIDs.add(request.rpcRequest.id);
            rpcRequests.push(request.rpcRequest);
            if (request.retHandler !== undefined) {
                callbacks.set(request.rpcRequest.id, request.retHandler);
            }
        }
        let rpcResponses = null;
        try {
            rpcResponses = await this.rpcClient.callBatch(rpcRequests);
        }
        catch (_error) {
            const caught = _error instanceof Error ? _error : new Error(String(_error));
            for (const callback of callbacks.values()) {
                callback(caught, null);
            }
            return;
        }
        if (rpcResponses === null) {
            for (const callback of callbacks.values()) {
                callback(new Error("batch request failed"), null);
            }
            return;
        }
        for (const [id, response] of rpcResponses) {
            const callback = callbacks.get(id);
            if (callback) {
                if (response !== null) {
                    callbacks.delete(id);
                }
                if (response != null && response.error) {
                    const rpcErr = this.decodeRPCError(response.error);
                    callback(rpcErr, response);
                }
                if (response != null && !response.error) {
                    callback(null, response);
                }
            }
        }
        for (const callback of callbacks.values()) {
            callback(new Error("batch response missing"), null);
        }
    }
    enums() {
        return new EnumsClient(this);
    }
    enumsHTTP() {
        return new EnumsHTTPClient(this);
    }
    hybrid() {
        return new HybridClient(this);
    }
    hybridHTTP() {
        return new HybridHTTPClient(this);
    }
    live() {
        return new LiveClient(this);
    }
    liveMapping() {
        return new LiveMappingClient(this);
    }
    matrixHTTP() {
        return new MatrixHTTPClient(this);
    }
    modesHTTP() {
        return new ModesHTTPClient(this);
    }
    overridesHTTP() {
        return new OverridesHTTPClient(this);
    }
    restHTTP() {
        return new RESTHTTPClient(this);
    }
    rpc() {
        return new RPCClient(this);
    }
    shapes() {
        return new ShapesClient(this);
    }
    shapesHTTP() {
        return new ShapesHTTPClient(this);
    }
}
export function newClient(endpoint, opts) {
    return new Client(endpoint, opts);
}
//# sourceMappingURL=client.js.map