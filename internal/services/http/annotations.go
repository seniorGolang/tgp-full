package http

import (
	"context"

	"demo/contracts/dto"
)

func (svc *Service) HeaderRequired(ctx context.Context, token string) (ok bool, err error) {

	return token != "", nil
}

func (svc *Service) CookieRequired(ctx context.Context, session string) (ok bool, err error) {

	return session != "", nil
}

func (svc *Service) QueryOptional(ctx context.Context, filter *string) (value string, err error) {

	if filter == nil {
		return "no-filter", nil
	}
	return *filter, nil
}

func (svc *Service) QueryRequired(ctx context.Context, q string) (value string, err error) {

	return q, nil
}

func (svc *Service) FormBody(ctx context.Context, name string, optionalNote *string) (displayName string, err error) {

	displayName = name
	if optionalNote != nil {
		displayName += ":" + *optionalNote
	}
	return displayName, nil
}

func (svc *Service) PostAnnotated(ctx context.Context, body dto.Annotated) (result dto.Annotated, err error) {

	return body, nil
}

func (svc *Service) InlineStructResult(ctx context.Context) (result dto.AnnotatedInline, err error) {

	return dto.AnnotatedInline{Value: "inline-struct"}, nil
}

func (svc *Service) DeprecatedOp(ctx context.Context) (err error) {

	return nil
}

func (svc *Service) ArgDesc(ctx context.Context, token string) (message string, err error) {

	return "token:" + token, nil
}

func (svc *Service) MethodSwaggerTags(ctx context.Context) (tag string, err error) {

	return "AnnotationsOverride", nil
}

func (svc *Service) InlineStatus(ctx context.Context) (status string, err error) {

	return "ok", nil
}

func (svc *Service) ResultHeader(ctx context.Context) (correlationId string, err error) {

	return "corr-e2e-1", nil
}
