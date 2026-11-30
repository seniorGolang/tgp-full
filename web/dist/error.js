export const internalError = -32603;
export function defaultErrorDecoder(errData) {
    const jsonrpcError = errData;
    return new Error(jsonrpcError.message ?? "unknown error");
}
export class ResponseError extends Error {
    constructor(statusCode, contentType, body) {
        super(`HTTP error: ${statusCode}`);
        this.statusCode = statusCode;
        this.contentType = contentType;
        this.body = body;
    }
    code() {
        return this.statusCode;
    }
}
export function defaultHTTPErrorDecoder(statusCode, contentType, body) {
    return new ResponseError(statusCode, contentType, body);
}
//# sourceMappingURL=error.js.map