import {type Case} from "./catalog";
import {expect, makeClient} from "./fixtures";

export const overrideCases: Case[] = [
    {
        id: "overrides.customPing",
        contractId: "Overrides",
        title: "custom Fiber handler=",
        method: "GET",
        path: "/api/v1/overrides/ping",
        detail:
            "Иногда нужен полностью свой Fiber-handler (нестандартный ответ, редирект, middleware). " +
            "handler= подменяет сгенерированный обработчик, контракт и client-ts остаются прежними.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/overrides/ping\n" +
            "// @tg handler=demo/internal/fiberhooks:PingHandler\n" +
            "CustomPing(ctx context.Context) (message string, err error)",
        clientCall: "await client.overridesHTTP().customPing()",
        run: async ({endpoint}) => {
            const message = await makeClient(endpoint).overridesHTTP().customPing();
            expect(message === "pong", `expected pong, got ${message}`);
            return message;
        },
    },
    {
        id: "overrides.customEcho",
        contractId: "Overrides",
        title: "custom http-response=",
        method: "GET",
        path: "/api/v1/overrides/echo",
        detail:
            "Сервис отрабатывает как обычно, но записать HTTP-ответ нужно иначе (кастомный status/body). " +
            "http-response= подключает свой writer после вызова метода.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/overrides/echo\n" +
            "// @tg http-args=text|text\n" +
            "// @tg http-response=demo/internal/fiberhooks:EchoResponseHandler\n" +
            "CustomEcho(ctx context.Context, text string) (echo string, err error)",
        clientCall: "await client.overridesHTTP().customEcho(\"echo-me\")",
        run: async ({endpoint}) => {
            const echo = await makeClient(endpoint).overridesHTTP().customEcho("echo-me");
            expect(echo === "echo-me", `unexpected ${echo}`);
            return echo;
        },
    },
];
