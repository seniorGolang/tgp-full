// @tg version=v1.0.0
// @tg title=`test server service API`
// @tg desc=`Integration test API demonstrating all plugin annotation formats`
// @tg security=`http:bearer,apiKey:header:X-Api-Key`
// @tg servers=`http://localhost:9000;local|http://staging.local:9000;staging`
//
// @tg license=MIT
// @tg npmPrivate=true
// @tg author=`seniorGolang@gmail.com`
// @tg npmName=@testserver/api-client
// @tg npmRegistry=https://registry.npmjs.org
//
//go:generate tg server --out internal/transport
//go:generate tg client go --out pkg/client
//go:generate tg swagger --out api/swagger.json
//go:generate sh -c "cd .. && tg client ts --out web --package-json package.json"
package contracts
