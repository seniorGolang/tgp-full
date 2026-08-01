package dto

// Role — типизированный string enum (typed const).
type Role string

const (
	RoleAdmin  Role = "admin"
	RoleUser   Role = "user"
	RoleGuest  Role = "guest"
	roleHidden Role = "hidden" // попадаёт в OpenAPI enum, не в exported const клиента
)

// Priority — типизированный int enum (iota).
type Priority int

const (
	PriorityLow Priority = iota
	PriorityNormal
	PriorityHigh
)

// EnumPayload — DTO с полями typed enum: scalar, pointer, slice.
type EnumPayload struct {
	// @tg required
	// @tg desc=`User role`
	Role Role `json:"role"`

	// @tg required
	// @tg desc=`Task priority`
	Priority Priority `json:"priority"`

	// @tg desc=`Optional role`
	Optional *Role `json:"optional,omitempty"`

	// @tg desc=`Assigned roles`
	Roles []Role `json:"roles,omitempty"`
}
