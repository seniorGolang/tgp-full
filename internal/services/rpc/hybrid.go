package rpc

import "context"

func (svc *Service) RpcPing(ctx context.Context) (message string, err error) {

	return "hybrid-pong", nil
}

func (svc *Service) HttpEcho(ctx context.Context, msg string) (out string, err error) {

	return "hybrid:" + msg, nil
}
