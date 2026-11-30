package dto

// Transaction — операция взаиморасчёта между сервисами.
type Transaction struct {
	// @tg required
	// @tg desc=`Счёт списания`
	// @tg log-skip
	Account string `json:"account"`

	// @tg required
	// @tg desc=`Сумма списания`
	// @tg log-skip
	Amount int `json:"amount"`
}

// ServiceStatus — состояние сервиса для MCP-ресурса status.
type ServiceStatus struct {
	Status string `json:"status"`
}
