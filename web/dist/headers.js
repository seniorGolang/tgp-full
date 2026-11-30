export const headerClientId = "X-Client-Id";
export async function buildClientHeaders(options) {
    let userHeaders = {};
    if (options.headers && typeof options.headers === "function") {
        userHeaders = await options.headers();
    }
    else if (options.headers) {
        userHeaders = options.headers;
    }
    const result = {
        ...userHeaders
    };
    if (!(headerClientId in result)) {
        result[headerClientId] = options.clientName;
    }
    return result;
}
//# sourceMappingURL=headers.js.map