package billing

import (
	"context"

	"demo/contracts/dto"
)

// Billing — взаиморасчёты между сервисами (app2app).
// Доступ только machine-to-machine: bearer JWT, ключи сервиса-плательщика —
// по per-subject JWKS authorization-сервера (совместимого с Forseti).
//
// @tg http-prefix=api/v1
// @tg http-server log metrics
// @tg swaggerTags=Billing
// @tg log-skip=account,amount
// @tg desc=`Взаиморасчёты между сервисами (app2app)`
type Billing interface {
	// Charge — списание со счёта.
	//
	// @tg http-method=POST
	// @tg http-path=/billing/charge
	Charge(ctx context.Context, tx dto.Transaction) (id string, err error)

	// Refund — возврат по идентификатору операции.
	//
	// @tg http-method=POST
	// @tg http-path=/billing/refund/:id
	Refund(ctx context.Context, id string) (ok bool, err error)

	// Balance — остаток счёта.
	//
	// @tg http-method=GET
	// @tg http-path=/billing/balance
	// @tg http-args=account|account
	// @tg account.required
	Balance(ctx context.Context, account string) (amount int, err error)
}
