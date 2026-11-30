package contracts

import (
	"context"

	"demo/contracts/dto"
	"demo/pkg/token"
)

// Matrix — матрица аннотаций для swagger, server и клиентов.
//
// @tg http-prefix=api/v1
// @tg http-server log metrics trace
// @tg log-skip=token,session
// @tg swaggerTags=Annotations,demo
// @tg tagDesc.Annotations=`Демонстрация форматов аннотаций`
// @tg tagDesc.demo=`Дополнительный тег группировки`
// @tg desc=`file:docs/api.md#Matrix`
type Matrix interface {
	// HeaderRequired — explicit header и dot-notation required.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/header-required
	// @tg http-headers=token|X-Auth-Token|explicit
	// @tg token.required
	// @tg summary=`Required header parameter`
	// @tg desc=`Демонстрирует explicit header и token.required`
	HeaderRequired(ctx context.Context, token string) (ok bool, err error)

	// CookieRequired — explicit cookie и dot-notation required.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/cookie-required
	// @tg http-cookies=session|SessionId|explicit
	// @tg session.required
	// @tg summary=`Required cookie parameter`
	CookieRequired(ctx context.Context, session string) (ok bool, err error)

	// QueryOptional — необязательный query-параметр (pointer).
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/query-optional
	// @tg http-args=filter|filter
	// @tg summary=`Optional query parameter`
	QueryOptional(ctx context.Context, filter *string) (value string, err error)

	// QueryRequired — обязательный query-параметр (value type).
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/query-required
	// @tg http-args=q|q
	// @tg q.required
	// @tg summary=`Required query parameter`
	QueryRequired(ctx context.Context, q string) (value string, err error)

	// FormBody — application/x-www-form-urlencoded и form: тег.
	//
	// @tg http-method=POST
	// @tg http-path=/annotations/form
	// @tg requestContentType=application/x-www-form-urlencoded
	// @tg name.tags=form:displayName
	// @tg optionalNote.tags=form:note
	// @tg requestBodyDesc=`Форма с переименованным полем displayName`
	FormBody(ctx context.Context, name string, optionalNote *string) (displayName string, err error)

	// FormRoundTrip — form request и form response.
	//
	// @tg http-method=POST
	// @tg http-path=/annotations/form-roundtrip
	// @tg requestContentType=application/x-www-form-urlencoded
	// @tg responseContentType=application/x-www-form-urlencoded
	// @tg name.tags=form:displayName
	// @tg note.tags=form:note
	// @tg desc=`file:docs/api.md#FormRoundTrip`
	// @tg summary=`Form-urlencoded request and response`
	FormRoundTrip(ctx context.Context, name string, note *string) (displayName string, err error)

	// PostAnnotated — JSON body с аннотированным DTO.
	//
	// @tg http-method=POST
	// @tg http-path=/annotations/dto
	// @tg requestBodyDesc=`Тело запроса с dto.Annotated`
	// @tg summary=`Annotated DTO body`
	PostAnnotated(ctx context.Context, body dto.Annotated) (result dto.Annotated, err error)

	// InlineStructResult — json:inline для результата-структуры.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/inline-struct
	// @tg result.tags=json:inline
	// @tg summary=`Inline struct response`
	InlineStructResult(ctx context.Context) (result dto.AnnotatedInline, err error)

	// DeprecatedOp — устаревшая операция.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/deprecated
	// @tg deprecated
	// @tg summary=`Deprecated operation`
	DeprecatedOp(ctx context.Context) (err error)

	// ArgDesc — dot-notation desc на аргументе.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/arg-desc
	// @tg http-headers=token|X-Token|explicit
	// @tg token.desc=`Bearer token from dot notation`
	// @tg token.required
	ArgDesc(ctx context.Context, token string) (message string, err error)

	// MethodSwaggerTags — переопределение swaggerTags на уровне метода.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/method-tags
	// @tg swaggerTags=AnnotationsOverride
	// @tg summary=`Method-level swagger tags`
	MethodSwaggerTags(ctx context.Context) (tag string, err error)

	// InlineStatus — enableInlineSingle для HTTP-ответа.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/inline-status
	// @tg enableInlineSingle
	// @tg summary=`HTTP inline single result`
	InlineStatus(ctx context.Context) (status string, err error)

	// ResultHeader — результат метода маппится в response header.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/result-header
	// @tg http-headers=correlationId|X-Correlation-Id
	// @tg summary=`Result mapped to response header`
	ResultHeader(ctx context.Context) (correlationId string, err error)

	// ResultIDsHeader — CSV список в response header (client-ts parseCSVFormValue).
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/result-ids-header
	// @tg http-headers=ids|X-Item-Ids
	// @tg summary=`CSV ids mapped to response header`
	ResultIDsHeader(ctx context.Context) (ids []int64, err error)

	// ParseHeader — header со строгим token.Parse.
	//
	// @tg http-method=GET
	// @tg http-path=/annotations/parse-header
	// @tg http-headers=code|X-Parse-Code|explicit
	// @tg code.required
	// @tg summary=`Strict Parse for typed header`
	ParseHeader(ctx context.Context, code token.Code) (value string, err error)
}
