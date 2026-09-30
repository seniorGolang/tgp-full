package kafka

import (
	"encoding/json"
	"errors"
)

// Proto — демо-кодек для @tg kafka-codec=proto (JSON stand-in, не protobuf wire).
// Показывает регистрацию через pub/sub Option Codec("proto", …).
type Proto struct{}

// Marshal кодирует значение в JSON-байты.
func (Proto) Marshal(value any) (data []byte, err error) {

	if value == nil {
		return nil, errors.New("proto codec: value is nil")
	}
	return json.Marshal(value)
}

// Unmarshal декодирует JSON-байты в value.
func (Proto) Unmarshal(data []byte, value any) (err error) {

	if value == nil {
		return errors.New("proto codec: destination is nil")
	}
	return json.Unmarshal(data, value)
}
