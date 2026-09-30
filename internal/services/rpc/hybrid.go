package rpc

import "context"

func (svc *Service) RpcPing(_ctx context.Context) (message string, err error) {

	return "hybrid-pong", nil
}

func (svc *Service) HttpEcho(_ctx context.Context, msg string) (out string, err error) {

	return "hybrid:" + msg, nil
}
