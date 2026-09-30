# API Документация
Автоматически сгенерированная документация API для TypeScript клиента.
## Оглавление
- [Описание клиента](#описание-клиента)
  
**Контракты:**
  
- [BytesEvents](#contract-bytesevents)
  
- [CborEvents](#contract-cborevents)
  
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
  
  - [OPTIONS /api/v1/item/options](#contract-rest-options-api-v1-item-options)
  
  - [POST /api/v1/xml/echo](#contract-rest-post-api-v1-xml-echo)
  
- [RPC](#contract-rpc)
  
  - [Do](#contract-rpc-do)
  
  - [Echo](#contract-rpc-echo)
  
  - [Add](#contract-rpc-add)
  
  - [InlineSingle](#contract-rpc-inlinesingle)
  
  - [ReturnsError](#contract-rpc-returnserror)
  
  - [EchoAnnotated](#contract-rpc-echoannotated)
  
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
  
  - [dto](#dto)
  
    - [dto.Annotated](#type-dto.annotated)
  
    - [dto.AnnotatedInline](#type-dto.annotatedinline)
  
    - [dto.Entity](#type-dto.entity)
  
    - [dto.EnumPayload](#type-dto.enumpayload)
  
    - [dto.Event](#type-dto.event)
  
    - [dto.Item](#type-dto.item)
  
  
**Вспомогательные разделы:**
  
- [Batch запросы (JSON-RPC)](#batch-запросы-(json-rpc))
  
- [Обработка ошибок](#обработка-ошибок)
  
---
## Описание клиента
TypeScript клиент для работы с API. Клиент поддерживает JSON-RPC и HTTP методы.
  
Основные возможности:
  
- Поддержка JSON-RPC 2.0
- Поддержка HTTP методов (GET, POST, PUT, DELETE и др.)
- Отправка и приём бинарных данных (Blob, FormData для multipart)
- Batch запросы для JSON-RPC
- Автоматическая обработка ошибок
- Типизированные методы для всех контрактов
  
**Инициализация клиента:**
  
```typescript
import { Client } from './client';

const client = new Client('http://localhost:9000');
const enumsHTTP = client.enumsHTTP();

try {
  const result = await enumsHTTP.echoPayload({} as dto.EnumPayload);
  console.log('Result:', result);
} catch (error) {
  console.error('Error:', error);
}


```
  
**Инициализация с опциями:**
  
```typescript
import { Client } from './client';

// Инициализация клиента с опциями
const client = new Client('http://localhost:9000', {
  headers: {
    'Authorization': 'Bearer token123',
    'X-API-Key': 'api-key-value'
  }
});

const enumsHTTP = client.enumsHTTP();

try {
  const result = await enumsHTTP.echoPayload({} as dto.EnumPayload);
  console.log('Result:', result);
} catch (error) {
  console.error('Error:', error);
}


```
  
**Инициализация с кастомными заголовками:**
  
```typescript
import { Client } from './client';

// Инициализация клиента с кастомными заголовками
const client = new Client('http://localhost:9000', {
  headers: {
    'Authorization': 'Bearer token123',
    'X-API-Key': 'api-key-value',
    'X-Request-Sign': 'abc123def456'
  }
});

const enumsHTTP = client.enumsHTTP();

try {
  const result = await enumsHTTP.echoPayload({} as dto.EnumPayload);
  console.log('Result:', result);
} catch (error) {
  console.error('Error:', error);
}


```
  
**Инициализация с функциональными заголовками (динамические токены):**
  
Для случаев, когда заголовки должны вычисляться при каждом запросе (например, токены авторизации), можно использовать функцию:
  
```typescript
import { Client } from './client';

// Инициализация клиента с функциональными заголовками (для динамических токенов)
const client = new Client('http://localhost:9000', {
  headers: async () => {
    // Заголовки вычисляются при каждом запросе
    // Например, можно получить свежий токен из хранилища
    const token = await getAuthToken(); // ваша функция получения токена
    return {
      'Authorization': `Bearer ${token}`,
      'X-API-Key': 'api-key-value',
      'X-Request-Sign': generateRequestSign() // функция генерации подписи
    };
  }
});

const enumsHTTP = client.enumsHTTP();

try {
  const result = await enumsHTTP.echoPayload({} as dto.EnumPayload);
  console.log('Result:', result);
} catch (error) {
  console.error('Error:', error);
}


```
  
Функция заголовков может быть синхронной или асинхронной (возвращать Promise). При каждом запросе функция будет вызвана, что позволяет использовать актуальные токены авторизации.
  
---
<a id="contract-bytesevents"></a>
  
## BytesEvents
BytesEvents — встроенный kafka-codec=bytes (сырое тело, без JSON).
  
---
<a id="contract-cborevents"></a>
  
## CborEvents
CborEvents — встроенный kafka-codec=cbor.
  
---
<a id="contract-enums"></a>
  
## Enums
Enums — матрица типизированных enum и annotation-path для голых скаляров.
  
<a id="contract-enums-post-api-v1-enums-payload"></a>
  
### POST /api/v1/enums/payload
**Описание:** Echo enum payload
  
EchoPayload — DTO с Role/Priority, *Role и []Role.
  
**Сигнатура:**
  
```typescript
enumsHTTP.echoPayload(body: dto.EnumPayload): Promise<dto.EnumPayload>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `body` | `dto.EnumPayload` | [dto.EnumPayload](#type-dto.enumpayload) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `dto.EnumPayload` | [dto.EnumPayload](#type-dto.enumpayload) |

  
  
<a id="contract-enums-post-api-v1-enums-role"></a>
  
### POST /api/v1/enums/role
**Описание:** Echo typed Role
  
EchoRole — arg и result именованного string enum.
  
**Сигнатура:**
  
```typescript
enumsHTTP.echoRole(role: dto.Role): Promise<dto.Role>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `role` | `dto.Role` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `dto.Role` | - |

  
  
<a id="contract-enums-post-api-v1-enums-bare"></a>
  
### POST /api/v1/enums/bare
**Описание:** Echo bare string with enums annotation
  
EchoBare — голый string + sub-annotation enums (без named type).
  
**Сигнатура:**
  
```typescript
enumsHTTP.echoBare(kind: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `kind` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `string` | - |

  
  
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
  
```typescript
hybrid.rpcPing(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `message` | `string` | - |

  
  
<a id="contract-hybrid-get-api-v1-hybrid-echo"></a>
  
### GET /api/v1/hybrid/echo
**Описание:** Hybrid HTTP echo
  
HttpEcho — явный HTTP-метод на том же интерфейсе.
  
**Сигнатура:**
  
```typescript
hybridHTTP.httpEcho(msg: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `msg` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `string` | - |

  
  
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
  
```typescript
matrixHTTP.headerRequired(token: string): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `token` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-cookie-required"></a>
  
### GET /api/v1/annotations/cookie-required
**Описание:** Required cookie parameter
  
CookieRequired — explicit cookie и dot-notation required.
  
**Сигнатура:**
  
```typescript
matrixHTTP.cookieRequired(session: string): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `session` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-query-optional"></a>
  
### GET /api/v1/annotations/query-optional
**Описание:** Optional query parameter
  
QueryOptional — необязательный query-параметр (pointer).
  
**Сигнатура:**
  
```typescript
matrixHTTP.queryOptional(filter: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `filter` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-query-required"></a>
  
### GET /api/v1/annotations/query-required
**Описание:** Required query parameter
  
QueryRequired — обязательный query-параметр (value type).
  
**Сигнатура:**
  
```typescript
matrixHTTP.queryRequired(q: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `q` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-form"></a>
  
### POST /api/v1/annotations/form
**Описание:** FormBody — application/x-www-form-urlencoded и form: тег.
  
**Сигнатура:**
  
```typescript
matrixHTTP.formBody(name: string, optionalNote: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `name` | `string` | - |
| `optionalNote` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `displayName` | `string` | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-form-roundtrip"></a>
  
### POST /api/v1/annotations/form-roundtrip
**Описание:** Form-urlencoded request and response
  
FormRoundTrip — form request и form response.
  
**Сигнатура:**
  
```typescript
matrixHTTP.formRoundTrip(name: string, note: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `name` | `string` | - |
| `note` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `displayName` | `string` | - |

  
  
<a id="contract-matrix-post-api-v1-annotations-dto"></a>
  
### POST /api/v1/annotations/dto
**Описание:** Annotated DTO body
  
PostAnnotated — JSON body с аннотированным DTO.
  
**Сигнатура:**
  
```typescript
matrixHTTP.postAnnotated(body: dto.Annotated): Promise<dto.Annotated>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `body` | `dto.Annotated` | [dto.Annotated](#type-dto.annotated) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `result` | `dto.Annotated` | [dto.Annotated](#type-dto.annotated) |

  
  
<a id="contract-matrix-get-api-v1-annotations-inline-struct"></a>
  
### GET /api/v1/annotations/inline-struct
**Описание:** Inline struct response
  
InlineStructResult — json:inline для результата-структуры.
  
**Сигнатура:**
  
```typescript
matrixHTTP.inlineStructResult(): Promise<dto.AnnotatedInline>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `result` | `dto.AnnotatedInline` | [dto.AnnotatedInline](#type-dto.annotatedinline) |

  
  
<a id="contract-matrix-get-api-v1-annotations-deprecated"></a>
  
### GET /api/v1/annotations/deprecated
**Описание:** Deprecated operation
  
DeprecatedOp — устаревшая операция.
  
**Сигнатура:**
  
```typescript
matrixHTTP.deprecatedOp(): Promise<void>
```
  
  
<a id="contract-matrix-get-api-v1-annotations-arg-desc"></a>
  
### GET /api/v1/annotations/arg-desc
**Описание:** ArgDesc — dot-notation desc на аргументе.
  
**Сигнатура:**
  
```typescript
matrixHTTP.argDesc(token: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `token` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `message` | `string` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-method-tags"></a>
  
### GET /api/v1/annotations/method-tags
**Описание:** Method-level swagger tags
  
MethodSwaggerTags — переопределение swaggerTags на уровне метода.
  
**Сигнатура:**
  
```typescript
matrixHTTP.methodSwaggerTags(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `tag` | `string` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-inline-status"></a>
  
### GET /api/v1/annotations/inline-status
**Описание:** HTTP inline single result
  
InlineStatus — enableInlineSingle для HTTP-ответа.
  
**Сигнатура:**
  
```typescript
matrixHTTP.inlineStatus(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `status` | `string` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-result-header"></a>
  
### GET /api/v1/annotations/result-header
**Описание:** Result mapped to response header
  
ResultHeader — результат метода маппится в response header.
  
**Сигнатура:**
  
```typescript
matrixHTTP.resultHeader(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `correlationId` | `string` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-result-ids-header"></a>
  
### GET /api/v1/annotations/result-ids-header
**Описание:** CSV ids mapped to response header
  
ResultIDsHeader — CSV список в response header (client-ts parseCSVFormValue).
  
**Сигнатура:**
  
```typescript
matrixHTTP.resultIDsHeader(): Promise<number[] | null>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ids` | `number[] | null` | - |

  
  
<a id="contract-matrix-get-api-v1-annotations-parse-header"></a>
  
### GET /api/v1/annotations/parse-header
**Описание:** Strict Parse for typed header
  
ParseHeader — header со строгим token.Parse.
  
**Сигнатура:**
  
```typescript
matrixHTTP.parseHeader(code: token.Code): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `code` | `token.Code` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
---
<a id="contract-modes"></a>
  
## Modes
Modes — режимы маппинга http-headers / http-cookies / http-args.
  
<a id="contract-modes-post-api-v1-modes-body-header"></a>
  
### POST /api/v1/modes/body-header
**Описание:** Body mode header
  
BodyHeader — header в режиме body (overlay в JSON body, режим по умолчанию).
  
**Сигнатура:**
  
```typescript
modesHTTP.bodyHeader(token: string, body: dto.Item): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `token` | `string` | - |
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-header"></a>
  
### GET /api/v1/modes/explicit-header
**Описание:** Explicit header mode
  
ExplicitHeader — header в режиме explicit.
  
**Сигнатура:**
  
```typescript
modesHTTP.explicitHeader(token: string): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `token` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-header"></a>
  
### GET /api/v1/modes/implicit-header
**Описание:** Implicit header mode
  
ImplicitHeader — header в режиме implicit (скрыт от клиентского exchange).
  
**Сигнатура:**
  
```typescript
modesHTTP.implicitHeader(locale: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `locale` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-cookie"></a>
  
### GET /api/v1/modes/explicit-cookie
**Описание:** Explicit cookie mode
  
ExplicitCookie — cookie в режиме explicit.
  
**Сигнатура:**
  
```typescript
modesHTTP.explicitCookie(session: string): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `session` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-cookie"></a>
  
### GET /api/v1/modes/implicit-cookie
**Описание:** Implicit cookie mode
  
ImplicitCookie — cookie в режиме implicit.
  
**Сигнатура:**
  
```typescript
modesHTTP.implicitCookie(session: string): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `session` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-modes-post-api-v1-modes-body-cookie"></a>
  
### POST /api/v1/modes/body-cookie
**Описание:** Body mode cookie
  
BodyCookie — cookie в режиме body (overlay в JSON body).
  
**Сигнатура:**
  
```typescript
modesHTTP.bodyCookie(ref: string, body: dto.Item): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ref` | `string` | - |
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-modes-get-api-v1-modes-explicit-query"></a>
  
### GET /api/v1/modes/explicit-query
**Описание:** Explicit query mode
  
ExplicitArgs — query в режиме explicit.
  
**Сигнатура:**
  
```typescript
modesHTTP.explicitArgs(q: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `q` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-modes-get-api-v1-modes-implicit-query"></a>
  
### GET /api/v1/modes/implicit-query
**Описание:** Implicit query mode
  
ImplicitArgs — query в режиме implicit.
  
**Сигнатура:**
  
```typescript
modesHTTP.implicitArgs(filter: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `filter` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-modes-post-api-v1-modes-body-query"></a>
  
### POST /api/v1/modes/body-query
**Описание:** Body mode query
  
BodyArgs — query/arg в режиме body (overlay).
  
**Сигнатура:**
  
```typescript
modesHTTP.bodyArgs(q: string, body: dto.Item): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `q` | `string` | - |
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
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
  
```typescript
overridesHTTP.customPing(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `message` | `string` | - |

  
  
<a id="contract-overrides-get-api-v1-overrides-echo"></a>
  
### GET /api/v1/overrides/echo
**Описание:** Custom http-response writer
  
CustomEcho — кастомная запись HTTP-ответа через http-response.
  
**Сигнатура:**
  
```typescript
overridesHTTP.customEcho(text: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `text` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `echo` | `string` | - |

  
  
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
  
```typescript
restHTTP.getByPath(id: string): Promise<dto.Item | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `item` | `dto.Item | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-get-api-v1-rest-getbyquery"></a>
  
### GET /api/v1/REST/getByQuery
**Описание:** GetByQuery — GET с query-параметром.
  
**Сигнатура:**
  
```typescript
restHTTP.getByQuery(q: string): Promise<dto.Item[] | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `q` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `items` | `dto.Item[] | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-post-api-v1-item"></a>
  
### POST /api/v1/item
**Описание:** PostBody — POST с JSON body.
  
**Сигнатура:**
  
```typescript
restHTTP.postBody(body: dto.Item): Promise<dto.Item | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `item` | `dto.Item | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-put-api-v1-item-id"></a>
  
### PUT /api/v1/item/:id
**Описание:** Put — PUT с path и body.
  
**Сигнатура:**
  
```typescript
restHTTP.put(id: string, body: dto.Item): Promise<dto.Item | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `item` | `dto.Item | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-patch-api-v1-rest-patch"></a>
  
### PATCH /api/v1/REST/patch
**Описание:** Patch — PATCH с path и body.
  
**Сигнатура:**
  
```typescript
restHTTP.patch(id: string, body: dto.Item): Promise<dto.Item | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `item` | `dto.Item | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-delete-api-v1-item-id"></a>
  
### DELETE /api/v1/item/:id
**Описание:** Delete — DELETE с path.
  
**Сигнатура:**
  
```typescript
restHTTP.delete(id: string): Promise<void>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |

  
  
<a id="contract-rest-get-api-v1-with-header"></a>
  
### GET /api/v1/with-header
**Описание:** GetWithHeader — GET, аргумент из заголовка (explicit).
  
**Сигнатура:**
  
```typescript
restHTTP.getWithHeader(xCustom: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `xCustom` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-rest-get-api-v1-with-cookie"></a>
  
### GET /api/v1/with-cookie
**Описание:** GetWithCookie — GET, аргумент из cookie (explicit).
  
**Сигнатура:**
  
```typescript
restHTTP.getWithCookie(session: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `session` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-rest-post-api-v1-stream-upload"></a>
  
### POST /api/v1/stream/upload
**Описание:** Upload — один io.Reader: тело запроса одним потоком (не multipart).
  
**Upload:** тело запроса передаётся как `Blob` (аргумент `file`). Content-Type из аннотации `requestContentType` или `application/octet-stream`.
  
**Сигнатура:**
  
```typescript
restHTTP.upload(file: any): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `file` | `any` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `result` | `string` | - |

  
  
<a id="contract-rest-get-api-v1-stream-download"></a>
  
### GET /api/v1/stream/download
**Описание:** Download — один io.ReadCloser: тело ответа одним потоком (не multipart).
  
**Download:** тело ответа возвращается как `Blob` (`file`).
  
**Сигнатура:**
  
```typescript
restHTTP.download(): Promise<any>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `file` | `any` | - |

  
  
<a id="contract-rest-post-api-v1-stream-pipe"></a>
  
### POST /api/v1/stream/pipe
**Описание:** Pipe — in io.Reader, out io.ReadCloser: поток через (request body → response body).
  
**Upload:** тело запроса передаётся как `Blob` (аргумент `in`). Content-Type из аннотации `requestContentType` или `application/octet-stream`.
  
**Download:** тело ответа возвращается как `Blob` (`out`).
  
**Сигнатура:**
  
```typescript
restHTTP.pipe(input: any): Promise<any>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `input` | `any` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `any` | - |

  
  
<a id="contract-rest-post-api-v1-upload"></a>
  
### POST /api/v1/upload
**Описание:** MultipartUpload — один io.Reader + http-multipart (одна часть multipart).
  
**Upload (multipart):** тело запроса передаётся как `FormData` (multipart/form-data), части: `file`. Имя и Content-Type части — аннотации `http-part-name`, `http-part-content`.
  
**Сигнатура:**
  
```typescript
restHTTP.multipartUpload(file: any): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `file` | `any` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |

  
  
<a id="contract-rest-post-api-v1-upload-multi"></a>
  
### POST /api/v1/upload-multi
**Описание:** MultipartUploadMulti — несколько io.Reader → multipart (несколько частей).
  
**Upload (multipart):** тело запроса передаётся как `FormData` (multipart/form-data), части: `partA`, `partB`. Имя и Content-Type части — аннотации `http-part-name`, `http-part-content`.
  
**Сигнатура:**
  
```typescript
restHTTP.multipartUploadMulti(partA: any, partB: any): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `partA` | `any` | - |
| `partB` | `any` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `id` | `string` | - |

  
  
<a id="contract-rest-get-api-v1-download-multi"></a>
  
### GET /api/v1/download-multi
**Описание:** DownloadMultipart — несколько io.ReadCloser → multipart ответ.
  
**Download (multipart):** тело ответа возвращается как `FormData` (части: `part1`, `part2`), значения частей — `Blob`.
  
**Сигнатура:**
  
```typescript
restHTTP.downloadMultipart(): Promise<{ part1: any, part2: any }>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `part1` | `any` | - |
| `part2` | `any` | - |

  
  
<a id="contract-rest-post-api-v1-created"></a>
  
### POST /api/v1/created
**Описание:** PostWithSuccess — кастомный код успеха http-success=201.
  
**Сигнатура:**
  
```typescript
restHTTP.postWithSuccess(body: dto.Item): Promise<dto.Item | null>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `body` | `dto.Item` | [dto.Item](#type-dto.item) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `item` | `dto.Item | null` | [dto.Item](#type-dto.item) |

  
  
<a id="contract-rest-get-api-v1-error"></a>
  
### GET /api/v1/error
**Описание:** ReturnsError — возвращает errs.NotFound (проверка маппинга ошибок).
  
**Сигнатура:**
  
```typescript
restHTTP.returnsError(): Promise<void>
```
  
  
**Возможные ошибки:**
  
- `NotFound`
  
  
<a id="contract-rest-options-api-v1-item-options"></a>
  
### OPTIONS /api/v1/item/options
**Описание:** OptionsProbe — OPTIONS для проверки http-method.
  
**Сигнатура:**
  
```typescript
restHTTP.optionsProbe(): Promise<void>
```
  
  
<a id="contract-rest-post-api-v1-xml-echo"></a>
  
### POST /api/v1/xml/echo
**Описание:** XmlRoundTrip — XML request/response content types.
  
**Сигнатура:**
  
```typescript
restHTTP.xmlRoundTrip(payload: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `payload` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `string` | - |

  
  
---
<a id="contract-rpc"></a>
  
## RPC
RPC — контракт только JSON-RPC: все аспекты (метод без/с параметрами, batch, ошибки).
  
<a id="contract-rpc-do"></a>
  
### Do
**Описание:** Do — метод без параметров.
  
**Сигнатура:**
  
```typescript
rpc.do(): Promise<void>
```
  
  
<a id="contract-rpc-echo"></a>
  
### Echo
**Описание:** Echo — один параметр.
  
**Сигнатура:**
  
```typescript
rpc.echo(msg: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `msg` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `string` | - |

  
  
<a id="contract-rpc-add"></a>
  
### Add
**Описание:** Add — несколько параметров.
  
**Сигнатура:**
  
```typescript
rpc.add(a: number, b: number): Promise<number>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `a` | `number` | - |
| `b` | `number` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `sum` | `number` | - |

  
  
<a id="contract-rpc-inlinesingle"></a>
  
### InlineSingle
**Описание:** InlineSingle — один результат, enableInlineSingle (result без обёртки).
  
**Сигнатура:**
  
```typescript
rpc.inlineSingle(): Promise<string>
```
  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `value` | `string` | - |

  
  
<a id="contract-rpc-returnserror"></a>
  
### ReturnsError
**Описание:** ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
  
**Сигнатура:**
  
```typescript
rpc.returnsError(): Promise<void>
```
  
  
**Возможные ошибки:**
  
- `NotFound`
  
  
<a id="contract-rpc-echoannotated"></a>
  
### EchoAnnotated
**Описание:** Echo annotated DTO
  
EchoAnnotated — JSON-RPC с аннотированным DTO.
  
**Сигнатура:**
  
```typescript
rpc.echoAnnotated(payload: dto.Annotated): Promise<dto.Annotated>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `payload` | `dto.Annotated` | [dto.Annotated](#type-dto.annotated) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `dto.Annotated` | [dto.Annotated](#type-dto.annotated) |

  
  
<a id="contract-rpc-secretgreeting"></a>
  
### SecretGreeting
**Описание:** SecretGreeting — log-skip на аргументе метода.
  
**Сигнатура:**
  
```typescript
rpc.secretGreeting(secret: string, name: string): Promise<string>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `secret` | `string` | - |
| `name` | `string` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `greeting` | `string` | - |

  
  
---
<a id="contract-shapes"></a>
  
## Shapes
Shapes — матрица DTO: алиасы, цепочки, внешние импорты.
  
<a id="contract-shapes-echoentity"></a>
  
### EchoEntity
**Описание:** EchoEntity — JSON-RPC round-trip struct с алиасами.
  
**Сигнатура:**
  
```typescript
shapes.echoEntity(entity: dto.Entity): Promise<dto.Entity>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `entity` | `dto.Entity` | [dto.Entity](#type-dto.entity) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `out` | `dto.Entity` | [dto.Entity](#type-dto.entity) |

  
  
<a id="contract-shapes-parsefilter"></a>
  
### ParseFilter
**Описание:** ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
  
**Сигнатура:**
  
```typescript
shapes.parseFilter(filter: dto.AttrFilter): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `filter` | `dto.AttrFilter` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-shapes-parsefilterdirect"></a>
  
### ParseFilterDirect
**Описание:** ParseFilterDirect — прямой внешний тип в аргументе.
  
**Сигнатура:**
  
```typescript
shapes.parseFilterDirect(filter: dto.AttrFilter): Promise<boolean>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `filter` | `dto.AttrFilter` | - |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `ok` | `boolean` | - |

  
  
<a id="contract-shapes-post-api-v1-shapes-entity"></a>
  
### POST /api/v1/shapes/entity
**Описание:** Post entity with alias fields
  
PostEntity — HTTP body с dto.Entity (swagger + HTTP client).
  
**Сигнатура:**
  
```typescript
shapesHTTP.postEntity(body: dto.Entity): Promise<dto.Entity>
```
  
**Параметры:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `body` | `dto.Entity` | [dto.Entity](#type-dto.entity) |

  
**Возвращаемые значения:**
  
| Имя | Тип | Ссылка на тип |
|---------|---------|---------|
| `result` | `dto.Entity` | [dto.Entity](#type-dto.entity) |

  
  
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
  
<a id="dto"></a>
  
### dto
  
<a id="type-dto.annotated"></a>
  
#### dto.Annotated
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |
| `status` | `string` | Нет | Нет | Да | - |
| `note` | `string` | Нет | Нет | Да | - |
| `secret` | `string` | Нет | Нет | Да | - |
| `internal` | `string` | Нет | Нет | Да | - |

  
<a id="type-dto.annotatedinline"></a>
  
#### dto.AnnotatedInline
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `value` | `string` | Нет | Нет | Нет | - |

  
<a id="type-dto.entity"></a>
  
#### dto.Entity
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `ID` | Нет | Нет | Нет | - |
| `count` | `Count` | Нет | Нет | Нет | - |
| `filter` | `AttrFilter` | Нет | Нет | Нет | - |
| `tags` | `uid.ID[]` | Нет | Нет | Нет | - |

  
<a id="type-dto.enumpayload"></a>
  
#### dto.EnumPayload
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `role` | `Role` | Нет | Нет | Нет | - |
| `priority` | `Priority` | Нет | Нет | Нет | - |
| `optional` | `Role` | Нет | Да | Да | - |
| `roles` | `Role[]` | Нет | Нет | Да | - |

  
<a id="type-dto.event"></a>
  
#### dto.Event
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `message` | `string` | Нет | Нет | Нет | - |

  
<a id="type-dto.item"></a>
  
#### dto.Item
| Поле | Тип | Обязательное | Nullable | Omitempty | Ссылка на тип |
|---------|---------|---------|---------|---------|---------|
| `id` | `string` | Нет | Нет | Нет | - |
| `name` | `string` | Нет | Нет | Нет | - |

  
---
<a id="batch-запросы-(json-rpc)"></a>
  
## Batch запросы (JSON-RPC)
Для выполнения нескольких JSON-RPC запросов одновременно используйте метод `batch`. Это позволяет отправить несколько запросов в одном HTTP запросе.
  
**Пример использования:**
  
```typescript
import { Client } from './client';

const client = new Client('http://localhost:9000');

const hybridHTTP = client.hybridHTTP();

function callback1(message: string, error: Error | null) {
  if (error) {
    console.error('Error in Hybrid.RpcPing:', error);
    return;
  }
  console.log('Result:', message);
}

function callback2(error: Error | null) {
  if (error) {
    console.error('Error in Hybrid.Do:', error);
    return;
  }
}

// Создаем batch запрос с несколькими методами
const requests = [
  hybridHTTP.reqRpcPing(callback1),
  hybridHTTP.reqDo(callback2),
];

// Выполняем batch запрос
await client.batch(requests);

// Callback функции будут вызваны автоматически при получении ответов

```
  
---
<a id="обработка-ошибок"></a>
  
## Обработка ошибок
<a id="json-rpc-ошибки"></a>
  
### JSON-RPC ошибки
При работе с JSON-RPC клиентом ошибки обрабатываются автоматически. Если сервер возвращает ошибку в формате JSON-RPC 2.0, клиент выбрасывает исключение.
```typescript
import { Client } from './client';

const client = new Client('http://localhost:9000');
const hybrid = client.hybridHTTP();

try {
  const result = await hybrid.rpcPing();
} catch (error) {
  console.error('Error:', error);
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
При работе с HTTP клиентом ошибки обрабатываются автоматически. Если сервер возвращает HTTP статус код, отличный от ожидаемого успешного кода, клиент выбрасывает исключение.
```typescript
import { Client } from './client';

const client = new Client('http://localhost:9000');
const enumsHTTP = client.enumsHTTP();

try {
  const result = await enumsHTTP.echoPayload({} as dto.EnumPayload);
} catch (error) {
  console.error('HTTP Error:', error);
}
```
HTTP клиент автоматически проверяет статус код ответа и выбрасывает исключение, если код не соответствует ожидаемому успешному коду для метода.
  
---