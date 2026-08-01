package rpc

import (
	"context"
	"testing"

	"demo/contracts/dto"
)

func TestEchoPayload_passThrough(t *testing.T) {

	svc := New()
	role := dto.RoleUser
	in := dto.EnumPayload{
		Role:     dto.RoleAdmin,
		Priority: dto.PriorityHigh,
		Optional: &role,
		Roles:    []dto.Role{dto.RoleAdmin, dto.RoleGuest},
	}
	out, err := svc.EchoPayload(context.Background(), in)
	if err != nil {
		t.Fatalf("EchoPayload: %v", err)
	}
	if out.Role != dto.RoleAdmin || out.Priority != dto.PriorityHigh {
		t.Fatalf("unexpected out: %#v", out)
	}
	if out.Optional == nil || *out.Optional != dto.RoleUser {
		t.Fatalf("optional: %#v", out.Optional)
	}
	if len(out.Roles) != 2 {
		t.Fatalf("roles: %#v", out.Roles)
	}
}

func TestEchoRole_passThrough(t *testing.T) {

	svc := New()
	out, err := svc.EchoRole(context.Background(), dto.RoleGuest)
	if err != nil {
		t.Fatalf("EchoRole: %v", err)
	}
	if out != dto.RoleGuest {
		t.Fatalf("out=%q", out)
	}
}

func TestEchoBare_passThrough(t *testing.T) {

	svc := New()
	out, err := svc.EchoBare(context.Background(), "beta")
	if err != nil {
		t.Fatalf("EchoBare: %v", err)
	}
	if out != "beta" {
		t.Fatalf("out=%q", out)
	}
}

func TestRoleConsts_wireValues(t *testing.T) {

	if dto.RoleAdmin != "admin" || dto.RoleUser != "user" || dto.RoleGuest != "guest" {
		t.Fatalf("Role wire values mismatch")
	}
	if dto.PriorityLow != 0 || dto.PriorityNormal != 1 || dto.PriorityHigh != 2 {
		t.Fatalf("Priority iota mismatch")
	}
}
