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
export type RequestRPCDo = Record<string, never>;
export type ResponseRPCDo = void;
export interface RequestRPCEcho {
    msg: string;
}
export interface ResponseRPCEcho {
    out: string;
}
export interface RequestRPCAdd {
    a: number;
    b: number;
}
export interface ResponseRPCAdd {
    sum: number;
}
export type RequestRPCInlineSingle = Record<string, never>;
export type ResponseRPCInlineSingle = string;
export type RequestRPCReturnsError = Record<string, never>;
export type ResponseRPCReturnsError = void;
export interface RequestRPCEchoAnnotated {
    payload: dto.Annotated;
}
export interface ResponseRPCEchoAnnotated {
    out: dto.Annotated;
}
export interface RequestRPCEchoComposite {
    payload: dto.Composite;
}
export interface ResponseRPCEchoComposite {
    out: dto.Composite;
}
export interface RequestRPCReturnsErrorWithData {
    id: string;
}
export type ResponseRPCReturnsErrorWithData = void;
export type RequestRPCReturnsInternal = Record<string, never>;
export type ResponseRPCReturnsInternal = void;
export interface RequestRPCSecretGreeting {
    secret: string;
    name: string;
}
export interface ResponseRPCSecretGreeting {
    greeting: string;
}
//# sourceMappingURL=rpc-exchange.d.ts.map