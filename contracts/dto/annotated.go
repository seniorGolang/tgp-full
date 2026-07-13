package dto

// Annotated — DTO с полными аннотациями полей для swagger и клиентов.
type Annotated struct {
	// @tg required
	// @tg desc=`Unique identifier`
	// @tg format=uuid
	// @tg type=string
	// @tg example=550e8400-e29b-41d4-a716-446655440000
	ID string `json:"id"`

	// @tg required
	// @tg desc=`Display name`
	Name string `json:"name"`

	// @tg enums=active,inactive,pending
	// @tg desc=`Item status`
	Status string `json:"status,omitempty"`

	// @tg desc=`Optional note`
	Note string `json:"note,omitempty"`

	// @tg desc=`Sensitive value excluded from logs`
	// @tg log-skip
	Secret string `json:"secret,omitempty"`

	// @tg desc=`Hidden in dumper output`
	// @tg tags=dumper:hide
	Internal string `json:"internal,omitempty"`
}

// AnnotatedInline — вложенная структура для json:inline в ответе.
type AnnotatedInline struct {
	// @tg required
	// @tg desc=`Inline field value`
	Value string `json:"value"`
}
