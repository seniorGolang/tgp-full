export type PluginName = "astg" | "server" | "client-ts" | "swagger";

export type Contract = {
    id: string;
    title: string;
    summary: string;
    plugins: PluginName[];
};

export type RunContext = {
    endpoint: string;
};

export type Case = {
    id: string;
    contractId: string;
    title: string;
    method: string;
    path: string;
    detail: string;
    contract: string;
    clientCall: string;
    demo?: "stream";
    run: (ctx: RunContext) => Promise<unknown>;
};

export const contracts: Contract[] = [
    {
        id: "Matrix",
        title: "Matrix",
        summary: "Матрица аннотаций @tg: required, form/form-roundtrip, CSV header, Parse, inline, deprecated, file: desc.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "REST",
        title: "REST",
        summary: "Полный HTTP-транспорт: path/query/body, headers/cookies, stream и multipart, 201, ошибки, OPTIONS, XML.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "Modes",
        title: "Modes",
        summary: "Режимы маппинга http-headers / http-cookies / http-args: body, explicit, implicit.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "Overrides",
        title: "Overrides",
        summary: "Кастомный Fiber handler= и запись ответа http-response= без смены контракта метода.",
        plugins: ["astg", "server", "client-ts"],
    },
    {
        id: "Hybrid",
        title: "Hybrid",
        summary: "Один интерфейс с jsonRPC-server и http-server: RPC и HTTP на одном контракте.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "Shapes",
        title: "Shapes",
        summary: "DTO с алиасами и внешними типами: JSON-RPC + HTTP body.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "RPC",
        title: "RPC",
        summary: "Чистый JSON-RPC: params, inline result, ошибки, DTO, log-skip.",
        plugins: ["astg", "server", "client-ts"],
    },
    {
        id: "Enums",
        title: "Enums",
        summary: "Typed Role/Priority и bare string с @tg enums: HTTP echo payload/role/kind.",
        plugins: ["astg", "server", "client-ts", "swagger"],
    },
    {
        id: "Live",
        title: "Live",
        summary: "Стримы WS/SSE с timeline-демо: server-stream, client-stream, bidi-chat.",
        plugins: ["astg", "server", "client-ts"],
    },
    {
        id: "LiveMapping",
        title: "LiveMapping",
        summary: "Матрица header/cookie/query маппингов на stream=server (SSE).",
        plugins: ["astg", "server", "client-ts"],
    },
];
