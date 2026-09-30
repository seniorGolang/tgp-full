package config

import (
	"sync"

	"github.com/kelseyhightower/envconfig"
)

// CfgAuth — runtime OAuth/OIDC endpoints for @tg security (URL не в аннотации).
type CfgAuth struct {
	AuthorizationServer string `envconfig:"AUTH_AUTHORIZATION_SERVER"`
	Resource            string `envconfig:"AUTH_RESOURCE"`
	Audience            string `envconfig:"AUTH_AUDIENCE"`
}

var (
	auth     *CfgAuth
	authOnce sync.Once
)

func Auth() (cfg CfgAuth) {

	authOnce.Do(func() {
		auth = &CfgAuth{}
		if err := envconfig.Process("", auth); err != nil {
			panic(err)
		}
	})
	return *auth
}

func (cfg CfgAuth) Enabled() (ok bool) {

	return cfg.AuthorizationServer != ""
}
