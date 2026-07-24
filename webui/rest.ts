import {type Case} from "./catalog";
import {withCookie} from "./cookies";
import {blobText, expect, makeClient, sampleBlob, sampleItem} from "./fixtures";

export const restCases: Case[] = [
    {
        id: "rest.getByPath",
        contractId: "REST",
        title: "GET path parameter",
        method: "GET",
        path: "/api/v1/item/:id",
        detail:
            "Идентификатор ресурса должен быть частью URL, а не query. " +
            "http-path с :id даёт path-param в Fiber, typed getByPath(id) в client-ts и path parameter в swagger.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/item/:id\n" +
            "GetByPath(ctx context.Context, id string) (item *dto.Item, err error)",
        clientCall: "await client.restHTTP().getByPath(\"demo-id\")",
        run: async ({endpoint}) => {
            const item = await makeClient(endpoint).restHTTP().getByPath("demo-id");
            expect(!!item && item.id === "demo-id", "path item mismatch");
            return item;
        },
    },
    {
        id: "rest.getByQuery",
        contractId: "REST",
        title: "GET query parameter",
        method: "GET",
        path: "/api/v1/REST/getByQuery",
        detail:
            "Поиск без явного path: http-args мапит q в query string, " +
            "а генератор сам строит маршрут из имени метода.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-args=q|q\n" +
            "GetByQuery(ctx context.Context, q string) (items []dto.Item, err error)",
        clientCall: "await client.restHTTP().getByQuery(\"find-me\")",
        run: async ({endpoint}) => {
            const items = await makeClient(endpoint).restHTTP().getByQuery("find-me");
            expect(!!items && items[0]?.name === "find-me", "query items mismatch");
            return items;
        },
    },
    {
        id: "rest.postBody",
        contractId: "REST",
        title: "POST JSON body",
        method: "POST",
        path: "/api/v1/item",
        detail:
            "Создание ресурса через JSON body. " +
            "server декодирует DTO, сервису отдаёт структуру, client-ts сериализует Item в тело запроса.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/item\n" +
            "PostBody(ctx context.Context, body dto.Item) (item *dto.Item, err error)",
        clientCall: "await client.restHTTP().postBody({id:\"demo-1\", name:\"playground\"})",
        run: async ({endpoint}) => {
            const body = sampleItem();
            const item = await makeClient(endpoint).restHTTP().postBody(body);
            expect(!!item && item.id === body.id, "post body mismatch");
            return item;
        },
    },
    {
        id: "rest.put",
        contractId: "REST",
        title: "PUT path + body",
        method: "PUT",
        path: "/api/v1/item/:id",
        detail:
            "Полная замена ресурса: id в path, новое состояние в JSON body. " +
            "Проверяем, что path и body живут в одном методе без конфликтов маппинга.",
        contract:
            "// @tg http-method=PUT\n" +
            "// @tg http-path=/item/:id\n" +
            "Put(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)",
        clientCall: "await client.restHTTP().put(\"id-1\", {id:\"id-1\", name:\"upd\"})",
        run: async ({endpoint}) => {
            const item = await makeClient(endpoint).restHTTP().put("id-1", {id: "id-1", name: "upd"});
            expect(!!item && item.name === "upd", "put mismatch");
            return item;
        },
    },
    {
        id: "rest.patch",
        contractId: "REST",
        title: "PATCH query + body",
        method: "PATCH",
        path: "/api/v1/REST/patch",
        detail:
            "Частичное обновление: id удобнее передать query (http-args), а изменения — в body. " +
            "Типичный PATCH-контракт без path-param.",
        contract:
            "// @tg http-method=PATCH\n" +
            "// @tg http-args=id|id\n" +
            "Patch(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)",
        clientCall: "await client.restHTTP().patch(\"id-2\", {id:\"id-2\", name:\"patched\"})",
        run: async ({endpoint}) => {
            const item = await makeClient(endpoint).restHTTP().patch("id-2", {id: "id-2", name: "patched"});
            expect(!!item && item.name === "patched", "patch mismatch");
            return item;
        },
    },
    {
        id: "rest.delete",
        contractId: "REST",
        title: "DELETE path",
        method: "DELETE",
        path: "/api/v1/item/:id",
        detail:
            "Удаление без тела ответа/запроса. " +
            "Проверяем поддержку http-method=DELETE и path-param.",
        contract:
            "// @tg http-method=DELETE\n" +
            "// @tg http-path=/item/:id\n" +
            "Delete(ctx context.Context, id string) (err error)",
        clientCall: "await client.restHTTP().delete(\"gone\")",
        run: async ({endpoint}) => {
            await makeClient(endpoint).restHTTP().delete("gone");
            return null;
        },
    },
    {
        id: "rest.getWithHeader",
        contractId: "REST",
        title: "explicit header arg",
        method: "GET",
        path: "/api/v1/with-header",
        detail:
            "Кастомный заголовок нельзя класть в JSON. " +
            "explicit mode читает X-Custom только из header и отдаёт его аргументом client-ts.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/with-header\n" +
            "// @tg http-headers=xCustom|X-Custom|explicit\n" +
            "GetWithHeader(ctx context.Context, xCustom string) (value string, err error)",
        clientCall: "await client.restHTTP().getWithHeader(\"hdr-val\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).restHTTP().getWithHeader("hdr-val");
            expect(value === "hdr-val", `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "rest.getWithCookie",
        contractId: "REST",
        title: "explicit cookie arg",
        method: "GET",
        path: "/api/v1/with-cookie",
        detail:
            "Сессия приходит cookie SessionId. " +
            "В браузере playground выставляет cookie same-origin, client вызывает getWithCookie.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/with-cookie\n" +
            "// @tg http-cookies=session|SessionId|explicit\n" +
            "GetWithCookie(ctx context.Context, session string) (value string, err error)",
        clientCall: "await client.restHTTP().getWithCookie(\"cookie-val\")",
        run: async ({endpoint}) => {
            return withCookie("SessionId", "cookie-val", async () => {
                const value = await makeClient(endpoint).restHTTP().getWithCookie("cookie-val");
                expect(value === "cookie-val", `unexpected ${value}`);
                return value;
            });
        },
    },
    {
        id: "rest.upload",
        contractId: "REST",
        title: "stream upload (io.Reader)",
        method: "POST",
        path: "/api/v1/stream/upload",
        detail:
            "Загрузить произвольные байты одним потоком, без multipart. " +
            "io.Reader на контракте → сырое тело запроса; client-ts шлёт Blob.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/stream/upload\n" +
            "Upload(ctx context.Context, file io.Reader) (result string, err error)",
        clientCall: "await client.restHTTP().upload(new Blob([\"raw-bytes\"]))",
        run: async ({endpoint}) => {
            const result = await makeClient(endpoint).restHTTP().upload(sampleBlob("raw-bytes"));
            expect(result === "uploaded:raw-bytes", `unexpected ${result}`);
            return result;
        },
    },
    {
        id: "rest.download",
        contractId: "REST",
        title: "stream download (io.ReadCloser)",
        method: "GET",
        path: "/api/v1/stream/download",
        detail:
            "Отдать файл одним потоком с правильным Content-Type. " +
            "io.ReadCloser + responseContentType → Blob на стороне client-ts.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/stream/download\n" +
            "// @tg responseContentType=application/octet-stream\n" +
            "Download(ctx context.Context) (file io.ReadCloser, err error)",
        clientCall: "await client.restHTTP().download()",
        run: async ({endpoint}) => {
            const file = await makeClient(endpoint).restHTTP().download();
            const text = await blobText(file);
            expect(text === "e2e-download-body", `unexpected ${text}`);
            return text;
        },
    },
    {
        id: "rest.pipe",
        contractId: "REST",
        title: "pipe request→response stream",
        method: "POST",
        path: "/api/v1/stream/pipe",
        detail:
            "Прогнать поток через сервис без JSON DTO: входной Reader сразу становится ответным ReadCloser. " +
            "Нужно для proxy/трансформаций байтов.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/stream/pipe\n" +
            "// @tg requestContentType=application/octet-stream\n" +
            "// @tg responseContentType=application/octet-stream\n" +
            "Pipe(ctx context.Context, in io.Reader) (out io.ReadCloser, err error)",
        clientCall: "await client.restHTTP().pipe(new Blob([\"payload\"]))",
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).restHTTP().pipe(sampleBlob("payload"));
            const text = await blobText(out);
            expect(text === "e2e-pipe:payload", `unexpected ${text}`);
            return text;
        },
    },
    {
        id: "rest.multipartUpload",
        contractId: "REST",
        title: "multipart single part",
        method: "POST",
        path: "/api/v1/upload",
        detail:
            "Один файл как часть multipart/form-data (имя части, content-type). " +
            "http-multipart + http-part-* задают wire-форму отдельно от обычного body stream.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/upload\n" +
            "// @tg http-multipart\n" +
            "// @tg http-part-name=file|file\n" +
            "// @tg http-part-content=file|application/octet-stream\n" +
            "MultipartUpload(ctx context.Context, file io.Reader) (id string, err error)",
        clientCall: "await client.restHTTP().multipartUpload(new Blob([\"part\"]))",
        run: async ({endpoint}) => {
            const id = await makeClient(endpoint).restHTTP().multipartUpload(sampleBlob("part"));
            expect(id === "e2e-upload-1", `unexpected ${id}`);
            return id;
        },
    },
    {
        id: "rest.multipartUploadMulti",
        contractId: "REST",
        title: "multipart multiple parts",
        method: "POST",
        path: "/api/v1/upload-multi",
        detail:
            "Несколько файлов в одном запросе с разными именами частей и content-type. " +
            "Генератор собирает multipart из нескольких io.Reader.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/upload-multi\n" +
            "// @tg http-part-name=partA|partA,partB|partB\n" +
            "// @tg http-part-content=partA|text/plain,partB|application/octet-stream\n" +
            "MultipartUploadMulti(ctx context.Context, partA io.Reader, partB io.Reader) (id string, err error)",
        clientCall: "await client.restHTTP().multipartUploadMulti(a, b)",
        run: async ({endpoint}) => {
            const id = await makeClient(endpoint).restHTTP().multipartUploadMulti(
                sampleBlob("A", "text/plain"),
                sampleBlob("B"),
            );
            expect(id === "e2e-upload-multi-1", `unexpected ${id}`);
            return id;
        },
    },
    {
        id: "rest.downloadMultipart",
        contractId: "REST",
        title: "multipart response",
        method: "GET",
        path: "/api/v1/download-multi",
        detail:
            "Ответ тоже может быть multipart: несколько ReadCloser → части формы. " +
            "client-ts разбирает FormData и отдаёт типизированные части.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/download-multi\n" +
            "// @tg http-part-name=part1|part1,part2|part2\n" +
            "// @tg http-part-content=part1|text/plain,part2|application/octet-stream\n" +
            "DownloadMultipart(ctx context.Context) (part1 io.ReadCloser, part2 io.ReadCloser, err error)",
        clientCall: "await client.restHTTP().downloadMultipart()",
        run: async ({endpoint}) => {
            const parts = await makeClient(endpoint).restHTTP().downloadMultipart();
            const p1 = await blobText(parts.part1);
            const p2 = await blobText(parts.part2);
            expect(p1 === "e2e-part1" && p2 === "e2e-part2", `parts ${p1}/${p2}`);
            return {part1: p1, part2: p2};
        },
    },
    {
        id: "rest.postWithSuccess",
        contractId: "REST",
        title: "http-success=201",
        method: "POST",
        path: "/api/v1/created",
        detail:
            "Создание ресурса должно отвечать 201, а не 200 по умолчанию. " +
            "http-success=201 фиксирует код на server; client-ts ожидает именно его.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/created\n" +
            "// @tg http-success=201\n" +
            "PostWithSuccess(ctx context.Context, body dto.Item) (item *dto.Item, err error)",
        clientCall: "await client.restHTTP().postWithSuccess({id:\"n\", name:\"new\"})",
        run: async ({endpoint}) => {
            const item = await makeClient(endpoint).restHTTP().postWithSuccess({id: "n", name: "new"});
            expect(!!item && item.id === "n", "created mismatch");
            return item;
        },
    },
    {
        id: "rest.returnsError",
        contractId: "REST",
        title: "typed HTTP error mapping",
        method: "GET",
        path: "/api/v1/error",
        detail:
            "Доменная ошибка errs.NotFound должна стать понятным HTTP-ответом, а не 500. " +
            "client-ts декодирует тело через httpErrorDecoder и бросает исключение.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/error\n" +
            "ReturnsError(ctx context.Context) (err error)",
        clientCall: "await client.restHTTP().returnsError() // throws",
        run: async ({endpoint}) => {
            try {
                await makeClient(endpoint).restHTTP().returnsError();
            } catch (err) {
                const message = err instanceof Error ? err.message : String(err);
                return {thrown: true, message};
            }
            throw new Error("expected HTTP error");
        },
    },
    {
        id: "rest.optionsProbe",
        contractId: "REST",
        title: "OPTIONS method",
        method: "OPTIONS",
        path: "/api/v1/item/options",
        detail:
            "Редкий, но нужный глагол OPTIONS для CORS/probe. " +
            "Явный http-method=OPTIONS регистрирует маршрут без догадок генератора.",
        contract:
            "// @tg http-method=OPTIONS\n" +
            "// @tg http-path=/item/options\n" +
            "OptionsProbe(ctx context.Context) (err error)",
        clientCall: "await client.restHTTP().optionsProbe()",
        run: async ({endpoint}) => {
            await makeClient(endpoint).restHTTP().optionsProbe();
            return null;
        },
    },
    {
        id: "rest.xmlRoundTrip",
        contractId: "REST",
        title: "XML request/response",
        method: "POST",
        path: "/api/v1/xml/echo",
        detail:
            "Интеграция с XML-клиентами: request/response не JSON. " +
            "content-type application/xml включает xml-теги на server и fast-xml-parser в client-ts.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/xml/echo\n" +
            "// @tg requestContentType=application/xml\n" +
            "// @tg responseContentType=application/xml\n" +
            "XmlRoundTrip(ctx context.Context, payload string) (out string, err error)",
        clientCall: "await client.restHTTP().xmlRoundTrip(\"hi\")",
        run: async ({endpoint}) => {
            const out = await makeClient(endpoint).restHTTP().xmlRoundTrip("hi");
            expect(out.includes("hi"), `unexpected ${out}`);
            return out;
        },
    },
];
