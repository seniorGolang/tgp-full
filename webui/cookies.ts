export async function withCookie<T>(name: string, value: string, run: () => Promise<T>): Promise<T> {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/`;
    try {
        return await run();
    } finally {
        document.cookie = `${name}=; Max-Age=0; path=/`;
    }
}
