package dto

// Resource — элемент динамического resources/list (wire MCP Resource).
type Resource struct {
	URI         string `json:"uri"`
	Name        string `json:"name"`
	Title       string `json:"title,omitempty"`
	Description string `json:"description,omitempty"`
	MimeType    string `json:"mimeType,omitempty"`
}

// PromptMsg — wire-совместимое prompt message.
type PromptMsg struct {
	Role    string        `json:"role"`
	Content PromptContent `json:"content"`
}

// PromptContent — content block внутри prompt message.
type PromptContent struct {
	Type string `json:"type"`
	Text string `json:"text,omitempty"`
}

// ContentBlock — content block для tools/call (image/audio/resource_link/text).
type ContentBlock struct {
	Type     string `json:"type"`
	Text     string `json:"text,omitempty"`
	Data     string `json:"data,omitempty"`
	MimeType string `json:"mimeType,omitempty"`
	URI      string `json:"uri,omitempty"`
	Name     string `json:"name,omitempty"`
}

// ToolIn — вход MCP-tool: required-поля и mcp-header на поле.
type ToolIn struct {
	// @tg required
	// @tg desc=`Item id`
	ID string `json:"id"`

	// @tg required
	// @tg desc=`Display name`
	Name string `json:"name"`

	// @tg mcp-header=Region
	// @tg desc=`Region code mirrored to Mcp-Param-Region`
	Region string `json:"region,omitempty"`
}
