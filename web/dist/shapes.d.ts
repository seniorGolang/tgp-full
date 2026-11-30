import { type BatchRequest } from './batch';
import { Client } from './client';
import { type JsonRpcCall, type JsonRpcParams, type ResponseRPC, type ID } from './jsonrpc/utils/jsonrpc';
import * as dto from './shapes-exchange';
export type retShapesEchoEntity = (out: dto.Entity | null, error: Error | null) => void;
export type retShapesParseFilter = (ok: boolean | null, error: Error | null) => void;
export type retShapesParseFilterDirect = (ok: boolean | null, error: Error | null) => void;
export declare class ShapesClient {
    private baseClient;
    private client;
    constructor(_baseClient: Client);
    echoEntity(entity: dto.Entity): Promise<dto.Entity>;
    reqEchoEntity(callback: retShapesEchoEntity, entity: dto.Entity): BatchRequest;
    parseFilter(filter: dto.AttrFilter): Promise<boolean>;
    reqParseFilter(callback: retShapesParseFilter, filter: dto.AttrFilter): BatchRequest;
    parseFilterDirect(filter: dto.AttrFilter): Promise<boolean>;
    reqParseFilterDirect(callback: retShapesParseFilterDirect, filter: dto.AttrFilter): BatchRequest;
    execBatch(calls: readonly JsonRpcCall<JsonRpcParams>[]): Promise<Map<ID, ResponseRPC> | null>;
}
//# sourceMappingURL=shapes.d.ts.map