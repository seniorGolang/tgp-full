# API Документация
Автоматически сгенерированная документация API для Go клиента.
## Оглавление
- [Описание клиента](#описание-клиента)
  
**Контракты:**
  
- [BytesEvents](#contract-bytesevents)
  
- [CborEvents](#contract-cborevents)
  
- [DemoMCP](#contract-demomcp)
  
- [Enums](#contract-enums)
  
  - [POST /api/v1/enums/payload](#contract-enums-post-api-v1-enums-payload)
  
  - [POST /api/v1/enums/role](#contract-enums-post-api-v1-enums-role)
  
  - [POST /api/v1/enums/bare](#contract-enums-post-api-v1-enums-bare)
  
- [FormBatch](#contract-formbatch)
  
- [FormMeta](#contract-formmeta)
  
- [FormPlain](#contract-formplain)
  
- [FormSlice](#contract-formslice)
  
- [HeaderDupEvents](#contract-headerdupevents)
  
- [Hybrid](#contract-hybrid)
  
  - [RpcPing](#contract-hybrid-rpcping)
  
  - [GET /api/v1/hybrid/echo](#contract-hybrid-get-api-v1-hybrid-echo)
  
- [Live](#contract-live)
  
- [LiveMapping](#contract-livemapping)
  
- [Matrix](#contract-matrix)
  
  - [GET /api/v1/annotations/header-required](#contract-matrix-get-api-v1-annotations-header-required)
  
  - [GET /api/v1/annotations/cookie-required](#contract-matrix-get-api-v1-annotations-cookie-required)
  
  - [GET /api/v1/annotations/query-optional](#contract-matrix-get-api-v1-annotations-query-optional)
  
  - [GET /api/v1/annotations/query-required](#contract-matrix-get-api-v1-annotations-query-required)
  
  - [POST /api/v1/annotations/form](#contract-matrix-post-api-v1-annotations-form)
  
  - [POST /api/v1/annotations/form-roundtrip](#contract-matrix-post-api-v1-annotations-form-roundtrip)
  
  - [POST /api/v1/annotations/dto](#contract-matrix-post-api-v1-annotations-dto)
  
  - [GET /api/v1/annotations/inline-struct](#contract-matrix-get-api-v1-annotations-inline-struct)
  
  - [GET /api/v1/annotations/deprecated](#contract-matrix-get-api-v1-annotations-deprecated)
  
  - [GET /api/v1/annotations/arg-desc](#contract-matrix-get-api-v1-annotations-arg-desc)
  
  - [GET /api/v1/annotations/method-tags](#contract-matrix-get-api-v1-annotations-method-tags)
  
  - [GET /api/v1/annotations/inline-status](#contract-matrix-get-api-v1-annotations-inline-status)
  
  - [GET /api/v1/annotations/result-header](#contract-matrix-get-api-v1-annotations-result-header)
  
  - [GET /api/v1/annotations/result-ids-header](#contract-matrix-get-api-v1-annotations-result-ids-header)
  
  - [GET /api/v1/annotations/parse-header](#contract-matrix-get-api-v1-annotations-parse-header)
  
- [Modes](#contract-modes)
  
  - [POST /api/v1/modes/body-header](#contract-modes-post-api-v1-modes-body-header)
  
  - [GET /api/v1/modes/explicit-header](#contract-modes-get-api-v1-modes-explicit-header)
  
  - [GET /api/v1/modes/implicit-header](#contract-modes-get-api-v1-modes-implicit-header)
  
  - [GET /api/v1/modes/explicit-cookie](#contract-modes-get-api-v1-modes-explicit-cookie)
  
  - [GET /api/v1/modes/implicit-cookie](#contract-modes-get-api-v1-modes-implicit-cookie)
  
  - [POST /api/v1/modes/body-cookie](#contract-modes-post-api-v1-modes-body-cookie)
  
  - [GET /api/v1/modes/explicit-query](#contract-modes-get-api-v1-modes-explicit-query)
  
  - [GET /api/v1/modes/implicit-query](#contract-modes-get-api-v1-modes-implicit-query)
  
  - [POST /api/v1/modes/body-query](#contract-modes-post-api-v1-modes-body-query)
  
  - [GET /api/v1/modes/combined](#contract-modes-get-api-v1-modes-combined)
  
  - [POST /api/v1/modes/combined-body](#contract-modes-post-api-v1-modes-combined-body)
  
- [OrderEvents](#contract-orderevents)
  
- [Overrides](#contract-overrides)
  
  - [GET /api/v1/overrides/ping](#contract-overrides-get-api-v1-overrides-ping)
  
  - [GET /api/v1/overrides/echo](#contract-overrides-get-api-v1-overrides-echo)
  
- [PackEvents](#contract-packevents)
  
- [PlainEvents](#contract-plainevents)
  
- [ProtoEvents](#contract-protoevents)
  
- [REST](#contract-rest)
  
  - [GET /api/v1/item/:id](#contract-rest-get-api-v1-item-id)
  
  - [GET /api/v1/REST/getByQuery](#contract-rest-get-api-v1-rest-getbyquery)
  
  - [POST /api/v1/item](#contract-rest-post-api-v1-item)
  
  - [PUT /api/v1/item/:id](#contract-rest-put-api-v1-item-id)
  
  - [PATCH /api/v1/REST/patch](#contract-rest-patch-api-v1-rest-patch)
  
  - [DELETE /api/v1/item/:id](#contract-rest-delete-api-v1-item-id)
  
  - [GET /api/v1/with-header](#contract-rest-get-api-v1-with-header)
  
  - [GET /api/v1/with-cookie](#contract-rest-get-api-v1-with-cookie)
  
  - [POST /api/v1/stream/upload](#contract-rest-post-api-v1-stream-upload)
  
  - [GET /api/v1/stream/download](#contract-rest-get-api-v1-stream-download)
  
  - [POST /api/v1/stream/pipe](#contract-rest-post-api-v1-stream-pipe)
  
  - [POST /api/v1/upload](#contract-rest-post-api-v1-upload)
  
  - [POST /api/v1/upload-multi](#contract-rest-post-api-v1-upload-multi)
  
  - [GET /api/v1/download-multi](#contract-rest-get-api-v1-download-multi)
  
  - [POST /api/v1/created](#contract-rest-post-api-v1-created)
  
  - [GET /api/v1/error](#contract-rest-get-api-v1-error)
  
  - [GET /api/v1/error-data](#contract-rest-get-api-v1-error-data)
  
  - [GET /api/v1/query/scalars](#contract-rest-get-api-v1-query-scalars)
  
  - [GET /api/v1/query/slice](#contract-rest-get-api-v1-query-slice)
  
  - [GET /api/v1/item/:id/details](#contract-rest-get-api-v1-item-id-details)
  
  - [OPTIONS /api/v1/item/options](#contract-rest-options-api-v1-item-options)
  
  - [POST /api/v1/xml/echo](#contract-rest-post-api-v1-xml-echo)
  
- [RPC](#contract-rpc)
  
  - [Do](#contract-rpc-do)
  
  - [Echo](#contract-rpc-echo)
  
  - [Add](#contract-rpc-add)
  
  - [InlineSingle](#contract-rpc-inlinesingle)
  
  - [ReturnsError](#contract-rpc-returnserror)
  
  - [EchoAnnotated](#contract-rpc-echoannotated)
  
  - [EchoComposite](#contract-rpc-echocomposite)
  
  - [ReturnsErrorWithData](#contract-rpc-returnserrorwithdata)
  
  - [ReturnsInternal](#contract-rpc-returnsinternal)
  
  - [SecretGreeting](#contract-rpc-secretgreeting)
  
- [Shapes](#contract-shapes)
  
  - [EchoEntity](#contract-shapes-echoentity)
  
  - [ParseFilter](#contract-shapes-parsefilter)
  
  - [ParseFilterDirect](#contract-shapes-parsefilterdirect)
  
  - [POST /api/v1/shapes/entity](#contract-shapes-post-api-v1-shapes-entity)
  
- [XmlEvents](#contract-xmlevents)
  
- [YamlEvents](#contract-yamlevents)
  
  
**Типы данных:**
  
- [Общие типы](#общие-типы)
  
  - [Annotated](#type-annotated)
  
  - [AnnotatedInline](#type-annotatedinline)
  
  - [Composite](#type-composite)
  
  - [ContentBlock](#type-contentblock)
  
  - [Entity](#type-entity)
  
  - [EnumPayload](#type-enumpayload)
  
  - [Event](#type-event)
  
  - [Item](#type-item)
  
  - [PromptMsg](#type-promptmsg)
  
  - [Resource](#type-resource)
  
  - [ServiceStatus](#type-servicestatus)
  
  - [ToolIn](#type-toolin)
  
  - [CompleteArgument](#type-completeargument)
  
  - [CompleteContext](#type-completecontext)
  
  - [Completion](#type-completion)
  
  - [CompletionRef](#type-completionref)
  
  
**Вспомогательные разделы:**
  
- [Batch запросы (JSON-RPC)](#batch-запросы-(json-rpc))
  
- [Обработка ошибок](#обработка-ошибок)
  
- [Логирование](#логирование)
  
- [Метрики](#метрики)
  
---
## Описание клиента
Go клиент для работы с API. Клиент поддерживает JSON-RPC и HTTP методы.
  
Основные возможности:
  
- Поддержка JSON-RPC 2.0
- Поддержка HTTP методов (GET, POST, PUT, DELETE и др.)
- Upload/Download: потоковая передача тела запроса (io.Reader) и ответа (io.ReadCloser)
- Batch запросы для JSON-RPC
- Автоматическая обработка ошибок
- Типизированные методы для всех контрактов
- Поддержка Prometheus метрик
  
**Инициализация клиента:**
  
```go
package main

import (
    "context"
    "log/slog"

    "demo/pkg/client"
)

func main() {
    // Простая инициализация
    client := client.New("http://localhost:9000")
    
    // Использование клиента
    ctx := context.Background()
    enums := client.Enums()
    result, err := enums.EchoPayload(ctx, dto.EnumPayload{})
    if err != nil {
        slog.Error("Request failed",
            slog.String("error", err.Error()),
        )
        return
    }
    slog.Info("Request completed successfully", 
        slog.Group("response",
            slog.Any("result", result),
        ),
    )
}


```
  
**Инициализация с опциями:**
  
```go
package main

import (
    "context"
    "crypto/tls"
    "crypto/x509"
    "log/slog"
    "os"

    "demo/pkg/client"
)

func main() {
    // Загружаем клиентский сертификат и ключ
    cert, err := tls.LoadX509KeyPair("client.crt", "client.key")
    if err != nil {
        slog.Error("Failed to load client certificate", "error", err)
        return
    }
    
    // Загружаем CA сертификат для проверки сервера (опционально)
    caCert, err := os.ReadFile("ca.crt")
    if err != nil {
        slog.Error("Failed to load CA certificate", "error", err)
        return
    }
    caCertPool := x509.NewCertPool()
    if !caCertPool.AppendCertsFromPEM(caCert) {
        slog.Error("Failed to parse CA certificate")
        return
    }
    
    // Настраиваем TLS конфигурацию
    tlsConfig := &tls.Config{
        Certificates: []tls.Certificate{cert},
        RootCAs:      caCertPool,
    }
    
    // Инициализация клиента с опциями
    client := client.New("https://localhost:9000",
        client.ConfigTLS(tlsConfig),
        client.LogRequest(),
        client.LogOnError(),
    )
    
    // Использование клиента
    enums := client.Enums()
    result, err := enums.EchoPayload(context.Background(), dto.EnumPayload{})
    if err != nil {
        slog.Error("Request failed",
            slog.String("error", err.Error()),
        )
        return
    }
    slog.Info("Request completed successfully", 
        slog.Group("response",
            slog.Any("result", result),
        ),
    )
}


```
  
**Инициализация с кастомными заголовками:**
  
```go
package main

import (
    "context"
    "log/slog"

    "demo/pkg/client"
)

func main() {
    // Клиент с кастомными заголовками
    // Определяем типизированные ключи для контекста
    type contextKey string
    const (
        authorizationKey contextKey = "Authorization"
        apiKeyKey        contextKey = "X-Api-Key"
        requestSignKey   contextKey = "X-Request-Sign"
    )
    
    client := client.New("http://localhost:9000",
        client.Headers(
            authorizationKey,
            apiKeyKey,
            requestSignKey,
        ),
    )
    
    // Значения, установленные в контексте, автоматически передаются в HTTP заголовки
    // при вызове методов клиента, используя ключи, указанные в опции Headers
    ctx := context.WithValue(context.Background(), authorizationKey, "Bearer token123")
    ctx = context.WithValue(ctx, apiKeyKey, "api-key-value")
    ctx = context.WithValue(ctx, requestSignKey, "abc123def456")
    
    // Заголовки будут автоматически добавляться ко всем запросам
    enums := client.Enums()
    result, err := enums.EchoPayload(ctx, dto.EnumPayload{})
    if err != nil {
        slog.Error("Request failed",
            slog.String("error", err.Error()),
        )
        return
    }
    slog.Info("Request completed successfully", 
        slog.Group("response",
            slog.Any("result", result),
        ),
    )
}


```
  
**Поддерживаемые опции клиента:**
  
- **`DecodeError`** - Декодер JSON-RPC error из ответа; по умолчанию errorJSONRPC
  
  Сигнатура: `func DecodeError(decoder ErrorDecoder) Option`
  
```go
client := client.New("http://localhost:9000",
    client.DecodeError(func(errData json.RawMessage) error {
        var e mypkg.BusinessError
        if err := json.Unmarshal(errData, &e); err != nil {
            return err
        }
        return e
    }),
)
```
  
- **`DecodeHTTPError`** - Декодер тела HTTP-ошибки (REST); по умолчанию *ResponseError
  
  Сигнатура: `func DecodeHTTPError(decoder HTTPErrorDecoder) Option`
  
```go
client := client.New("http://localhost:9000",
    client.DecodeHTTPError(func(statusCode int, contentType string, body []byte) error {
        var e mypkg.BusinessError
        if err := json.Unmarshal(body, &e); err != nil {
            return err
        }
        return e
    }),
)
```
  
- **`Headers`** - Регистрирует ключи заголовков, значения которых будут браться из контекста при выполнении запросов. Значения заголовков должны быть установлены в контексте через context.WithValue
  
  Сигнатура: `func Headers(headers ...any) Option`
  
```go
client := client.New("http://localhost:9000",
    client.Headers("Authorization", "X-API-Key"),
)

// При вызове методов передавайте контекст с значениями заголовков:
ctx := context.WithValue(context.Background(), "Authorization", "Bearer token123")
ctx = context.WithValue(ctx, "X-API-Key", "api-key-value")
result, err := service.Method(ctx, params...)
```
  
- **`ConfigTLS`** - Настраивает TLS конфигурацию для HTTPS соединений
  
  Сигнатура: `func ConfigTLS(tlsConfig *tls.Config) Option`
  
```go
tlsConfig := &tls.Config{
    InsecureSkipVerify: false,
}
client := demo/pkg/client.New("https://localhost:8443",
    demo/pkg/client.ConfigTLS(tlsConfig),
)
```
  
- **`LogRequest`** - Включает логирование всех HTTP запросов на уровне Debug. Логи выводятся в структурированном формате через slog и содержат метод запроса и команду curl для воспроизведения запроса. Внимание: в логах могут содержаться чувствительные данные, включая заголовки авторизации, токены, пароли и тело запроса. Не используйте эту опцию в production окружении без дополнительной фильтрации чувствительных данных.
  
  Сигнатура: `func LogRequest() Option`
  
```go
client := client.New("http://localhost:9000",
    client.LogRequest(),
)
```
  
- **`LogOnError`** - Включает логирование только при ошибках на уровне Error. Логи выводятся в структурированном формате через slog и содержат метод запроса, команду curl для воспроизведения запроса и информацию об ошибке. Внимание: в логах могут содержаться чувствительные данные, включая заголовки авторизации, токены, пароли и тело запроса. Не используйте эту опцию в production окружении без дополнительной фильтрации чувствительных данных.
  
  Сигнатура: `func LogOnError() Option`
  
```go
client := client.New("http://localhost:9000",
    client.LogOnError(),
)
```
  
- **`ClientHTTP`** - Устанавливает кастомный HTTP клиент
  
  Сигнатура: `func ClientHTTP(client *http.Client) Option`
  
```go
customClient := &http.Client{
    Timeout: 60 * time.Second,
}
client := client.New("http://localhost:9000",
    client.ClientHTTP(customClient),
)
```
  
- **`Transport`** - Устанавливает кастомный HTTP транспорт
  
  Сигнатура: `func Transport(transport http.RoundTripper) Option`
  
```go
transport := &http.Transport{
    MaxIdleConns: 100,
}
client := client.New("http://localhost:9000",
    client.Transport(transport),
)
```
  
- **`BeforeRequest`** - Устанавливает функцию, вызываемую перед каждым запросом. Позволяет модифицировать запрос
  
  Сигнатура: `func BeforeRequest(before func(ctx context.Context, req *http.Request) context.Context) Option`
  
```go
client := client.New("http://localhost:9000",
    client.BeforeRequest(func(ctx context.Context, req *http.Request) context.Context {
        req.Header.Set("X-Custom", "value")
        return ctx
    }),
)
```
  
- **`AfterRequest`** - Устанавливает функцию, вызываемую после каждого запроса. Позволяет обработать ответ
  
  Сигнатура: `func AfterRequest(after func(ctx context.Context, res *http.Response) error) Option`
  
```go
client := client.New("http://localhost:9000",
    client.AfterRequest(func(ctx context.Context, res *http.Response) error {
        // Обработка ответа
        return nil
    }),
)
```
  
- **`LatencyBuckets`** - Задаёт бакеты гистограммы client_requests_latency_seconds (до WithMetrics)
  
  Сигнатура: `func LatencyBuckets(buckets ...float64) (opt Option)`
  
```go
client := client.New("http://localhost:9000",
    client.LatencyBuckets(0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 5, 10),
    client.WithMetrics(),
)
```
  
- **`WithMetrics`** - Включает сбор Prometheus метрик
  
  Сигнатура: `func WithMetrics() (opt Option)`
  
```go
client := client.New("http://localhost:9000",
    client.WithMetrics(),
)
```
  
---
<a id="contract-bytesevents"></a>
  
## BytesEvents
BytesEvents — встроенный kafka-codec=bytes (сырое тело, без JSON).
  
---
<a id="contract-cborevents"></a>
  
## CborEvents
CborEvents — встроенный kafka-codec=cbor.
  
---
<a id="contract-demomcp"></a>
  
## DemoMCP
DemoMCP — полный контракт MCP 2026-07-28: все kinds и аннотации генератора.
  
---
<a id="contract-enums"></a>
  
## Enums
Enums — матрица типизированных enum и annotation-path для голых скаляров.
  
<a id="contract-enums-post-api-v1-enums-payload"></a>
  
### POST /api/v1/enums/payload
**Описание:** Echo enum payload
  
EchoPayload — DTO с Role/Priority, *Role и []Role.
  
**Сигнатура:**
  
```go
func (s *ClientEnumsHTTP) EchoPayload(ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `body` | `dto.EnumPayload` |  | [dto.EnumPayload](#type-enumpayload) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `dto.EnumPayload` |  | [dto.EnumPayload](#type-enumpayload) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-enums-post-api-v1-enums-role"></a>
  
### POST /api/v1/enums/role
**Описание:** Echo typed Role
  
EchoRole — arg и result именованного string enum.
  
**Сигнатура:**
  
```go
func (s *ClientEnumsHTTP) EchoRole(ctx context.Context, role dto.Role) (out dto.Role, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `role` | `dto.Role` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `dto.Role` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-enums-post-api-v1-enums-bare"></a>
  
### POST /api/v1/enums/bare
**Описание:** Echo bare string with enums annotation
  
EchoBare — голый string + sub-annotation enums (без named type).
  
**Сигнатура:**
  
```go
func (s *ClientEnumsHTTP) EchoBare(ctx context.Context, kind string) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `kind` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-formbatch"></a>
  
## FormBatch
FormBatch — контракт для демонстрации Batch-формы (Batch[T] с Meta на запись).
  
---
<a id="contract-formmeta"></a>
  
## FormMeta
FormMeta — контракт для демонстрации Meta-формы (ключ, headers, offset).
  
---
<a id="contract-formplain"></a>
  
## FormPlain
FormPlain — контракт для демонстрации plain-формы обработчика подписчика.
  
---
<a id="contract-formslice"></a>
  
## FormSlice
FormSlice — контракт для демонстрации Slice-формы ([]T за poll).
  
---
<a id="contract-headerdupevents"></a>
  
## HeaderDupEvents
HeaderDupEvents — сохранение порядка и дубликатов имён заголовков.
  
---
<a id="contract-hybrid"></a>
  
## Hybrid
Hybrid — контракт с jsonRPC-server и http-server на одном интерфейсе.
  
<a id="contract-hybrid-rpcping"></a>
  
### RpcPing
**Описание:** RpcPing — только JSON-RPC (без http-method).
  
**Сигнатура:**
  
```go
func (s *ClientHybrid) RpcPing(ctx context.Context) (message string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `message` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-hybrid-get-api-v1-hybrid-echo"></a>
  
### GET /api/v1/hybrid/echo
**Описание:** Hybrid HTTP echo
  
HttpEcho — явный HTTP-метод на том же интерфейсе.
  
**Сигнатура:**
  
```go
func (s *ClientHybridHTTP) HttpEcho(ctx context.Context, msg string) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `msg` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-live"></a>
  
## Live
Live — стриминговый контракт: WebSocket (JSON-RPC streaming profile) и SSE для server-stream.
  
---
<a id="contract-livemapping"></a>
  
## LiveMapping
LiveMapping — матрица HTTP-маппингов на stream=server (WS upgrade + SSE).
  
---
<a id="contract-matrix"></a>
  
## Matrix
Matrix — матрица аннотаций для swagger, server и клиентов.
  
<a id="contract-matrix-get-api-v1-annotations-header-required"></a>
  
### GET /api/v1/annotations/header-required
**Описание:** Required header parameter
  
HeaderRequired — explicit header и dot-notation required.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) HeaderRequired(ctx context.Context, token string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-cookie-required"></a>
  
### GET /api/v1/annotations/cookie-required
**Описание:** Required cookie parameter
  
CookieRequired — explicit cookie и dot-notation required.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) CookieRequired(ctx context.Context, session string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `session` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-query-optional"></a>
  
### GET /api/v1/annotations/query-optional
**Описание:** Optional query parameter
  
QueryOptional — необязательный query-параметр (pointer).
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) QueryOptional(ctx context.Context, filter string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `filter` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-query-required"></a>
  
### GET /api/v1/annotations/query-required
**Описание:** Required query parameter
  
QueryRequired — обязательный query-параметр (value type).
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) QueryRequired(ctx context.Context, q string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `q` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-form"></a>
  
### POST /api/v1/annotations/form
**Описание:** FormBody — application/x-www-form-urlencoded и form: тег.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) FormBody(ctx context.Context, name string, optionalNote string) (displayName string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `name` | `string` |  | - |
| `optionalNote` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `displayName` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-form-roundtrip"></a>
  
### POST /api/v1/annotations/form-roundtrip
**Описание:** Form-urlencoded request and response
  
FormRoundTrip — form request и form response.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) FormRoundTrip(ctx context.Context, name string, note string) (displayName string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `name` | `string` |  | - |
| `note` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `displayName` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-dto"></a>
  
### POST /api/v1/annotations/dto
**Описание:** Annotated DTO body
  
PostAnnotated — JSON body с аннотированным DTO.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) PostAnnotated(ctx context.Context, body dto.Annotated) (result dto.Annotated, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `body` | `dto.Annotated` |  | [dto.Annotated](#type-annotated) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `result` | `dto.Annotated` |  | [dto.Annotated](#type-annotated) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-inline-struct"></a>
  
### GET /api/v1/annotations/inline-struct
**Описание:** Inline struct response
  
InlineStructResult — json:inline для результата-структуры.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) InlineStructResult(ctx context.Context) (result dto.AnnotatedInline, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `result` | `dto.AnnotatedInline` |  | [dto.AnnotatedInline](#type-annotatedinline) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-deprecated"></a>
  
### GET /api/v1/annotations/deprecated
**Описание:** Deprecated operation
  
DeprecatedOp — устаревшая операция.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) DeprecatedOp(ctx context.Context) (err error)
```
  
  
<a id="contract-matrix-get-api-v1-annotations-arg-desc"></a>
  
### GET /api/v1/annotations/arg-desc
**Описание:** ArgDesc — dot-notation desc на аргументе.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) ArgDesc(ctx context.Context, token string) (message string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `message` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-method-tags"></a>
  
### GET /api/v1/annotations/method-tags
**Описание:** Method-level swagger tags
  
MethodSwaggerTags — переопределение swaggerTags на уровне метода.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) MethodSwaggerTags(ctx context.Context) (tag string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `tag` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-inline-status"></a>
  
### GET /api/v1/annotations/inline-status
**Описание:** HTTP inline single result
  
InlineStatus — enableInlineSingle для HTTP-ответа.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) InlineStatus(ctx context.Context) (status string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `status` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-result-header"></a>
  
### GET /api/v1/annotations/result-header
**Описание:** Result mapped to response header
  
ResultHeader — результат метода маппится в response header.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) ResultHeader(ctx context.Context) (correlationId string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `correlationId` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-result-ids-header"></a>
  
### GET /api/v1/annotations/result-ids-header
**Описание:** CSV ids mapped to response header
  
ResultIDsHeader — CSV список в response header (client-ts parseCSVFormValue).
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) ResultIDsHeader(ctx context.Context) (ids []int64, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ids` | `[]int64` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-parse-header"></a>
  
### GET /api/v1/annotations/parse-header
**Описание:** Strict Parse for typed header
  
ParseHeader — header со строгим token.Parse.
  
**Сигнатура:**
  
```go
func (s *ClientMatrixHTTP) ParseHeader(ctx context.Context, code token.Code) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `code` | `token.Code` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-modes"></a>
  
## Modes
Modes — режимы маппинга http-headers / http-cookies / http-args.
  
<a id="contract-modes-post-api-v1-modes-body-header"></a>
  
### POST /api/v1/modes/body-header
**Описание:** Body mode header
  
BodyHeader — header в режиме body (overlay в JSON body, режим по умолчанию).
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) BodyHeader(ctx context.Context, token string, body dto.Item) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-header"></a>
  
### GET /api/v1/modes/explicit-header
**Описание:** Explicit header mode
  
ExplicitHeader — header в режиме explicit.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ExplicitHeader(ctx context.Context, token string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-header"></a>
  
### GET /api/v1/modes/implicit-header
**Описание:** Implicit header mode
  
ImplicitHeader — header в режиме implicit (скрыт от клиентского exchange).
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ImplicitHeader(ctx context.Context, locale string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `locale` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-cookie"></a>
  
### GET /api/v1/modes/explicit-cookie
**Описание:** Explicit cookie mode
  
ExplicitCookie — cookie в режиме explicit.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ExplicitCookie(ctx context.Context, session string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `session` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-cookie"></a>
  
### GET /api/v1/modes/implicit-cookie
**Описание:** Implicit cookie mode
  
ImplicitCookie — cookie в режиме implicit.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ImplicitCookie(ctx context.Context, session string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `session` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-post-api-v1-modes-body-cookie"></a>
  
### POST /api/v1/modes/body-cookie
**Описание:** Body mode cookie
  
BodyCookie — cookie в режиме body (overlay в JSON body).
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) BodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ref` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-query"></a>
  
### GET /api/v1/modes/explicit-query
**Описание:** Explicit query mode
  
ExplicitArgs — query в режиме explicit.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ExplicitArgs(ctx context.Context, q string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `q` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-query"></a>
  
### GET /api/v1/modes/implicit-query
**Описание:** Implicit query mode
  
ImplicitArgs — query в режиме implicit.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) ImplicitArgs(ctx context.Context, filter string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `filter` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-post-api-v1-modes-body-query"></a>
  
### POST /api/v1/modes/body-query
**Описание:** Body mode query
  
BodyArgs — query/arg в режиме body (overlay).
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) BodyArgs(ctx context.Context, q string, body dto.Item) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `q` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-get-api-v1-modes-combined"></a>
  
### GET /api/v1/modes/combined
**Описание:** Header, cookie and query together
  
Combined — header, cookie и query в одном методе (все explicit).
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) Combined(ctx context.Context, token string, session string, q string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |
| `session` | `string` |  | - |
| `q` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-modes-post-api-v1-modes-combined-body"></a>
  
### POST /api/v1/modes/combined-body
**Описание:** Header, cookie and query overlay on body
  
CombinedBody — header, cookie и query в body-режиме поверх JSON body.
  
**Сигнатура:**
  
```go
func (s *ClientModesHTTP) CombinedBody(ctx context.Context, token string, session string, q string, body dto.Item) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `token` | `string` |  | - |
| `session` | `string` |  | - |
| `q` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-orderevents"></a>
  
## OrderEvents
OrderEvents — базовый publisher: ключ, заголовки, batch, acks и observability.
  
---
<a id="contract-overrides"></a>
  
## Overrides
Overrides — кастомные fiber handler и http-response writer.
  
<a id="contract-overrides-get-api-v1-overrides-ping"></a>
  
### GET /api/v1/overrides/ping
**Описание:** Custom fiber handler
  
CustomPing — полностью свой обработчик маршрута.
  
**Сигнатура:**
  
```go
func (s *ClientOverridesHTTP) CustomPing(ctx context.Context) (message string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `message` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-overrides-get-api-v1-overrides-echo"></a>
  
### GET /api/v1/overrides/echo
**Описание:** Custom http-response writer
  
CustomEcho — кастомная запись HTTP-ответа через http-response.
  
**Сигнатура:**
  
```go
func (s *ClientOverridesHTTP) CustomEcho(ctx context.Context, text string) (echo string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `text` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `echo` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-packevents"></a>
  
## PackEvents
PackEvents — именованный встроенный кодек msgpack (не default json).
  
---
<a id="contract-plainevents"></a>
  
## PlainEvents
PlainEvents — эвристика сообщения (единственный не-ctx аргумент) и nil-ключ.
  
---
<a id="contract-protoevents"></a>
  
## ProtoEvents
ProtoEvents — пользовательский кодек: имя proto + runtime Option Codec("proto", impl).
  
---
<a id="contract-rest"></a>
  
## REST
HTTP — контракт только HTTP: все аспекты сервера (method, path, query, headers, cookies, body, multipart, errors).
  
<a id="contract-rest-get-api-v1-item-id"></a>
  
### GET /api/v1/item/:id
**Описание:** GetByPath — GET с параметром пути (:id).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) GetByPath(ctx context.Context, id string) (item dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `item` | `dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-rest-getbyquery"></a>
  
### GET /api/v1/REST/getByQuery
**Описание:** GetByQuery — GET с query-параметром.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) GetByQuery(ctx context.Context, q string) (items []dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `q` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `items` | `[]dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-item"></a>
  
### POST /api/v1/item
**Описание:** PostBody — POST с JSON body.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) PostBody(ctx context.Context, body dto.Item) (item dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `item` | `dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-put-api-v1-item-id"></a>
  
### PUT /api/v1/item/:id
**Описание:** Put — PUT с path и body.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Put(ctx context.Context, id string, body dto.Item) (item dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `item` | `dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-patch-api-v1-rest-patch"></a>
  
### PATCH /api/v1/REST/patch
**Описание:** Patch — PATCH с path и body.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Patch(ctx context.Context, id string, body dto.Item) (item dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `item` | `dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-delete-api-v1-item-id"></a>
  
### DELETE /api/v1/item/:id
**Описание:** Delete — DELETE с path.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Delete(ctx context.Context, id string) (err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |

  
  
<a id="contract-rest-get-api-v1-with-header"></a>
  
### GET /api/v1/with-header
**Описание:** GetWithHeader — GET, аргумент из заголовка (explicit).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) GetWithHeader(ctx context.Context, xCustom string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `xCustom` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-with-cookie"></a>
  
### GET /api/v1/with-cookie
**Описание:** GetWithCookie — GET, аргумент из cookie (explicit).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) GetWithCookie(ctx context.Context, session string) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `session` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-stream-upload"></a>
  
### POST /api/v1/stream/upload
**Описание:** Upload — один io.Reader: тело запроса одним потоком (не multipart).
  
**Upload:** тело запроса передаётся потоком (аргумент `file` `io.Reader`). Content-Type из аннотации `requestContentType` или `application/octet-stream`.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Upload(ctx context.Context, file io.Reader) (result string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `file` | `io.Reader` |  | [io.Reader](https://pkg.go.dev/io) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `result` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-stream-download"></a>
  
### GET /api/v1/stream/download
**Описание:** Download — один io.ReadCloser: тело ответа одним потоком (не multipart).
  
**Download:** тело ответа возвращается потоком (`file` `io.ReadCloser`). Вызывающий обязан закрыть `ReadCloser` после чтения.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Download(ctx context.Context) (file io.ReadCloser, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `file` | `io.ReadCloser` |  | [io.ReadCloser](https://pkg.go.dev/io) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-stream-pipe"></a>
  
### POST /api/v1/stream/pipe
**Описание:** Pipe — in io.Reader, out io.ReadCloser: поток через (request body → response body).
  
**Upload:** тело запроса передаётся потоком (аргумент `in` `io.Reader`). Content-Type из аннотации `requestContentType` или `application/octet-stream`.
  
**Download:** тело ответа возвращается потоком (`out` `io.ReadCloser`). Вызывающий обязан закрыть `ReadCloser` после чтения.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) Pipe(ctx context.Context, in io.Reader) (out io.ReadCloser, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `in` | `io.Reader` |  | [io.Reader](https://pkg.go.dev/io) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `io.ReadCloser` |  | [io.ReadCloser](https://pkg.go.dev/io) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-upload"></a>
  
### POST /api/v1/upload
**Описание:** MultipartUpload — один io.Reader + http-multipart (одна часть multipart).
  
**Upload (multipart):** тело запроса передаётся как `multipart/form-data` (части: `file`). Имя и Content-Type части — аннотации `http-part-name`, `http-part-content`.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) MultipartUpload(ctx context.Context, file io.Reader) (id string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `file` | `io.Reader` |  | [io.Reader](https://pkg.go.dev/io) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-upload-multi"></a>
  
### POST /api/v1/upload-multi
**Описание:** MultipartUploadMulti — несколько io.Reader → multipart (несколько частей).
  
**Upload (multipart):** тело запроса передаётся как `multipart/form-data` (части: `partA`, `partB`). Имя и Content-Type части — аннотации `http-part-name`, `http-part-content`.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) MultipartUploadMulti(ctx context.Context, partA io.Reader, partB io.Reader) (id string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `partA` | `io.Reader` |  | [io.Reader](https://pkg.go.dev/io) |
| `partB` | `io.Reader` |  | [io.Reader](https://pkg.go.dev/io) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-download-multi"></a>
  
### GET /api/v1/download-multi
**Описание:** DownloadMultipart — несколько io.ReadCloser → multipart ответ.
  
**Download (multipart):** тело ответа возвращается как `multipart/form-data` (части: `part1`, `part2`). Вызывающий обязан закрыть все `ReadCloser` после чтения.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) DownloadMultipart(ctx context.Context) (part1 io.ReadCloser, part2 io.ReadCloser, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `part1` | `io.ReadCloser` |  | [io.ReadCloser](https://pkg.go.dev/io) |
| `part2` | `io.ReadCloser` |  | [io.ReadCloser](https://pkg.go.dev/io) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-post-api-v1-created"></a>
  
### POST /api/v1/created
**Описание:** PostWithSuccess — кастомный код успеха http-success=201.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) PostWithSuccess(ctx context.Context, body dto.Item) (item dto.Item, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `body` | `dto.Item` |  | [dto.Item](#type-item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `item` | `dto.Item` |  | [dto.Item](#type-item) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-error"></a>
  
### GET /api/v1/error
**Описание:** ReturnsError — возвращает errs.NotFound (проверка маппинга ошибок).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) ReturnsError(ctx context.Context) (err error)
```
  
  
**Возможные ошибки:**
  
- `NotFound`
  
  
<a id="contract-rest-get-api-v1-error-data"></a>
  
### GET /api/v1/error-data
**Описание:** ReturnsErrorData — ошибка с data (trKey/data passthrough в HTTP-ответе).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) ReturnsErrorData(ctx context.Context, id string) (err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |

  
  
**Возможные ошибки:**
  
- `Error`
  
  
<a id="contract-rest-get-api-v1-query-scalars"></a>
  
### GET /api/v1/query/scalars
**Описание:** QueryScalars — указательные не-строковые скаляры в query (deref внутри fmt.Sprint).
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) QueryScalars(ctx context.Context, count int, ratio float64, enabled bool) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `count` | `int` |  | - |
| `ratio` | `float64` |  | - |
| `enabled` | `bool` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-query-slice"></a>
  
### GET /api/v1/query/slice
**Описание:** QuerySlice — CSV-слайсы в query, включая внешний именованный тип элемента.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) QuerySlice(ctx context.Context, ids []int64, codes []token.Code) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ids` | `[]int64` |  | - |
| `codes` | `[]token.Code` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-get-api-v1-item-id-details"></a>
  
### GET /api/v1/item/:id/details
**Описание:** QueryRequiredMix — path-параметр в середине пути + required и optional query.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) QueryRequiredMix(ctx context.Context, id string, q string, limit int) (value string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `q` | `string` |  | - |
| `limit` | `int` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rest-options-api-v1-item-options"></a>
  
### OPTIONS /api/v1/item/options
**Описание:** OptionsProbe — OPTIONS для проверки http-method.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) OptionsProbe(ctx context.Context) (err error)
```
  
  
<a id="contract-rest-post-api-v1-xml-echo"></a>
  
### POST /api/v1/xml/echo
**Описание:** XmlRoundTrip — XML request/response content types.
  
**Сигнатура:**
  
```go
func (s *ClientRESTHTTP) XmlRoundTrip(ctx context.Context, payload string) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `payload` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-rpc"></a>
  
## RPC
RPC — контракт только JSON-RPC: все аспекты (метод без/с параметрами, batch, ошибки).
  
<a id="contract-rpc-do"></a>
  
### Do
**Описание:** Do — метод без параметров.
  
**Сигнатура:**
  
```go
func (s *ClientRPC) Do(ctx context.Context) (err error)
```
  
  
<a id="contract-rpc-echo"></a>
  
### Echo
**Описание:** Echo — один параметр.
  
**Сигнатура:**
  
```go
func (s *ClientRPC) Echo(ctx context.Context, msg string) (out string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `msg` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rpc-add"></a>
  
### Add
**Описание:** Add — несколько параметров.
  
**Сигнатура:**
  
```go
func (s *ClientRPC) Add(ctx context.Context, a int, b int) (sum int, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `a` | `int` |  | - |
| `b` | `int` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `sum` | `int` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rpc-inlinesingle"></a>
  
### InlineSingle
**Описание:** InlineSingle — один результат, enableInlineSingle (result без обёртки).
  
**Сигнатура:**
  
```go
func (s *ClientRPC) InlineSingle(ctx context.Context) (value string, err error)
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `value` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rpc-returnserror"></a>
  
### ReturnsError
**Описание:** ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
  
**Сигнатура:**
  
```go
func (s *ClientRPC) ReturnsError(ctx context.Context) (err error)
```
  
  
**Возможные ошибки:**
  
- `NotFound`
  
  
<a id="contract-rpc-echoannotated"></a>
  
### EchoAnnotated
**Описание:** Echo annotated DTO
  
EchoAnnotated — JSON-RPC с аннотированным DTO.
  
**Сигнатура:**
  
```go
func (s *ClientRPC) EchoAnnotated(ctx context.Context, payload dto.Annotated) (out dto.Annotated, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `payload` | `dto.Annotated` |  | [dto.Annotated](#type-annotated) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `dto.Annotated` |  | [dto.Annotated](#type-annotated) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rpc-echocomposite"></a>
  
### EchoComposite
**Описание:** Echo composite DTO
  
EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
  
**Сигнатура:**
  
```go
func (s *ClientRPC) EchoComposite(ctx context.Context, payload dto.Composite) (out dto.Composite, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `payload` | `dto.Composite` |  | [dto.Composite](#type-composite) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `dto.Composite` |  | [dto.Composite](#type-composite) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-rpc-returnserrorwithdata"></a>
  
### ReturnsErrorWithData
**Описание:** ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
  
**Сигнатура:**
  
```go
func (s *ClientRPC) ReturnsErrorWithData(ctx context.Context, id string) (err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |

  
  
**Возможные ошибки:**
  
- `Error`
  
  
<a id="contract-rpc-returnsinternal"></a>
  
### ReturnsInternal
**Описание:** ReturnsInternal — errs.Internal с разделением (Internal(err)): message+data
  
**Сигнатура:**
  
```go
func (s *ClientRPC) ReturnsInternal(ctx context.Context) (err error)
```
  
  
**Возможные ошибки:**
  
- `Error`
  
  
<a id="contract-rpc-secretgreeting"></a>
  
### SecretGreeting
**Описание:** SecretGreeting — log-skip на аргументе метода.
  
**Сигнатура:**
  
```go
func (s *ClientRPC) SecretGreeting(ctx context.Context, secret string, name string) (greeting string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `secret` | `string` |  | - |
| `name` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `greeting` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-shapes"></a>
  
## Shapes
Shapes — матрица DTO: алиасы, цепочки, внешние импорты.
  
<a id="contract-shapes-echoentity"></a>
  
### EchoEntity
**Описание:** EchoEntity — JSON-RPC round-trip struct с алиасами.
  
**Сигнатура:**
  
```go
func (s *ClientShapes) EchoEntity(ctx context.Context, entity dto.Entity) (out dto.Entity, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `entity` | `dto.Entity` |  | [dto.Entity](#type-entity) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `out` | `dto.Entity` |  | [dto.Entity](#type-entity) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-shapes-parsefilter"></a>
  
### ParseFilter
**Описание:** ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
  
**Сигнатура:**
  
```go
func (s *ClientShapes) ParseFilter(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `filter` | `dto.AttrFilter` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-shapes-parsefilterdirect"></a>
  
### ParseFilterDirect
**Описание:** ParseFilterDirect — прямой внешний тип в аргументе.
  
**Сигнатура:**
  
```go
func (s *ClientShapes) ParseFilterDirect(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `filter` | `dto.AttrFilter` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
<a id="contract-shapes-post-api-v1-shapes-entity"></a>
  
### POST /api/v1/shapes/entity
**Описание:** Post entity with alias fields
  
PostEntity — HTTP body с dto.Entity (swagger + HTTP client).
  
**Сигнатура:**
  
```go
func (s *ClientShapesHTTP) PostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `body` | `dto.Entity` |  | [dto.Entity](#type-entity) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `result` | `dto.Entity` |  | [dto.Entity](#type-entity) |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
---
<a id="contract-xmlevents"></a>
  
## XmlEvents
XmlEvents — встроенный kafka-codec=xml.
  
---
<a id="contract-yamlevents"></a>
  
## YamlEvents
YamlEvents — встроенный kafka-codec=yaml.
  
---
<a id="общие-типы"></a>
  
## Общие типы
Типы данных, используемые в клиенте. Типы, используемые в нескольких методах, описаны здесь для избежания дублирования.
  
<a id="type-annotated"></a>
  
#### Annotated
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |
| `status` | `string` | Нет | Нет | Да | - |
| `note` | `string` | Нет | Нет | Да | - |
| `secret` | `string` | Нет | Нет | Да | - |
| `internal` | `string` | Нет | Нет | Да | - |

  
<a id="type-annotatedinline"></a>
  
#### AnnotatedInline
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `value` | `string` | Нет | Нет | Нет | - |

  
<a id="type-composite"></a>
  
#### Composite
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `name` | `string` | Нет | Нет | Нет | - |
| `child` | `dto.Item` | Нет | Нет | Нет | [dto.Item](#type-item) |
| `items` | `[]dto.Item` | Нет | Нет | Да | [dto.Item](#type-item) |
| `maybe` | `dto.Item` | Нет | Да | Да | [dto.Item](#type-item) |
| `tags` | `[]uid.ID` | Нет | Нет | Да | - |

  
<a id="type-contentblock"></a>
  
#### ContentBlock
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `type` | `string` | Нет | Нет | Нет | - |
| `text` | `string` | Нет | Нет | Да | - |
| `data` | `string` | Нет | Нет | Да | - |
| `mimeType` | `string` | Нет | Нет | Да | - |
| `uri` | `string` | Нет | Нет | Да | - |
| `name` | `string` | Нет | Нет | Да | - |

  
<a id="type-entity"></a>
  
#### Entity
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `dto.ID` | Нет | Нет | Нет | - |
| `count` | `dto.Count` | Нет | Нет | Нет | - |
| `filter` | `dto.AttrFilter` | Нет | Нет | Нет | - |
| `tags` | `[]uid.ID` | Нет | Нет | Нет | - |

  
<a id="type-enumpayload"></a>
  
#### EnumPayload
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `role` | `dto.Role` | Нет | Нет | Нет | - |
| `priority` | `dto.Priority` | Нет | Нет | Нет | - |
| `optional` | `dto.Role` | Нет | Да | Да | - |
| `roles` | `[]dto.Role` | Нет | Нет | Да | - |

  
<a id="type-event"></a>
  
#### Event
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `message` | `string` | Нет | Нет | Нет | - |

  
<a id="type-item"></a>
  
#### Item
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |

  
<a id="type-promptmsg"></a>
  
#### PromptMsg
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `role` | `string` | Нет | Нет | Нет | - |
| `content` | `dto.PromptContent` | Нет | Нет | Нет | - |

  
<a id="type-resource"></a>
  
#### Resource
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `uri` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |
| `title` | `string` | Нет | Нет | Да | - |
| `description` | `string` | Нет | Нет | Да | - |
| `mimeType` | `string` | Нет | Нет | Да | - |

  
<a id="type-servicestatus"></a>
  
#### ServiceStatus
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `status` | `string` | Нет | Нет | Нет | - |

  
<a id="type-toolin"></a>
  
#### ToolIn
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |
| `region` | `string` | Нет | Нет | Да | - |

  
<a id="type-completeargument"></a>
  
#### CompleteArgument
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `name` | `string` | Нет | Нет | Нет | - |
| `value` | `string` | Нет | Нет | Нет | - |

  
<a id="type-completecontext"></a>
  
#### CompleteContext
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `arguments` | `map[string]string` | Нет | Нет | Да | - |

  
<a id="type-completion"></a>
  
#### Completion
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `values` | `[]string` | Нет | Нет | Нет | - |
| `total` | `int` | Нет | Нет | Да | - |
| `hasMore` | `bool` | Нет | Нет | Да | - |

  
<a id="type-completionref"></a>
  
#### CompletionRef
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `type` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Да | - |
| `uri` | `string` | Нет | Нет | Да | - |

  
---
<a id="batch-запросы-(json-rpc)"></a>
  
## Batch запросы (JSON-RPC)
Для выполнения нескольких JSON-RPC запросов одновременно используйте метод `Batch`. Это позволяет отправить несколько запросов в одном HTTP запросе.
  
**Пример использования:**
```go
package main

import (
    "context"
    "fmt"
    "log/slog"

    "demo/pkg/client"
)

func main() {

    client := client.New("http://localhost:9000")


    hybrid := client.Hybrid()


    RPC := client.RPC()

    // Создаем batch запрос с несколькими методами
    var requests = []client.RequestRPC{
        hybrid.ReqRpcPing(callback1),
        RPC.ReqDo(callback2),
    }

    // Выполняем batch запрос
    client.Batch(context.Background(), requests...)

    // Callback функции будут вызваны автоматически при получении ответов
    // Результаты доступны в переменных result1, result2, ...
}

func callback1(message string, err error) {
    if err != nil {
        fmt.Printf("Error in Hybrid.RpcPing: %v\n", err)
        return
    }
    slog.Info("Request completed successfully",
        slog.String("service", "Hybrid"),
        slog.String("method", "RpcPing"),
        slog.Group("response",
            slog.Any("result", message),
        ),
    )}


func callback2(err error) {
    if err != nil {
        fmt.Printf("Error in RPC.Do: %v\n", err)
        return
    }}


```
  
---
<a id="обработка-ошибок"></a>
  
## Обработка ошибок
<a id="json-rpc-ошибки"></a>
  
### JSON-RPC ошибки
При JSON-RPC ошибке вызывается `ErrorDecoder` с `rpcResponse.Error.Raw()`; по умолчанию — `errorJSONRPC` (как в `error.go`). Свой тип — `DecodeError`.
```go
package main

import (
    "context"
    "fmt"
    "demo/pkg/client"
	"tgp/internal/model"
)

func main() {
    client := client.New("http://localhost:9000")
    jsonRpcService := client.SomeService()

    result, err := jsonRpcService.SomeMethod(context.Background(), "example")
    if err != nil {
        fmt.Printf("Error: %v\n", err)
        return
    }
}
```
**Коды ошибок JSON-RPC 2.0:**
- `-32700` - Parse error
- `-32600` - Invalid Request
- `-32601` - Method not found
- `-32602` - Invalid params
- `-32603` - Internal error
- `-32000 to -32099` - Server error (зарезервировано для серверных ошибок)
<a id="http-ошибки"></a>
  
### HTTP ошибки
При работе с HTTP клиентом ошибки обрабатываются автоматически. Если сервер возвращает HTTP статус код, отличный от ожидаемого успешного кода, клиент возвращает ошибку типа `error` с описанием ошибки.
```go
package main

import (
    "context"
    "fmt"
    "demo/pkg/client"
	"tgp/internal/model"
)

func main() {
    client := client.New("http://localhost:9000")
    httpService := client.SomeServiceHTTP()

    result, err := httpService.GetItem(context.Background(), "123")
    if err != nil {
        fmt.Printf("HTTP Error: %v\n", err)
        return
    }
}
```
HTTP клиент автоматически проверяет статус код ответа и возвращает ошибку, если код не соответствует ожидаемому успешному коду для метода.
  
**Формат тела ошибки REST.** Сервер отдаёт тело как `json.Encode(err)`, поэтому формат зависит от типа `err`:
  
- Строка (ошибки разбора path/query/header): тело — JSON-строка, например `"path arguments could not be decoded: invalid id"`.
- Сгенерированный `errValidation` (например, `errBadRequestData("...")`): объект `{"trKey":"badRequest","data":"..."}`.
- Кастомные ошибки с `withErrorCode`: формат задаётся проектом, часто `{"code":404,"message":"not found"}`.
  
**Дефолтный HTTPErrorDecoder.** Возвращает `*ResponseError` (status, Content-Type, тело). `Error()` — status и сырое тело; `Code()` — HTTP status для метрик. Свой тип — `DecodeHTTPError` и разбор `e.Body`.
  
**Свой тип.** Опция `DecodeHTTPError`: `func(statusCode int, contentType string, body []byte) error`.
  
```go
cli := client.New("http://localhost:9000",
    client.DecodeHTTPError(func(statusCode int, contentType string, body []byte) error {
        var e mypkg.BusinessError
        if err := json.Unmarshal(body, &e); err != nil {
            return err
        }
        return e
    }),
)
```
<a id="логирование"></a>
  
## Логирование
Клиент поддерживает структурированное логирование через стандартную библиотеку `log/slog`. Логирование позволяет отслеживать все HTTP/JSON-RPC запросы и ошибки, а также интегрировать логи клиента с существующей системой логирования приложения.
  
**Структурированное логирование с slog:**
  
`log/slog` — это стандартная библиотека Go для структурированного логирования, которая предоставляет единый интерфейс для работы с различными бэкендами логирования. Основные преимущества структурированного логирования:
  
- Единый формат логов с ключ-значение парами, что упрощает парсинг и анализ
- Возможность фильтрации и поиска по структурированным полям
- Интеграция с системами мониторинга и анализа логов (ELK, Loki, Splunk и др.)
- Улучшенная читаемость и контекстность логов
- Поддержка уровней логирования (Debug, Info, Warn, Error)
- Гибкость в выборе формата вывода (JSON, текстовый) и бэкенда
  
**Бэкенды для slog:**
  
`slog` поддерживает различные бэкенды через реализацию интерфейса `slog.Handler`. В качестве бэкенда можно использовать:
  
- **zerolog** — один из самых эффективных и производительных бэкендов для slog. Обеспечивает высокую скорость записи логов и минимальные накладные расходы. Рекомендуется для production окружений с высокими нагрузками.
- **zap** — популярный структурированный логгер от Uber с высокой производительностью. Поддерживает различные форматы вывода и настройки производительности.
- **slog.NewJSONHandler** — стандартный JSON handler из библиотеки `log/slog`. Простой в использовании, подходит для большинства случаев.
- **slog.NewTextHandler** — текстовый handler для человекочитаемого формата. Удобен для разработки и отладки.
- Другие популярные бэкенды — можно использовать любую библиотеку логирования, которая реализует интерфейс `slog.Handler` (например, logrus и др.).
  
**Опции логирования:**
  
- **LogRequest()** - включает логирование всех HTTP/JSON-RPC запросов на уровне Debug. Каждый лог содержит метод запроса и команду curl для воспроизведения запроса.
- **LogOnError()** - включает логирование только при ошибках на уровне Error. Логи содержат метод запроса, команду curl и информацию об ошибке.
  
Формат логов:
  
Логи выводятся в структурированном формате через `slog` и содержат следующие поля:
  
- `method` - HTTP метод или имя JSON-RPC метода
- `curl` - команда curl для воспроизведения запроса (включает URL, заголовки и тело запроса)
- `error` - информация об ошибке (только для LogOnError)
- `count` - количество запросов в batch (только для JSON-RPC batch запросов)
  
---
  
### Инициализация логирования
Для использования логирования необходимо настроить `slog` handler перед созданием клиента. Клиент использует глобальный logger через `slog.Default()`, поэтому все настройки handler применяются автоматически.
  
```go
package main

import (
    "context"
    "log/slog"
    "os"
    "demo/pkg/client"
)

func main() {
    // Настраиваем slog handler для структурированного логирования
    // JSON handler для production
    handler := slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
        Level: slog.LevelDebug,
    })
    logger := slog.New(handler)
    slog.SetDefault(logger)
    
    // Инициализируем клиент с логированием
    client := client.New("http://localhost:9000",
        client.LogRequest(),
    )
    
    // Использование клиента
    ctx := context.Background()
    // service := client.ServiceName()
    // result, err := service.MethodName(ctx, params...)
}


```
  
### ⚠️ Безопасность и рекомендации
В логах могут содержаться чувствительные данные, включая:
  
- Заголовки авторизации (токены, API ключи)
- Пароли и секреты в теле запросов
- Персональные данные пользователей
- Внутренние URL и структуры данных
  
Рекомендации:
  
- В production окружении используйте `LogOnError()` вместо `LogRequest()` для уменьшения объема логов
- Настройте уровень логирования через `slog.HandlerOptions.Level` для фильтрации по уровням
- Используйте кастомные handlers для фильтрации или маскировки чувствительных данных
- Не логируйте в production без необходимости или используйте отдельный logger с ограниченным доступом
- Рассмотрите возможность использования middleware для фильтрации чувствительных полей перед логированием
  
---
<a id="метрики"></a>
  
## Метрики
Клиент поддерживает сбор Prometheus метрик для мониторинга работы API клиента.
  
**Включение метрик:**
  
```go
package main

import (
    "demo/pkg/client"
	"tgp/internal/model"
)

func main() {
    // Создаем клиент с метриками
    client := client.New("http://localhost:9000",
        client.WithMetrics(),
    )
    
    // Метрики автоматически собираются при выполнении запросов
}
```
  
**Доступные метрики:**
  
- **`client_versions_count`** - Версии компонентов клиента
  
  Метки: `part, version, hostname`
  
- **`client_requests_count`** - Количество отправленных запросов
  
  Метки: `service, method, success, errCode, client_id`
  
- **`client_requests_all_count`** - Общее количество всех запросов
  
  Метки: `service, method, success, errCode, client_id`
  
- **`client_requests_latency_seconds`** - Задержка выполнения запросов в секундах
  
  Метки: `service, method, success, errCode, client_id`
  
**Экспорт метрик (один клиент):**
  
```go
reg := client.GetMetricsRegistry()
if reg != nil {
    http.Handle("/metrics", promhttp.HandlerFor(reg, promhttp.HandlerOpts{}))
}
http.ListenAndServe(":9090", nil)
```
  
**Несколько клиентов — объединение реестров в один /metrics:**
  
```go
var gatherers []prometheus.Gatherer
if reg := clientA.GetMetricsRegistry(); reg != nil {
    gatherers = append(gatherers, reg)
}
if reg := clientB.GetMetricsRegistry(); reg != nil {
    gatherers = append(gatherers, reg)
}
if len(gatherers) > 0 {
    http.Handle("/metrics", promhttp.HandlerFor(prometheus.Gatherers(gatherers), promhttp.HandlerOpts{}))
}
```
  
---