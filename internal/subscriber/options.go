package subscriber

import (
	"crypto/tls"
	"fmt"
	"strings"
	"time"

	"github.com/prometheus/client_golang/prometheus"
	"github.com/twmb/franz-go/pkg/kgo"
	"go.opentelemetry.io/otel/trace"
)

type registeredHandler struct {
	kind    string
	handler any
}

type setup struct {
	brokers         []string
	group           string
	maxPollRecords  int
	fetchMinBytes   int32
	fetchMaxWait    time.Duration
	resetPosition   ResetPosition
	commitAfter     bool
	commitAuto      bool
	commitAfterSet  bool
	commitAutoSet   bool
	handlerConflict string
	codecs          map[string]codec
	tlsConfig       *tls.Config
	authUser        string
	authPassword    string
	saslName        string
	clientOptions   []kgo.Opt
	handlers        map[string]registeredHandler
	err             error
	metrics         prometheus.Registerer
	lagInterval     time.Duration
	tracerProvider  trace.TracerProvider
}

// Option настраивает подписчик Kafka.
type Option func(setup *setup)

// Brokers задаёт адреса брокеров Kafka (host:port). Хотя бы один обязателен.
func Brokers(brokers ...string) Option {
	return func(setup *setup) {
		setup.brokers = append(setup.brokers, brokers...)
	}
}

// Group задаёт consumer group. Обязателен для подписчика.
func Group(id string) Option {
	return func(setup *setup) {
		setup.group = id
	}
}

// MaxPollRecords — максимум записей за один PollRecords.
func MaxPollRecords(n int) Option {
	return func(setup *setup) {
		setup.maxPollRecords = n
	}
}

// FetchMinBytes — минимальный объём данных перед fetch.
func FetchMinBytes(n int32) Option {
	return func(setup *setup) {
		setup.fetchMinBytes = n
	}
}

// FetchMaxWait — максимум ожидания брокера при fetch.
func FetchMaxWait(duration time.Duration) Option {
	return func(setup *setup) {
		setup.fetchMaxWait = duration
	}
}

// ResetOffset задаёт позицию чтения без committed offset.
func ResetOffset(position ResetPosition) Option {
	return func(setup *setup) {
		setup.resetPosition = position
	}
}

// CommitAfterBatch выключает автокоммит offset.
func CommitAfterBatch() Option {
	return func(setup *setup) {
		setup.commitAfter = true
		setup.commitAfterSet = true
	}
}

// CommitAuto включает автокоммит offset franz-go.
func CommitAuto() Option {
	return func(setup *setup) {
		setup.commitAuto = true
		setup.commitAutoSet = true
	}
}

// Codec регистрирует или переопределяет кодек тела.
func Codec(name string, c codec) Option {
	return func(setup *setup) {
		if name == "" {
			setup.err = fmt.Errorf("kafka codec name is required")
			return
		}
		if c == nil {
			setup.err = fmt.Errorf("kafka codec %q is nil", name)
			return
		}
		setup.codecs[name] = c
	}
}

// TLS включает TLS к брокерам Kafka.
func TLS(config *tls.Config) Option {
	return func(setup *setup) {
		if config == nil {
			setup.err = fmt.Errorf("kafka TLS config is nil")
			return
		}
		setup.tlsConfig = config
	}
}

// Auth задаёт учётные данные SASL. Используется вместе с SASL.
func Auth(user string, password string) Option {
	return func(setup *setup) {
		if user == "" {
			setup.err = fmt.Errorf("kafka Auth user is required")
			return
		}
		if password == "" {
			setup.err = fmt.Errorf("kafka Auth password is required")
			return
		}
		setup.authUser = user
		setup.authPassword = password
	}
}

// SASL задаёт механизм аутентификации: PLAIN, SCRAM-SHA-256 или SCRAM-SHA-512.
func SASL(mechanism string) Option {
	return func(setup *setup) {
		name := strings.ToUpper(strings.TrimSpace(mechanism))
		switch name {
		case "PLAIN", "SCRAM-SHA-256", "SCRAM-SHA-512":
			setup.saslName = name
		default:
			setup.err = fmt.Errorf("kafka sasl mechanism %q is not supported", mechanism)
		}
	}
}

// ClientOpt расширяет настройку franz-go. Не для TLS/SASL/Auth.
func ClientOpt(option kgo.Opt) Option {
	return func(setup *setup) {
		setup.clientOptions = append(setup.clientOptions, option)
	}
}

// Metrics включает Prometheus-метрики.
func Metrics(registerer prometheus.Registerer) Option {
	return func(setup *setup) {
		if registerer == nil {
			setup.err = fmt.Errorf("kafka metrics registerer is nil")
			return
		}
		setup.metrics = registerer
	}
}

// LagInterval задаёт период обновления лага чтения.
func LagInterval(duration time.Duration) Option {
	return func(setup *setup) {
		setup.lagInterval = duration
	}
}

// Trace включает OpenTelemetry spans на обработчик чтения.
func Trace(provider trace.TracerProvider) Option {
	return func(setup *setup) {
		if provider == nil {
			setup.err = fmt.Errorf("kafka tracer provider is nil")
			return
		}
		setup.tracerProvider = provider
	}
}

func defaultSetup() (result *setup) {
	return &setup{
		codecs:         defaultCodecs(),
		commitAfter:    true,
		fetchMaxWait:   5 * time.Second,
		fetchMinBytes:  1,
		handlers:       make(map[string]registeredHandler),
		lagInterval:    15 * time.Second,
		maxPollRecords: 500,
		resetPosition:  AtStart,
	}
}

func validateSetup(setup *setup) (err error) {
	if setup.err != nil {
		return setup.err
	}
	if setup.commitAfterSet && setup.commitAutoSet {
		return fmt.Errorf("kafka subscriber: CommitAfterBatch and CommitAuto cannot be combined")
	}
	if setup.commitAutoSet {
		setup.commitAfter = false
		setup.commitAuto = true
	}
	if setup.handlerConflict != "" {
		return fmt.Errorf("kafka subscriber: multiple handler forms for contract %s", setup.handlerConflict)
	}
	hasAuth := setup.authUser != "" || setup.authPassword != ""
	hasSASL := setup.saslName != ""
	if hasAuth != hasSASL {
		return fmt.Errorf("kafka Auth and SASL must be set together")
	}
	return nil
}
