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
export declare namespace token {
    type Code = string;
}
export type Code = token.Code;
export type RequestRESTGetByPath = Record<string, never>;
export interface ResponseRESTGetByPath {
    item: dto.Item | null;
}
export interface RequestRESTGetByQuery {
    q: string;
}
export interface ResponseRESTGetByQuery {
    items: dto.Item[];
}
export interface RequestRESTPostBody {
    body: dto.Item;
}
export interface ResponseRESTPostBody {
    item: dto.Item | null;
}
export interface RequestRESTPut {
    body: dto.Item;
}
export interface ResponseRESTPut {
    item: dto.Item | null;
}
export interface RequestRESTPatch {
    id: string;
    body: dto.Item;
}
export interface ResponseRESTPatch {
    item: dto.Item | null;
}
export type RequestRESTDelete = Record<string, never>;
export type ResponseRESTDelete = void;
export type RequestRESTGetWithHeader = Record<string, never>;
export interface ResponseRESTGetWithHeader {
    value: string;
}
export type RequestRESTGetWithCookie = Record<string, never>;
export interface ResponseRESTGetWithCookie {
    value: string;
}
export interface RequestRESTUpload {
    file: any;
}
export interface ResponseRESTUpload {
    result: string;
}
export type RequestRESTDownload = Record<string, never>;
export interface ResponseRESTDownload {
    file: any;
}
export interface RequestRESTPipe {
    input: any;
}
export interface ResponseRESTPipe {
    out: any;
}
export interface RequestRESTMultipartUpload {
    file: any;
}
export interface ResponseRESTMultipartUpload {
    id: string;
}
export interface RequestRESTMultipartUploadMulti {
    partA: any;
    partB: any;
}
export interface ResponseRESTMultipartUploadMulti {
    id: string;
}
export type RequestRESTDownloadMultipart = Record<string, never>;
export interface ResponseRESTDownloadMultipart {
    part1: any;
    part2: any;
}
export interface RequestRESTPostWithSuccess {
    body: dto.Item;
}
export interface ResponseRESTPostWithSuccess {
    item: dto.Item | null;
}
export type RequestRESTReturnsError = Record<string, never>;
export type ResponseRESTReturnsError = void;
export interface RequestRESTReturnsErrorData {
    id: string;
}
export type ResponseRESTReturnsErrorData = void;
export interface RequestRESTQueryScalars {
    count?: number;
    ratio?: number;
    enabled?: boolean;
}
export interface ResponseRESTQueryScalars {
    out: string;
}
export interface RequestRESTQuerySlice {
    ids: number[];
    codes: token.Code[];
}
export interface ResponseRESTQuerySlice {
    out: string;
}
export interface RequestRESTQueryRequiredMix {
    q: string;
    limit?: number;
}
export interface ResponseRESTQueryRequiredMix {
    value: string;
}
export type RequestRESTOptionsProbe = Record<string, never>;
export type ResponseRESTOptionsProbe = void;
export interface RequestRESTXmlRoundTrip {
    payload: string;
}
export interface ResponseRESTXmlRoundTrip {
    out: string;
}
//# sourceMappingURL=rest-exchange.d.ts.map