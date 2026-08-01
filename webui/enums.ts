import {type Case} from "./catalog";
import {expect, makeClient} from "./fixtures";

export const enumCases: Case[] = [
    {
        id: "enums.echoPayload",
        contractId: "Enums",
        title: "Echo EnumPayload DTO",
        method: "POST",
        path: "/api/v1/enums/payload",
        detail:
            "DTO с typed Role/Priority, optional *Role и []Role. " +
            "Проверяем, что client-ts и HTTP одинаково кодируют closed-set enum поля.",
        contract:
            "EchoPayload(ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error)",
        clientCall: "await client.enumsHTTP().echoPayload(body)",
        run: async ({endpoint}) => {
            const body = {
                role: "admin" as const,
                priority: 2 as const,
                optional: "user" as const,
                roles: ["admin" as const, "guest" as const],
            };
            const out = await makeClient(endpoint).enumsHTTP().echoPayload(body);
            expect(out.role === "admin" && out.priority === 2, `unexpected ${JSON.stringify(out)}`);
            expect(out.optional === "user", `optional=${String(out.optional)}`);
            expect(Array.isArray(out.roles) && out.roles.length === 2, `roles=${JSON.stringify(out.roles)}`);
            return out;
        },
    },
    {
        id: "enums.echoRole",
        contractId: "Enums",
        title: "Echo typed Role",
        method: "POST",
        path: "/api/v1/enums/role",
        detail:
            "Именованный string enum как arg и result. " +
            "В TS это union литералов; на wire — обычная JSON-строка.",
        contract: "EchoRole(ctx context.Context, role dto.Role) (out dto.Role, err error)",
        clientCall: 'await client.enumsHTTP().echoRole("guest")',
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).enumsHTTP().echoRole("guest");
            expect(out === "guest", `unexpected ${out}`);
            return out;
        },
    },
    {
        id: "enums.echoBare",
        contractId: "Enums",
        title: "Echo bare enums annotation",
        method: "POST",
        path: "/api/v1/enums/bare",
        detail:
            "Голый string без named type + @tg kind.enums=alpha,beta,gamma. " +
            "В клиенте остаётся string; closed set виден в OpenAPI/swagger.",
        contract:
            "// @tg kind.enums=alpha,beta,gamma\n" +
            "EchoBare(ctx context.Context, kind string) (out string, err error)",
        clientCall: 'await client.enumsHTTP().echoBare("beta")',
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).enumsHTTP().echoBare("beta");
            expect(out === "beta", `unexpected ${out}`);
            return out;
        },
    },
];
