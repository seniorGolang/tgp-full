import { type BatchRequest } from './batch';
import { Client } from './client';
import { type JsonRpcCall, type JsonRpcParams, type ResponseRPC, type ID } from './jsonrpc/utils/jsonrpc';
export type retHybridRpcPing = (message: string | null, error: Error | null) => void;
export declare class HybridClient {
    private baseClient;
    private client;
    constructor(_baseClient: Client);
    rpcPing(): Promise<string>;
    reqRpcPing(callback: retHybridRpcPing): BatchRequest;
    execBatch(calls: readonly JsonRpcCall<JsonRpcParams>[]): Promise<Map<ID, ResponseRPC> | null>;
}
//# sourceMappingURL=hybrid.d.ts.map