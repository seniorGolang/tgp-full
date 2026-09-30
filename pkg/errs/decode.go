package errs

import (
	"encoding/json"
	"errors"
	"fmt"
)

// decodedError — ошибка, собранная из JSON ответа (trKey, Data, Cause).
// Реализует error и при необходимости withErrorCode (Code() int) для клиента cligo.
type decodedError struct {
	msg   string
	trKey string
	data  any
	cause any
	code  int
}

func (e *decodedError) Error() string {

	if e.msg == "" {
		return e.trKey
	}
	if e.data != nil {
		return e.msg + fmt.Sprintf(": %v", e.data)
	}
	if e.cause != nil {
		return e.msg + fmt.Sprintf(" cause: %v", e.cause)
	}
	return e.msg
}

func (e *decodedError) Code() int {

	return e.code
}

// trKeyToMessage — маппинг trKey в человекочитаемое сообщение для Error().
var trKeyToMessage = map[string]string{
	"notFound":       "not found",
	"internal":       "internal error",
	"conflict":       "conflict on input data",
	"forbidden":      "forbidden",
	"badRequest":     "bad request",
	"deprecated":     "deprecated",
	"alreadyExist":   "already exist",
	"accessDenied":   "access denied",
	"unauthorized":   "you are not authorized",
	"notImplemented": "not implemented",
}

// trKeyToCode — маппинг trKey в HTTP-код для withErrorCode.
var trKeyToCode = map[string]int{
	"notFound":       404,
	"internal":       500,
	"conflict":       409,
	"forbidden":      403,
	"badRequest":     400,
	"deprecated":     501,
	"alreadyExist":   409,
	"accessDenied":   401,
	"unauthorized":   401,
	"notImplemented": 501,
}

const defaultErrCode = 500

// errorPayload — структура JSON тела ошибки HTTP (trKey, Data, Cause).
type errorPayload struct {
	TrKey string `json:"trKey"`
	Data  any    `json:"data,omitempty"`
	Cause any    `json:"cause,omitempty"`
}

// errorPayloadJSONRPC — структура JSON-RPC error (code, message, data).
type errorPayloadJSONRPC struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
	Data    any    `json:"data,omitempty"`
}

// DecodeError парсит JSON в формате HTTP (trKey, Data, Cause) или JSON-RPC (code, message, data)
// и возвращает ошибку для cligo.ErrorDecoder.
// Соответствует сигнатуре cligo.ErrorDecoder: func(json.RawMessage) error.
func DecodeError(errData json.RawMessage) (err error) {

	if len(errData) == 0 {
		return errors.New("decode error body: empty")
	}

	// Пробуем формат HTTP (trKey).
	var p errorPayload
	if err = json.Unmarshal(errData, &p); err == nil && p.TrKey != "" {
		msg := trKeyToMessage[p.TrKey]
		if msg == "" {
			msg = p.TrKey
		}
		code := trKeyToCode[p.TrKey]
		if code == 0 {
			code = defaultErrCode
		}
		return &decodedError{
			msg:   msg,
			trKey: p.TrKey,
			data:  p.Data,
			cause: p.Cause,
			code:  code,
		}
	}

	// Пробуем формат JSON-RPC (code, message).
	var rpc errorPayloadJSONRPC
	if err = json.Unmarshal(errData, &rpc); err != nil {
		return fmt.Errorf("decode error body: %w", err)
	}
	msg := rpc.Message
	if msg == "" {
		msg = fmt.Sprintf("error %d", rpc.Code)
	}
	code := rpc.Code
	if code == 0 {
		code = defaultErrCode
	}
	return &decodedError{
		msg:   msg,
		trKey: "",
		data:  rpc.Data,
		cause: nil,
		code:  code,
	}
}
