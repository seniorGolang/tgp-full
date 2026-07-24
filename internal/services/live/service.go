package live

import (
	"context"
	"time"

	"demo/contracts/dto"
)

type Service struct{}

func New() (svc *Service) {

	return &Service{}
}

func (svc *Service) Subscribe(ctx context.Context, symbol string, token string) (ticks <-chan dto.Tick, count int, err error) {

	prices := []float64{42150.25, 42158.40, 42172.15}
	count = len(prices)
	out := make(chan dto.Tick, len(prices))
	go func() {
		defer close(out)
		for i, price := range prices {
			select {
			case <-ctx.Done():
				return
			case out <- dto.Tick{Symbol: symbol, Price: price, Meta: token}:
			}
			if i+1 >= len(prices) {
				continue
			}
			select {
			case <-ctx.Done():
				return
			case <-time.After(40 * time.Millisecond):
			}
		}
	}()
	return out, count, nil
}

func (svc *Service) Ingest(ctx context.Context, batchID string, samples <-chan dto.Sample) (accepted int, rejected int, err error) {

	_ = batchID
	for {
		select {
		case <-ctx.Done():
			err = ctx.Err()
			return
		case sample, open := <-samples:
			if !open {
				return
			}
			if sample.Name != "" {
				accepted++
			} else {
				rejected++
			}
		}
	}
}

func (svc *Service) Chat(ctx context.Context, room string, in <-chan dto.ChatIn) (out <-chan dto.ChatOut, err error) {

	ch := make(chan dto.ChatOut, 8)
	go func() {
		defer close(ch)
		for {
			select {
			case <-ctx.Done():
				return
			case msg, open := <-in:
				if !open {
					return
				}
				select {
				case <-ctx.Done():
					return
				case ch <- dto.ChatOut{Text: room + ":" + msg.Text, Echo: true}:
				}
			}
		}
	}()
	out = ch
	return
}

func (svc *Service) emitMeta(ctx context.Context, symbol string, meta string) (ticks <-chan dto.Tick, err error) {

	out := make(chan dto.Tick, 1)
	go func() {
		defer close(out)
		select {
		case <-ctx.Done():
			return
		case out <- dto.Tick{Symbol: symbol, Price: 1, Meta: meta}:
		}
	}()
	ticks = out
	return
}

func (svc *Service) HeaderExplicit(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "header-explicit:"+room+":"+token)
}

func (svc *Service) HeaderBody(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "header-body:"+room+":"+token)
}

func (svc *Service) HeaderImplicit(ctx context.Context, room string, locale string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "header-implicit:"+room+":"+locale)
}

func (svc *Service) CookieExplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "cookie-explicit:"+room+":"+session)
}

func (svc *Service) CookieBody(ctx context.Context, room string, ref string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "cookie-body:"+room+":"+ref)
}

func (svc *Service) CookieImplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "cookie-implicit:"+room+":"+session)
}

func (svc *Service) QueryExplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "query-explicit:"+room+":"+filter)
}

func (svc *Service) QueryBody(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "query-body:"+room+":"+filter)
}

func (svc *Service) QueryImplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error) {

	return svc.emitMeta(ctx, symbol, "query-implicit:"+room+":"+filter)
}
