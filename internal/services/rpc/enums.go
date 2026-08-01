package rpc

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) EchoPayload(ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error) {

	out = body
	return
}

func (svc *Service) EchoRole(ctx context.Context, role dto.Role) (out dto.Role, err error) {

	out = role
	return
}

func (svc *Service) EchoBare(ctx context.Context, kind string) (out string, err error) {

	out = kind
	return
}
