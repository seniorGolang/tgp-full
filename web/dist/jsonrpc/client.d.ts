import { type ClientOptions } from '../options';
import { type RequestRPC, type ResponseRPC, type ID } from './utils/jsonrpc';
export declare class JsonRpcClient {
    private options;
    constructor(options: ClientOptions);
    generateId(): string;
    exec(method: string, params?: unknown, signal?: AbortSignal): Promise<{
        type: "success" | "error";
        result?: unknown;
        error?: unknown;
    }>;
    callBatch(requests: readonly RequestRPC[], signal?: AbortSignal): Promise<Map<ID, ResponseRPC> | null>;
}
//# sourceMappingURL=client.d.ts.map