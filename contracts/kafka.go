package contracts

import (
	"context"

	"demo/contracts/dto"
)

// OrderEvents — базовый publisher: ключ, заголовки, batch, acks и observability.
//
// @tg kafka log metrics trace
type OrderEvents interface {
	// OrderCreated — одиночная публикация с ключом и заголовком.
	//
	// @tg kafka-key=orderID
	// @tg kafka-message=event
	// @tg kafka-headers=traceID|x-trace-id
	// @tg kafka-topic=demo.kafka.order-created
	OrderCreated(ctx context.Context, orderID string, traceID string, event dto.Event) (err error)

	// OrderBulk — пакет через variadic (...T); один ключ на все записи.
	//
	// @tg kafka-key=tenantID
	// @tg kafka-message=events
	// @tg kafka-topic=demo.kafka.order-bulk
	OrderBulk(ctx context.Context, tenantID string, events ...dto.Event) (err error)

	// OrderEmpty — пакет через []T; пустой срез — no-op (ничего не отправляется).
	//
	// @tg kafka-message=events
	// @tg kafka-topic=demo.kafka.order-empty
	OrderEmpty(ctx context.Context, events []dto.Event) (err error)

	// OrderMetric — method-level override acks: fire-and-forget (noAck).
	//
	// @tg kafka-acks=noAck
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.order-metric
	OrderMetric(ctx context.Context, event dto.Event) (err error)

	// OrderLeader — method-level override acks: подтверждение только от leader.
	//
	// @tg kafka-acks=leaderAck
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.order-leader
	OrderLeader(ctx context.Context, event dto.Event) (err error)

	// OrderAllAcks — явный kafka-acks=allISRAcks (default, но зафиксирован на методе).
	//
	// @tg kafka-acks=allISRAcks
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.order-all-acks
	OrderAllAcks(ctx context.Context, event dto.Event) (err error)
}

// PlainEvents — эвристика сообщения (единственный не-ctx аргумент) и nil-ключ.
//
// @tg kafka
type PlainEvents interface {
	// PublishPlain — без kafka-key и kafka-message: тело = event, ключ = nil.
	//
	// @tg kafka-topic=demo.kafka.plain
	PublishPlain(ctx context.Context, event dto.Event) (err error)
}

// HeaderDupEvents — сохранение порядка и дубликатов имён заголовков.
//
// @tg kafka
type HeaderDupEvents interface {
	// PublishHeaders — два параметра с одним именем заголовка x-duplicate.
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.header-duplicates
	// @tg kafka-headers=first|x-duplicate,second|x-duplicate
	PublishHeaders(ctx context.Context, first string, second string, event dto.Event) (err error)
}

// BytesEvents — встроенный kafka-codec=bytes (сырое тело, без JSON).
//
// @tg kafka
// @tg kafka-codec=bytes
type BytesEvents interface {
	// Publish — сообщение []byte (грамматика bytes: тело без структурного кодека).
	//
	// @tg kafka-message=body
	// @tg kafka-topic=demo.kafka.bytes
	Publish(ctx context.Context, body []byte) (err error)
}

// PackEvents — именованный встроенный кодек msgpack (не default json).
//
// @tg kafka
// @tg kafka-codec=msgpack
type PackEvents interface {
	// Publish — тело кодируется MessagePack.
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.msgpack
	Publish(ctx context.Context, event dto.Event) (err error)
}

// ProtoEvents — пользовательский кодек: имя proto + runtime Option Codec("proto", impl).
//
// @tg kafka
// @tg kafka-codec=proto
type ProtoEvents interface {
	// PublishProto — тело через зарегистрированный Codec("proto", …).
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.proto
	PublishProto(ctx context.Context, event dto.Event) (err error)
}

// FormPlain — контракт для демонстрации plain-формы обработчика подписчика.
//
// @tg kafka
type FormPlain interface {
	// Publish — событие без Meta.
	//
	// @tg kafka-topic=demo.kafka.form-plain
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormMeta — контракт для демонстрации Meta-формы (ключ, headers, offset).
//
// @tg kafka
type FormMeta interface {
	// Publish — событие с ключом; handler получает Meta.
	//
	// @tg kafka-key=id
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.form-meta
	Publish(ctx context.Context, id string, event dto.Event) (err error)
}

// FormSlice — контракт для демонстрации Slice-формы ([]T за poll).
//
// @tg kafka
type FormSlice interface {
	// Publish — одно событие на запись; handler получает срез.
	//
	// @tg kafka-topic=demo.kafka.form-slice
	Publish(ctx context.Context, event dto.Event) (err error)
}

// FormBatch — контракт для демонстрации Batch-формы (Batch[T] с Meta на запись).
//
// @tg kafka
type FormBatch interface {
	// Publish — одно событие на запись; handler получает Batch[Event].
	//
	// @tg kafka-topic=demo.kafka.form-batch
	Publish(ctx context.Context, event dto.Event) (err error)
}

// CborEvents — встроенный kafka-codec=cbor.
//
// @tg kafka
// @tg kafka-codec=cbor
type CborEvents interface {
	// Publish — тело кодируется CBOR.
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.cbor
	Publish(ctx context.Context, event dto.Event) (err error)
}

// YamlEvents — встроенный kafka-codec=yaml.
//
// @tg kafka
// @tg kafka-codec=yaml
type YamlEvents interface {
	// Publish — тело кодируется YAML.
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.yaml
	Publish(ctx context.Context, event dto.Event) (err error)
}

// XmlEvents — встроенный kafka-codec=xml.
//
// @tg kafka
// @tg kafka-codec=xml
type XmlEvents interface {
	// Publish — тело кодируется XML.
	//
	// @tg kafka-message=event
	// @tg kafka-topic=demo.kafka.xml
	Publish(ctx context.Context, event dto.Event) (err error)
}
