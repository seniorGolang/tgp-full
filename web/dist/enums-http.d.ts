import { Client } from './client';
import * as dto from './enums-exchange';
export declare class EnumsHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    echoPayload(body: dto.EnumPayload, signal?: AbortSignal): Promise<dto.EnumPayload>;
    echoRole(role: dto.Role, signal?: AbortSignal): Promise<dto.Role>;
    echoBare(kind: string, signal?: AbortSignal): Promise<string>;
}
//# sourceMappingURL=enums-http.d.ts.map