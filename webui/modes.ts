import {type Case} from "./catalog";
import {withCookie} from "./cookies";
import {expect, makeClient, sampleItem} from "./fixtures";

export const modeCases: Case[] = [
    {
        id: "modes.bodyHeader",
        contractId: "Modes",
        title: "header mode=body (default)",
        method: "POST",
        path: "/api/v1/modes/body-header",
        detail:
            "Токен может жить и в JSON, и в заголовке X-Token (overlay). " +
            "Без явного mode используется body: значение сериализуется в params/body и при необходимости перекрывается header.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/modes/body-header\n" +
            "// @tg http-headers=token|X-Token\n" +
            "BodyHeader(ctx context.Context, token string, body dto.Item) (ok bool, err error)",
        clientCall: "await client.modesHTTP().bodyHeader(\"tok\", item)",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).modesHTTP().bodyHeader("tok", sampleItem());
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "modes.implicitHeader",
        contractId: "Modes",
        title: "header mode=implicit",
        method: "GET",
        path: "/api/v1/modes/implicit-header",
        detail:
            "Locale задаёт инфраструктура клиента, а не каждый вызов метода. " +
            "implicit скрывает аргумент из exchange: значение берётся из X-Locale (ClientOptions.headers).",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/implicit-header\n" +
            "// @tg http-headers=locale|X-Locale|implicit\n" +
            "ImplicitHeader(ctx context.Context, locale string) (value string, err error)",
        clientCall: "new Client(url, {headers:{\"X-Locale\":\"ru-RU\"}}).modesHTTP().implicitHeader()",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).modesHTTP().implicitHeader();
            expect(value === "ru-RU", `expected ru-RU, got ${value}`);
            return value;
        },
    },
    {
        id: "modes.explicitCookie",
        contractId: "Modes",
        title: "cookie mode=explicit",
        method: "GET",
        path: "/api/v1/modes/explicit-cookie",
        detail:
            "Сессию нельзя дублировать в JSON body. " +
            "explicit cookie читает SessionRef только из cookie jar / Cookie header.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/explicit-cookie\n" +
            "// @tg http-cookies=session|SessionRef|explicit\n" +
            "ExplicitCookie(ctx context.Context, session string) (ok bool, err error)",
        clientCall: "await client.modesHTTP().explicitCookie(\"s-1\")",
        run: async ({endpoint}) => {
            return withCookie("SessionRef", "s-1", async () => {
                const ok = await makeClient(endpoint).modesHTTP().explicitCookie("s-1");
                expect(ok === true, `expected true, got ${ok}`);
                return ok;
            });
        },
    },
    {
        id: "modes.bodyCookie",
        contractId: "Modes",
        title: "cookie mode=body",
        method: "POST",
        path: "/api/v1/modes/body-cookie",
        detail:
            "Ссылка на сессию может идти в JSON (ref) с возможным cookie overlay. " +
            "Режим body — значение по умолчанию для http-cookies без explicit/implicit.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/modes/body-cookie\n" +
            "// @tg http-cookies=ref|SessionRef\n" +
            "BodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error)",
        clientCall: "await client.modesHTTP().bodyCookie(\"ref-1\", item)",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).modesHTTP().bodyCookie("ref-1", sampleItem());
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "modes.explicitHeader",
        contractId: "Modes",
        title: "header mode=explicit",
        method: "GET",
        path: "/api/v1/modes/explicit-header",
        detail:
            "Токен только из X-Token, без JSON body. " +
            "explicit убирает поле из exchange body и передаёт аргумент в сигнатуру client-ts.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/explicit-header\n" +
            "// @tg http-headers=token|X-Token|explicit\n" +
            "ExplicitHeader(ctx context.Context, token string) (ok bool, err error)",
        clientCall: "await client.modesHTTP().explicitHeader(\"tok\")",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).modesHTTP().explicitHeader("tok");
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "modes.implicitCookie",
        contractId: "Modes",
        title: "cookie mode=implicit",
        method: "GET",
        path: "/api/v1/modes/implicit-cookie",
        detail:
            "Сессия уже в cookie jar — не тащить её в каждый вызов. " +
            "implicit скрывает session из сигнатуры client-ts.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/implicit-cookie\n" +
            "// @tg http-cookies=session|SessionRef|implicit\n" +
            "ImplicitCookie(ctx context.Context, session string) (ok bool, err error)",
        clientCall: "document.cookie=SessionRef=...; client.modesHTTP().implicitCookie()",
        run: async ({endpoint}) => {
            return withCookie("SessionRef", "s-imp", async () => {
                const ok = await makeClient(endpoint).modesHTTP().implicitCookie();
                expect(ok === true, `expected true, got ${ok}`);
                return ok;
            });
        },
    },
    {
        id: "modes.explicitArgs",
        contractId: "Modes",
        title: "query mode=explicit",
        method: "GET",
        path: "/api/v1/modes/explicit-query",
        detail:
            "Query-параметр q только из URL, не из JSON. " +
            "http-args|explicit — полный аналог header/cookie modes для query.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/explicit-query\n" +
            "// @tg http-args=q|q|explicit\n" +
            "ExplicitArgs(ctx context.Context, q string) (value string, err error)",
        clientCall: "await client.modesHTTP().explicitArgs(\"q1\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).modesHTTP().explicitArgs("q1");
            expect(value === "q1", `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "modes.implicitArgs",
        contractId: "Modes",
        title: "query mode=implicit",
        method: "GET",
        path: "/api/v1/modes/implicit-query",
        detail:
            "filter скрыт из client exchange; без инфраструктурного query server получает пустое и отдаёт default-filter.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/modes/implicit-query\n" +
            "// @tg http-args=filter|filter|implicit\n" +
            "ImplicitArgs(ctx context.Context, filter string) (value string, err error)",
        clientCall: "await client.modesHTTP().implicitArgs()",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).modesHTTP().implicitArgs();
            expect(value === "default-filter", `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "modes.bodyArgs",
        contractId: "Modes",
        title: "query mode=body",
        method: "POST",
        path: "/api/v1/modes/body-query",
        detail:
            "q может идти в query с overlay; body mode — значение по умолчанию для http-args.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/modes/body-query\n" +
            "// @tg http-args=q|q\n" +
            "BodyArgs(ctx context.Context, q string, body dto.Item) (ok bool, err error)",
        clientCall: "await client.modesHTTP().bodyArgs(\"q\", item)",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).modesHTTP().bodyArgs("q", sampleItem());
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
];
