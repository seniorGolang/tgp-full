# tgp-full - демонстрация возможностей tgp-go

Готовый к запуску пример всего, что генерируют плагины [tgp-go](https://github.com/seniorGolang/tgp-go): HTTP/JSON-RPC сервер, OpenAPI-спецификация, Go- и TypeScript-клиенты - из одного набора контрактов.

## Что демонстрируется

| Плагин      | Где смотреть                                        |
| ----------- | --------------------------------------------------- |
| `server`    | `internal/transport/`                               |
| `client-go` | `pkg/client/`, [документация](pkg/client/readme.md) |
| `client-ts` | `web/`, [документация](web/readme.md)               |
| `swagger`   | `api/`                                              |
| `astg`      | `contracts/`                                        |

## Матрица сценариев

### Annotations

| Вызов                                     | Сценарий                                          |
| ----------------------------------------- | ------------------------------------------------- |
| `GET /api/v1/annotations/header-required` | explicit header, `token.required`                 |
| `GET /api/v1/annotations/cookie-required` | explicit cookie, `session.required`               |
| `GET /api/v1/annotations/query-optional`  | необязательный query (`*string`)                  |
| `GET /api/v1/annotations/query-required`  | обязательный query                                |
| `POST /api/v1/annotations/form`           | `application/x-www-form-urlencoded`, `form:` теги |
| `POST /api/v1/annotations/dto`            | JSON body с `dto.Annotated`                       |
| `GET /api/v1/annotations/inline-struct`   | `json:inline` для результата-структуры            |
| `GET /api/v1/annotations/deprecated`      | `deprecated` в OpenAPI                            |
| `GET /api/v1/annotations/arg-desc`        | `token.desc`, dot-notation на аргументе           |
| `GET /api/v1/annotations/method-tags`     | `swaggerTags` на уровне метода                    |
| `GET /api/v1/annotations/inline-status`   | `enableInlineSingle` для HTTP                     |
| `GET /api/v1/annotations/result-header`   | результат в response header                       |

### Http

| Вызов                          | Сценарий                       |
| ------------------------------ | ------------------------------ |
| `GET /api/v1/item/:id`         | path-параметр                  |
| `GET /api/v1/http/getByQuery`  | query-параметр                 |
| `POST /api/v1/item`            | JSON body                      |
| `PUT /api/v1/item/:id`         | PUT path + body                |
| `PATCH /api/v1/http/patch`     | PATCH query + body             |
| `DELETE /api/v1/item/:id`      | DELETE                         |
| `OPTIONS /api/v1/item/options` | OPTIONS                        |
| `GET /api/v1/with-header`      | header explicit                |
| `GET /api/v1/with-cookie`      | cookie explicit                |
| `POST /api/v1/stream/upload`   | upload: один `io.Reader`       |
| `GET /api/v1/stream/download`  | download: один `io.ReadCloser` |
| `POST /api/v1/stream/pipe`     | request body → response body   |
| `POST /api/v1/upload`          | multipart, одна часть          |
| `POST /api/v1/upload-multi`    | multipart, несколько частей    |
| `GET /api/v1/download-multi`   | multipart ответ                |
| `POST /api/v1/created`         | `http-success=201`             |
| `GET /api/v1/error`            | маппинг ошибок HTTP            |
| `POST /api/v1/xml/echo`        | XML request/response           |

### RPC

| Вызов                | Сценарий             |
| -------------------- | -------------------- |
| `rpc.do`             | метод без параметров |
| `rpc.echo`           | один параметр        |
| `rpc.add`            | несколько параметров |
| `rpc.inlinesingle`   | `enableInlineSingle` |
| `rpc.returnserror`   | JSON-RPC error       |
| `rpc.echoannotated`  | DTO в params/result  |
| `rpc.secretgreeting` | `log-skip`           |
| `POST /api/v1/rpc`   | batch                |

### Hybrid

| Вызов                     | Сценарий                  |
| ------------------------- | ------------------------- |
| `hybrid.rpcping`          | JSON-RPC без HTTP-метода  |
| `GET /api/v1/hybrid/echo` | HTTP на том же интерфейсе |

### Modes

| Вызов                               | Сценарий                            |
| ----------------------------------- | ----------------------------------- |
| `POST /api/v1/modes/body-header`    | header, режим `body` (по умолчанию) |
| `GET /api/v1/modes/implicit-header` | header, режим `implicit`            |
| `GET /api/v1/modes/explicit-cookie` | cookie, режим `explicit`            |
| `POST /api/v1/modes/body-cookie`    | cookie, режим `body`                |

### Overrides

| Вызов                        | Сценарий                                   |
| ---------------------------- | ------------------------------------------ |
| `GET /api/v1/overrides/ping` | `handler=` - кастомный Fiber handler       |
| `GET /api/v1/overrides/echo` | `http-response=` - кастомная запись ответа |

### Shapes

| Вызов                        | Сценарий                                      |
| ---------------------------- | --------------------------------------------- |
| `shapes.echoentity`          | JSON-RPC, struct с алиасами полей             |
| `shapes.parsefilter`         | алиас `dto.AttrFilter` → `filters.AttrFilter` |
| `shapes.parsefilterdirect`   | внешний тип в аргументе                       |
| `POST /api/v1/shapes/entity` | HTTP body с `dto.Entity`                      |

## Запуск

```bash
go run ./cmd/server
```

| Сервис     | Адрес                           |
| ---------- | ------------------------------- |
| API        | http://localhost:9000           |
| Prometheus | http://localhost:9090           |
| Liveness   | http://localhost:9091/liveness  |
| Readiness  | http://localhost:9092/readiness |

HTTP:

```bash
curl -s http://localhost:9000/api/v1/item/demo-id
```

JSON-RPC (`rpc.echo`):

```bash
curl -s http://localhost:9000/api/v1/rpc \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":"1","method":"rpc.echo","params":{"msg":"hello"}}'
```

## OpenAPI

Флаг `--contracts` у плагина `swagger` - несколько спек из одних контрактов:

| Файл | `--contracts` |
| ---- | ------------- |
| `api/swagger.json` | все |
| `api/swagger-http.json` | `Annotations,Http,Modes,Overrides` |
| `api/swagger-rpc.json` | `Rpc,Hybrid,Shapes` |

Генерация в `contracts/tg.go`:

```go
//go:generate tg swagger --out api/swagger.json
//go:generate tg swagger --out api/swagger-http.json --contracts Annotations,Http,Modes,Overrides
//go:generate tg swagger --out api/swagger-rpc.json --contracts Rpc,Hybrid,Shapes
```

Локальный Swagger UI из корня репозитория:

```bash
# все контракты
tg swagger --serve :8080

# только REST
tg swagger --contracts Annotations,Http,Modes,Overrides --serve :8081

# JSON-RPC и гибридные контракты
tg swagger --contracts Rpc,Hybrid,Shapes --serve :8082
```

## Регенерация

Источник: [tgp-go/tests/server](https://github.com/seniorGolang/tgp-go/tree/main/tests/server)

```bash
go generate ./contracts/...
```

## Документация плагинов

```bash
tg plugin doc astg
tg plugin doc server
tg plugin doc client-go
tg plugin doc client-ts
tg plugin doc swagger
```
