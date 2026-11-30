package contracts

import (
	"context"

	"demo/contracts/dto"
	"demo/internal/mcp"
)

// DemoMCP — полный контракт MCP 2026-07-28: все kinds и аннотации генератора.
//
// @tg mcp-server
// @tg mcp-path=/mcp
// @tg title=`tgp-full demo MCP`
// @tg mcp-instructions=`Демонстрация MCP-сервера, сгенерированного из контрактов`
// @tg mcp-cache-ttl=60000
// @tg mcp-cache-scope=public
// @tg mcp-list-changed
type DemoMCP interface {
	// EchoItem — tool со struct DTO: required-поля и mcp-header на поле.
	//
	// @tg mcp=tool
	// @tg mcp-name=echo_item
	// @tg mcp-content=both
	// @tg summary=`Echo item via struct DTO`
	EchoItem(ctx context.Context, item dto.ToolIn) (out dto.Item, err error)

	// Echo — tool со скалярными аргументами: mcp-header на аргументе, annotations, icons.
	//
	// @tg mcp=tool
	// @tg mcp-name=echo
	// @tg mcp-content=both
	// @tg mcp-annotations=`readOnlyHint=true,title=Echo`
	// @tg mcp-icons=`[{"src":"https://example.com/echo.png","mimeType":"image/png","sizes":["48x48"]}]`
	// @tg summary=`Echo text with region`
	// @tg region.mcp-header=Region
	// @tg region.desc=`Region code mirrored to Mcp-Param-Region`
	// @tg text.desc=`Free-form text payload`
	Echo(ctx context.Context, region string, text string) (echoed string, err error)

	// Note — tool text-only (mcp-content=text).
	//
	// @tg mcp=tool
	// @tg mcp-name=note
	// @tg mcp-content=text
	// @tg summary=`Text-only note`
	// @tg region.mcp-header=Region
	Note(ctx context.Context, region string, text string) (note string, err error)

	// Health — tool без аргументов.
	//
	// @tg mcp=tool
	// @tg mcp-name=health
	// @tg mcp-content=both
	// @tg mcp-annotations=`idempotentHint=true,destructiveHint=false,openWorldHint=false`
	// @tg summary=`Liveness probe`
	Health(ctx context.Context) (status string, err error)

	// Label — tool с optional аргументом.
	//
	// @tg mcp=tool
	// @tg mcp-name=label
	// @tg mcp-content=both
	// @tg summary=`Optional label`
	// @tg tag.omitempty
	Label(ctx context.Context, name string, tag *string) (labeled string, err error)

	// Snapshot — tool с content blocks (image/audio/resource_link/text).
	//
	// @tg mcp=tool
	// @tg mcp-name=snapshot
	// @tg mcp-content=text
	// @tg summary=`Rich content tool`
	Snapshot(ctx context.Context) (blocks []dto.ContentBlock, err error)

	// Status — статический resource.
	//
	// @tg mcp=resource
	// @tg mcp-name=status
	// @tg mcp-uri=`demo://status`
	// @tg mcp-mime=`application/json`
	// @tg mcp-title=`Status resource`
	// @tg summary=`Service status`
	Status(ctx context.Context) (out dto.ServiceStatus, err error)

	// Icon — binary resource → blob.
	//
	// @tg mcp=resource
	// @tg mcp-name=icon
	// @tg mcp-uri=`demo://icon`
	// @tg mcp-mime=`image/png`
	// @tg summary=`Binary icon`
	Icon(ctx context.Context) (data []byte, err error)

	// ReadItem — resource template.
	//
	// @tg mcp=template
	// @tg mcp-name=item
	// @tg mcp-uri=`demo://item/{id}`
	// @tg mcp-mime=`application/json`
	// @tg mcp-title=`Item by id`
	// @tg summary=`Item by id`
	ReadItem(ctx context.Context, id string) (out dto.Item, err error)

	// ReadArchive — второй template (pagination templates/list).
	//
	// @tg mcp=template
	// @tg mcp-name=archive
	// @tg mcp-uri=`demo://item/{id}/archive`
	// @tg mcp-mime=`application/json`
	// @tg summary=`Item archive by id`
	ReadArchive(ctx context.Context, id string) (out dto.Item, err error)

	// ListItems — динамический resources/list с cursor pagination.
	//
	// @tg mcp=resources-list
	ListItems(ctx context.Context, cursor string) (resources []dto.Resource, nextCursor string, err error)

	// Brief — prompt с аргументами.
	//
	// @tg mcp=prompt
	// @tg mcp-name=brief
	// @tg mcp-title=`Brief prompt`
	// @tg summary=`Demo brief prompt`
	// @tg text.desc=`Brief subject`
	Brief(ctx context.Context, text string) (messages []string, err error)

	// About — prompt без аргументов.
	//
	// @tg mcp=prompt
	// @tg mcp-name=about
	// @tg summary=`About prompt`
	About(ctx context.Context) (messages []string, err error)

	// Dialogue — prompt с ролями PromptMsg.
	//
	// @tg mcp=prompt
	// @tg mcp-name=dialogue
	// @tg summary=`Role messages prompt`
	// @tg topic.desc=`Dialogue topic`
	Dialogue(ctx context.Context, topic string) (messages []dto.PromptMsg, err error)

	// CompleteBrief — completion для prompt brief (mcp-ref = prompt name).
	//
	// @tg mcp=complete
	// @tg mcp-ref=brief
	CompleteBrief(ctx context.Context, ref mcp.CompletionRef, argument mcp.CompleteArgument, completeCtx mcp.CompleteContext) (completion mcp.Completion, err error)

	// CompleteStatus — completion для resource (mcp-ref = resource uri).
	//
	// @tg mcp=complete
	// @tg mcp-ref=`demo://status`
	CompleteStatus(ctx context.Context, ref mcp.CompletionRef, argument mcp.CompleteArgument, completeCtx mcp.CompleteContext) (completion mcp.Completion, err error)

	// CompleteItem — completion для template (mcp-ref = uri template).
	//
	// @tg mcp=complete
	// @tg mcp-ref=`demo://item/{id}`
	CompleteItem(ctx context.Context, ref mcp.CompletionRef, argument mcp.CompleteArgument, completeCtx mcp.CompleteContext) (completion mcp.Completion, err error)
}
