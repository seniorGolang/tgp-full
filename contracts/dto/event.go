package dto

// Event — типовой payload Kafka-сценариев демо.
type Event struct {
	ID      string `json:"id"`
	Message string `json:"message"`
}
