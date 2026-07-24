package kafka

import (
	"testing"

	"demo/contracts/dto"
)

func TestProtoRoundTrip(t *testing.T) {

	codec := Proto{}
	event := dto.Event{ID: "1", Message: "hello"}
	data, err := codec.Marshal(event)
	if err != nil {
		t.Fatalf("Marshal: %v", err)
	}
	var decoded dto.Event
	if err = codec.Unmarshal(data, &decoded); err != nil {
		t.Fatalf("Unmarshal: %v", err)
	}
	if decoded != event {
		t.Fatalf("decoded: %+v want %+v", decoded, event)
	}
}

func TestProtoMarshalNil(t *testing.T) {

	if _, err := (Proto{}).Marshal(nil); err == nil {
		t.Fatal("expected error for nil value")
	}
}

func TestProtoUnmarshalNil(t *testing.T) {

	if err := (Proto{}).Unmarshal([]byte(`{}`), nil); err == nil {
		t.Fatal("expected error for nil destination")
	}
}

func TestProtoUnmarshalInvalid(t *testing.T) {

	var event dto.Event
	if err := (Proto{}).Unmarshal([]byte(`{`), &event); err == nil {
		t.Fatal("expected error for invalid json")
	}
}
