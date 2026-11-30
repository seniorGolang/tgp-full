import { type BatchRequest } from './batch';
import { Client } from './client';
import { type JsonRpcCall, type JsonRpcParams, type ResponseRPC, type ID } from './jsonrpc/utils/jsonrpc';
import * as dto from './rpc-exchange';
export interface errsError {
    message: string;
    code: number;
    trKey: string;
    data?: any;
    cause?: any;
}
export interface errsNotFound {
    message: string;
    code: number;
    trKey: string;
    data?: any;
    cause?: any;
}
export type ReturnsErrorError = errsNotFound;
export type ReturnsErrorWithDataError = errsError;
export type ReturnsInternalError = errsError;
export type retRPCDo = (error: Error | null) => void;
export type retRPCEcho = (out: string | null, error: Error | null) => void;
export type retRPCAdd = (sum: number | null, error: Error | null) => void;
export type retRPCInlineSingle = (value: string | null, error: Error | null) => void;
export type retRPCReturnsError = (error: Error | null) => void;
export type retRPCEchoAnnotated = (out: dto.Annotated | null, error: Error | null) => void;
export type retRPCEchoComposite = (out: dto.Composite | null, error: Error | null) => void;
export type retRPCReturnsErrorWithData = (error: Error | null) => void;
export type retRPCReturnsInternal = (error: Error | null) => void;
export type retRPCSecretGreeting = (greeting: string | null, error: Error | null) => void;
export declare class RPCClient {
    private baseClient;
    private client;
    constructor(_baseClient: Client);
    do(): Promise<void>;
    reqDo(callback: retRPCDo): BatchRequest;
    echo(msg: string): Promise<string>;
    reqEcho(callback: retRPCEcho, msg: string): BatchRequest;
    add(a: number, b: number): Promise<number>;
    reqAdd(callback: retRPCAdd, a: number, b: number): BatchRequest;
    inlineSingle(): Promise<string>;
    reqInlineSingle(callback: retRPCInlineSingle): BatchRequest;
    returnsError(): Promise<void>;
    reqReturnsError(callback: retRPCReturnsError): BatchRequest;
    echoAnnotated(payload: dto.Annotated): Promise<dto.Annotated>;
    reqEchoAnnotated(callback: retRPCEchoAnnotated, payload: dto.Annotated): BatchRequest;
    echoComposite(payload: dto.Composite): Promise<dto.Composite>;
    reqEchoComposite(callback: retRPCEchoComposite, payload: dto.Composite): BatchRequest;
    returnsErrorWithData(id: string): Promise<void>;
    reqReturnsErrorWithData(callback: retRPCReturnsErrorWithData, id: string): BatchRequest;
    returnsInternal(): Promise<void>;
    reqReturnsInternal(callback: retRPCReturnsInternal): BatchRequest;
    secretGreeting(secret: string, name: string): Promise<string>;
    reqSecretGreeting(callback: retRPCSecretGreeting, secret: string, name: string): BatchRequest;
    execBatch(calls: readonly JsonRpcCall<JsonRpcParams>[]): Promise<Map<ID, ResponseRPC> | null>;
}
//# sourceMappingURL=rpc.d.ts.map