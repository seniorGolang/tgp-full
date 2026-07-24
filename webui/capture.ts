export type CapturedRequest = {
    method: string;
    url: string;
    headers: Record<string, string>;
    body: string;
};

export type CapturedResponse = {
    status: number;
    headers: Record<string, string>;
    body: string;
};

export type CaptureResult<T> = {
    value?: T;
    error?: Error;
    request?: CapturedRequest;
    response?: CapturedResponse;
};

function headersObject(headers: HeadersInit | undefined): Record<string, string> {
    const out: Record<string, string> = {};
    if (!headers) {
        return out;
    }
    const h = new Headers(headers);
    h.forEach((value, key) => {
        out[key] = value;
    });
    return out;
}

async function bodyText(body: BodyInit | null | undefined): Promise<string> {
    if (body == null) {
        return "";
    }
    if (typeof body === "string") {
        return body;
    }
    if (body instanceof URLSearchParams) {
        return body.toString();
    }
    if (body instanceof Blob) {
        return body.text();
    }
    if (body instanceof FormData) {
        const parts: string[] = [];
        body.forEach((value, key) => {
            if (typeof value === "string") {
                parts.push(`${key}=${value}`);
            } else {
                parts.push(`${key}=<file ${value.name || "blob"} ${value.size}b>`);
            }
        });
        return parts.join("\n");
    }
    if (body instanceof ArrayBuffer) {
        return new TextDecoder().decode(body);
    }
    if (ArrayBuffer.isView(body)) {
        return new TextDecoder().decode(new Uint8Array(body.buffer, body.byteOffset, body.byteLength));
    }
    if (typeof ReadableStream !== "undefined" && body instanceof ReadableStream) {
        return "<stream>";
    }
    return String(body);
}

/** Turns thrown RPC/HTTP payloads into Error with a readable message. */
export function toError(err: unknown): Error {
    if (err instanceof Error) {
        return err;
    }
    if (err && typeof err === "object") {
        const record = err as { message?: unknown; code?: unknown };
        if (record.message != null) {
            const message = String(record.message);
            if (record.code != null && record.code !== "") {
                return new Error(`${String(record.code)}: ${message}`);
            }
            return new Error(message);
        }
        try {
            return new Error(JSON.stringify(err));
        } catch {
            return new Error(String(err));
        }
    }
    return new Error(String(err));
}

export async function withCapture<T>(run: () => Promise<T>): Promise<CaptureResult<T>> {
    const original = globalThis.fetch.bind(globalThis);
    let request: CapturedRequest | undefined;
    let response: CapturedResponse | undefined;

    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const req = new Request(input, init);
        request = {
            method: req.method,
            url: req.url,
            headers: headersObject(req.headers),
            body: await bodyText(init?.body ?? null),
        };
        const res = await original(input, init);
        const clone = res.clone();
        let text = "";
        try {
            text = await clone.text();
        } catch {
            text = "<unreadable body>";
        }
        response = {
            status: res.status,
            headers: headersObject(res.headers),
            body: text,
        };
        return res;
    }) as typeof fetch;

    try {
        const value = await run();
        return {value, request, response};
    } catch (err) {
        return {error: toError(err), request, response};
    } finally {
        globalThis.fetch = original;
    }
}

export function formatExchange(request?: CapturedRequest, response?: CapturedResponse): { req: string; res: string } {
    const reqLines: string[] = [];
    if (request) {
        reqLines.push(`${request.method} ${request.url}`);
        for (const [key, value] of Object.entries(request.headers)) {
            reqLines.push(`${key}: ${value}`);
        }
        if (request.body) {
            reqLines.push("");
            reqLines.push(request.body);
        }
    }
    const resLines: string[] = [];
    if (response) {
        resLines.push(`HTTP ${response.status}`);
        for (const [key, value] of Object.entries(response.headers)) {
            resLines.push(`${key}: ${value}`);
        }
        if (response.body) {
            resLines.push("");
            resLines.push(response.body);
        }
    }
    return {req: reqLines.join("\n"), res: resLines.join("\n")};
}
