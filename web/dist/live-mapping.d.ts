import { Client } from './client';
import * as dto from './live-mapping-exchange';
export declare class LiveMappingClient {
    private baseClient;
    constructor(_baseClient: Client);
    private websocketURL;
    private openWebSocket;
    private streamWebSocket;
    private streamSSE;
    headerBody(room: string, token: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    headerBodySSE(room: string, token: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    headerImplicit(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    headerImplicitSSE(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    cookieBody(room: string, ref: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    cookieBodySSE(room: string, ref: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    cookieImplicit(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    cookieImplicitSSE(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryExplicit(room: string, filter: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryExplicitSSE(room: string, filter: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryBody(room: string, filter: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryBodySSE(room: string, filter: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryImplicit(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    queryImplicitSSE(room: string, symbol: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    combined(room: string, token: string, session: string, filter: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
    combinedSSE(room: string, token: string, session: string, filter: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick>;
}
//# sourceMappingURL=live-mapping.d.ts.map