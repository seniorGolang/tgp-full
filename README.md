# tgp-full - демонстрация возможностей tgp-go

Готовый к запуску пример всего, что генерируют плагины [tgp-go](https://github.com/seniorGolang/tgp-go): HTTP/JSON-RPC сервер, OpenAPI-спецификация, Go- и TypeScript-клиенты, Kafka pub/sub - из одного набора контрактов.

## Что демонстрируется

| Плагин         | Где смотреть                                        |
| -------------- | --------------------------------------------------- |
| `server`       | `internal/transport/`                               |
| `client-go`    | `pkg/client/`, [документация](pkg/client/readme.md) |
| `client-ts`    | `web/`, [документация](web/readme.md)               |
| `swagger`      | `api/`                                              |
| `astg`         | `contracts/`                                        |
| `kafka-pub-go` | `internal/publisher/`                               |
| `kafka-sub-go` | `internal/subscriber/`                              |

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

### Enums

| Вызов                         | Сценарий                                                                 |
| ----------------------------- | ------------------------------------------------------------------------ |
| `enums.echopayload` / `POST /api/v1/enums/payload` | typed `Role`/`Priority`, `*Role`, `[]Role` в DTO → OpenAPI `$ref` + client const/union |
| `enums.echorole` / `POST /api/v1/enums/role`       | arg/result именованного string enum                                      |
| `enums.echobare` / `POST /api/v1/enums/bare`       | голый `string` + `kind.enums=` (annotation path)                         |
| `POST /api/v1/annotations/dto` (`status`)          | contrast: поле `string` + `@tg enums` в `dto.Annotated`                  |

Typed enum: `type Role string` + typed `const`; unexported `roleHidden` входит в OpenAPI `enum`, но не в exported const Go-клиента.

### Live

| Вызов | Сценарий |
| ----- | -------- |
| `WS /api/v1/ws/live` → `live.subscribe` | server-stream + explicit header + final `count` |
| `POST /api/v1/sse/live/subscribe` | тот же server-stream по SSE |
| `WS …` → `live.ingest` | client-stream + multi final result |
| `WS …` → `live.chat` | bidi-stream |

### LiveMapping

| Вызов | Сценарий |
| ----- | -------- |
| `WS /api/v1/ws/live-mapping/:room` | path-параметр на WS upgrade |
| `…/header` (WS/SSE) | header `explicit` |
| `…/header-body` | header `body` |
| `…/header-implicit` | header `implicit` |
| `…/cookie` | cookie `explicit` |
| `…/cookie-body` | cookie `body` |
| `…/cookie-implicit` | cookie `implicit` |
| `…/query` | query `explicit` |
| `…/query-body` | query `body` |
| `…/query-implicit` | query `implicit` |

### Kafka

Контракт: `contracts/kafka.go`. Генерация: `internal/publisher`, `internal/subscriber`. Stubs: `internal/services/kafka/`.

| Контракт / метод | Сценарий |
| ---------------- | -------- |
| `OrderEvents.OrderCreated` | key + header + explicit message, `allISRAcks`, `@tg log metrics trace` |
| `OrderEvents.OrderBulk` | пакет `...T` |
| `OrderEvents.OrderEmpty` | пакет `[]T`, пустой срез = no-op |
| `OrderEvents.OrderMetric` | method `kafka-acks=noAck` |
| `OrderEvents.OrderLeader` | method `kafka-acks=leaderAck` |
| `PlainEvents.PublishPlain` | heuristic message, nil key |
| `HeaderDupEvents.PublishHeaders` | дубликаты имён headers |
| `BytesEvents.Publish` | `kafka-codec=bytes` |
| `PackEvents.Publish` | `kafka-codec=msgpack` |
| `ProtoEvents.PublishProto` | custom codec + `Codec("proto", …)` |
| `FormPlain` / `FormMeta` / `FormSlice` / `FormBatch` | формы handler: plain / Meta / Slice / Batch |

Publisher и subscriber поднимаются раздельно:

| Env | Назначение |
| --- | --- |
| `KAFKA_PUB_BROKERS` | brokers publisher (пусто — publisher не стартует) |
| `KAFKA_PUB_USER` / `KAFKA_PUB_PASSWORD` / `KAFKA_PUB_SASL` | SASL publisher (`PLAIN`, `SCRAM-SHA-256`, `SCRAM-SHA-512`) |
| `KAFKA_PUB_TLS` / `KAFKA_PUB_TLS_INSECURE` | TLS publisher |
| `KAFKA_SUB_BROKERS` | brokers subscriber (пусто — subscriber не стартует) |
| `KAFKA_SUB_GROUP` | consumer group (по умолчанию `tgp-full-demo`) |
| `KAFKA_SUB_USER` / `KAFKA_SUB_PASSWORD` / `KAFKA_SUB_SASL` | SASL subscriber |
| `KAFKA_SUB_TLS` / `KAFKA_SUB_TLS_INSECURE` | TLS subscriber |

## Запуск

```bash
go run ./cmd/server

# с Kafka (pub + sub):
KAFKA_PUB_BROKERS=127.0.0.1:9092 KAFKA_SUB_BROKERS=127.0.0.1:9092 go run ./cmd/server
```

| Сервис     | Адрес                           |
| ---------- | ------------------------------- |
| API        | http://localhost:9000           |
| Playground | http://localhost:9000/playground |
| Prometheus | http://localhost:9090           |
| Liveness   | http://localhost:9091/liveness  |
| Readiness  | http://localhost:9092/readiness |

HTTP playground (`webui`) — автономная страница на сгенерированном TypeScript-клиенте: все контракты кроме Kafka (Matrix, REST, Modes, Overrides, Hybrid, Shapes, RPC, Live, LiveMapping). Боковое меню — контракты; main — методы; Run / Run contract / Run all. Тема light|dark (старт от system). Ассеты локальные (embed), без CDN.

Пересборка UI после правок в `webui/`:

```bash
npm run build:webui
```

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
| `api/swagger-stream.json` | `Live,LiveMapping` |

Генерация в `contracts/tg.go`:

```go
//go:generate tg swagger --out api/swagger.json
//go:generate tg swagger --out api/swagger-http.json --contracts Annotations,Http,Modes,Overrides
//go:generate tg swagger --out api/swagger-rpc.json --contracts Rpc,Hybrid,Shapes
//go:generate tg swagger --out api/swagger-stream.json --contracts Live,LiveMapping
//go:generate tg kafka pub go --out internal/publisher
//go:generate tg kafka sub go --out internal/subscriber
```

Локальный Swagger UI из корня репозитория:

```bash
# все контракты
tg swagger --serve :8080

# только REST
tg swagger --contracts Annotations,Http,Modes,Overrides --serve :8081

# JSON-RPC и гибридные контракты
tg swagger --contracts Rpc,Hybrid,Shapes --serve :8082

# WebSocket / SSE stream
tg swagger --contracts Live,LiveMapping --serve :8083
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
tg plugin doc kafka-pub-go
tg plugin doc kafka-sub-go
```
