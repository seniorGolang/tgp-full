import {type Case} from "./catalog";
import {expect, makeClient} from "./fixtures";

export const hybridCases: Case[] = [
    {
        id: "hybrid.rpcPing",
        contractId: "Hybrid",
        title: "JSON-RPC method on hybrid contract",
        method: "RPC",
        path: "hybrid.rpcPing",
        detail:
            "На одном интерфейсе с HTTP нужен метод только для JSON-RPC. " +
            "Без http-method генератор регистрирует RpcPing исключительно в JSON-RPC map; client вызывает hybrid().rpcPing().",
        contract: "RpcPing(ctx context.Context) (message string, err error)",
        clientCall: "await client.hybrid().rpcPing()",
        run: async ({endpoint}) => {
            const message = await makeClient(endpoint).hybrid().rpcPing();
            expect(message === "hybrid-pong", `unexpected ${message}`);
            return message;
        },
    },
    {
        id: "hybrid.httpEcho",
        contractId: "Hybrid",
        title: "HTTP method on hybrid contract",
        method: "GET",
        path: "/api/v1/hybrid/echo",
        detail:
            "Тот же контракт обслуживает и HTTP: явный http-method даёт REST-маршрут рядом с RPC. " +
            "client-ts предоставляет hybridHTTP() отдельно от hybrid().",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/hybrid/echo\n" +
            "// @tg http-args=msg|msg\n" +
            "HttpEcho(ctx context.Context, msg string) (out string, err error)",
        clientCall: "await client.hybridHTTP().httpEcho(\"ping\")",
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).hybridHTTP().httpEcho("ping");
            expect(out === "hybrid:ping", `unexpected ${out}`);
            return out;
        },
    },
];
