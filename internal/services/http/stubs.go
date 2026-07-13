package http

import "context"

func (svc *Service) CustomPing(ctx context.Context) (message string, err error) {

	return "unused-stub", nil
}

func (svc *Service) CustomEcho(ctx context.Context, text string) (echo string, err error) {

	return text, nil
}
