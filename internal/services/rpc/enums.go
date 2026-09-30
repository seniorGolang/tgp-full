package rpc

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) EchoPayload(_ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error) {

	out = body
	return
}

func (svc *Service) EchoRole(_ctx context.Context, role dto.Role) (out dto.Role, err error) {

	out = role
	return
}

func (svc *Service) EchoBare(_ctx context.Context, kind string) (out string, err error) {

	out = kind
	return
}
