package filters

import (
	"demo/pkg/uid"
)

// AttrFilter — внешний struct, используется через алиас в dto.
type AttrFilter struct {
	Scope    string    `json:"scope"`
	Objects  []*uid.ID `json:"objects"`
	Subjects []*uid.ID `json:"subjects"`
}
