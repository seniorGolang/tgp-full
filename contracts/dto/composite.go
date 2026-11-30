package dto

import "demo/pkg/uid"

// Composite — матрица схем OpenAPI: desc на скаляре, $ref (allOf), массиве и pointer (oneOf nullable).
type Composite struct {
	// @tg required
	// @tg desc=`Scalar field with description`
	Name string `json:"name"`

	// @tg desc=`Struct field carried by $ref`
	Child Item `json:"child"`

	// @tg desc=`Array field with description`
	Items []Item `json:"items,omitempty"`

	// @tg desc=`Pointer field — oneOf with null`
	Maybe *Item `json:"maybe,omitempty"`

	// @tg desc=`External element pointers`
	Tags []*uid.ID `json:"tags,omitempty"`
}
