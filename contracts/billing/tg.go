// @tg version=v1.1.1
// @tg title=`tgp-full demo Billing API`
// @tg desc=`Взаиморасчёты между сервисами (app2app)`
// @tg security=`http:bearer:JWT|jwks=/jwks/:sub/.well-known/keys,oauth2:tokenExchange,oauth2:clientCredentials:jwt-bearer`
// @tg servers=`http://localhost:9094;local`
//
//go:generate tg server --contracts-dir contracts/billing --out internal/billing/server
//go:generate tg client go --contracts-dir contracts/billing --out pkg/billing
//go:generate tg swagger --contracts-dir contracts/billing --out api/swagger-billing.json
package billing
