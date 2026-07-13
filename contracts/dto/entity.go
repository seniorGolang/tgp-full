package dto

import (
	"demo/pkg/uid"
)

// Entity — struct с полями-алиасами и внешними типами.
type Entity struct {
	ID     ID         `json:"id"`
	Count  Count      `json:"count"`
	Filter AttrFilter `json:"filter"`
	Tags   []*uid.ID  `json:"tags"`
}
