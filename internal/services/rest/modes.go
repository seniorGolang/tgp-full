package rest

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) BodyHeader(_ctx context.Context, token string, body dto.Item) (ok bool, err error) {

	return token != "" && body.ID != "", nil
}

func (svc *Service) ExplicitHeader(_ctx context.Context, token string) (ok bool, err error) {

	return token != "", nil
}

func (svc *Service) ImplicitHeader(_ctx context.Context, locale string) (value string, err error) {

	if locale == "" {
		return "default-locale", nil
	}
	return locale, nil
}

func (svc *Service) ExplicitCookie(_ctx context.Context, session string) (ok bool, err error) {

	return session != "", nil
}

func (svc *Service) ImplicitCookie(_ctx context.Context, session string) (ok bool, err error) {

	if session == "" {
		return false, nil
	}
	return true, nil
}

func (svc *Service) BodyCookie(_ctx context.Context, ref string, body dto.Item) (ok bool, err error) {

	return ref != "" && body.Name != "", nil
}

func (svc *Service) ExplicitArgs(_ctx context.Context, q string) (value string, err error) {

	return q, nil
}

func (svc *Service) ImplicitArgs(_ctx context.Context, filter string) (value string, err error) {

	if filter == "" {
		return "default-filter", nil
	}
	return filter, nil
}

func (svc *Service) BodyArgs(_ctx context.Context, q string, body dto.Item) (ok bool, err error) {

	return q != "" && body.ID != "", nil
}
