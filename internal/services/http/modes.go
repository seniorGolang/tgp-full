package http

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) BodyHeader(ctx context.Context, token string, body dto.Item) (ok bool, err error) {

	return token != "" && body.ID != "", nil
}

func (svc *Service) ImplicitHeader(ctx context.Context, locale string) (value string, err error) {

	if locale == "" {
		return "default-locale", nil
	}
	return locale, nil
}

func (svc *Service) ExplicitCookie(ctx context.Context, session string) (ok bool, err error) {

	return session != "", nil
}

func (svc *Service) BodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error) {

	return ref != "" && body.Name != "", nil
}
