package dto

import (
	"github.com/google/uuid"

	"demo/pkg/filters"
)

type ID = uuid.UUID
type AttrFilter = filters.AttrFilter
type Count int
