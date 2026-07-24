import {type Case} from "./catalog";
import {formatExchange, withCapture} from "./capture";
import {formatOpen, formatTimeline, isStreamDemo} from "./streams";

export type CaseStatus = "idle" | "run" | "ok" | "fail";

export type CaseState = {
    status: CaseStatus;
    ms?: number;
    error?: string;
    requestText?: string;
    responseText?: string;
    streamText?: string;
    valueText?: string;
};

export type Runner = {
    getState: (caseId: string) => CaseState;
    runOne: (item: Case, endpoint: string) => Promise<CaseState>;
    runContract: (contractId: string, cases: Case[], endpoint: string, onUpdate: () => void) => Promise<void>;
    runAll: (cases: Case[], endpoint: string, onUpdate: () => void) => Promise<void>;
};

function stringifyValue(value: unknown): string {
    if (value === undefined) {
        return "";
    }
    if (typeof value === "string") {
        return value;
    }
    try {
        return JSON.stringify(value, null, 2);
    } catch {
        return String(value);
    }
}

export function createRunner(): Runner {
    const states = new Map<string, CaseState>();

    const getState = (caseId: string): CaseState => {
        return states.get(caseId) ?? {status: "idle"};
    };

    const runOne = async (item: Case, endpoint: string): Promise<CaseState> => {
        states.set(item.id, {status: "run"});
        const started = performance.now();
        const captured = await withCapture(() => item.run({endpoint}));
        const ms = Math.round(performance.now() - started);
        const exchange = formatExchange(captured.request, captured.response);
        if (captured.error) {
            const state: CaseState = {
                status: "fail",
                ms,
                error: captured.error.message,
                requestText: exchange.req || undefined,
                responseText: exchange.res || undefined,
            };
            states.set(item.id, state);
            return state;
        }
        if (isStreamDemo(captured.value)) {
            const state: CaseState = {
                status: "ok",
                ms,
                requestText: exchange.req || formatOpen(captured.value),
                responseText: exchange.res || undefined,
                streamText: formatTimeline(captured.value.timeline),
                valueText: stringifyValue(captured.value.summary),
            };
            states.set(item.id, state);
            return state;
        }
        const state: CaseState = {
            status: "ok",
            ms,
            requestText: exchange.req || undefined,
            responseText: exchange.res || undefined,
            valueText: stringifyValue(captured.value),
        };
        states.set(item.id, state);
        return state;
    };

    const runContract = async (contractId: string, cases: Case[], endpoint: string, onUpdate: () => void): Promise<void> => {
        const items = cases.filter((item) => item.contractId === contractId);
        for (const item of items) {
            await runOne(item, endpoint);
            onUpdate();
        }
    };

    const runAll = async (cases: Case[], endpoint: string, onUpdate: () => void): Promise<void> => {
        for (const item of cases) {
            await runOne(item, endpoint);
            onUpdate();
        }
    };

    return {getState, runOne, runContract, runAll};
}

export function contractStats(runner: Runner, cases: Case[], contractId: string): {
    total: number;
    ok: number;
    fail: number;
    run: number
} {
    const items = cases.filter((item) => item.contractId === contractId);
    let ok = 0;
    let fail = 0;
    let run = 0;
    for (const item of items) {
        const state = runner.getState(item.id);
        if (state.status === "ok") {
            ok += 1;
        } else if (state.status === "fail") {
            fail += 1;
        } else if (state.status === "run") {
            run += 1;
        }
    }
    return {total: items.length, ok, fail, run};
}
