export type ID = string | number;
export type JsonRpcParams = unknown;
export interface RequestRPC {
    jsonrpc: "2.0";
    method: string;
    params?: JsonRpcParams;
    id: ID;
}
export interface ResponseRPC {
    jsonrpc: "2.0";
    result?: any;
    error?: any;
    id: ID;
}
export type JsonRpcCall<Params extends JsonRpcParams> = {
    jsonrpc: "2.0";
    method: string;
    params?: Params;
    id: ID;
};
//# sourceMappingURL=jsonrpc.d.ts.map