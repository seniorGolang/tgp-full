package mcp

import (
	"context"

	"demo/contracts/dto"
	"demo/internal/mcp"
)

type Service struct{}

func New() (svc *Service) {

	return &Service{}
}

func (svc *Service) EchoItem(_ctx context.Context, item dto.ToolIn) (out dto.Item, err error) {

	return dto.Item{ID: item.ID, Name: item.Name + "@" + item.Region}, nil
}

func (svc *Service) Echo(_ctx context.Context, region string, text string) (echoed string, err error) {

	return region + ":" + text, nil
}

func (svc *Service) Note(_ctx context.Context, region string, text string) (note string, err error) {

	return text + "@" + region, nil
}

func (svc *Service) Health(_ctx context.Context) (status string, err error) {

	return "ok", nil
}

func (svc *Service) Label(_ctx context.Context, name string, tag *string) (labeled string, err error) {

	if tag == nil {
		return name, nil
	}
	return name + ":" + *tag, nil
}

func (svc *Service) Snapshot(_ctx context.Context) (blocks []dto.ContentBlock, err error) {

	blocks = []dto.ContentBlock{
		{Type: "text", Text: "snapshot"},
		{Type: "resource_link", URI: "demo://item/1", Name: "item-1"},
	}
	return blocks, nil
}

func (svc *Service) Status(_ctx context.Context) (out dto.ServiceStatus, err error) {

	out.Status = "ok"
	return out, nil
}

func (svc *Service) Icon(_ctx context.Context) (data []byte, err error) {

	return []byte("png-bytes"), nil
}

func (svc *Service) ReadItem(_ctx context.Context, id string) (out dto.Item, err error) {

	return dto.Item{ID: id, Name: "item:" + id}, nil
}

func (svc *Service) ReadArchive(_ctx context.Context, id string) (out dto.Item, err error) {

	return dto.Item{ID: id, Name: "archive:" + id}, nil
}

func (svc *Service) ListItems(_ctx context.Context, cursor string) (resources []dto.Resource, nextCursor string, err error) {

	resources = []dto.Resource{
		{URI: "demo://status", Name: "status", MimeType: "application/json"},
		{URI: "demo://icon", Name: "icon", MimeType: "image/png"},
	}
	if cursor == "" {
		nextCursor = "next"
	}
	return resources, nextCursor, nil
}

func (svc *Service) Brief(_ctx context.Context, text string) (messages []string, err error) {

	return []string{"brief: " + text}, nil
}

func (svc *Service) About(_ctx context.Context) (messages []string, err error) {

	return []string{"tgp-full demo MCP"}, nil
}

func (svc *Service) Dialogue(_ctx context.Context, topic string) (messages []dto.PromptMsg, err error) {

	messages = []dto.PromptMsg{
		{Role: "user", Content: dto.PromptContent{Type: "text", Text: topic}},
		{Role: "assistant", Content: dto.PromptContent{Type: "text", Text: "on it: " + topic}},
	}
	return messages, nil
}

func (svc *Service) CompleteBrief(_ctx context.Context, _ref mcp.CompletionRef, _argument mcp.CompleteArgument, _completeCtx mcp.CompleteContext) (completion mcp.Completion, err error) {

	return mcp.Completion{Values: []string{"brief-a", "brief-b"}}, nil
}

func (svc *Service) CompleteStatus(_ctx context.Context, _ref mcp.CompletionRef, _argument mcp.CompleteArgument, _completeCtx mcp.CompleteContext) (completion mcp.Completion, err error) {

	return mcp.Completion{Values: []string{"demo://status"}}, nil
}

func (svc *Service) CompleteItem(_ctx context.Context, _ref mcp.CompletionRef, argument mcp.CompleteArgument, _completeCtx mcp.CompleteContext) (completion mcp.Completion, err error) {

	return mcp.Completion{Values: []string{"demo://item/" + argument.Value}}, nil
}
