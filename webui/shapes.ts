import {type Case} from "./catalog";
import {expect, makeClient, sampleEntity, sampleFilter} from "./fixtures";

export const shapeCases: Case[] = [
    {
        id: "shapes.echoEntity",
        contractId: "Shapes",
        title: "JSON-RPC entity round-trip",
        method: "RPC",
        path: "shapes.echoEntity",
        detail:
            "Сложный DTO с алиасами полей должен переживать JSON-RPC round-trip без потери формы. " +
            "server и client-ts используют одну wire-схему dto.Entity.",
        contract: "EchoEntity(ctx context.Context, entity dto.Entity) (out dto.Entity, err error)",
        clientCall: "await client.shapes().echoEntity(entity)",
        run: async ({endpoint}) => {
            const body = sampleEntity();
            const result = await makeClient(endpoint).shapes().echoEntity(body);
            expect(result.id === body.id && result.count === body.count, "entity mismatch");
            return result;
        },
    },
    {
        id: "shapes.parseFilter",
        contractId: "Shapes",
        title: "JSON-RPC aliased AttrFilter",
        method: "RPC",
        path: "shapes.parseFilter",
        detail:
            "В контракте удобен алиас dto.AttrFilter, а в коде — внешний filters.AttrFilter. " +
            "Генераторы сохраняют одну JSON-форму для params.",
        contract: "ParseFilter(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)",
        clientCall: "await client.shapes().parseFilter(filter)",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).shapes().parseFilter(sampleFilter());
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "shapes.parseFilterDirect",
        contractId: "Shapes",
        title: "JSON-RPC direct AttrFilter",
        method: "RPC",
        path: "shapes.parseFilterDirect",
        detail:
            "Тот же внешний тип можно указать напрямую в аргументе. " +
            "Сравниваем путь генерации типов с алиасом — wire должен совпасть.",
        contract: "ParseFilterDirect(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)",
        clientCall: "await client.shapes().parseFilterDirect(filter)",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).shapes().parseFilterDirect(sampleFilter());
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "shapes.postEntity",
        contractId: "Shapes",
        title: "HTTP body with aliased DTO",
        method: "POST",
        path: "/api/v1/shapes/entity",
        detail:
            "Тот же Entity нужен и по HTTP для swagger/REST-клиентов. " +
            "Явный http-method даёт POST /shapes/entity с согласованной сериализацией алиасов.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/shapes/entity\n" +
            "PostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error)",
        clientCall: "await client.shapesHTTP().postEntity(entity)",
        run: async ({endpoint}) => {
            const body = sampleEntity();
            const result = await makeClient(endpoint).shapesHTTP().postEntity(body);
            expect(result.id === body.id && result.count === body.count, "entity mismatch");
            return result;
        },
    },
];
