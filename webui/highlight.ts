export type Lang = "json" | "xml" | "go" | "typescript" | "http" | "text";

function escapeHtml(text: string): string {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function prettyJson(text: string): string {
    try {
        return JSON.stringify(JSON.parse(text), null, 2);
    } catch {
        return text;
    }
}

function highlightJson(text: string): string {
    const pretty = prettyJson(text);
    return escapeHtml(pretty).replace(
        /("(?:\\.|[^"\\])*")\s*:|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|"(?:\\.|[^"\\])*"/g,
        (match, key) => {
            if (key) {
                return `<span class="tok-key">${key}</span>:`;
            }
            if (match === "true" || match === "false") {
                return `<span class="tok-bool">${match}</span>`;
            }
            if (match === "null") {
                return `<span class="tok-null">${match}</span>`;
            }
            if (match.startsWith("\"")) {
                return `<span class="tok-str">${match}</span>`;
            }
            return `<span class="tok-num">${match}</span>`;
        },
    );
}

function highlightXml(text: string): string {
    return escapeHtml(text)
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, `<span class="tok-comment">$1</span>`)
        .replace(/(&lt;\/?[a-zA-Z_][\w:.-]*)/g, `<span class="tok-tag">$1</span>`)
        .replace(/([a-zA-Z_:][\w:.-]*)=/g, `<span class="tok-attr">$1</span>=`);
}

/** Parks HTML so later regexes cannot match inside class="…" attributes. */
function parkAndHighlight(escaped: string, steps: Array<{
    pattern: RegExp;
    cssClass: string
}>, keywords: RegExp): string {
    const slots: string[] = [];
    const park = (html: string): string => {
        const index = slots.length;
        slots.push(html);
        return `\uE000${index}\uE001`;
    };
    let out = escaped;
    for (const step of steps) {
        out = out.replace(step.pattern, (match) => park(`<span class="${step.cssClass}">${match}</span>`));
    }
    out = out.replace(keywords, `<span class="tok-kw">$1</span>`);
    return out.replace(/\uE000(\d+)\uE001/g, (_match, index) => slots[Number(index)]!);
}

function highlightGo(text: string): string {
    return parkAndHighlight(
        escapeHtml(text),
        [
            {pattern: /(\/\/.*)$/gm, cssClass: "tok-comment"},
            {pattern: /("(?:\\.|[^"\\])*")/g, cssClass: "tok-str"},
        ],
        /\b(type|interface|func|return|error|string|bool|context)\b/g,
    );
}

function highlightTs(text: string): string {
    return parkAndHighlight(
        escapeHtml(text),
        [
            {pattern: /(\/\/.*)$/gm, cssClass: "tok-comment"},
            {pattern: /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, cssClass: "tok-str"},
        ],
        /\b(await|const|async|new|return|true|false|null)\b/g,
    );
}

function highlightHttp(text: string): string {
    const lines = text.split("\n");
    return lines.map((line, index) => {
        if (index === 0) {
            return `<span class="tok-kw">${escapeHtml(line)}</span>`;
        }
        const idx = line.indexOf(":");
        if (idx > 0 && !line.startsWith("{") && !line.startsWith("<")) {
            const name = escapeHtml(line.slice(0, idx));
            const value = escapeHtml(line.slice(idx));
            return `<span class="tok-key">${name}</span>${value}`;
        }
        if (line.trim().startsWith("{") || line.trim().startsWith("[")) {
            return highlightJson(line);
        }
        if (line.trim().startsWith("<")) {
            return highlightXml(line);
        }
        return escapeHtml(line);
    }).join("\n");
}

export function detectLang(text: string, hint?: string): Lang {
    const trimmed = text.trim();
    if (hint === "go" || hint === "typescript" || hint === "http" || hint === "xml" || hint === "json" || hint === "text") {
        return hint;
    }
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        return "json";
    }
    if (trimmed.startsWith("<")) {
        return "xml";
    }
    if (/^(GET|POST|PUT|PATCH|DELETE|OPTIONS|HTTP)\b/.test(trimmed)) {
        return "http";
    }
    return "text";
}

export function highlight(text: string, lang?: Lang): string {
    if (!text) {
        return `<span class="tok-null">(empty)</span>`;
    }
    const resolved = lang ?? detectLang(text);
    switch (resolved) {
        case "json":
            return highlightJson(text);
        case "xml":
            return highlightXml(text);
        case "go":
            return highlightGo(text);
        case "typescript":
            return highlightTs(text);
        case "http":
            return highlightHttp(text);
        default:
            return escapeHtml(text);
    }
}

export function formatBody(text: string, contentType = ""): { text: string; lang: Lang } {
    const ct = contentType.toLowerCase();
    if (ct.includes("json") || text.trim().startsWith("{") || text.trim().startsWith("[")) {
        return {text: prettyJson(text), lang: "json"};
    }
    if (ct.includes("xml") || text.trim().startsWith("<")) {
        return {text, lang: "xml"};
    }
    return {text, lang: "text"};
}
