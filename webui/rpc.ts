import {type Case} from "./catalog";
import {expect, makeClient, sampleAnnotated} from "./fixtures";

export const rpcCases: Case[] = [
    {
        id: "rpc.do",
        contractId: "RPC",
        title: "No-arg method",
        method: "RPC",
        path: "RPC.do",
        detail:
            "Команда без входных данных: пустой params object и void-результат. " +
            "Базовый кейс JSON-RPC регистрации метода.",
        contract: "Do(ctx context.Context) (err error)",
        clientCall: "await client.rpc().do()",
        run: async ({endpoint}) => {
            await makeClient(endpoint).rpc().do();
            return null;
        },
    },
    {
        id: "rpc.echo",
        contractId: "RPC",
        title: "Single string param",
        method: "RPC",
        path: "RPC.echo",
        detail:
            "Один именованный параметр в params. " +
            "Проверяем, что client-ts и server одинаково кодируют скаляр msg.",
        contract: "Echo(ctx context.Context, msg string) (out string, err error)",
        clientCall: "await client.rpc().echo(\"ping\")",
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).rpc().echo("ping");
            expect(out === "ping", `unexpected ${out}`);
            return out;
        },
    },
    {
        id: "rpc.add",
        contractId: "RPC",
        title: "Multiple params",
        method: "RPC",
        path: "RPC.add",
        detail:
            "Несколько аргументов в одном params object (a, b). " +
            "Нужно убедиться, что порядок/имена полей не ломают вызов.",
        contract: "Add(ctx context.Context, a int, b int) (sum int, err error)",
        clientCall: "await client.rpc().add(2, 3)",
        run: async ({endpoint}) => {
            const sum = await makeClient(endpoint).rpc().add(2, 3);
            expect(sum === 5, `expected 5, got ${sum}`);
            return sum;
        },
    },
    {
        id: "rpc.inlineSingle",
        contractId: "RPC",
        title: "Inline single result",
        method: "RPC",
        path: "RPC.inlineSingle",
        detail:
            "Единственный результат не должен прятаться в объект {value:…}. " +
            "enableInlineSingle отдаёт скаляр напрямую в JSON-RPC result.",
        contract:
            "// @tg enableInlineSingle\n" +
            "InlineSingle(ctx context.Context) (value string, err error)",
        clientCall: "await client.rpc().inlineSingle()",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).rpc().inlineSingle();
            expect(value === "inline-value", `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "rpc.returnsError",
        contractId: "RPC",
        title: "JSON-RPC application error",
        method: "RPC",
        path: "RPC.returnsError",
        detail:
            "Доменная ошибка должна прийти как JSON-RPC error, а не как успешный result. " +
            "Сервис возвращает errs.NotFound; client-ts бросает decoded error.",
        contract: "ReturnsError(ctx context.Context) (err error)",
        clientCall: "await client.rpc().returnsError()",
        run: async ({endpoint}) => {
            try {
                await makeClient(endpoint).rpc().returnsError();
                throw new Error("expected NotFound error");
            } catch (err) {
                if (!(err instanceof Error)) {
                    throw new Error(`expected Error instance, got ${typeof err}`);
                }
                if (err.message === "expected NotFound error") {
                    throw err;
                }
                const text = err.message.toLowerCase();
                expect(text.includes("not found") || text.includes("notfound"), `unexpected error: ${err.message}`);
                return {error: err.message};
            }
        },
    },
    {
        id: "rpc.echoAnnotated",
        contractId: "RPC",
        title: "Annotated DTO round-trip",
        method: "RPC",
        path: "RPC.echoAnnotated",
        detail:
            "JSON-RPC с аннотированным DTO: field tags и скрытые поля должны пережить params/result. " +
            "Тот же dto.Annotated, что и в HTTP Matrix.",
        contract: "EchoAnnotated(ctx context.Context, payload dto.Annotated) (out dto.Annotated, err error)",
        clientCall: "await client.rpc().echoAnnotated(payload)",
        run: async ({endpoint}) => {
            const payload = sampleAnnotated();
            const out = await makeClient(endpoint).rpc().echoAnnotated(payload);
            expect(out.id === payload.id && out.name === payload.name, "annotated mismatch");
            return out;
        },
    },
    {
        id: "rpc.secretGreeting",
        contractId: "RPC",
        title: "log-skip argument",
        method: "RPC",
        path: "RPC.secretGreeting",
        detail:
            "Секрет нельзя писать в логи middleware, но в params он нужен. " +
            "log-skip=secret исключает поле из лога; name.desc попадает в документацию аргумента.",
        contract:
            "// @tg log-skip=secret\n" +
            "// @tg name.desc=`Display name for greeting`\n" +
            "SecretGreeting(ctx context.Context, secret string, name string) (greeting string, err error)",
        clientCall: "await client.rpc().secretGreeting(\"s3cret\", \"Ada\")",
        run: async ({endpoint}) => {
            const greeting = await makeClient(endpoint).rpc().secretGreeting("s3cret", "Ada");
            expect(greeting === "hello Ada", `unexpected ${greeting}`);
            return greeting;
        },
    },
    {
        id: "rpc.batch",
        contractId: "RPC",
        title: "JSON-RPC batch",
        method: "RPC",
        path: "POST /api/v1/rpc (batch)",
        detail:
            "Несколько JSON-RPC вызовов в одном HTTP POST. " +
            "client.batch принимает reqEcho/reqAdd; typed callbacks получают decoded result.",
        contract: "client.batch([rpc.reqEcho(...), rpc.reqAdd(...)])",
        clientCall: "await client.batch([client.rpc().reqEcho(...), client.rpc().reqAdd(...)])",
        run: async ({endpoint}) => {
            const client = makeClient(endpoint);
            let echo = "";
            let sum = 0;
            await client.batch([
                client.rpc().reqEcho((out, err) => {
                    if (err) {
                        throw err;
                    }
                    echo = out ?? "";
                }, "batch-ping"),
                client.rpc().reqAdd((out, err) => {
                    if (err) {
                        throw err;
                    }
                    sum = out ?? 0;
                }, 2, 3),
            ]);
            expect(echo === "batch-ping" && sum === 5, `echo=${echo} sum=${sum}`);
            return {echo, sum};
        },
    },
];
