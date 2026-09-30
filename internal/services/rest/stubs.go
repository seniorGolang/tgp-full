package rest

import "context"

func (svc *Service) CustomPing(_ctx context.Context) (message string, err error) {

	return "unused-stub", nil
}

func (svc *Service) CustomEcho(_ctx context.Context, text string) (echo string, err error) {

	return text, nil
}
