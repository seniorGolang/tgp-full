# API Документация
Автоматически сгенерированная документация API для Go клиента.
## Оглавление
- [Описание клиента](#описание-клиента)
  
**Контракты:**
  
- [Billing](#contract-billing)
  
  - [POST /api/v1/billing/charge](#contract-billing-post-api-v1-billing-charge)
  
  - [POST /api/v1/billing/refund/:id](#contract-billing-post-api-v1-billing-refund-id)
  
  - [GET /api/v1/billing/balance](#contract-billing-get-api-v1-billing-balance)
  
  
**Типы данных:**
  
- [Общие типы](#общие-типы)
  
  - [Transaction](#type-transaction)
  
  
**Вспомогательные разделы:**
  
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

    "demo/pkg/billing"
)

func main() {
    // Простая инициализация
    client := billing.New("http://localhost:9000")
    
    // Использование клиента
    ctx := context.Background()
    billing := client.Billing()
    result, err := billing.Charge(ctx, dto.Transaction{})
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

    "demo/pkg/billing"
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
    client := billing.New("https://localhost:9000",
        billing.ConfigTLS(tlsConfig),
        billing.LogRequest(),
        billing.LogOnError(),
    )
    
    // Использование клиента
    billing := client.Billing()
    result, err := billing.Charge(context.Background(), dto.Transaction{})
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

    "demo/pkg/billing"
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
    
    client := billing.New("http://localhost:9000",
        billing.Headers(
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
    billing := client.Billing()
    result, err := billing.Charge(ctx, dto.Transaction{})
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
  
- **`DecodeHTTPError`** - Декодер тела HTTP-ошибки (REST); по умолчанию *ResponseError
  
  Сигнатура: `func DecodeHTTPError(decoder HTTPErrorDecoder) Option`
  
```go
client := billing.New("http://localhost:9000",
    billing.DecodeHTTPError(func(statusCode int, contentType string, body []byte) error {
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
client := billing.New("http://localhost:9000",
    billing.Headers("Authorization", "X-API-Key"),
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
client := demo/pkg/billing.New("https://localhost:8443",
    demo/pkg/billing.ConfigTLS(tlsConfig),
)
```
  
- **`LogRequest`** - Включает логирование всех HTTP запросов на уровне Debug. Логи выводятся в структурированном формате через slog и содержат метод запроса и команду curl для воспроизведения запроса. Внимание: в логах могут содержаться чувствительные данные, включая заголовки авторизации, токены, пароли и тело запроса. Не используйте эту опцию в production окружении без дополнительной фильтрации чувствительных данных.
  
  Сигнатура: `func LogRequest() Option`
  
```go
client := billing.New("http://localhost:9000",
    billing.LogRequest(),
)
```
  
- **`LogOnError`** - Включает логирование только при ошибках на уровне Error. Логи выводятся в структурированном формате через slog и содержат метод запроса, команду curl для воспроизведения запроса и информацию об ошибке. Внимание: в логах могут содержаться чувствительные данные, включая заголовки авторизации, токены, пароли и тело запроса. Не используйте эту опцию в production окружении без дополнительной фильтрации чувствительных данных.
  
  Сигнатура: `func LogOnError() Option`
  
```go
client := billing.New("http://localhost:9000",
    billing.LogOnError(),
)
```
  
- **`ClientHTTP`** - Устанавливает кастомный HTTP клиент
  
  Сигнатура: `func ClientHTTP(client *http.Client) Option`
  
```go
customClient := &http.Client{
    Timeout: 60 * time.Second,
}
client := billing.New("http://localhost:9000",
    billing.ClientHTTP(customClient),
)
```
  
- **`Transport`** - Устанавливает кастомный HTTP транспорт
  
  Сигнатура: `func Transport(transport http.RoundTripper) Option`
  
```go
transport := &http.Transport{
    MaxIdleConns: 100,
}
client := billing.New("http://localhost:9000",
    billing.Transport(transport),
)
```
  
- **`BeforeRequest`** - Устанавливает функцию, вызываемую перед каждым запросом. Позволяет модифицировать запрос
  
  Сигнатура: `func BeforeRequest(before func(ctx context.Context, req *http.Request) context.Context) Option`
  
```go
client := billing.New("http://localhost:9000",
    billing.BeforeRequest(func(ctx context.Context, req *http.Request) context.Context {
        req.Header.Set("X-Custom", "value")
        return ctx
    }),
)
```
  
- **`AfterRequest`** - Устанавливает функцию, вызываемую после каждого запроса. Позволяет обработать ответ
  
  Сигнатура: `func AfterRequest(after func(ctx context.Context, res *http.Response) error) Option`
  
```go
client := billing.New("http://localhost:9000",
    billing.AfterRequest(func(ctx context.Context, res *http.Response) error {
        // Обработка ответа
        return nil
    }),
)
```
  
- **`LatencyBuckets`** - Задаёт бакеты гистограммы client_requests_latency_seconds (до WithMetrics)
  
  Сигнатура: `func LatencyBuckets(buckets ...float64) (opt Option)`
  
```go
client := billing.New("http://localhost:9000",
    billing.LatencyBuckets(0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 5, 10),
    billing.WithMetrics(),
)
```
  
- **`WithMetrics`** - Включает сбор Prometheus метрик
  
  Сигнатура: `func WithMetrics() (opt Option)`
  
```go
client := billing.New("http://localhost:9000",
    billing.WithMetrics(),
)
```
  
---
<a id="contract-billing"></a>
  
## Billing
Billing — взаиморасчёты между сервисами (app2app).
Доступ только machine-to-machine: bearer JWT, ключи сервиса-плательщика —
по per-subject JWKS authorization-сервера (совместимого с Forseti).
  
<a id="contract-billing-post-api-v1-billing-charge"></a>
  
### POST /api/v1/billing/charge
**Описание:** Charge — списание со счёта.
  
**Сигнатура:**
  
```go
func (s *ClientBillingHTTP) Charge(ctx context.Context, tx dto.Transaction) (id string, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `tx` | `dto.Transaction` |  | [dto.Transaction](#type-transaction) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
**Возможные ошибки:**
  
- `Error`
  
  
<a id="contract-billing-post-api-v1-billing-refund-id"></a>
  
### POST /api/v1/billing/refund/:id
**Описание:** Refund — возврат по идентификатору операции.
  
**Сигнатура:**
  
```go
func (s *ClientBillingHTTP) Refund(ctx context.Context, id string) (ok bool, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `id` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `ok` | `bool` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
**Возможные ошибки:**
  
- `Error`
  
  
<a id="contract-billing-get-api-v1-billing-balance"></a>
  
### GET /api/v1/billing/balance
**Описание:** Balance — остаток счёта.
  
**Сигнатура:**
  
```go
func (s *ClientBillingHTTP) Balance(ctx context.Context, account string) (amount int, err error)
```
  
**Параметры:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `account` | `string` |  | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Описание | Ссылка на тип |
|---------|---------|---------|---------|
| `amount` | `int` |  | - |
| `err` | `error` | Ошибка выполнения запроса | - |

  
  
**Возможные ошибки:**
  
- `NotFound`
  
  
---
<a id="общие-типы"></a>
  
## Общие типы
Типы данных, используемые в клиенте. Типы, используемые в нескольких методах, описаны здесь для избежания дублирования.
  
<a id="type-transaction"></a>
  
#### Transaction
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `account` | `string` | Нет | Нет | Нет | - |
| `amount` | `int` | Нет | Нет | Нет | - |

  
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
    "demo/pkg/billing"
	"tgp/internal/model"
)

func main() {
    client := billing.New("http://localhost:9000")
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
    "demo/pkg/billing"
	"tgp/internal/model"
)

func main() {
    client := billing.New("http://localhost:9000")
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
cli := billing.New("http://localhost:9000",
    billing.DecodeHTTPError(func(statusCode int, contentType string, body []byte) error {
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
    "demo/pkg/billing"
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
    client := billing.New("http://localhost:9000",
        billing.LogRequest(),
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
    "demo/pkg/billing"
	"tgp/internal/model"
)

func main() {
    // Создаем клиент с метриками
    client := billing.New("http://localhost:9000",
        billing.WithMetrics(),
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