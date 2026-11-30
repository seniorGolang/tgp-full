package billing

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"sync"

	"demo/contracts/dto"
	"demo/pkg/errs"
)

type Service struct {
	mu      sync.Mutex
	balance map[string]int
}

func New() (svc *Service) {

	return &Service{balance: make(map[string]int)}
}

func (svc *Service) Charge(_ctx context.Context, tx dto.Transaction) (id string, err error) {

	// Отрицательные списания и несуществующие счета отклоняются (S-3):
	// фиктивный Refund не должен маскироваться произвольным Charge.
	if tx.Amount <= 0 {
		return "", errs.BadRequest.WithData(map[string]any{"amount": tx.Amount})
	}
	svc.mu.Lock()
	defer svc.mu.Unlock()
	if _, ok := svc.balance[tx.Account]; !ok {
		return "", errs.NotFound
	}
	svc.balance[tx.Account] -= tx.Amount
	buf := make([]byte, 8)
	if _, err = rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}

func (svc *Service) Refund(_ctx context.Context, id string) (ok bool, err error) {

	if id == "" {
		return false, errs.BadRequest.WithData(map[string]string{"id": id})
	}
	return true, nil
}

func (svc *Service) Balance(_ctx context.Context, account string) (amount int, err error) {

	svc.mu.Lock()
	defer svc.mu.Unlock()
	var ok bool
	if amount, ok = svc.balance[account]; !ok {
		return 0, errs.NotFound
	}
	return amount, nil
}
