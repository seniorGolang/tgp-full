import { Client } from './client';
export declare class OverridesHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    customPing(signal?: AbortSignal): Promise<string>;
    customEcho(text: string, signal?: AbortSignal): Promise<string>;
}
//# sourceMappingURL=overrides-http.d.ts.map