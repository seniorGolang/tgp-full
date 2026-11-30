import { Client } from './client';
import * as dto from './modes-exchange';
export declare class ModesHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    bodyHeader(token: string, body: dto.Item, signal?: AbortSignal): Promise<boolean>;
    explicitHeader(token: string, signal?: AbortSignal): Promise<boolean>;
    implicitHeader(signal?: AbortSignal): Promise<string>;
    explicitCookie(session: string, signal?: AbortSignal): Promise<boolean>;
    implicitCookie(signal?: AbortSignal): Promise<boolean>;
    bodyCookie(ref: string, body: dto.Item, signal?: AbortSignal): Promise<boolean>;
    explicitArgs(q: string, signal?: AbortSignal): Promise<string>;
    implicitArgs(signal?: AbortSignal): Promise<string>;
    bodyArgs(q: string, body: dto.Item, signal?: AbortSignal): Promise<boolean>;
    combined(token: string, session: string, q: string, signal?: AbortSignal): Promise<string>;
    combinedBody(token: string, session: string, q: string, body: dto.Item, signal?: AbortSignal): Promise<boolean>;
}
//# sourceMappingURL=modes-http.d.ts.map