package config

import (
	"crypto/tls"
	"sync"

	"github.com/kelseyhightower/envconfig"

	"demo/internal/subscriber"
)

// CfgSubscriber — окружение Kafka subscriber.
type CfgSubscriber struct {
	Brokers     []string `envconfig:"KAFKA_SUB_BROKERS"`
	Group       string   `envconfig:"KAFKA_SUB_GROUP" default:"tgp-full-demo"`
	User        string   `envconfig:"KAFKA_SUB_USER"`
	Password    string   `envconfig:"KAFKA_SUB_PASSWORD"`
	SASL        string   `envconfig:"KAFKA_SUB_SASL"`
	TLS         bool     `envconfig:"KAFKA_SUB_TLS"`
	TLSInsecure bool     `envconfig:"KAFKA_SUB_TLS_INSECURE"`
}

var (
	subscriberCfg  *CfgSubscriber
	subscriberOnce sync.Once
)

// Subscriber возвращает конфиг подписчика из env.
func Subscriber() (cfg CfgSubscriber) {

	subscriberOnce.Do(func() {
		subscriberCfg = &CfgSubscriber{}
		if err := envconfig.Process("", subscriberCfg); err != nil {
			panic(err)
		}
	})
	return *subscriberCfg
}

// Enabled — subscriber поднимается только при непустых brokers.
func (cfg CfgSubscriber) Enabled() (ok bool) {

	ok = len(cfg.Brokers) > 0
	return
}

// Options собирает опции генератора только из заданных полей.
func (cfg CfgSubscriber) Options() (opts []subscriber.Option) {

	if len(cfg.Brokers) > 0 {
		opts = append(opts, subscriber.Brokers(cfg.Brokers...))
	}
	if cfg.Group != "" {
		opts = append(opts, subscriber.Group(cfg.Group))
	}
	if cfg.TLS {
		//nolint:gosec // G402: InsecureSkipVerify задаётся явно через конфиг TLSInsecure.
		opts = append(opts, subscriber.TLS(&tls.Config{InsecureSkipVerify: cfg.TLSInsecure}))
	}
	if cfg.SASL != "" && cfg.User != "" && cfg.Password != "" {
		opts = append(opts, subscriber.SASL(cfg.SASL), subscriber.Auth(cfg.User, cfg.Password))
	}
	return
}
