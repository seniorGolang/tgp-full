package errs

import (
	"fmt"
)

// Error — ошибка домена с wire-формой (trKey, data, cause) и кодом.
//
// Транспортный контракт извлечения, одинаковый для любого транспорта:
//  1. ошибка, реализующая ExternalError(), разделяется на внешнюю и внутреннюю
//     формы — клиенту уходит внешняя; при отсутствии разделения внешняя форма —
//     сама ошибка;
//  2. код из Code() подставляется вторым шагом, просто заменяя код ошибки
//     (REST — HTTP-статус, JSON-RPC и стримы — код ошибки); отличается только
//     дефолтный код для ошибок без Code().
//
// Внутренняя форма (Internal) на wire не идёт: она видна в тексте Error(),
// доступна по цепочке Unwrap и остаётся в call-логе.
type Error struct {
	TrKey string `json:"trKey"`

	Data  any `json:"data,omitempty"`
	Cause any `json:"cause,omitempty"`

	msg      string
	errCode  int
	internal error // внутренняя форма; в JSON не маршалится
}

func makeError(msg, trKey string, code int) (err Error) {

	err = Error{msg: msg, TrKey: trKey, errCode: normalizeCode(code)}
	return
}

// normalizeCode — код обязателен и положителен: транспорты подставляют его
// как есть, ноль или минус исказил бы статус/код ответа. Дефолт — 500,
// симметрично дефолту клиентского декодера (decode.go).
func normalizeCode(code int) (normalized int) {

	if code <= 0 {
		return defaultErrCode
	}
	return code
}

func (e Error) Unwrap() (unwrapped error) {

	return e.internal
}

func (e Error) WithData(data any) (out Error) {

	e.Data = data
	out = e
	return
}

func (e Error) WithCustomMsg(msg string) (out Error) {

	e.msg = msg
	out = e
	return
}

func (e Error) SetCode(code int) (out Error) {

	e.errCode = normalizeCode(code)
	out = e
	return
}

func (e Error) SetCause(format string, a ...any) (out Error) {

	e.Cause = fmt.Sprintf(format, a...)
	out = e
	return
}

func (e Error) SetCauseRaw(v any) (out Error) {

	e.Cause = v
	out = e
	return
}

// Internal задаёт внутреннюю форму ошибки — по аналогии с причиной. Внешняя
// форма не меняется; внутренняя не уходит на wire, но видна в тексте Error()
// (внешний текст (внутренний текст)) и в цепочке Unwrap.
func (e Error) SetInternal(err error) (out Error) {

	e.internal = err
	out = e
	return
}

// ExternalError возвращает внешнюю форму: без разделения — саму ошибку,
// с разделением — копию без внутренней формы. Исходная ошибка с внутренней
// формой остаётся в call-логе.
func (e Error) ExternalError() (external error) {

	if e.internal == nil {
		return e
	}
	externalOnly := e
	externalOnly.internal = nil
	return externalOnly
}

// Error выводит текст внешней ошибки, а при наличии разделения — текст внешней
// ошибки и в скобках текст внутренней: «external (internal)».
func (e Error) Error() (errStr string) {

	errStr = e.msg
	if e.Data != nil {
		errStr = fmt.Sprintf("%s: %v", errStr, e.Data)
	}
	if e.Cause != nil {
		errStr = fmt.Sprintf("%s cause: %v", errStr, e.Cause)
	}
	if e.internal != nil {
		errStr = fmt.Sprintf("%s (%s)", errStr, e.internal.Error())
	}
	return errStr
}

func (e Error) Code() (code int) {

	return e.errCode
}
