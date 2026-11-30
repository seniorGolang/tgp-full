import { Client } from './client';
export declare class HybridHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    httpEcho(msg: string, signal?: AbortSignal): Promise<string>;
}
//# sourceMappingURL=hybrid-http.d.ts.map