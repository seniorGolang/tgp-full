package subscriber

import (
	"context"
	"fmt"

	"demo/contracts/dto"
)

// BytesEventsHandler описывает обработчик событий контракта BytesEvents.
type BytesEventsHandler interface {
	Publish(ctx context.Context, event []byte) (err error)
}

// BytesEvents регистрирует обычную-форму обработчика контракта BytesEvents.
func BytesEvents(handler BytesEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: BytesEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["BytesEvents"]; exists {
			setup.handlerConflict = "BytesEvents"
			return
		}
		setup.handlers["BytesEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// BytesEventsMetaHandler описывает обработчик событий контракта BytesEvents.
type BytesEventsMetaHandler interface {
	Publish(ctx context.Context, event []byte, meta Meta) (err error)
}

// BytesEventsMeta регистрирует meta-форму обработчика контракта BytesEvents.
func BytesEventsMeta(handler BytesEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: BytesEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["BytesEvents"]; exists {
			setup.handlerConflict = "BytesEvents"
			return
		}
		setup.handlers["BytesEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// BytesEventsSliceHandler описывает обработчик событий контракта BytesEvents.
type BytesEventsSliceHandler interface {
	Publish(ctx context.Context, events [][]byte) (err error)
}

// BytesEventsSlice регистрирует slice-форму обработчика контракта BytesEvents.
func BytesEventsSlice(handler BytesEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: BytesEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["BytesEvents"]; exists {
			setup.handlerConflict = "BytesEvents"
			return
		}
		setup.handlers["BytesEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// BytesEventsBatchHandler описывает обработчик событий контракта BytesEvents.
type BytesEventsBatchHandler interface {
	Publish(ctx context.Context, batch Batch[[]byte]) (err error)
}

// BytesEventsBatch регистрирует batch-форму обработчика контракта BytesEvents.
func BytesEventsBatch(handler BytesEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: BytesEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["BytesEvents"]; exists {
			setup.handlerConflict = "BytesEvents"
			return
		}
		setup.handlers["BytesEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// FormBatchHandler описывает обработчик событий контракта FormBatch.
type FormBatchHandler interface {
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormBatch регистрирует обычную-форму обработчика контракта FormBatch.
func FormBatch(handler FormBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormBatch handler is nil")
			return
		}
		if _, exists := setup.handlers["FormBatch"]; exists {
			setup.handlerConflict = "FormBatch"
			return
		}
		setup.handlers["FormBatch"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// FormBatchMetaHandler описывает обработчик событий контракта FormBatch.
type FormBatchMetaHandler interface {
	Publish(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// FormBatchMeta регистрирует meta-форму обработчика контракта FormBatch.
func FormBatchMeta(handler FormBatchMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormBatch handler is nil")
			return
		}
		if _, exists := setup.handlers["FormBatch"]; exists {
			setup.handlerConflict = "FormBatch"
			return
		}
		setup.handlers["FormBatch"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// FormBatchSliceHandler описывает обработчик событий контракта FormBatch.
type FormBatchSliceHandler interface {
	Publish(ctx context.Context, events []dto.Event) (err error)
}

// FormBatchSlice регистрирует slice-форму обработчика контракта FormBatch.
func FormBatchSlice(handler FormBatchSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormBatch handler is nil")
			return
		}
		if _, exists := setup.handlers["FormBatch"]; exists {
			setup.handlerConflict = "FormBatch"
			return
		}
		setup.handlers["FormBatch"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// FormBatchBatchHandler описывает обработчик событий контракта FormBatch.
type FormBatchBatchHandler interface {
	Publish(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// FormBatchBatch регистрирует batch-форму обработчика контракта FormBatch.
func FormBatchBatch(handler FormBatchBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormBatch handler is nil")
			return
		}
		if _, exists := setup.handlers["FormBatch"]; exists {
			setup.handlerConflict = "FormBatch"
			return
		}
		setup.handlers["FormBatch"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// FormMetaHandler описывает обработчик событий контракта FormMeta.
type FormMetaHandler interface {
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormMeta регистрирует обычную-форму обработчика контракта FormMeta.
func FormMeta(handler FormMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormMeta handler is nil")
			return
		}
		if _, exists := setup.handlers["FormMeta"]; exists {
			setup.handlerConflict = "FormMeta"
			return
		}
		setup.handlers["FormMeta"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// FormMetaMetaHandler описывает обработчик событий контракта FormMeta.
type FormMetaMetaHandler interface {
	Publish(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// FormMetaMeta регистрирует meta-форму обработчика контракта FormMeta.
func FormMetaMeta(handler FormMetaMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormMeta handler is nil")
			return
		}
		if _, exists := setup.handlers["FormMeta"]; exists {
			setup.handlerConflict = "FormMeta"
			return
		}
		setup.handlers["FormMeta"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// FormMetaSliceHandler описывает обработчик событий контракта FormMeta.
type FormMetaSliceHandler interface {
	Publish(ctx context.Context, events []dto.Event) (err error)
}

// FormMetaSlice регистрирует slice-форму обработчика контракта FormMeta.
func FormMetaSlice(handler FormMetaSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormMeta handler is nil")
			return
		}
		if _, exists := setup.handlers["FormMeta"]; exists {
			setup.handlerConflict = "FormMeta"
			return
		}
		setup.handlers["FormMeta"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// FormMetaBatchHandler описывает обработчик событий контракта FormMeta.
type FormMetaBatchHandler interface {
	Publish(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// FormMetaBatch регистрирует batch-форму обработчика контракта FormMeta.
func FormMetaBatch(handler FormMetaBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormMeta handler is nil")
			return
		}
		if _, exists := setup.handlers["FormMeta"]; exists {
			setup.handlerConflict = "FormMeta"
			return
		}
		setup.handlers["FormMeta"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// FormPlainHandler описывает обработчик событий контракта FormPlain.
type FormPlainHandler interface {
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormPlain регистрирует обычную-форму обработчика контракта FormPlain.
func FormPlain(handler FormPlainHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormPlain handler is nil")
			return
		}
		if _, exists := setup.handlers["FormPlain"]; exists {
			setup.handlerConflict = "FormPlain"
			return
		}
		setup.handlers["FormPlain"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// FormPlainMetaHandler описывает обработчик событий контракта FormPlain.
type FormPlainMetaHandler interface {
	Publish(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// FormPlainMeta регистрирует meta-форму обработчика контракта FormPlain.
func FormPlainMeta(handler FormPlainMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormPlain handler is nil")
			return
		}
		if _, exists := setup.handlers["FormPlain"]; exists {
			setup.handlerConflict = "FormPlain"
			return
		}
		setup.handlers["FormPlain"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// FormPlainSliceHandler описывает обработчик событий контракта FormPlain.
type FormPlainSliceHandler interface {
	Publish(ctx context.Context, events []dto.Event) (err error)
}

// FormPlainSlice регистрирует slice-форму обработчика контракта FormPlain.
func FormPlainSlice(handler FormPlainSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormPlain handler is nil")
			return
		}
		if _, exists := setup.handlers["FormPlain"]; exists {
			setup.handlerConflict = "FormPlain"
			return
		}
		setup.handlers["FormPlain"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// FormPlainBatchHandler описывает обработчик событий контракта FormPlain.
type FormPlainBatchHandler interface {
	Publish(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// FormPlainBatch регистрирует batch-форму обработчика контракта FormPlain.
func FormPlainBatch(handler FormPlainBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormPlain handler is nil")
			return
		}
		if _, exists := setup.handlers["FormPlain"]; exists {
			setup.handlerConflict = "FormPlain"
			return
		}
		setup.handlers["FormPlain"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// FormSliceHandler описывает обработчик событий контракта FormSlice.
type FormSliceHandler interface {
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormSlice регистрирует обычную-форму обработчика контракта FormSlice.
func FormSlice(handler FormSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormSlice handler is nil")
			return
		}
		if _, exists := setup.handlers["FormSlice"]; exists {
			setup.handlerConflict = "FormSlice"
			return
		}
		setup.handlers["FormSlice"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// FormSliceMetaHandler описывает обработчик событий контракта FormSlice.
type FormSliceMetaHandler interface {
	Publish(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// FormSliceMeta регистрирует meta-форму обработчика контракта FormSlice.
func FormSliceMeta(handler FormSliceMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormSlice handler is nil")
			return
		}
		if _, exists := setup.handlers["FormSlice"]; exists {
			setup.handlerConflict = "FormSlice"
			return
		}
		setup.handlers["FormSlice"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// FormSliceSliceHandler описывает обработчик событий контракта FormSlice.
type FormSliceSliceHandler interface {
	Publish(ctx context.Context, events []dto.Event) (err error)
}

// FormSliceSlice регистрирует slice-форму обработчика контракта FormSlice.
func FormSliceSlice(handler FormSliceSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormSlice handler is nil")
			return
		}
		if _, exists := setup.handlers["FormSlice"]; exists {
			setup.handlerConflict = "FormSlice"
			return
		}
		setup.handlers["FormSlice"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// FormSliceBatchHandler описывает обработчик событий контракта FormSlice.
type FormSliceBatchHandler interface {
	Publish(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// FormSliceBatch регистрирует batch-форму обработчика контракта FormSlice.
func FormSliceBatch(handler FormSliceBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: FormSlice handler is nil")
			return
		}
		if _, exists := setup.handlers["FormSlice"]; exists {
			setup.handlerConflict = "FormSlice"
			return
		}
		setup.handlers["FormSlice"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// HeaderDupEventsHandler описывает обработчик событий контракта HeaderDupEvents.
type HeaderDupEventsHandler interface {
	PublishHeaders(ctx context.Context, event dto.Event) (err error)
}

// HeaderDupEvents регистрирует обычную-форму обработчика контракта HeaderDupEvents.
func HeaderDupEvents(handler HeaderDupEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: HeaderDupEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["HeaderDupEvents"]; exists {
			setup.handlerConflict = "HeaderDupEvents"
			return
		}
		setup.handlers["HeaderDupEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// HeaderDupEventsMetaHandler описывает обработчик событий контракта HeaderDupEvents.
type HeaderDupEventsMetaHandler interface {
	PublishHeaders(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// HeaderDupEventsMeta регистрирует meta-форму обработчика контракта HeaderDupEvents.
func HeaderDupEventsMeta(handler HeaderDupEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: HeaderDupEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["HeaderDupEvents"]; exists {
			setup.handlerConflict = "HeaderDupEvents"
			return
		}
		setup.handlers["HeaderDupEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// HeaderDupEventsSliceHandler описывает обработчик событий контракта HeaderDupEvents.
type HeaderDupEventsSliceHandler interface {
	PublishHeaders(ctx context.Context, events []dto.Event) (err error)
}

// HeaderDupEventsSlice регистрирует slice-форму обработчика контракта HeaderDupEvents.
func HeaderDupEventsSlice(handler HeaderDupEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: HeaderDupEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["HeaderDupEvents"]; exists {
			setup.handlerConflict = "HeaderDupEvents"
			return
		}
		setup.handlers["HeaderDupEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// HeaderDupEventsBatchHandler описывает обработчик событий контракта HeaderDupEvents.
type HeaderDupEventsBatchHandler interface {
	PublishHeaders(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// HeaderDupEventsBatch регистрирует batch-форму обработчика контракта HeaderDupEvents.
func HeaderDupEventsBatch(handler HeaderDupEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: HeaderDupEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["HeaderDupEvents"]; exists {
			setup.handlerConflict = "HeaderDupEvents"
			return
		}
		setup.handlers["HeaderDupEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// OrderEventsHandler описывает обработчик событий контракта OrderEvents.
type OrderEventsHandler interface {
	OrderCreated(ctx context.Context, event dto.Event) (err error)
	OrderBulk(ctx context.Context, event dto.Event) (err error)
	OrderEmpty(ctx context.Context, event dto.Event) (err error)
	OrderMetric(ctx context.Context, event dto.Event) (err error)
	OrderLeader(ctx context.Context, event dto.Event) (err error)
}

// OrderEvents регистрирует обычную-форму обработчика контракта OrderEvents.
func OrderEvents(handler OrderEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: OrderEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["OrderEvents"]; exists {
			setup.handlerConflict = "OrderEvents"
			return
		}
		setup.handlers["OrderEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// OrderEventsMetaHandler описывает обработчик событий контракта OrderEvents.
type OrderEventsMetaHandler interface {
	OrderCreated(ctx context.Context, event dto.Event, meta Meta) (err error)
	OrderBulk(ctx context.Context, event dto.Event, meta Meta) (err error)
	OrderEmpty(ctx context.Context, event dto.Event, meta Meta) (err error)
	OrderMetric(ctx context.Context, event dto.Event, meta Meta) (err error)
	OrderLeader(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// OrderEventsMeta регистрирует meta-форму обработчика контракта OrderEvents.
func OrderEventsMeta(handler OrderEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: OrderEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["OrderEvents"]; exists {
			setup.handlerConflict = "OrderEvents"
			return
		}
		setup.handlers["OrderEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// OrderEventsSliceHandler описывает обработчик событий контракта OrderEvents.
type OrderEventsSliceHandler interface {
	OrderCreated(ctx context.Context, events []dto.Event) (err error)
	OrderBulk(ctx context.Context, events []dto.Event) (err error)
	OrderEmpty(ctx context.Context, events []dto.Event) (err error)
	OrderMetric(ctx context.Context, events []dto.Event) (err error)
	OrderLeader(ctx context.Context, events []dto.Event) (err error)
}

// OrderEventsSlice регистрирует slice-форму обработчика контракта OrderEvents.
func OrderEventsSlice(handler OrderEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: OrderEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["OrderEvents"]; exists {
			setup.handlerConflict = "OrderEvents"
			return
		}
		setup.handlers["OrderEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// OrderEventsBatchHandler описывает обработчик событий контракта OrderEvents.
type OrderEventsBatchHandler interface {
	OrderCreated(ctx context.Context, batch Batch[dto.Event]) (err error)
	OrderBulk(ctx context.Context, batch Batch[dto.Event]) (err error)
	OrderEmpty(ctx context.Context, batch Batch[dto.Event]) (err error)
	OrderMetric(ctx context.Context, batch Batch[dto.Event]) (err error)
	OrderLeader(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// OrderEventsBatch регистрирует batch-форму обработчика контракта OrderEvents.
func OrderEventsBatch(handler OrderEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: OrderEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["OrderEvents"]; exists {
			setup.handlerConflict = "OrderEvents"
			return
		}
		setup.handlers["OrderEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// PackEventsHandler описывает обработчик событий контракта PackEvents.
type PackEventsHandler interface {
	Publish(ctx context.Context, event dto.Event) (err error)
}

// PackEvents регистрирует обычную-форму обработчика контракта PackEvents.
func PackEvents(handler PackEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PackEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PackEvents"]; exists {
			setup.handlerConflict = "PackEvents"
			return
		}
		setup.handlers["PackEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// PackEventsMetaHandler описывает обработчик событий контракта PackEvents.
type PackEventsMetaHandler interface {
	Publish(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// PackEventsMeta регистрирует meta-форму обработчика контракта PackEvents.
func PackEventsMeta(handler PackEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PackEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PackEvents"]; exists {
			setup.handlerConflict = "PackEvents"
			return
		}
		setup.handlers["PackEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// PackEventsSliceHandler описывает обработчик событий контракта PackEvents.
type PackEventsSliceHandler interface {
	Publish(ctx context.Context, events []dto.Event) (err error)
}

// PackEventsSlice регистрирует slice-форму обработчика контракта PackEvents.
func PackEventsSlice(handler PackEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PackEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PackEvents"]; exists {
			setup.handlerConflict = "PackEvents"
			return
		}
		setup.handlers["PackEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// PackEventsBatchHandler описывает обработчик событий контракта PackEvents.
type PackEventsBatchHandler interface {
	Publish(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// PackEventsBatch регистрирует batch-форму обработчика контракта PackEvents.
func PackEventsBatch(handler PackEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PackEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PackEvents"]; exists {
			setup.handlerConflict = "PackEvents"
			return
		}
		setup.handlers["PackEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// PlainEventsHandler описывает обработчик событий контракта PlainEvents.
type PlainEventsHandler interface {
	PublishPlain(ctx context.Context, event dto.Event) (err error)
}

// PlainEvents регистрирует обычную-форму обработчика контракта PlainEvents.
func PlainEvents(handler PlainEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PlainEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PlainEvents"]; exists {
			setup.handlerConflict = "PlainEvents"
			return
		}
		setup.handlers["PlainEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// PlainEventsMetaHandler описывает обработчик событий контракта PlainEvents.
type PlainEventsMetaHandler interface {
	PublishPlain(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// PlainEventsMeta регистрирует meta-форму обработчика контракта PlainEvents.
func PlainEventsMeta(handler PlainEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PlainEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PlainEvents"]; exists {
			setup.handlerConflict = "PlainEvents"
			return
		}
		setup.handlers["PlainEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// PlainEventsSliceHandler описывает обработчик событий контракта PlainEvents.
type PlainEventsSliceHandler interface {
	PublishPlain(ctx context.Context, events []dto.Event) (err error)
}

// PlainEventsSlice регистрирует slice-форму обработчика контракта PlainEvents.
func PlainEventsSlice(handler PlainEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PlainEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PlainEvents"]; exists {
			setup.handlerConflict = "PlainEvents"
			return
		}
		setup.handlers["PlainEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// PlainEventsBatchHandler описывает обработчик событий контракта PlainEvents.
type PlainEventsBatchHandler interface {
	PublishPlain(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// PlainEventsBatch регистрирует batch-форму обработчика контракта PlainEvents.
func PlainEventsBatch(handler PlainEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: PlainEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["PlainEvents"]; exists {
			setup.handlerConflict = "PlainEvents"
			return
		}
		setup.handlers["PlainEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}

// ProtoEventsHandler описывает обработчик событий контракта ProtoEvents.
type ProtoEventsHandler interface {
	PublishProto(ctx context.Context, event dto.Event) (err error)
}

// ProtoEvents регистрирует обычную-форму обработчика контракта ProtoEvents.
func ProtoEvents(handler ProtoEventsHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: ProtoEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["ProtoEvents"]; exists {
			setup.handlerConflict = "ProtoEvents"
			return
		}
		setup.handlers["ProtoEvents"] = registeredHandler{
			handler: handler,
			kind:    "",
		}
	}
}

// ProtoEventsMetaHandler описывает обработчик событий контракта ProtoEvents.
type ProtoEventsMetaHandler interface {
	PublishProto(ctx context.Context, event dto.Event, meta Meta) (err error)
}

// ProtoEventsMeta регистрирует meta-форму обработчика контракта ProtoEvents.
func ProtoEventsMeta(handler ProtoEventsMetaHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: ProtoEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["ProtoEvents"]; exists {
			setup.handlerConflict = "ProtoEvents"
			return
		}
		setup.handlers["ProtoEvents"] = registeredHandler{
			handler: handler,
			kind:    "Meta",
		}
	}
}

// ProtoEventsSliceHandler описывает обработчик событий контракта ProtoEvents.
type ProtoEventsSliceHandler interface {
	PublishProto(ctx context.Context, events []dto.Event) (err error)
}

// ProtoEventsSlice регистрирует slice-форму обработчика контракта ProtoEvents.
func ProtoEventsSlice(handler ProtoEventsSliceHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: ProtoEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["ProtoEvents"]; exists {
			setup.handlerConflict = "ProtoEvents"
			return
		}
		setup.handlers["ProtoEvents"] = registeredHandler{
			handler: handler,
			kind:    "Slice",
		}
	}
}

// ProtoEventsBatchHandler описывает обработчик событий контракта ProtoEvents.
type ProtoEventsBatchHandler interface {
	PublishProto(ctx context.Context, batch Batch[dto.Event]) (err error)
}

// ProtoEventsBatch регистрирует batch-форму обработчика контракта ProtoEvents.
func ProtoEventsBatch(handler ProtoEventsBatchHandler) Option {
	return func(setup *setup) {
		if handler == nil {
			setup.err = fmt.Errorf("kafka subscriber: ProtoEvents handler is nil")
			return
		}
		if _, exists := setup.handlers["ProtoEvents"]; exists {
			setup.handlerConflict = "ProtoEvents"
			return
		}
		setup.handlers["ProtoEvents"] = registeredHandler{
			handler: handler,
			kind:    "Batch",
		}
	}
}
