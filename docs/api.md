# Matrix

Контракт Matrix демонстрирует полный набор форматов `@tg`-аннотаций для
HTTP: required-параметры, form-urlencoded, inline, deprecated, result→header,
CSV в response header и строгий `Parse` для доменного типа.

Текст этой секции подставляется в OpenAPI через `file:docs/api.md#Matrix`.

# FormRoundTrip

Round-trip `application/x-www-form-urlencoded`: тело запроса и ответа кодируются
как form, имена полей задаются тегами `form:`.
