package kafka

import (
	"context"
	"log/slog"

	"demo/contracts/dto"
	"demo/internal/subscriber"
)

// MetaHandlers — Meta-форма для контрактов с Event + Meta.
type MetaHandlers struct {
	Log *slog.Logger
}

func (h *MetaHandlers) OrderCreated(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderCreated", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) OrderBulk(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderBulk", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) OrderEmpty(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderEmpty", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) OrderMetric(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderMetric", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) OrderLeader(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderLeader", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) OrderAllAcks(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "OrderEvents", "method", "OrderAllAcks", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) PublishPlain(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "PlainEvents", "method", "PublishPlain", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) PublishHeaders(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "HeaderDupEvents", "method", "PublishHeaders", "topic", meta.Topic, "offset", meta.Offset, "headers", len(meta.Headers), "id", event.ID)
	return nil
}

func (h *MetaHandlers) Publish(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "method", "Publish", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) PublishProto(_ctx context.Context, event dto.Event, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "ProtoEvents", "method", "PublishProto", "topic", meta.Topic, "offset", meta.Offset, "id", event.ID)
	return nil
}

func (h *MetaHandlers) log() (logger *slog.Logger) {

	if h != nil && h.Log != nil {
		return h.Log
	}
	return slog.Default()
}

// PlainHandler — plain-форма FormPlain (без Meta).
type PlainHandler struct {
	Log *slog.Logger
}

func (h *PlainHandler) Publish(_ctx context.Context, event dto.Event) (err error) {

	h.log().Info("kafka consume", "contract", "FormPlain", "method", "Publish", "id", event.ID)
	return nil
}

func (h *PlainHandler) log() (logger *slog.Logger) {

	if h != nil && h.Log != nil {
		return h.Log
	}
	return slog.Default()
}

// BytesHandler — Meta-форма BytesEvents ([]byte).
type BytesHandler struct {
	Log *slog.Logger
}

func (h *BytesHandler) Publish(_ctx context.Context, body []byte, meta subscriber.Meta) (err error) {

	h.log().Info("kafka consume", "contract", "BytesEvents", "method", "Publish", "topic", meta.Topic, "offset", meta.Offset, "bytes", len(body))
	return nil
}

func (h *BytesHandler) log() (logger *slog.Logger) {

	if h != nil && h.Log != nil {
		return h.Log
	}
	return slog.Default()
}

// SliceHandler — Slice-форма FormSlice.
type SliceHandler struct {
	Log *slog.Logger
}

func (h *SliceHandler) Publish(_ctx context.Context, events []dto.Event) (err error) {

	h.log().Info("kafka consume", "contract", "FormSlice", "method", "Publish", "events", len(events))
	return nil
}

func (h *SliceHandler) log() (logger *slog.Logger) {

	if h != nil && h.Log != nil {
		return h.Log
	}
	return slog.Default()
}

// BatchHandler — Batch-форма FormBatch.
type BatchHandler struct {
	Log *slog.Logger
}

func (h *BatchHandler) Publish(_ctx context.Context, batch subscriber.Batch[dto.Event]) (err error) {

	h.log().Info("kafka consume", "contract", "FormBatch", "method", "Publish", "records", len(batch.Records))
	return nil
}

func (h *BatchHandler) log() (logger *slog.Logger) {

	if h != nil && h.Log != nil {
		return h.Log
	}
	return slog.Default()
}
