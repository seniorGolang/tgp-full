package kafka

import (
	"log/slog"
	"testing"

	"demo/internal/subscriber"
)

func TestNewPublisherRequiresBrokers(t *testing.T) {

	if _, err := NewPublisher(slog.Default()); err == nil {
		t.Fatal("expected brokers error")
	}
}

func TestNewSubscriberRequiresBrokers(t *testing.T) {

	if _, err := NewSubscriber(slog.Default(), subscriber.Group("group")); err == nil {
		t.Fatal("expected brokers error")
	}
}

func TestNewSubscriberRequiresGroup(t *testing.T) {

	if _, err := NewSubscriber(slog.Default(), subscriber.Brokers("127.0.0.1:9092")); err == nil {
		t.Fatal("expected group error")
	}
}
