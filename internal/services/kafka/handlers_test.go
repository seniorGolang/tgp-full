package kafka

import (
	"context"
	"log/slog"
	"testing"

	"demo/contracts/dto"
	"demo/internal/subscriber"
)

func TestHandlersReturnNil(t *testing.T) {

	log := slog.Default()
	meta := &MetaHandlers{Log: log}
	ctx := context.Background()
	event := dto.Event{ID: "id", Message: "msg"}
	recordMeta := subscriber.Meta{Topic: "demo.kafka.plain", Offset: 1}

	checks := []error{
		meta.OrderCreated(ctx, event, recordMeta),
		meta.OrderBulk(ctx, event, recordMeta),
		meta.OrderEmpty(ctx, event, recordMeta),
		meta.OrderMetric(ctx, event, recordMeta),
		meta.OrderLeader(ctx, event, recordMeta),
		meta.PublishPlain(ctx, event, recordMeta),
		meta.PublishHeaders(ctx, event, recordMeta),
		meta.Publish(ctx, event, recordMeta),
		meta.PublishProto(ctx, event, recordMeta),
		(&PlainHandler{Log: log}).Publish(ctx, event),
		(&BytesHandler{Log: log}).Publish(ctx, []byte("raw"), recordMeta),
		(&SliceHandler{Log: log}).Publish(ctx, []dto.Event{event}),
		(&BatchHandler{Log: log}).Publish(ctx, subscriber.Batch[dto.Event]{
			Records: []subscriber.Record[dto.Event]{{Value: event, Meta: recordMeta}},
		}),
	}
	for index, err := range checks {
		if err != nil {
			t.Fatalf("handler %d: %v", index, err)
		}
	}
}

func TestHandlersNilReceiverUsesDefaultLogger(t *testing.T) {

	ctx := context.Background()
	event := dto.Event{ID: "id"}
	if err := (*MetaHandlers)(nil).PublishPlain(ctx, event, subscriber.Meta{}); err != nil {
		t.Fatalf("nil MetaHandlers: %v", err)
	}
	if err := (*PlainHandler)(nil).Publish(ctx, event); err != nil {
		t.Fatalf("nil PlainHandler: %v", err)
	}
}
