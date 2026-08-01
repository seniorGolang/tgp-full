// @tg version=v1.0.9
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
//go:generate tg kafka pub go --out internal/publisher
//go:generate tg kafka sub go --out internal/subscriber
//go:generate tg swagger --out api/swagger.json
//go:generate tg swagger --out api/swagger-rest.json --contracts Annotations,Http,Modes,Overrides
//go:generate tg swagger --out api/swagger-rpc.json --contracts Rpc,Hybrid,Shapes,Enums
//go:generate tg swagger --out api/swagger-stream.json --contracts Live,LiveMapping
//go:generate sh -c "cd .. && tg client ts --out web --package-json package.json"
package contracts
