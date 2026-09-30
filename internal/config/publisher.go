package config

import (
	"crypto/tls"
	"sync"

	"github.com/kelseyhightower/envconfig"

	"demo/internal/publisher"
)

// CfgPublisher — окружение Kafka publisher.
type CfgPublisher struct {
	Brokers     []string `envconfig:"KAFKA_PUB_BROKERS"`
	User        string   `envconfig:"KAFKA_PUB_USER"`
	Password    string   `envconfig:"KAFKA_PUB_PASSWORD"`
	SASL        string   `envconfig:"KAFKA_PUB_SASL"`
	TLS         bool     `envconfig:"KAFKA_PUB_TLS"`
	TLSInsecure bool     `envconfig:"KAFKA_PUB_TLS_INSECURE"`
}

var (
	publisherCfg  *CfgPublisher
	publisherOnce sync.Once
)

// Publisher возвращает конфиг издателя из env.
func Publisher() (cfg CfgPublisher) {

	publisherOnce.Do(func() {
		publisherCfg = &CfgPublisher{}
		if err := envconfig.Process("", publisherCfg); err != nil {
			panic(err)
		}
	})
	return *publisherCfg
}

// Enabled — publisher поднимается только при непустых brokers.
func (cfg CfgPublisher) Enabled() (ok bool) {

	ok = len(cfg.Brokers) > 0
	return
}

// Options собирает опции генератора только из заданных полей.
func (cfg CfgPublisher) Options() (opts []publisher.Option) {

	if len(cfg.Brokers) > 0 {
		opts = append(opts, publisher.Brokers(cfg.Brokers...))
	}
	if cfg.TLS {
		//nolint:gosec // G402: InsecureSkipVerify задаётся явно через конфиг TLSInsecure.
		opts = append(opts, publisher.TLS(&tls.Config{InsecureSkipVerify: cfg.TLSInsecure}))
	}
	if cfg.SASL != "" && cfg.User != "" && cfg.Password != "" {
		opts = append(opts, publisher.SASL(cfg.SASL), publisher.Auth(cfg.User, cfg.Password))
	}
	return
}
