# tgp-full - демонстрация возможностей tgp-go

Готовый к запуску пример всего, что генерируют плагины [tgp-go](https://github.com/seniorGolang/tgp-go): HTTP/JSON-RPC сервер, OpenAPI-спецификация, Go- и TypeScript-клиенты, Kafka pub/sub — из одного набора контрактов.

## Что демонстрируется

| Плагин         | Где смотреть                                        |
| -------------- | --------------------------------------------------- |
| `server`       | `internal/transport/`                               |
| `client-go`    | `pkg/client/`, [документация](pkg/client/readme.md), пример `cmd/client` |
| `client-ts`    | `web/`, [документация](web/readme.md), playground `webui/` |
| `swagger`      | `api/` (`json` + `yaml`)                            |
| `astg`         | `contracts/`, `docs/api.md` (`file:` refs)          |
| `kafka-pub-go` | `internal/publisher/`                               |
| `kafka-sub-go` | `internal/subscriber/`                              |

## Матрица сценариев

### Matrix (annotations)

| Вызов | Сценарий |
| ----- | -------- |
| `GET /api/v1/annotations/header-required` | explicit header, `token.required` |
| `GET /api/v1/annotations/cookie-required` | explicit cookie, `session.required` |
| `GET /api/v1/annotations/query-optional` | необязательный query (`*string`) |
| `GET /api/v1/annotations/query-required` | обязательный query |
| `POST /api/v1/annotations/form` | form-urlencoded request, `form:` теги |
| `POST /api/v1/annotations/form-roundtrip` | form request **и** response |
| `POST /api/v1/annotations/dto` | JSON body с `dto.Annotated` |
| `GET /api/v1/annotations/inline-struct` | `json:inline` |
| `GET /api/v1/annotations/deprecated` | `deprecated` в OpenAPI |
| `GET /api/v1/annotations/arg-desc` | `token.desc` |
| `GET /api/v1/annotations/method-tags` | method `swaggerTags` |
| `GET /api/v1/annotations/inline-status` | `enableInlineSingle` |
| `GET /api/v1/annotations/result-header` | результат → response header |
| `GET /api/v1/annotations/result-ids-header` | CSV `[]int64` → `X-Item-Ids` (`parseCSVFormValue`) |
| `GET /api/v1/annotations/parse-header` | строгий `token.Parse` для typed header |
| `file:docs/api.md#Matrix` | длинный `desc` через file-ref |

### REST

| Вызов | Сценарий |
| ----- | -------- |
| `GET /api/v1/item/:id` | path |
| `GET /api/v1/REST/getByQuery` | query (без `http-path` → `/REST/…`) |
| `POST /api/v1/item` | JSON body |
| `PUT` / `PATCH` / `DELETE` / `OPTIONS` | методы HTTP |
| `GET /api/v1/with-header` / `with-cookie` | explicit header/cookie |
| `POST /api/v1/stream/upload` | один `io.Reader` |
| `GET /api/v1/stream/download` | один `io.ReadCloser` |
| `POST /api/v1/stream/pipe` | request → response stream |
| `POST /api/v1/upload` / `upload-multi` | multipart (+ `http-part-*`) |
| `GET /api/v1/download-multi` | multipart ответ |
| `POST /api/v1/created` | `http-success=201` |
| `GET /api/v1/error` | маппинг ошибок |
| `POST /api/v1/xml/echo` | XML request/response |

### RPC

| Вызов | Сценарий |
| ----- | -------- |
| `rpc.do` / `echo` / `add` | params |
| `rpc.inlinesingle` | `enableInlineSingle` |
| `rpc.returnserror` | JSON-RPC error |
| `rpc.echoannotated` | DTO |
| `rpc.secretgreeting` | `log-skip` |
| `client.batch([...])` | JSON-RPC batch (playground + `cmd/client`) |

### Hybrid / Modes / Overrides / Shapes / Enums / Live

См. playground и контракты `contracts/*.go`. Modes покрывает **headers / cookies / args** × **body / explicit / implicit**.

### Kafka

| Контракт / метод | Сценарий |
| ---------------- | -------- |
| `OrderEvents.OrderCreated` | key + header + message, `@tg log metrics trace` |
| `OrderEvents.OrderBulk` / `OrderEmpty` | `...T` / `[]T` |
| `OrderEvents.OrderMetric` / `OrderLeader` / `OrderAllAcks` | `noAck` / `leaderAck` / **`allISRAcks`** |
| `PlainEvents` / `HeaderDupEvents` | heuristic message; duplicate headers |
| `BytesEvents` / `PackEvents` / `CborEvents` / `YamlEvents` / `XmlEvents` | codecs `bytes` / `msgpack` / `cbor` / `yaml` / `xml` |
| `ProtoEvents` | custom `Codec("proto", …)` |
| `FormPlain` / `FormMeta` / `FormSlice` / `FormBatch` | формы subscriber handler |

Publisher/subscriber поднимаются раздельно через `KAFKA_PUB_*` / `KAFKA_SUB_*`. Trace для Kafka: `publisher.Trace` / `subscriber.Trace` (noop или OTEL provider).

## Запуск

```bash
go run ./cmd/server

# с Kafka:
KAFKA_PUB_BROKERS=127.0.0.1:9092 KAFKA_SUB_BROKERS=127.0.0.1:9092 go run ./cmd/server

# с OTLP trace (HTTP/JSON-RPC `@tg trace`):
OTEL_EXPORTER_OTLP_ENDPOINT=localhost:4317 go run ./cmd/server
```

Lifecycle как у `tg init go`: `signal.NotifyContext` (SIGINT/SIGTERM), `srv.ShutdownWithTimeout` (`SHUTDOWN_TIMEOUT`, default `10s`).

| Сервис | Адрес |
| ------ | ----- |
| API | http://localhost:9000 |
| Playground | http://localhost:9000/playground |
| Prometheus | http://localhost:9090 |
| Liveness / Readiness | :9091 / :9092 |

Пример Go-клиента (сервер должен быть запущен):

```bash
go run ./cmd/client
# DEMO_ENDPOINT=http://127.0.0.1:9000 go run ./cmd/client
```

Пересборка playground после правок `webui/` или `web/`:

```bash
npm run build:webui
```

## OpenAPI

| Файл | `--contracts` |
| ---- | ------------- |
| `api/swagger.json` / `api/swagger.yaml` | все |
| `api/swagger-rest.json` | `Matrix,REST,Modes,Overrides` |
| `api/swagger-rpc.json` | `RPC,Hybrid,Shapes,Enums` |
| `api/swagger-stream.json` | `Live,LiveMapping` |

Security schemes: `http:bearer:JWT`, `apiKey:header:X-Api-Key`, `oauth2:tokenExchange`, `oauth2:clientCredentials:jwt-bearer`.
URL Authorization Server / token endpoint — только runtime (`AUTH_*` / `CLIENT_*`), не в `@tg security`.

```bash
# server (opt-in JWT verify via RFC 8414)
AUTH_AUTHORIZATION_SERVER=https://id.example.com \
AUTH_AUDIENCE=demo-api \
AUTH_RESOURCE=http://127.0.0.1:9000 \
  go run ./cmd/server

# client app2app (opt-in jwt-bearer → token exchange)
CLIENT_TOKEN_URL=https://auth.example.com/oauth2/token \
CLIENT_ASSERTION_SUB=demo-client \
CLIENT_ASSERTION_KID=demo-key \
CLIENT_ASSERTION_KEY="$(cat client.pem)" \
  go run ./cmd/client
```

```bash
tg swagger --serve :8080
tg swagger --contracts Matrix,REST,Modes,Overrides --serve :8081
```

## Регенерация

```bash
go generate ./contracts/...
```

Команды заданы в `contracts/tg.go`. Сгенерированный код не править — только перегенерировать.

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
