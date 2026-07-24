const storageKey = "tgp-theme";

export type ThemeMode = "light" | "dark";

function systemTheme(): ThemeMode {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function currentTheme(): ThemeMode {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") {
        return stored;
    }
    return systemTheme();
}

export function applyTheme(mode: ThemeMode): void {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(storageKey, mode);
}

export function cycleTheme(): ThemeMode {
    const next: ThemeMode = currentTheme() === "light" ? "dark" : "light";
    applyTheme(next);
    return next;
}

export function themeLabel(mode: ThemeMode): string {
    return mode === "light" ? "Тема: light" : "Тема: dark";
}
