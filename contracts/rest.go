package contracts

import (
	"context"
	"io"

	"demo/contracts/dto"
	"demo/pkg/token"
)

// HTTP — контракт только HTTP: все аспекты сервера (method, path, query, headers, cookies, body, multipart, errors).
//
// @tg http-prefix=api/v1
// @tg http-server log metrics trace
type REST interface {
	// GetByPath — GET с параметром пути (:id).
	// @tg http-method=GET
	// @tg http-path=/item/:id
	GetByPath(ctx context.Context, id string) (item *dto.Item, err error)

	// GetByQuery — GET с query-параметром.
	// @tg http-method=GET
	// @tg http-args=q|q
	GetByQuery(ctx context.Context, q string) (items []dto.Item, err error)

	// PostBody — POST с JSON body.
	// @tg http-method=POST
	// @tg http-path=/item
	PostBody(ctx context.Context, body dto.Item) (item *dto.Item, err error)

	// Put — PUT с path и body.
	// @tg http-method=PUT
	// @tg http-path=/item/:id
	Put(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)

	// Patch — PATCH с path и body.
	// @tg http-method=PATCH
	// @tg http-args=id|id
	Patch(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)

	// Delete — DELETE с path.
	// @tg http-method=DELETE
	// @tg http-path=/item/:id
	Delete(ctx context.Context, id string) (err error)

	// GetWithHeader — GET, аргумент из заголовка (explicit).
	// @tg http-method=GET
	// @tg http-path=/with-header
	// @tg http-headers=xCustom|X-Custom|explicit
	GetWithHeader(ctx context.Context, xCustom string) (value string, err error)

	// GetWithCookie — GET, аргумент из cookie (explicit).
	// @tg http-method=GET
	// @tg http-path=/with-cookie
	// @tg http-cookies=session|SessionId|explicit
	GetWithCookie(ctx context.Context, session string) (value string, err error)

	// Upload — один io.Reader: тело запроса одним потоком (не multipart).
	// @tg http-method=POST
	// @tg http-path=/stream/upload
	Upload(ctx context.Context, file io.Reader) (result string, err error)

	// Download — один io.ReadCloser: тело ответа одним потоком (не multipart).
	// @tg http-method=GET
	// @tg http-path=/stream/download
	// @tg responseContentType=application/octet-stream
	Download(ctx context.Context) (file io.ReadCloser, err error)

	// Pipe — in io.Reader, out io.ReadCloser: поток через (request body → response body).
	// @tg http-method=POST
	// @tg http-path=/stream/pipe
	// @tg requestContentType=application/octet-stream
	// @tg responseContentType=application/octet-stream
	Pipe(ctx context.Context, in io.Reader) (out io.ReadCloser, err error)

	// MultipartUpload — один io.Reader + http-multipart (одна часть multipart).
	// @tg http-method=POST
	// @tg http-path=/upload
	// @tg http-multipart
	// @tg http-part-name=file|file
	// @tg http-part-content=file|application/octet-stream
	MultipartUpload(ctx context.Context, file io.Reader) (id string, err error)

	// MultipartUploadMulti — несколько io.Reader → multipart (несколько частей).
	// @tg http-method=POST
	// @tg http-path=/upload-multi
	// @tg http-part-name=partA|partA,partB|partB
	// @tg http-part-content=partA|text/plain,partB|application/octet-stream
	MultipartUploadMulti(ctx context.Context, partA io.Reader, partB io.Reader) (id string, err error)

	// DownloadMultipart — несколько io.ReadCloser → multipart ответ.
	// @tg http-method=GET
	// @tg http-path=/download-multi
	// @tg http-part-name=part1|part1,part2|part2
	// @tg http-part-content=part1|text/plain,part2|application/octet-stream
	DownloadMultipart(ctx context.Context) (part1 io.ReadCloser, part2 io.ReadCloser, err error)

	// PostWithSuccess — кастомный код успеха http-success=201.
	// @tg http-method=POST
	// @tg http-path=/created
	// @tg http-success=201
	PostWithSuccess(ctx context.Context, body dto.Item) (item *dto.Item, err error)

	// ReturnsError — возвращает errs.NotFound (проверка маппинга ошибок).
	// @tg http-method=GET
	// @tg http-path=/error
	ReturnsError(ctx context.Context) (err error)

	// ReturnsErrorData — ошибка с data (trKey/data passthrough в HTTP-ответе).
	// @tg http-method=GET
	// @tg http-path=/error-data
	// @tg http-args=id|id
	ReturnsErrorData(ctx context.Context, id string) (err error)

	// QueryScalars — указательные не-строковые скаляры в query (deref внутри fmt.Sprint).
	// @tg http-method=GET
	// @tg http-path=/query/scalars
	// @tg http-args=count|count,ratio|ratio,enabled|enabled
	QueryScalars(ctx context.Context, count *int, ratio *float64, enabled *bool) (out string, err error)

	// QuerySlice — CSV-слайсы в query, включая внешний именованный тип элемента.
	// @tg http-method=GET
	// @tg http-path=/query/slice
	// @tg http-args=ids|ids,codes|codes
	QuerySlice(ctx context.Context, ids []int64, codes []token.Code) (out string, err error)

	// QueryRequiredMix — path-параметр в середине пути + required и optional query.
	// @tg http-method=GET
	// @tg http-path=/item/:id/details
	// @tg http-args=q|q,limit|lim
	// @tg q.required
	QueryRequiredMix(ctx context.Context, id string, q string, limit *int) (value string, err error)

	// OptionsProbe — OPTIONS для проверки http-method.
	// @tg http-method=OPTIONS
	// @tg http-path=/item/options
	OptionsProbe(ctx context.Context) (err error)

	// XmlRoundTrip — XML request/response content types.
	// @tg http-method=POST
	// @tg http-path=/xml/echo
	// @tg requestContentType=application/xml
	// @tg responseContentType=application/xml
	XmlRoundTrip(ctx context.Context, payload string) (out string, err error)
}
