package live

import (
	"context"
	"testing"
	"time"

	"demo/contracts/dto"
)

func TestSubscribeEmitsTicksAndCount(t *testing.T) {

	svc := New()
	ctx := context.Background()

	ticks, count, err := svc.Subscribe(ctx, "BTC", "tok")
	if err != nil {
		t.Fatalf("Subscribe: %v", err)
	}
	if count != 3 {
		t.Fatalf("count: got %d want 3", count)
	}

	var got []dto.Tick
	for tick := range ticks {
		got = append(got, tick)
	}
	if len(got) != 3 {
		t.Fatalf("ticks: got %d want 3", len(got))
	}
	if got[0].Symbol != "BTC" || got[0].Meta != "tok" {
		t.Fatalf("first tick: %+v", got[0])
	}
	if !(got[0].Price < got[1].Price && got[1].Price < got[2].Price) {
		t.Fatalf("prices should rise: %+v", got)
	}
}

func TestSubscribeCancelsOnContext(t *testing.T) {

	svc := New()
	ctx, cancel := context.WithCancel(context.Background())
	cancel()

	ticks, _, err := svc.Subscribe(ctx, "ETH", "t")
	if err != nil {
		t.Fatalf("Subscribe: %v", err)
	}

	deadline := time.After(time.Second)
	for {
		select {
		case _, open := <-ticks:
			if !open {
				return
			}
		case <-deadline:
			t.Fatal("ticks channel did not close after cancel")
		}
	}
}

func TestSubscribeCancelsBetweenTicks(t *testing.T) {

	svc := New()
	ctx, cancel := context.WithCancel(context.Background())
	ticks, _, err := svc.Subscribe(ctx, "ETH", "t")
	if err != nil {
		t.Fatalf("Subscribe: %v", err)
	}
	if _, open := <-ticks; !open {
		t.Fatal("expected first tick")
	}
	cancel()
	deadline := time.After(time.Second)
	for {
		select {
		case _, open := <-ticks:
			if !open {
				return
			}
		case <-deadline:
			t.Fatal("ticks channel did not close after mid-stream cancel")
		}
	}
}

func TestIngestCountsAcceptedAndRejected(t *testing.T) {

	svc := New()
	samples := make(chan dto.Sample, 3)
	samples <- dto.Sample{Name: "a", Value: 1}
	samples <- dto.Sample{Name: "", Value: 2}
	samples <- dto.Sample{Name: "b", Value: 3}
	close(samples)

	accepted, rejected, err := svc.Ingest(context.Background(), "batch-1", samples)
	if err != nil {
		t.Fatalf("Ingest: %v", err)
	}
	if accepted != 2 || rejected != 1 {
		t.Fatalf("accepted=%d rejected=%d", accepted, rejected)
	}
}

func TestIngestReturnsContextError(t *testing.T) {

	svc := New()
	ctx, cancel := context.WithCancel(context.Background())
	samples := make(chan dto.Sample)
	defer close(samples)

	errCh := make(chan error, 1)
	go func() {
		_, _, ingestErr := svc.Ingest(ctx, "batch", samples)
		errCh <- ingestErr
	}()
	cancel()
	select {
	case ingestErr := <-errCh:
		if ingestErr == nil {
			t.Fatal("expected context error")
		}
	case <-time.After(time.Second):
		t.Fatal("Ingest did not return after cancel")
	}
}

func TestChatEchoesWithRoomPrefix(t *testing.T) {

	svc := New()
	in := make(chan dto.ChatIn, 1)
	out, err := svc.Chat(context.Background(), "lobby", in)
	if err != nil {
		t.Fatalf("Chat: %v", err)
	}

	in <- dto.ChatIn{Text: "hi"}
	close(in)

	msg, open := <-out
	if !open {
		t.Fatal("out closed early")
	}
	if msg.Text != "lobby:hi" || !msg.Echo {
		t.Fatalf("msg: %+v", msg)
	}
	if _, open = <-out; open {
		t.Fatal("expected out closed after in closed")
	}
}

func TestMappingMethodsEncodeMeta(t *testing.T) {

	svc := New()
	ctx := context.Background()

	cases := []struct {
		name string
		call func() (<-chan dto.Tick, error)
		meta string
	}{
		{"HeaderExplicit", func() (<-chan dto.Tick, error) { return svc.HeaderExplicit(ctx, "r1", "tok", "S") }, "header-explicit:r1:tok"},
		{"HeaderBody", func() (<-chan dto.Tick, error) { return svc.HeaderBody(ctx, "r1", "tok", "S") }, "header-body:r1:tok"},
		{"HeaderImplicit", func() (<-chan dto.Tick, error) { return svc.HeaderImplicit(ctx, "r1", "en", "S") }, "header-implicit:r1:en"},
		{"CookieExplicit", func() (<-chan dto.Tick, error) { return svc.CookieExplicit(ctx, "r1", "sess", "S") }, "cookie-explicit:r1:sess"},
		{"CookieBody", func() (<-chan dto.Tick, error) { return svc.CookieBody(ctx, "r1", "ref", "S") }, "cookie-body:r1:ref"},
		{"CookieImplicit", func() (<-chan dto.Tick, error) { return svc.CookieImplicit(ctx, "r1", "sess", "S") }, "cookie-implicit:r1:sess"},
		{"QueryExplicit", func() (<-chan dto.Tick, error) { return svc.QueryExplicit(ctx, "r1", "f", "S") }, "query-explicit:r1:f"},
		{"QueryBody", func() (<-chan dto.Tick, error) { return svc.QueryBody(ctx, "r1", "f", "S") }, "query-body:r1:f"},
		{"QueryImplicit", func() (<-chan dto.Tick, error) { return svc.QueryImplicit(ctx, "r1", "f", "S") }, "query-implicit:r1:f"},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			ticks, err := tc.call()
			if err != nil {
				t.Fatalf("%s: %v", tc.name, err)
			}
			tick, open := <-ticks
			if !open {
				t.Fatal("empty ticks")
			}
			if tick.Meta != tc.meta || tick.Symbol != "S" || tick.Price != 1 {
				t.Fatalf("tick: %+v want meta %q", tick, tc.meta)
			}
			if _, open = <-ticks; open {
				t.Fatal("expected single tick")
			}
		})
	}
}
