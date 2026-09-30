package token

import "errors"

// Code — доменный скаляр для header/cookie/query со строгим Parse.
type Code string

// Parse строго преобразует строку в Code; пустое значение — ошибка.
func Parse(value string) (code Code, err error) {

	if value == "" {
		err = errors.New("token.Code: empty value")
		return
	}
	code = Code(value)
	return
}

// String возвращает wire-представление.
func (code Code) String() (value string) {

	value = string(code)
	return
}
