import {type Case} from "./catalog";
import {withCookie} from "./cookies";
import {expect, makeClient, sampleAnnotated} from "./fixtures";

export const matrixCases: Case[] = [
    {
        id: "matrix.headerRequired",
        contractId: "Matrix",
        title: "Required explicit header",
        method: "GET",
        path: "/api/v1/annotations/header-required",
        detail:
            "Нужно принять секрет только из HTTP-заголовка и отклонить запрос без него. " +
            "Режим explicit убирает token из JSON body; token.required включает валидацию на server и required в swagger; " +
            "client-ts принимает token аргументом метода.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/header-required\n" +
            "// @tg http-headers=token|X-Auth-Token|explicit\n" +
            "// @tg token.required\n" +
            "HeaderRequired(ctx context.Context, token string) (ok bool, err error)",
        clientCall: "await client.matrixHTTP().headerRequired(\"demo-token\")",
        run: async ({endpoint}) => {
            const ok = await makeClient(endpoint).matrixHTTP().headerRequired("demo-token");
            expect(ok === true, `expected true, got ${ok}`);
            return ok;
        },
    },
    {
        id: "matrix.cookieRequired",
        contractId: "Matrix",
        title: "Required explicit cookie",
        method: "GET",
        path: "/api/v1/annotations/cookie-required",
        detail:
            "Сессию нужно читать только из cookie, без дублирования в body. " +
            "В браузере Cookie-header вручную не задать — playground выставляет document.cookie (same-origin), " +
            "а typed client всё равно вызывает cookieRequired(session).",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/cookie-required\n" +
            "// @tg http-cookies=session|SessionId|explicit\n" +
            "// @tg session.required\n" +
            "CookieRequired(ctx context.Context, session string) (ok bool, err error)",
        clientCall: "await client.matrixHTTP().cookieRequired(\"sess-1\")",
        run: async ({endpoint}) => {
            return withCookie("SessionId", "sess-1", async () => {
                const ok = await makeClient(endpoint).matrixHTTP().cookieRequired("sess-1");
                expect(ok === true, `expected true, got ${ok}`);
                return ok;
            });
        },
    },
    {
        id: "matrix.queryOptional",
        contractId: "Matrix",
        title: "Optional query parameter",
        method: "GET",
        path: "/api/v1/annotations/query-optional",
        detail:
            "Фильтр в query необязателен: указатель *string позволяет не передавать параметр. " +
            "server/client-ts/swagger согласованно трактуют отсутствие значения как nil/omit.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/query-optional\n" +
            "// @tg http-args=filter|filter\n" +
            "QueryOptional(ctx context.Context, filter *string) (value string, err error)",
        clientCall: "await client.matrixHTTP().queryOptional()",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).matrixHTTP().queryOptional();
            expect(typeof value === "string", "expected string");
            return value;
        },
    },
    {
        id: "matrix.queryRequired",
        contractId: "Matrix",
        title: "Required query parameter",
        method: "GET",
        path: "/api/v1/annotations/query-required",
        detail:
            "Параметр q обязателен: value type + q.required. " +
            "Без query server отвечает ошибкой валидации, swagger помечает параметр как required.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/query-required\n" +
            "// @tg http-args=q|q\n" +
            "// @tg q.required\n" +
            "QueryRequired(ctx context.Context, q string) (value string, err error)",
        clientCall: "await client.matrixHTTP().queryRequired(\"hello\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).matrixHTTP().queryRequired("hello");
            expect(value.includes("hello") || value.length > 0, `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "matrix.formBody",
        contractId: "Matrix",
        title: "Form-urlencoded body",
        method: "POST",
        path: "/api/v1/annotations/form",
        detail:
            "Нужен классический HTML-form POST, а не JSON. " +
            "requestContentType переключает codec; form:-теги переименовывают поля wire (displayName / note).",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/annotations/form\n" +
            "// @tg requestContentType=application/x-www-form-urlencoded\n" +
            "// @tg name.tags=form:displayName\n" +
            "// @tg optionalNote.tags=form:note\n" +
            "FormBody(ctx context.Context, name string, optionalNote *string) (displayName string, err error)",
        clientCall: "await client.matrixHTTP().formBody(\"Ada\", \"note\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).matrixHTTP().formBody("Ada", "note");
            expect(value.includes("Ada") || value.length > 0, `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "matrix.postAnnotated",
        contractId: "Matrix",
        title: "Annotated DTO body",
        method: "POST",
        path: "/api/v1/annotations/dto",
        detail:
            "Проверяем JSON body со сложным DTO: field tags, omitempty, скрытые поля. " +
            "Один и тот же dto.Annotated должен одинаково сериализоваться в server, client-ts и swagger.",
        contract:
            "// @tg http-method=POST\n" +
            "// @tg http-path=/annotations/dto\n" +
            "PostAnnotated(ctx context.Context, body dto.Annotated) (result dto.Annotated, err error)",
        clientCall: "await client.matrixHTTP().postAnnotated({...})",
        run: async ({endpoint}) => {
            const body = sampleAnnotated();
            const result = await makeClient(endpoint).matrixHTTP().postAnnotated(body);
            expect(result.id === body.id && result.name === body.name, "annotated mismatch");
            return result;
        },
    },
    {
        id: "matrix.inlineStructResult",
        contractId: "Matrix",
        title: "Inline struct response",
        method: "GET",
        path: "/api/v1/annotations/inline-struct",
        detail:
            "Ответ не должен оборачиваться в лишнее поле result: json:inline разворачивает структуру на верхний уровень JSON. " +
            "client-ts читает поля напрямую.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/inline-struct\n" +
            "// @tg result.tags=json:inline\n" +
            "InlineStructResult(ctx context.Context) (result dto.AnnotatedInline, err error)",
        clientCall: "await client.matrixHTTP().inlineStructResult()",
        run: async ({endpoint}) => {
            const result = await makeClient(endpoint).matrixHTTP().inlineStructResult();
            expect(!!result, "empty inline result");
            return result;
        },
    },
    {
        id: "matrix.deprecatedOp",
        contractId: "Matrix",
        title: "Deprecated operation",
        method: "GET",
        path: "/api/v1/annotations/deprecated",
        detail:
            "Метод ещё работает, но его не стоит рекомендовать. " +
            "`@tg deprecated` помечает операцию в swagger и документации генераторов.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/deprecated\n" +
            "// @tg deprecated\n" +
            "DeprecatedOp(ctx context.Context) (err error)",
        clientCall: "await client.matrixHTTP().deprecatedOp()",
        run: async ({endpoint}) => {
            await makeClient(endpoint).matrixHTTP().deprecatedOp();
            return null;
        },
    },
    {
        id: "matrix.argDesc",
        contractId: "Matrix",
        title: "Argument description",
        method: "GET",
        path: "/api/v1/annotations/arg-desc",
        detail:
            "Нужно описать аргумент для swagger без отдельной схемы. " +
            "Dot-notation token.desc / token.required попадает в OpenAPI parameter docs и валидацию.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/arg-desc\n" +
            "// @tg http-headers=token|X-Token|explicit\n" +
            "// @tg token.desc=`Bearer token from dot notation`\n" +
            "// @tg token.required\n" +
            "ArgDesc(ctx context.Context, token string) (message string, err error)",
        clientCall: "await client.matrixHTTP().argDesc(\"abc\")",
        run: async ({endpoint}) => {
            const message = await makeClient(endpoint).matrixHTTP().argDesc("abc");
            expect(typeof message === "string", "expected message");
            return message;
        },
    },
    {
        id: "matrix.methodSwaggerTags",
        contractId: "Matrix",
        title: "Method-level swagger tags",
        method: "GET",
        path: "/api/v1/annotations/method-tags",
        detail:
            "Один метод нужно вынести в отдельную группу OpenAPI, не меняя теги всего интерфейса. " +
            "swaggerTags на методе перекрывает интерфейсные.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/method-tags\n" +
            "// @tg swaggerTags=AnnotationsOverride\n" +
            "MethodSwaggerTags(ctx context.Context) (tag string, err error)",
        clientCall: "await client.matrixHTTP().methodSwaggerTags()",
        run: async ({endpoint}) => {
            const tag = await makeClient(endpoint).matrixHTTP().methodSwaggerTags();
            expect(tag === "AnnotationsOverride", `unexpected ${tag}`);
            return tag;
        },
    },
    {
        id: "matrix.inlineStatus",
        contractId: "Matrix",
        title: "HTTP inline single result",
        method: "GET",
        path: "/api/v1/annotations/inline-status",
        detail:
            "Единственный скалярный результат не должен уезжать в объект-обёртку. " +
            "enableInlineSingle отдаёт строку status как тело JSON-строки/скаляр.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/inline-status\n" +
            "// @tg enableInlineSingle\n" +
            "InlineStatus(ctx context.Context) (status string, err error)",
        clientCall: "await client.matrixHTTP().inlineStatus()",
        run: async ({endpoint}) => {
            const status = await makeClient(endpoint).matrixHTTP().inlineStatus();
            expect(typeof status === "string" && status.length > 0, `unexpected ${status}`);
            return status;
        },
    },
    {
        id: "matrix.resultHeader",
        contractId: "Matrix",
        title: "Result mapped to response header",
        method: "GET",
        path: "/api/v1/annotations/result-header",
        detail:
            "Корреляционный id удобнее отдать в response header, а не в JSON. " +
            "http-headers на результате: server пишет X-Correlation-Id, client-ts читает его обратно в возвращаемое значение.",
        contract:
            "// @tg http-method=GET\n" +
            "// @tg http-path=/annotations/result-header\n" +
            "// @tg http-headers=correlationId|X-Correlation-Id\n" +
            "ResultHeader(ctx context.Context) (correlationId string, err error)",
        clientCall: "await client.matrixHTTP().resultHeader()",
        run: async ({endpoint}) => {
            const id = await makeClient(endpoint).matrixHTTP().resultHeader();
            expect(typeof id === "string" && id.length > 0, `unexpected ${id}`);
            return id;
        },
    },
    {
        id: "matrix.formRoundTrip",
        contractId: "Matrix",
        title: "Form-urlencoded request and response",
        method: "POST",
        path: "/api/v1/annotations/form-roundtrip",
        detail:
            "И request, и response — application/x-www-form-urlencoded. " +
            "client-ts кодирует URLSearchParams и парсит ответ через parseFormValue.",
        contract:
            "// @tg requestContentType=application/x-www-form-urlencoded\n" +
            "// @tg responseContentType=application/x-www-form-urlencoded\n" +
            "FormRoundTrip(ctx context.Context, name string, note *string) (displayName string, err error)",
        clientCall: "await client.matrixHTTP().formRoundTrip(\"Ada\", \"note\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).matrixHTTP().formRoundTrip("Ada", "note");
            expect(value.includes("Ada"), `unexpected ${value}`);
            return value;
        },
    },
    {
        id: "matrix.resultIDsHeader",
        contractId: "Matrix",
        title: "CSV ids in response header",
        method: "GET",
        path: "/api/v1/annotations/result-ids-header",
        detail:
            "Список id отдаётся в X-Item-Ids как CSV. " +
            "client-ts вызывает parseCSVFormValue(..., \"number\") и возвращает number[].",
        contract:
            "// @tg http-headers=ids|X-Item-Ids\n" +
            "ResultIDsHeader(ctx context.Context) (ids []int64, err error)",
        clientCall: "await client.matrixHTTP().resultIDsHeader()",
        run: async ({endpoint}) => {
            const ids = await makeClient(endpoint).matrixHTTP().resultIDsHeader();
            expect(Array.isArray(ids) && ids?.length === 3 && ids[0] === 4 && ids[2] === 18, `ids=${JSON.stringify(ids)}`);
            return ids;
        },
    },
    {
        id: "matrix.parseHeader",
        contractId: "Matrix",
        title: "Strict Parse typed header",
        method: "GET",
        path: "/api/v1/annotations/parse-header",
        detail:
            "Доменный token.Code с Parse(string): невалидное/пустое значение на server даёт ошибку, а не zero-value. " +
            "В TS тип — branded string alias.",
        contract:
            "// @tg http-headers=code|X-Parse-Code|explicit\n" +
            "ParseHeader(ctx context.Context, code token.Code) (value string, err error)",
        clientCall: "await client.matrixHTTP().parseHeader(\"c-1\")",
        run: async ({endpoint}) => {
            const value = await makeClient(endpoint).matrixHTTP().parseHeader("c-1");
            expect(value === "c-1", `unexpected ${value}`);
            return value;
        },
    },
];
