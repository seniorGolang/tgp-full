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
export interface RequestShapesEchoEntity {
    entity: dto.Entity;
}
export interface ResponseShapesEchoEntity {
    out: dto.Entity;
}
export interface RequestShapesParseFilter {
    filter: dto.AttrFilter;
}
export interface ResponseShapesParseFilter {
    ok: boolean;
}
export interface RequestShapesParseFilterDirect {
    filter: dto.AttrFilter;
}
export interface ResponseShapesParseFilterDirect {
    ok: boolean;
}
export interface RequestShapesPostEntity {
    body: dto.Entity;
}
export interface ResponseShapesPostEntity {
    result: dto.Entity;
}
//# sourceMappingURL=shapes-exchange.d.ts.map