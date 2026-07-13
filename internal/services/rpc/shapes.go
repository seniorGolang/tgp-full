package rpc

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) EchoEntity(ctx context.Context, entity dto.Entity) (out dto.Entity, err error) {

	return entity, nil
}

func (svc *Service) ParseFilter(ctx context.Context, filter dto.AttrFilter) (ok bool, err error) {

	ok = filter.Scope != ""
	return
}

func (svc *Service) ParseFilterDirect(ctx context.Context, filter dto.AttrFilter) (ok bool, err error) {

	ok = filter.Scope != ""
	return
}

func (svc *Service) PostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error) {

	result = body
	return
}
