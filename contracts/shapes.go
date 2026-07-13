package contracts

import (
	"context"

	"demo/contracts/dto"
)

// Shapes — матрица DTO: алиасы, цепочки, внешние импорты.
//
// @tg http-prefix=api/v1
// @tg jsonRPC-server http-server log metrics
// @tg desc=`Проверка алиасов DTO и внешних типов`
type Shapes interface {
	// EchoEntity — JSON-RPC round-trip struct с алиасами.
	EchoEntity(ctx context.Context, entity dto.Entity) (out dto.Entity, err error)

	// ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
	ParseFilter(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)

	// ParseFilterDirect — прямой внешний тип в аргументе.
	ParseFilterDirect(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)

	// PostEntity — HTTP body с dto.Entity (swagger + HTTP client).
	//
	// @tg http-method=POST
	// @tg http-path=/shapes/entity
	// @tg summary=`Post entity with alias fields`
	PostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error)
}
