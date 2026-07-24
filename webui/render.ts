import {type Case, type Contract} from "./catalog";
import {highlight} from "./highlight";
import {externalLinks} from "./links";
import {type CaseState, contractStats, type Runner} from "./runner";

function statusClass(status: CaseState["status"]): string {
    if (status === "ok" || status === "fail" || status === "run") {
        return status;
    }
    return "";
}

function statusText(state: CaseState): string {
    if (state.status === "idle") {
        return "не запускался";
    }
    if (state.status === "run") {
        return "выполняется…";
    }
    if (state.status === "ok") {
        return `ok · ${state.ms ?? 0} ms`;
    }
    return `fail · ${state.ms ?? 0} ms · ${state.error ?? ""}`;
}

export function renderSidebar(
    root: HTMLElement,
    contracts: Contract[],
    cases: Case[],
    activeId: string,
    runner: Runner,
    onSelect: (contractId: string) => void,
): void {
    const nav = document.createElement("div");
    nav.className = "side-nav";

    const title = document.createElement("div");
    title.className = "side-title";
    title.textContent = "Контракты";
    nav.appendChild(title);

    for (const contract of contracts) {
        const stats = contractStats(runner, cases, contract.id);
        let dotStatus: CaseState["status"] = "idle";
        if (stats.run > 0) {
            dotStatus = "run";
        } else if (stats.fail > 0) {
            dotStatus = "fail";
        } else if (stats.ok === stats.total && stats.total > 0) {
            dotStatus = "ok";
        } else if (stats.ok > 0) {
            dotStatus = "ok";
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "side-item" + (contract.id === activeId ? " active" : "");
        btn.innerHTML =
            `<span class="dot ${statusClass(dotStatus)}"></span>` +
            `<span>${contract.title}</span>` +
            `<span class="side-stats">${stats.ok}/${stats.total}</span>`;
        btn.addEventListener("click", () => onSelect(contract.id));
        nav.appendChild(btn);
    }

    const links = document.createElement("nav");
    links.className = "side-links";
    const linksTitle = document.createElement("div");
    linksTitle.className = "side-title";
    linksTitle.textContent = "Ссылки";
    links.appendChild(linksTitle);
    for (const item of externalLinks) {
        const a = document.createElement("a");
        a.className = "side-link";
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = item.label;
        links.appendChild(a);
    }

    root.replaceChildren(nav, links);
}

export function renderMain(
    root: HTMLElement,
    contract: Contract,
    cases: Case[],
    runner: Runner,
    busy: boolean,
    onRunOne: (caseId: string) => void,
    onRunContract: () => void,
): void {
    const items = cases.filter((item) => item.contractId === contract.id);
    const head = document.createElement("section");
    head.className = "contract-head";
    head.innerHTML =
        `<h1>${contract.title}</h1>` +
        `<p>${contract.summary}</p>` +
        `<div class="chips">${contract.plugins.map((p) => `<span class="chip">${p}</span>`).join("")}</div>` +
        `<div class="contract-tools"></div>`;
    const tools = head.querySelector(".contract-tools")!;
    const runContractBtn = document.createElement("button");
    runContractBtn.type = "button";
    runContractBtn.className = "btn primary";
    runContractBtn.textContent = "Run contract";
    runContractBtn.disabled = busy;
    runContractBtn.addEventListener("click", onRunContract);
    tools.appendChild(runContractBtn);

    root.replaceChildren(head);

    for (const item of items) {
        const state = runner.getState(item.id);
        const card = document.createElement("article");
        card.className = "case";
        card.id = item.id;

        const top = document.createElement("div");
        top.className = "case-top";
        top.innerHTML =
            `<span class="badge ${item.method}">${item.method}</span>` +
            `<span class="path">${item.path}</span>`;
        card.appendChild(top);

        const title = document.createElement("h2");
        title.textContent = item.title;
        card.appendChild(title);

        const detail = document.createElement("p");
        detail.className = "detail";
        detail.textContent = item.detail;
        card.appendChild(detail);

        const ann = document.createElement("div");
        ann.className = "code-block";
        ann.innerHTML = `<div class="label">контракт · go</div><pre><code>${highlight(item.contract, "go")}</code></pre>`;
        card.appendChild(ann);

        const call = document.createElement("div");
        call.className = "code-block";
        call.innerHTML = `<div class="label">client-ts</div><pre><code>${highlight(item.clientCall, "typescript")}</code></pre>`;
        card.appendChild(call);

        const actions = document.createElement("div");
        actions.className = "case-actions";
        const runBtn = document.createElement("button");
        runBtn.type = "button";
        runBtn.className = "btn sm primary";
        runBtn.textContent = "Запустить";
        runBtn.disabled = busy;
        runBtn.addEventListener("click", () => onRunOne(item.id));
        const status = document.createElement("span");
        status.className = "status " + statusClass(state.status);
        status.textContent = statusText(state);
        actions.append(runBtn, status);
        card.appendChild(actions);

        const panels = document.createElement("div");
        const stream = item.demo === "stream" || Boolean(state.streamText);
        panels.className = "panels" + (stream ? " stream" : "");
        if (stream) {
            panels.innerHTML =
                `<div class="panel"><h3>Транспорт</h3><pre><code>${highlight(state.requestText || "", "http")}</code></pre></div>` +
                `<div class="panel"><h3>Поток</h3><pre><code>${highlight(state.streamText || "", "json")}</code></pre></div>` +
                `<div class="panel"><h3>Итог</h3><pre><code>${highlight(state.valueText || "", "json")}</code></pre></div>`;
        } else {
            const answer = state.responseText || state.valueText || "";
            panels.innerHTML =
                `<div class="panel"><h3>Запрос</h3><pre><code>${highlight(state.requestText || "", "http")}</code></pre></div>` +
                `<div class="panel"><h3>Ответ</h3><pre><code>${highlight(answer, "http")}</code></pre></div>`;
        }
        card.appendChild(panels);
        root.appendChild(card);
    }
}
