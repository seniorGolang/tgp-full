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
];
