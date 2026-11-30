import { Client } from './client';
import * as dto from './shapes-exchange';
export declare namespace filters {
    interface AttrFilter {
        objects?: string[];
        scope: string;
        subjects?: string[];
    }
}
export declare class ShapesHTTPClient {
    private baseClient;
    constructor(_baseClient: Client);
    postEntity(body: dto.Entity, signal?: AbortSignal): Promise<dto.Entity>;
}
//# sourceMappingURL=shapes-http.d.ts.map