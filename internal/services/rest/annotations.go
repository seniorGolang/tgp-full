package rest

import (
	"context"

	"demo/contracts/dto"
	"demo/pkg/token"
)

func (svc *Service) HeaderRequired(_ctx context.Context, token string) (ok bool, err error) {

	return token != "", nil
}

func (svc *Service) CookieRequired(_ctx context.Context, session string) (ok bool, err error) {

	return session != "", nil
}

func (svc *Service) QueryOptional(_ctx context.Context, filter *string) (value string, err error) {

	if filter == nil {
		return "no-filter", nil
	}
	return *filter, nil
}

func (svc *Service) QueryRequired(_ctx context.Context, q string) (value string, err error) {

	return q, nil
}

func (svc *Service) FormBody(_ctx context.Context, name string, optionalNote *string) (displayName string, err error) {

	displayName = name
	if optionalNote != nil {
		displayName += ":" + *optionalNote
	}
	return displayName, nil
}

func (svc *Service) FormRoundTrip(ctx context.Context, name string, note *string) (displayName string, err error) {

	return svc.FormBody(ctx, name, note)
}

func (svc *Service) PostAnnotated(_ctx context.Context, body dto.Annotated) (result dto.Annotated, err error) {

	return body, nil
}

func (svc *Service) InlineStructResult(_ctx context.Context) (result dto.AnnotatedInline, err error) {

	return dto.AnnotatedInline{Value: "inline-struct"}, nil
}

func (svc *Service) DeprecatedOp(_ctx context.Context) (err error) {

	return nil
}

func (svc *Service) ArgDesc(_ctx context.Context, token string) (message string, err error) {

	return "token:" + token, nil
}

func (svc *Service) MethodSwaggerTags(_ctx context.Context) (tag string, err error) {

	return "AnnotationsOverride", nil
}

func (svc *Service) InlineStatus(_ctx context.Context) (status string, err error) {

	return "ok", nil
}

func (svc *Service) ResultHeader(_ctx context.Context) (correlationId string, err error) {

	return "corr-e2e-1", nil
}

func (svc *Service) ResultIDsHeader(_ctx context.Context) (ids []int64, err error) {

	return []int64{4, 5, 18}, nil
}

func (svc *Service) ParseHeader(_ctx context.Context, code token.Code) (value string, err error) {

	return code.String(), nil
}
