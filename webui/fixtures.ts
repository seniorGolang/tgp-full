import {Client} from "../web/client";

export function makeClient(endpoint: string, headers: Record<string, string> = {}): Client {
    return new Client(endpoint, {
        headers: {
            "X-Locale": "ru-RU",
            ...headers,
        },
    });
}

export function sampleItem(): { id: string; name: string } {
    return {id: "demo-1", name: "playground"};
}

export function sampleAnnotated(): {
    id: string;
    name: string;
    status: string;
    note: string;
    secret: string;
    internal: string;
} {
    return {
        id: "550e8400-e29b-41d4-a716-446655440000",
        name: "annotated",
        status: "active",
        note: "note",
        secret: "secret",
        internal: "internal",
    };
}

export function sampleEntity(): {
    id: string;
    count: number;
    filter: { scope: string; objects?: string[]; subjects?: string[] };
    tags?: string[];
} {
    return {
        id: "550e8400-e29b-41d4-a716-446655440000",
        count: 2,
        filter: {scope: "demo", objects: ["a"], subjects: ["b"]},
        tags: ["t1"],
    };
}

export function sampleFilter(): { scope: string; objects?: string[]; subjects?: string[] } {
    return {scope: "demo", objects: ["a"], subjects: ["b"]};
}

export function sampleBlob(text: string, type = "application/octet-stream"): Blob {
    return new Blob([text], {type});
}

export async function blobText(value: unknown): Promise<string> {
    if (value instanceof Blob) {
        return value.text();
    }
    if (typeof value === "string") {
        return value;
    }
    return String(value);
}

export function expect(condition: boolean, message: string): void {
    if (!condition) {
        throw new Error(message);
    }
}
