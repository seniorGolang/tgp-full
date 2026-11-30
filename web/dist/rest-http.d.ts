import { Client } from './client';
import * as dto from './rest-exchange';
export declare namespace token {
    type Code = string;
}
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
export type ReturnsErrorDataError = errsError;
export declare class RESTHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    getByPath(id: string, signal?: AbortSignal): Promise<dto.Item | null>;
    getByQuery(q: string, signal?: AbortSignal): Promise<dto.Item[]>;
    postBody(body: dto.Item, signal?: AbortSignal): Promise<dto.Item | null>;
    put(id: string, body: dto.Item, signal?: AbortSignal): Promise<dto.Item | null>;
    patch(id: string, body: dto.Item, signal?: AbortSignal): Promise<dto.Item | null>;
    delete(id: string, signal?: AbortSignal): Promise<void>;
    getWithHeader(xCustom: string, signal?: AbortSignal): Promise<string>;
    getWithCookie(session: string, signal?: AbortSignal): Promise<string>;
    upload(file: any, signal?: AbortSignal): Promise<string>;
    download(signal?: AbortSignal): Promise<any>;
    pipe(input: any, signal?: AbortSignal): Promise<any>;
    multipartUpload(file: any, signal?: AbortSignal): Promise<string>;
    multipartUploadMulti(partA: any, partB: any, signal?: AbortSignal): Promise<string>;
    downloadMultipart(signal?: AbortSignal): Promise<{
        part1: any;
        part2: any;
    }>;
    postWithSuccess(body: dto.Item, signal?: AbortSignal): Promise<dto.Item | null>;
    returnsError(signal?: AbortSignal): Promise<void>;
    returnsErrorData(id: string, signal?: AbortSignal): Promise<void>;
    queryScalars(count?: number, ratio?: number, enabled?: boolean, signal?: AbortSignal): Promise<string>;
    querySlice(ids: number[], codes: token.Code[], signal?: AbortSignal): Promise<string>;
    queryRequiredMix(id: string, q: string, limit?: number, signal?: AbortSignal): Promise<string>;
    optionsProbe(signal?: AbortSignal): Promise<void>;
    xmlRoundTrip(payload: string, signal?: AbortSignal): Promise<string>;
}
//# sourceMappingURL=rest-http.d.ts.map