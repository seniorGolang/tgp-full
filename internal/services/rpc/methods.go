package rpc

import (
	"context"
	"errors"

	"demo/pkg/errs"

	"demo/contracts/dto"
)

func (svc *Service) Do(_ctx context.Context) (err error) {

	return nil
}

func (svc *Service) Echo(_ctx context.Context, msg string) (out string, err error) {

	return msg, nil
}

func (svc *Service) Add(_ctx context.Context, a int, b int) (sum int, err error) {

	return a + b, nil
}

func (svc *Service) InlineSingle(_ctx context.Context) (value string, err error) {

	return "inline-value", nil
}

func (svc *Service) ReturnsError(_ctx context.Context) (err error) {

	return errs.NotFound
}

func (svc *Service) ReturnsErrorWithData(_ctx context.Context, id string) (err error) {

	return errs.NotFound.WithData(map[string]string{"id": id})
}

func (svc *Service) ReturnsInternal(_ctx context.Context) (err error) {

	return errs.Internal.SetInternal(errors.New("reason: boom"))
}

func (svc *Service) EchoAnnotated(_ctx context.Context, payload dto.Annotated) (out dto.Annotated, err error) {

	return payload, nil
}

func (svc *Service) EchoComposite(_ctx context.Context, payload dto.Composite) (out dto.Composite, err error) {

	return payload, nil
}

func (svc *Service) SecretGreeting(_ctx context.Context, _secret string, name string) (greeting string, err error) {

	return "hello " + name, nil
}
