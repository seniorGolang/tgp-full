package subscriber

import (
	"context"
	"fmt"
	"log/slog"
	"strconv"
	"sync"
	"time"

	"demo/contracts/dto"

	"github.com/twmb/franz-go/pkg/kadm"
	"github.com/twmb/franz-go/pkg/kgo"
	"github.com/twmb/franz-go/pkg/sasl"
	"go.opentelemetry.io/otel/trace"
)

// Client управляет единой consumer group Kafka.
type Client struct {
	log         *slog.Logger
	client      *kgo.Client
	handlers    map[string]TopicHandler
	maxPoll     int
	commitAfter bool
	stop        context.CancelFunc
	mu          sync.Mutex
	running     bool
	closed      bool
	metrics     *metrics
	lagStop     context.CancelFunc
	topics      []string
	tracer      trace.Tracer
}

// New создаёт подписчик Kafka.
func New(log *slog.Logger, options ...Option) (client *Client, err error) {
	if log == nil {
		return nil, fmt.Errorf("kafka subscriber: log is required")
	}
	setup := defaultSetup()
	for _, option := range options {
		if option != nil {
			option(setup)
		}
	}
	if err = validateSetup(setup); err != nil {
		return nil, err
	}
	if len(setup.brokers) == 0 {
		return nil, fmt.Errorf("kafka subscriber: brokers are required")
	}
	if setup.group == "" {
		return nil, fmt.Errorf("kafka subscriber: group is required")
	}
	if registered, ok := setup.handlers["BytesEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: BytesEvents handler is required")
	}
	if registered, ok := setup.handlers["FormBatch"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: FormBatch handler is required")
	}
	if registered, ok := setup.handlers["FormMeta"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: FormMeta handler is required")
	}
	if registered, ok := setup.handlers["FormPlain"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: FormPlain handler is required")
	}
	if registered, ok := setup.handlers["FormSlice"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: FormSlice handler is required")
	}
	if registered, ok := setup.handlers["HeaderDupEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: HeaderDupEvents handler is required")
	}
	if registered, ok := setup.handlers["OrderEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: OrderEvents handler is required")
	}
	if registered, ok := setup.handlers["PackEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: PackEvents handler is required")
	}
	if registered, ok := setup.handlers["PlainEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: PlainEvents handler is required")
	}
	if registered, ok := setup.handlers["ProtoEvents"]; !ok || registered.handler == nil {
		return nil, fmt.Errorf("kafka subscriber: ProtoEvents handler is required")
	}
	if setup.codecs["bytes"] == nil {
		return nil, fmt.Errorf("kafka subscriber: codec bytes is required")
	}
	if setup.codecs["json"] == nil {
		return nil, fmt.Errorf("kafka subscriber: codec json is required")
	}
	if setup.codecs["msgpack"] == nil {
		return nil, fmt.Errorf("kafka subscriber: codec msgpack is required")
	}
	if setup.codecs["proto"] == nil {
		return nil, fmt.Errorf("kafka subscriber: codec proto is required")
	}
	clientOptions := []kgo.Opt{kgo.SeedBrokers(setup.brokers...), kgo.ConsumerGroup(setup.group), kgo.ConsumeTopics("demo.kafka.bytes", "demo.kafka.form-batch", "demo.kafka.form-meta", "demo.kafka.form-plain", "demo.kafka.form-slice", "demo.kafka.header-duplicates", "demo.kafka.msgpack", "demo.kafka.order-bulk", "demo.kafka.order-created", "demo.kafka.order-empty", "demo.kafka.order-leader", "demo.kafka.order-metric", "demo.kafka.plain", "demo.kafka.proto"), kgo.BlockRebalanceOnPoll(), kgo.FetchMinBytes(setup.fetchMinBytes), kgo.FetchMaxWait(setup.fetchMaxWait)}
	if setup.resetPosition == AtEnd {
		clientOptions = append(clientOptions, kgo.ConsumeResetOffset(kgo.NewOffset().AtEnd()))
	} else {
		clientOptions = append(clientOptions, kgo.ConsumeResetOffset(kgo.NewOffset().AtStart()))
	}
	if setup.commitAfter {
		clientOptions = append(clientOptions, kgo.DisableAutoCommit())
	}
	if setup.tlsConfig != nil {
		clientOptions = append(clientOptions, kgo.DialTLSConfig(setup.tlsConfig))
	}
	if setup.saslName != "" {
		var mechanism sasl.Mechanism
		if mechanism, err = saslMechanism(setup.saslName, setup.authUser, setup.authPassword); err != nil {
			return nil, err
		}
		clientOptions = append(clientOptions, kgo.SASL(mechanism))
	}
	clientOptions = append(clientOptions, setup.clientOptions...)
	var kafkaClient *kgo.Client
	if kafkaClient, err = kgo.NewClient(clientOptions...); err != nil {
		return nil, err
	}
	client = &Client{
		client:      kafkaClient,
		commitAfter: setup.commitAfter,
		handlers:    make(map[string]TopicHandler),
		log:         log,
		maxPoll:     setup.maxPollRecords,
		topics:      []string{"demo.kafka.bytes", "demo.kafka.form-batch", "demo.kafka.form-meta", "demo.kafka.form-plain", "demo.kafka.form-slice", "demo.kafka.header-duplicates", "demo.kafka.msgpack", "demo.kafka.order-bulk", "demo.kafka.order-created", "demo.kafka.order-empty", "demo.kafka.order-leader", "demo.kafka.order-metric", "demo.kafka.plain", "demo.kafka.proto"},
	}
	if setup.metrics != nil {
		if client.metrics, err = newMetrics(setup.metrics); err != nil {
			kafkaClient.Close()
			return nil, err
		}
		if setup.lagInterval > 0 {
			client.startLagLoop(setup.lagInterval)
		}
	}
	if setup.tracerProvider != nil {
		client.tracer = setup.tracerProvider.Tracer("tgp.kafka.subscriber")
	}
	{
		registered := setup.handlers["BytesEvents"]
		codec := setup.codecs["bytes"]
		client.handlers["demo.kafka.bytes"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "BytesEvents", "Publish", "demo.kafka.bytes", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(BytesEventsHandler)
				for _, record := range records {
					var event []byte
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("BytesEvents", "Publish", "demo.kafka.bytes", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode BytesEvents.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("BytesEvents", "Publish", "demo.kafka.bytes", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(BytesEventsMetaHandler)
				for _, record := range records {
					var event []byte
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("BytesEvents", "Publish", "demo.kafka.bytes", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode BytesEvents.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("BytesEvents", "Publish", "demo.kafka.bytes", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(BytesEventsSliceHandler)
				events := make([][]byte, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event []byte
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("BytesEvents", "Publish", "demo.kafka.bytes", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode BytesEvents.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("BytesEvents", "Publish", "demo.kafka.bytes", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(BytesEventsBatchHandler)
				batch := Batch[[]byte]{Records: make([]Record[[]byte], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event []byte
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("BytesEvents", "Publish", "demo.kafka.bytes", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode BytesEvents.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[[]byte]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("BytesEvents", "Publish", "demo.kafka.bytes", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "BytesEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.bytes", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["FormBatch"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.form-batch"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "FormBatch", "Publish", "demo.kafka.form-batch", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(FormBatchHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormBatch", "Publish", "demo.kafka.form-batch", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormBatch.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("FormBatch", "Publish", "demo.kafka.form-batch", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(FormBatchMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormBatch", "Publish", "demo.kafka.form-batch", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormBatch.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("FormBatch", "Publish", "demo.kafka.form-batch", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(FormBatchSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormBatch", "Publish", "demo.kafka.form-batch", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormBatch.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("FormBatch", "Publish", "demo.kafka.form-batch", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(FormBatchBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormBatch", "Publish", "demo.kafka.form-batch", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormBatch.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("FormBatch", "Publish", "demo.kafka.form-batch", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormBatch", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-batch", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["FormMeta"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.form-meta"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "FormMeta", "Publish", "demo.kafka.form-meta", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(FormMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormMeta", "Publish", "demo.kafka.form-meta", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormMeta.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("FormMeta", "Publish", "demo.kafka.form-meta", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(FormMetaMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormMeta", "Publish", "demo.kafka.form-meta", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormMeta.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("FormMeta", "Publish", "demo.kafka.form-meta", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(FormMetaSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormMeta", "Publish", "demo.kafka.form-meta", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormMeta.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("FormMeta", "Publish", "demo.kafka.form-meta", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(FormMetaBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormMeta", "Publish", "demo.kafka.form-meta", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormMeta.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("FormMeta", "Publish", "demo.kafka.form-meta", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormMeta", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-meta", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["FormPlain"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.form-plain"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "FormPlain", "Publish", "demo.kafka.form-plain", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(FormPlainHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormPlain", "Publish", "demo.kafka.form-plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormPlain.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("FormPlain", "Publish", "demo.kafka.form-plain", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(FormPlainMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormPlain", "Publish", "demo.kafka.form-plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormPlain.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("FormPlain", "Publish", "demo.kafka.form-plain", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(FormPlainSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormPlain", "Publish", "demo.kafka.form-plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormPlain.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("FormPlain", "Publish", "demo.kafka.form-plain", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(FormPlainBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormPlain", "Publish", "demo.kafka.form-plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormPlain.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("FormPlain", "Publish", "demo.kafka.form-plain", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormPlain", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-plain", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["FormSlice"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.form-slice"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "FormSlice", "Publish", "demo.kafka.form-slice", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(FormSliceHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormSlice", "Publish", "demo.kafka.form-slice", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormSlice.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("FormSlice", "Publish", "demo.kafka.form-slice", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(FormSliceMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormSlice", "Publish", "demo.kafka.form-slice", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormSlice.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("FormSlice", "Publish", "demo.kafka.form-slice", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(FormSliceSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormSlice", "Publish", "demo.kafka.form-slice", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormSlice.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("FormSlice", "Publish", "demo.kafka.form-slice", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(FormSliceBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("FormSlice", "Publish", "demo.kafka.form-slice", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode FormSlice.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("FormSlice", "Publish", "demo.kafka.form-slice", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "FormSlice", "tgp.method", "Publish", "messaging.destination", "demo.kafka.form-slice", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["HeaderDupEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.header-duplicates"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(HeaderDupEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode HeaderDupEvents.PublishHeaders: %w", err)
					}
					started = time.Now()
					err = handler.PublishHeaders(ctx, event)
					client.observeHandler("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(HeaderDupEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode HeaderDupEvents.PublishHeaders: %w", err)
					}
					started = time.Now()
					err = handler.PublishHeaders(ctx, event, metaFromRecord(record))
					client.observeHandler("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(HeaderDupEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode HeaderDupEvents.PublishHeaders: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.PublishHeaders(ctx, events)
					client.observeHandler("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(HeaderDupEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode HeaderDupEvents.PublishHeaders: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.PublishHeaders(ctx, batch)
					client.observeHandler("HeaderDupEvents", "PublishHeaders", "demo.kafka.header-duplicates", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "HeaderDupEvents", "tgp.method", "PublishHeaders", "messaging.destination", "demo.kafka.header-duplicates", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["OrderEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.order-created"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "OrderEvents", "OrderCreated", "demo.kafka.order-created", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(OrderEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderCreated: %w", err)
					}
					started = time.Now()
					err = handler.OrderCreated(ctx, event)
					client.observeHandler("OrderEvents", "OrderCreated", "demo.kafka.order-created", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(OrderEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderCreated: %w", err)
					}
					started = time.Now()
					err = handler.OrderCreated(ctx, event, metaFromRecord(record))
					client.observeHandler("OrderEvents", "OrderCreated", "demo.kafka.order-created", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(OrderEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderCreated: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.OrderCreated(ctx, events)
					client.observeHandler("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(OrderEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderCreated: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.OrderCreated(ctx, batch)
					client.observeHandler("OrderEvents", "OrderCreated", "demo.kafka.order-created", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderCreated", "messaging.destination", "demo.kafka.order-created", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["OrderEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.order-bulk"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(OrderEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderBulk: %w", err)
					}
					started = time.Now()
					err = handler.OrderBulk(ctx, event)
					client.observeHandler("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(OrderEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderBulk: %w", err)
					}
					started = time.Now()
					err = handler.OrderBulk(ctx, event, metaFromRecord(record))
					client.observeHandler("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(OrderEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderBulk: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.OrderBulk(ctx, events)
					client.observeHandler("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(OrderEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderBulk: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.OrderBulk(ctx, batch)
					client.observeHandler("OrderEvents", "OrderBulk", "demo.kafka.order-bulk", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderBulk", "messaging.destination", "demo.kafka.order-bulk", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["OrderEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.order-empty"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(OrderEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderEmpty: %w", err)
					}
					started = time.Now()
					err = handler.OrderEmpty(ctx, event)
					client.observeHandler("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(OrderEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderEmpty: %w", err)
					}
					started = time.Now()
					err = handler.OrderEmpty(ctx, event, metaFromRecord(record))
					client.observeHandler("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(OrderEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderEmpty: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.OrderEmpty(ctx, events)
					client.observeHandler("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(OrderEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderEmpty: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.OrderEmpty(ctx, batch)
					client.observeHandler("OrderEvents", "OrderEmpty", "demo.kafka.order-empty", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderEmpty", "messaging.destination", "demo.kafka.order-empty", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["OrderEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.order-metric"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(OrderEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderMetric: %w", err)
					}
					started = time.Now()
					err = handler.OrderMetric(ctx, event)
					client.observeHandler("OrderEvents", "OrderMetric", "demo.kafka.order-metric", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(OrderEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderMetric: %w", err)
					}
					started = time.Now()
					err = handler.OrderMetric(ctx, event, metaFromRecord(record))
					client.observeHandler("OrderEvents", "OrderMetric", "demo.kafka.order-metric", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(OrderEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderMetric: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.OrderMetric(ctx, events)
					client.observeHandler("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(OrderEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderMetric: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.OrderMetric(ctx, batch)
					client.observeHandler("OrderEvents", "OrderMetric", "demo.kafka.order-metric", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderMetric", "messaging.destination", "demo.kafka.order-metric", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["OrderEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.order-leader"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(OrderEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderLeader: %w", err)
					}
					started = time.Now()
					err = handler.OrderLeader(ctx, event)
					client.observeHandler("OrderEvents", "OrderLeader", "demo.kafka.order-leader", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(OrderEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderLeader: %w", err)
					}
					started = time.Now()
					err = handler.OrderLeader(ctx, event, metaFromRecord(record))
					client.observeHandler("OrderEvents", "OrderLeader", "demo.kafka.order-leader", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(OrderEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderLeader: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.OrderLeader(ctx, events)
					client.observeHandler("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(OrderEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode OrderEvents.OrderLeader: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.OrderLeader(ctx, batch)
					client.observeHandler("OrderEvents", "OrderLeader", "demo.kafka.order-leader", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "OrderEvents", "tgp.method", "OrderLeader", "messaging.destination", "demo.kafka.order-leader", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["PackEvents"]
		codec := setup.codecs["msgpack"]
		client.handlers["demo.kafka.msgpack"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "PackEvents", "Publish", "demo.kafka.msgpack", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(PackEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PackEvents", "Publish", "demo.kafka.msgpack", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PackEvents.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event)
					client.observeHandler("PackEvents", "Publish", "demo.kafka.msgpack", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(PackEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PackEvents", "Publish", "demo.kafka.msgpack", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PackEvents.Publish: %w", err)
					}
					started = time.Now()
					err = handler.Publish(ctx, event, metaFromRecord(record))
					client.observeHandler("PackEvents", "Publish", "demo.kafka.msgpack", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(PackEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PackEvents", "Publish", "demo.kafka.msgpack", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PackEvents.Publish: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, events)
					client.observeHandler("PackEvents", "Publish", "demo.kafka.msgpack", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(PackEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PackEvents", "Publish", "demo.kafka.msgpack", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PackEvents.Publish: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.Publish(ctx, batch)
					client.observeHandler("PackEvents", "Publish", "demo.kafka.msgpack", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PackEvents", "tgp.method", "Publish", "messaging.destination", "demo.kafka.msgpack", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["PlainEvents"]
		codec := setup.codecs["json"]
		client.handlers["demo.kafka.plain"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "PlainEvents", "PublishPlain", "demo.kafka.plain", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(PlainEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PlainEvents", "PublishPlain", "demo.kafka.plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PlainEvents.PublishPlain: %w", err)
					}
					started = time.Now()
					err = handler.PublishPlain(ctx, event)
					client.observeHandler("PlainEvents", "PublishPlain", "demo.kafka.plain", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(PlainEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PlainEvents", "PublishPlain", "demo.kafka.plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PlainEvents.PublishPlain: %w", err)
					}
					started = time.Now()
					err = handler.PublishPlain(ctx, event, metaFromRecord(record))
					client.observeHandler("PlainEvents", "PublishPlain", "demo.kafka.plain", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(PlainEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PlainEvents", "PublishPlain", "demo.kafka.plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PlainEvents.PublishPlain: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.PublishPlain(ctx, events)
					client.observeHandler("PlainEvents", "PublishPlain", "demo.kafka.plain", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(PlainEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("PlainEvents", "PublishPlain", "demo.kafka.plain", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode PlainEvents.PublishPlain: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.PublishPlain(ctx, batch)
					client.observeHandler("PlainEvents", "PublishPlain", "demo.kafka.plain", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "PlainEvents", "tgp.method", "PublishPlain", "messaging.destination", "demo.kafka.plain", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	{
		registered := setup.handlers["ProtoEvents"]
		codec := setup.codecs["proto"]
		client.handlers["demo.kafka.proto"] = func(ctx context.Context, records []*kgo.Record) (err error) {
			var finish func(error)
			ctx, finish = client.startConsumeSpan(ctx, "ProtoEvents", "PublishProto", "demo.kafka.proto", len(records))
			defer func() {
				finish(err)
			}()
			switch registered.kind {
			case "":
				handler := registered.handler.(ProtoEventsHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("ProtoEvents", "PublishProto", "demo.kafka.proto", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode ProtoEvents.PublishProto: %w", err)
					}
					started = time.Now()
					err = handler.PublishProto(ctx, event)
					client.observeHandler("ProtoEvents", "PublishProto", "demo.kafka.proto", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Meta":
				handler := registered.handler.(ProtoEventsMetaHandler)
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("ProtoEvents", "PublishProto", "demo.kafka.proto", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode ProtoEvents.PublishProto: %w", err)
					}
					started = time.Now()
					err = handler.PublishProto(ctx, event, metaFromRecord(record))
					client.observeHandler("ProtoEvents", "PublishProto", "demo.kafka.proto", 1, len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Slice":
				handler := registered.handler.(ProtoEventsSliceHandler)
				events := make([]dto.Event, 0, len(records))
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("ProtoEvents", "PublishProto", "demo.kafka.proto", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode ProtoEvents.PublishProto: %w", err)
					}
					events = append(events, event)
					totalBytes += len(record.Value)
				}
				if len(events) != 0 {
					started := time.Now()
					err = handler.PublishProto(ctx, events)
					client.observeHandler("ProtoEvents", "PublishProto", "demo.kafka.proto", len(events), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", len(events), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", len(events), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			case "Batch":
				handler := registered.handler.(ProtoEventsBatchHandler)
				batch := Batch[dto.Event]{Records: make([]Record[dto.Event], 0, len(records))}
				var totalBytes int
				for _, record := range records {
					var event dto.Event
					started := time.Now()
					err = codec.Unmarshal(record.Value, &event)
					client.observeDecode("ProtoEvents", "PublishProto", "demo.kafka.proto", len(record.Value), time.Since(started), err)
					if err != nil {
						client.log.Error("kafka decode failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", 1, "tgp.duration", time.Since(started), "error", err)
					}
					if err != nil {
						return fmt.Errorf("decode ProtoEvents.PublishProto: %w", err)
					}
					batch.Records = append(batch.Records, Record[dto.Event]{
						Meta:  metaFromRecord(record),
						Value: event,
					})
					totalBytes += len(record.Value)
				}
				if len(batch.Records) != 0 {
					started := time.Now()
					err = handler.PublishProto(ctx, batch)
					client.observeHandler("ProtoEvents", "PublishProto", "demo.kafka.proto", len(batch.Records), totalBytes, time.Since(started), err)
					if err != nil {
						client.log.Error("kafka handler failed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started), "error", err)
					} else {
						client.log.Info("kafka handler completed", "tgp.contract", "ProtoEvents", "tgp.method", "PublishProto", "messaging.destination", "demo.kafka.proto", "tgp.records", len(batch.Records), "tgp.duration", time.Since(started))
					}
					if err != nil {
						return err
					}
				}
			default:
				return fmt.Errorf("kafka subscriber: unsupported handler form")
			}
			return err
		}
	}
	return client, nil
}

// Close останавливает Run и закрывает клиент Kafka.
func (client *Client) Close() {
	if client == nil {
		return
	}
	client.mu.Lock()
	if client.closed {
		client.mu.Unlock()
		return
	}
	client.closed = true
	stop := client.stop
	client.mu.Unlock()
	if stop != nil {
		stop()
	}
	if client.lagStop != nil {
		client.lagStop()
	}
	if client.client != nil {
		client.client.Close()
	}
}

// Run запускает цикл чтения до отмены контекста или ошибки.
func (client *Client) Run(ctx context.Context) (err error) {
	if client == nil || client.client == nil {
		return fmt.Errorf("kafka subscriber: client is nil")
	}
	client.mu.Lock()
	if client.closed {
		client.mu.Unlock()
		return fmt.Errorf("kafka subscriber: client is closed")
	}
	if client.running {
		client.mu.Unlock()
		return fmt.Errorf("kafka subscriber: Run is already active")
	}
	runContext, stop := context.WithCancel(ctx)
	client.running = true
	client.stop = stop
	client.mu.Unlock()
	defer func() {
		stop()
		client.mu.Lock()
		client.running = false
		client.stop = nil
		client.mu.Unlock()
	}()
	maxPoll := client.maxPoll
	if maxPoll <= 0 {
		maxPoll = 500
	}
	for {
		if err = runContext.Err(); err != nil {
			return err
		}
		pollStarted := time.Now()
		if client.metrics != nil {
			client.metrics.pollActive.Set(1)
		}
		fetches := client.client.PollRecords(runContext, maxPoll)
		if fetches.IsClientClosed() {
			if client.metrics != nil {
				client.metrics.polls.WithLabelValues("ok", "none").Inc()
				client.metrics.pollDuration.WithLabelValues("ok").Observe(time.Since(pollStarted).Seconds())
				client.metrics.pollActive.Set(0)
			}
			return nil
		}
		if fetchErrs := fetches.Errors(); len(fetchErrs) > 0 {
			for _, fetchErr := range fetchErrs {
				if fetchErr.Err == runContext.Err() {
					client.client.AllowRebalance()
					return runContext.Err()
				}
				client.log.Error("kafka fetch error", slog.String("topic", fetchErr.Topic), slog.Int("partition", int(fetchErr.Partition)), slog.Any("error", fetchErr.Err))
			}
		}
		byTopic := groupRecordsByTopic(fetches)
		if err = dispatchTopics(runContext, byTopic, client.handlers); err != nil {
			if client.metrics != nil {
				client.metrics.polls.WithLabelValues("error", "none").Inc()
				client.metrics.pollDuration.WithLabelValues("error").Observe(time.Since(pollStarted).Seconds())
				client.metrics.pollActive.Set(0)
			}
			client.client.AllowRebalance()
			return err
		}
		if client.commitAfter && len(byTopic) > 0 {
			if err = client.client.CommitUncommittedOffsets(runContext); err != nil {
				if client.metrics != nil {
					client.metrics.polls.WithLabelValues("error", "none").Inc()
					client.metrics.pollDuration.WithLabelValues("error").Observe(time.Since(pollStarted).Seconds())
					client.metrics.pollActive.Set(0)
				}
				client.client.AllowRebalance()
				return err
			}
		}
		if client.metrics != nil {
			client.metrics.polls.WithLabelValues("ok", "none").Inc()
			client.metrics.pollDuration.WithLabelValues("ok").Observe(time.Since(pollStarted).Seconds())
			client.metrics.pollActive.Set(0)
		}
		client.client.AllowRebalance()
	}
}

func (client *Client) startLagLoop(interval time.Duration) {
	ctx, stop := context.WithCancel(context.Background())
	client.lagStop = stop
	go client.runLagLoop(ctx, interval)
}

func (client *Client) runLagLoop(ctx context.Context, interval time.Duration) {
	client.scrapeLag(ctx)
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			client.scrapeLag(ctx)
		}
	}
}

func (client *Client) scrapeLag(ctx context.Context) {
	defer func() {
		if recover() != nil && client.metrics != nil {
			client.metrics.lagScrapeErrors.WithLabelValues("rebalance").Inc()
		}
	}()
	if client.metrics == nil || client.client == nil {
		return
	}
	admin := kadm.NewClient(client.client)
	endOffsets, err := admin.ListEndOffsets(ctx, client.topics...)
	if err != nil {
		client.metrics.lagScrapeErrors.WithLabelValues("list_offsets").Inc()
		return
	}
	positions := client.client.UncommittedOffsets()
	if len(positions) == 0 {
		positions = client.client.CommittedOffsets()
	}
	client.metrics.lag.Reset()
	endOffsets.Each(func(offset kadm.ListedOffset) {
		position, ok := positions[offset.Topic][offset.Partition]
		if !ok {
			return
		}
		client.metrics.lag.WithLabelValues(offset.Topic, strconv.Itoa(int(offset.Partition))).Set(float64(offset.Offset - position.Offset))
	})
}
