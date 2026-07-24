package subscriber

import (
	"context"

	"go.opentelemetry.io/otel/codes"
)

func (client *Client) startConsumeSpan(ctx context.Context, contract string, method string, topic string, records int) (spanContext context.Context, finish func(err error)) {

	if client.tracer == nil {
		return ctx, func(err error) {}
	}
	spanContext, span := client.tracer.Start(ctx, "kafka.consume/"+contract+"."+method)
	return spanContext, func(err error) {
		if err != nil {
			span.RecordError(err)
			span.SetStatus(codes.Error, err.Error())
		}
		span.End()
	}
}
