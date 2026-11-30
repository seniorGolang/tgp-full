import { Client } from './client';
import { type ResponseLiveIngest } from './live-exchange';
import * as dto from './live-exchange';
export declare class LiveClient {
    private baseClient;
    constructor(_baseClient: Client);
    private websocketURL;
    private openWebSocket;
    private streamWebSocket;
    private streamWebSocketResult;
    private streamSSE;
    subscribe(symbol: string, token: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick, number>;
    subscribeSSE(symbol: string, token: string, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.Tick, number>;
    ingest(batchID: string, samples: AsyncIterable<dto.Sample>, signal?: AbortSignal, onReady?: () => void): Promise<ResponseLiveIngest>;
    chat(room: string, input: AsyncIterable<dto.ChatIn>, signal?: AbortSignal, onReady?: () => void): AsyncGenerator<dto.ChatOut>;
}
//# sourceMappingURL=live.d.ts.map