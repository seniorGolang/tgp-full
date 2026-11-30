import { Client } from './client';
import * as dto from './matrix-exchange';
export declare namespace token {
    type Code = string;
}
export declare class MatrixHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    headerRequired(token: string, signal?: AbortSignal): Promise<boolean>;
    cookieRequired(session: string, signal?: AbortSignal): Promise<boolean>;
    queryOptional(filter?: string, signal?: AbortSignal): Promise<string>;
    queryRequired(q: string, signal?: AbortSignal): Promise<string>;
    formBody(name: string, optionalNote?: string, signal?: AbortSignal): Promise<string>;
    formRoundTrip(name: string, note?: string, signal?: AbortSignal): Promise<string>;
    postAnnotated(body: dto.Annotated, signal?: AbortSignal): Promise<dto.Annotated>;
    inlineStructResult(signal?: AbortSignal): Promise<dto.AnnotatedInline>;
    deprecatedOp(signal?: AbortSignal): Promise<void>;
    argDesc(token: string, signal?: AbortSignal): Promise<string>;
    methodSwaggerTags(signal?: AbortSignal): Promise<string>;
    inlineStatus(signal?: AbortSignal): Promise<string>;
    resultHeader(signal?: AbortSignal): Promise<string>;
    resultIDsHeader(signal?: AbortSignal): Promise<number[]>;
    parseHeader(code: token.Code, signal?: AbortSignal): Promise<string>;
}
//# sourceMappingURL=matrix-http.d.ts.map