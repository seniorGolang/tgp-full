// @tg version=v1.1.1
// @tg title=`tgp-full demo API`
// @tg desc=`Demonstration of tgp-go plugin capabilities and annotation formats`
// @tg security=`http:bearer:JWT,apiKey:header:X-Api-Key,oauth2:tokenExchange,oauth2:clientCredentials:jwt-bearer`
// @tg servers=`http://localhost:9000;local|http://staging.local:9000;staging`
//
// @tg license=MIT
// @tg npmPrivate=true
// @tg author=`seniorGolang@gmail.com`
// @tg npmName=@demo/tgp-full-client
// @tg npmRegistry=https://registry.npmjs.org
//
//go:generate tg server --out internal/transport
//go:generate tg client go --out pkg/client
//go:generate tg kafka pub go --out internal/publisher
//go:generate tg kafka sub go --out internal/subscriber
//go:generate tg mcp --out internal/mcp
//go:generate tg swagger --out api/swagger.json
//go:generate tg swagger --out api/swagger.yaml
//go:generate tg swagger --out api/swagger-rest.json --contracts Matrix,REST,Modes,Overrides
//go:generate tg swagger --out api/swagger-rpc.json --contracts RPC,Hybrid,Shapes,Enums
//go:generate tg swagger --out api/swagger-stream.json --contracts Live,LiveMapping
//go:generate sh -c "cd .. && tg client ts --out web --package-json package.json"
package contracts
