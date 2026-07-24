package dto

// Tick — сообщение server-stream подписки.
type Tick struct {
	Symbol string  `json:"symbol"`
	Price  float64 `json:"price"`
	Meta   string  `json:"meta,omitempty"`
}

// Sample — элемент client-stream ingest.
type Sample struct {
	Name  string  `json:"name"`
	Value float64 `json:"value"`
}

// ChatIn — входящее сообщение bidi chat.
type ChatIn struct {
	Text string `json:"text"`
}

// ChatOut — исходящее сообщение bidi chat.
type ChatOut struct {
	Text string `json:"text"`
	Echo bool   `json:"echo"`
}
