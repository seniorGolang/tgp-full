export declare namespace dto {
    interface Annotated {
        id: string;
        internal: string;
        name: string;
        note: string;
        secret: string;
        status: string;
    }
    interface AnnotatedInline {
        value: string;
    }
    type AttrFilter = filters.AttrFilter;
    interface ChatIn {
        text: string;
    }
    interface ChatOut {
        echo: boolean;
        text: string;
    }
    interface Composite {
        child: Item;
        items: dto.Item[];
        maybe?: Item;
        name: string;
        tags?: string[];
    }
    interface ContentBlock {
        data: string;
        mimeType: string;
        name: string;
        text: string;
        type: string;
        uri: string;
    }
    type Count = number;
    interface Entity {
        count: dto.Count;
        filter: dto.AttrFilter;
        id: dto.ID;
        tags?: string[];
    }
    interface EnumPayload {
        optional?: dto.Role;
        priority: dto.Priority;
        role: dto.Role;
        roles: dto.Role[];
    }
    interface Event {
        id: string;
        message: string;
    }
    type ID = string;
    interface Item {
        id: string;
        name: string;
    }
    type Priority = 2 | 0 | 1;
    interface PromptContent {
        text: string;
        type: string;
    }
    interface PromptMsg {
        content: PromptContent;
        role: string;
    }
    interface Resource {
        description: string;
        mimeType: string;
        name: string;
        title: string;
        uri: string;
    }
    type Role = "admin" | "guest" | "user" | "hidden";
    interface Sample {
        name: string;
        value: number;
    }
    interface ServiceStatus {
        status: string;
    }
    interface Tick {
        meta: string;
        price: number;
        symbol: string;
    }
    interface ToolIn {
        id: string;
        name: string;
        region: string;
    }
}
export type Annotated = dto.Annotated;
export type AnnotatedInline = dto.AnnotatedInline;
export type AttrFilter = dto.AttrFilter;
export type ChatIn = dto.ChatIn;
export type ChatOut = dto.ChatOut;
export type Composite = dto.Composite;
export type ContentBlock = dto.ContentBlock;
export type Count = dto.Count;
export type Entity = dto.Entity;
export type EnumPayload = dto.EnumPayload;
export type Event = dto.Event;
export type ID = dto.ID;
export type Item = dto.Item;
export type Priority = dto.Priority;
export type PromptContent = dto.PromptContent;
export type PromptMsg = dto.PromptMsg;
export type Resource = dto.Resource;
export type Role = dto.Role;
export type Sample = dto.Sample;
export type ServiceStatus = dto.ServiceStatus;
export type Tick = dto.Tick;
export type ToolIn = dto.ToolIn;
export declare namespace filters {
    interface AttrFilter {
        objects?: string[];
        scope: string;
        subjects?: string[];
    }
}
export interface RequestModesBodyHeader {
    token: string;
    body: dto.Item;
}
export interface ResponseModesBodyHeader {
    ok: boolean;
}
export type RequestModesExplicitHeader = Record<string, never>;
export interface ResponseModesExplicitHeader {
    ok: boolean;
}
export type RequestModesImplicitHeader = Record<string, never>;
export interface ResponseModesImplicitHeader {
    value: string;
}
export type RequestModesExplicitCookie = Record<string, never>;
export interface ResponseModesExplicitCookie {
    ok: boolean;
}
export type RequestModesImplicitCookie = Record<string, never>;
export interface ResponseModesImplicitCookie {
    ok: boolean;
}
export interface RequestModesBodyCookie {
    ref: string;
    body: dto.Item;
}
export interface ResponseModesBodyCookie {
    ok: boolean;
}
export type RequestModesExplicitArgs = Record<string, never>;
export interface ResponseModesExplicitArgs {
    value: string;
}
export type RequestModesImplicitArgs = Record<string, never>;
export interface ResponseModesImplicitArgs {
    value: string;
}
export interface RequestModesBodyArgs {
    q: string;
    body: dto.Item;
}
export interface ResponseModesBodyArgs {
    ok: boolean;
}
export type RequestModesCombined = Record<string, never>;
export interface ResponseModesCombined {
    value: string;
}
export interface RequestModesCombinedBody {
    token: string;
    session: string;
    q: string;
    body: dto.Item;
}
export interface ResponseModesCombinedBody {
    ok: boolean;
}
//# sourceMappingURL=modes-exchange.d.ts.map