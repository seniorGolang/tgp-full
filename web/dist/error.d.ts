export interface ErrorJsonRPC {
    code: number;
    message: string;
    data?: any;
}
export interface WithErrorCode {
    code(): number;
}
export declare const internalError = -32603;
export type ErrorDecoder = (errData: unknown) => Error;
export declare function defaultErrorDecoder(errData: unknown): Error;
export declare class ResponseError extends Error implements WithErrorCode {
    statusCode: number;
    contentType: string;
    body: string;
    constructor(statusCode: number, contentType: string, body: string);
    code(): number;
}
export type HTTPErrorDecoder = (statusCode: number, contentType: string, body: string) => Error;
export declare function defaultHTTPErrorDecoder(statusCode: number, contentType: string, body: string): Error;
//# sourceMappingURL=error.d.ts.map