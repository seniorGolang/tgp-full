package kafka

import (
	"log/slog"

	"demo/internal/publisher"
	"demo/internal/subscriber"
)

// NewPublisher создаёт Kafka-издатель демо-контрактов. Connection-опции — снаружи.
func NewPublisher(log *slog.Logger, opts ...publisher.Option) (client *publisher.Client, err error) {

	all := make([]publisher.Option, 0, len(opts)+1)
	all = append(all, publisher.Codec("proto", Proto{}))
	all = append(all, opts...)
	return publisher.New(log, all...)
}

// NewSubscriber создаёт подписчик со всеми формами обработчиков демо. Connection-опции — снаружи.
func NewSubscriber(log *slog.Logger, opts ...subscriber.Option) (client *subscriber.Client, err error) {

	meta := &MetaHandlers{Log: log}
	all := make([]subscriber.Option, 0, len(opts)+14)
	all = append(all,
		subscriber.Codec("proto", Proto{}),
		subscriber.OrderEventsMeta(meta),
		subscriber.PlainEventsMeta(meta),
		subscriber.HeaderDupEventsMeta(meta),
		subscriber.PackEventsMeta(meta),
		subscriber.ProtoEventsMeta(meta),
		subscriber.CborEventsMeta(meta),
		subscriber.YamlEventsMeta(meta),
		subscriber.XmlEventsMeta(meta),
		subscriber.FormMetaMeta(meta),
		subscriber.FormPlain(&PlainHandler{Log: log}),
		subscriber.FormSliceSlice(&SliceHandler{Log: log}),
		subscriber.FormBatchBatch(&BatchHandler{Log: log}),
		subscriber.BytesEventsMeta(&BytesHandler{Log: log}),
	)
	all = append(all, opts...)
	return subscriber.New(log, all...)
}
