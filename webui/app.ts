import {VersionASTg} from "../web/version";
import {contracts} from "./catalog";
import {enumCases} from "./enums";
import {hybridCases} from "./hybrid";
import {liveCases} from "./live";
import {mappingCases} from "./mapping";
import {matrixCases} from "./matrix";
import {modeCases} from "./modes";
import {overrideCases} from "./overrides";
import {renderMain, renderSidebar} from "./render";
import {restCases} from "./rest";
import {rpcCases} from "./rpc";
import {createRunner} from "./runner";
import {shapeCases} from "./shapes";
import {applyTheme, currentTheme, cycleTheme, themeLabel} from "./theme";

const cases = [
    ...matrixCases,
    ...restCases,
    ...modeCases,
    ...overrideCases,
    ...hybridCases,
    ...shapeCases,
    ...rpcCases,
    ...enumCases,
    ...liveCases,
    ...mappingCases,
];

const runner = createRunner();
const endpoint = window.location.origin + "/";
let busy = false;

function activeContractId(): string {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (contracts.some((c) => c.id === hash)) {
        return hash;
    }
    return contracts[0]!.id;
}

function setContract(contractId: string): void {
    if (window.location.hash !== `#${contractId}`) {
        window.location.hash = contractId;
    }
    paint();
}

function paint(): void {
    const activeId = activeContractId();
    const contract = contracts.find((c) => c.id === activeId) ?? contracts[0]!;
    renderSidebar(document.getElementById("sidebar")!, contracts, cases, contract.id, runner, setContract);
    renderMain(
        document.getElementById("main")!,
        contract,
        cases,
        runner,
        busy,
        async (caseId) => {
            const item = cases.find((c) => c.id === caseId);
            if (!item || busy) {
                return;
            }
            busy = true;
            paint();
            await runner.runOne(item, endpoint);
            busy = false;
            paint();
        },
        async () => {
            if (busy) {
                return;
            }
            busy = true;
            paint();
            await runner.runContract(contract.id, cases, endpoint, paint);
            busy = false;
            paint();
        },
    );
}

function boot(): void {
    applyTheme(currentTheme());
    const versions = document.getElementById("versions");
    if (versions) {
        versions.textContent = `API v1.0.1 · ASTg ${VersionASTg} · ${cases.length} methods`;
    }
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.textContent = themeLabel(currentTheme());
        themeBtn.addEventListener("click", () => {
            themeBtn.textContent = themeLabel(cycleTheme());
        });
    }
    const runAllBtn = document.getElementById("runAllBtn");
    if (runAllBtn) {
        runAllBtn.addEventListener("click", async () => {
            if (busy) {
                return;
            }
            busy = true;
            paint();
            await runner.runAll(cases, endpoint, paint);
            busy = false;
            paint();
        });
    }
    window.addEventListener("hashchange", paint);
    if (!window.location.hash) {
        window.location.hash = contracts[0]!.id;
    }
    paint();
}

boot();
