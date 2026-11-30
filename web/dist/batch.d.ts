import { type RequestRPC, type ResponseRPC } from './jsonrpc/utils/jsonrpc';
export type BatchRequest = {
    retHandler: RpcCallback | undefined;
    rpcRequest: RequestRPC;
};
export type RpcCallback = (error: Error | null, response: ResponseRPC | null) => void;
//# sourceMappingURL=batch.d.ts.map