package config

import (
	"sync"

	"github.com/kelseyhightower/envconfig"
)

// CfgClient — endpoint и app2app credentials demo-клиента.
type CfgClient struct {
	Endpoint     string `envconfig:"DEMO_ENDPOINT" default:"http://127.0.0.1:9000"`
	TokenURL     string `envconfig:"CLIENT_TOKEN_URL"`
	AssertionSub string `envconfig:"CLIENT_ASSERTION_SUB"`
	AssertionKID string `envconfig:"CLIENT_ASSERTION_KID"`
	AssertionKey string `envconfig:"CLIENT_ASSERTION_KEY"`
}

var (
	clientCfg  *CfgClient
	clientOnce sync.Once
)

func Client() (cfg CfgClient) {

	clientOnce.Do(func() {
		clientCfg = &CfgClient{}
		if err := envconfig.Process("", clientCfg); err != nil {
			panic(err)
		}
	})
	return *clientCfg
}

func (cfg CfgClient) App2AppEnabled() (ok bool) {

	return cfg.TokenURL != "" && cfg.AssertionSub != "" && cfg.AssertionKID != "" && cfg.AssertionKey != ""
}
