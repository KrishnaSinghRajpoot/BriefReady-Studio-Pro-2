"use strict";

const $ = id => document.getElementById(id);

const request = $("request");
const projectName = $("projectName");
const briefOutput = $("briefOutput");

const STORAGE_KEY = "briefready_projects_v2";

let currentAnalysis = null;
let currentProjectId = null;
let toastTimer;

const sample = `I need a modern website for my bakery.
The website must include a homepage, menu page, contact form and online ordering.
It should be mobile friendly and easy to use.
My budget is ₹25,000.
Please complete it within 3 weeks.
Maybe add online payments later.
We do not need customer login.
The client will provide content and images.`;

const conflictSample = `We need an e-commerce website with a shopping cart.
The website must include customer login.
We do not need customer login.
The budget is ₹20,000.
The budget is ₹40,000.
Complete the project within 7 days.
The final delivery should be within 4 weeks.
We want a premium and affordable design.`;

function element(tag, className, text) {

    const node = document.createElement(tag);

    if (className) node.className = className;

    if (text !== undefined) node.textContent = text;

    return node;
}

function refreshIcons() {

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function toast(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("toast").classList.remove("show");
    }, 3200);
}

function updateCount() {

    $("charCount").textContent =
        `${request.value.length} / 10000 characters`;
}

function resetAnalysis() {

    currentAnalysis = null;
    currentProjectId = null;

    $("results").hidden = true;

    briefOutput.value = "";

    $("errorMessage").textContent = "";
}

function loadSample(text, name) {

    resetAnalysis();

    request.value = text;
    projectName.value = name;

    updateCount();

    $("workspace").scrollIntoView({
        behavior: "smooth"
    });

    toast("Sample project loaded.");
}

function empty(container, message) {

    container.append(
        element("p", "empty", message)
    );
}

function renderItems(id, items, type) {

    const container = $(id);

    container.replaceChildren();

    if (!items.length) {

        empty(container, "No items detected.");

        return;
    }

    items.forEach(item => {

        const card = element("div", `item ${type}`);

        card.append(
            element("strong", "", item.name)
        );

        if (item.evidence) {

            const quotes = Array.isArray(item.evidence)
                ? item.evidence
                : [item.evidence];

            quotes.forEach(quote => {

                card.append(
                    element("p", "", `Evidence: "${quote}"`)
                );

            });
        }

        if (item.reason) {

            card.append(
                element("p", "", item.reason)
            );
        }

        container.append(card);
    });
}

function renderOriginal(analysis) {

    const container = $("originalText");

    container.replaceChildren();

    const text = analysis.original;

    const ranges = [];

    function collect(items, type, priority) {

        items.forEach(item => {

            if (!item.term || !item.evidence) return;

            const evidenceStart =
                text.indexOf(item.evidence);

            const termStart =
                item.evidence.indexOf(item.term);

            if (evidenceStart < 0 || termStart < 0) return;

            const start = evidenceStart + termStart;

            ranges.push({
                start,
                end: start + item.term.length,
                type,
                priority
            });
        });
    }

    collect(analysis.excluded, "excluded", 0);
    collect(analysis.unclear, "unclear", 1);
    collect(analysis.confirmed, "confirmed", 2);

    ranges.sort((a, b) =>
        a.start - b.start ||
        a.priority - b.priority
    );

    let position = 0;

    ranges.forEach(range => {

        if (range.start < position) return;

        container.append(
            document.createTextNode(
                text.slice(position, range.start)
            )
        );

        container.append(
            element(
                "mark",
                range.type,
                text.slice(range.start, range.end)
            )
        );

        position = range.end;
    });

    container.append(
        document.createTextNode(text.slice(position))
    );
}

function renderDetails(analysis) {

    const container = $("projectDetails");

    container.replaceChildren();

    const rows = [
        ["Detected project category", analysis.projectType],
        ["Budget mentions", analysis.budgets.join(" / ") || "Not detected"],
        ["Deadline mentions", analysis.deadlines.join(" / ") || "Not detected"],
        ["Explicit exclusions", String(analysis.excluded.length)],
        ["Clarification questions", String(analysis.questions.length)]
    ];

    rows.forEach(([label, value]) => {

        const row = element("div", "detail-row");

        row.append(
            element("span", "", label),
            element("strong", "", value)
        );

        container.append(row);
    });
}

function renderChecklist(analysis, checked = []) {

    const container = $("checklist");

    container.replaceChildren();

    if (!analysis.confirmed.length) {

        empty(container, "No definite deliverables detected.");

        return;
    }

    analysis.confirmed.forEach(item => {

        const label = element("label", "check-item");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.dataset.name = item.name;
        checkbox.checked = checked.includes(item.name);

        checkbox.addEventListener("change", () => {

            const oldLine =
                `${checkbox.checked ? "[ ]" : "[x]"} ${item.name}`;

            const newLine =
                `${checkbox.checked ? "[x]" : "[ ]"} ${item.name}`;

            briefOutput.value = briefOutput.value
                .split("\n")
                .map(line => line === oldLine ? newLine : line)
                .join("\n");
        });

        label.append(
            checkbox,
            element("span", "", item.name)
        );

        container.append(label);
    });
}

function renderQuestions(analysis) {

    const container = $("questionList");

    container.replaceChildren();

    if (!analysis.questions.length) {

        empty(container, "No clarification questions generated.");

        return;
    }

    analysis.questions.forEach((question, index) => {

        const row = element("div", "question");

        row.append(
            element(
                "span",
                `priority ${question.priority}`,
                question.priority
            ),
            element(
                "p",
                "",
                `${index + 1}. ${question.text}`
            )
        );

        container.append(row);
    });
}

function renderAnalysis(analysis, saved = null) {

    $("confirmedCount").textContent =
        analysis.confirmed.length;

    $("unclearCount").textContent =
        analysis.unclear.length;

    $("missingCount").textContent =
        analysis.missing.length;

    $("conflictCount").textContent =
        analysis.conflicts.length;

    $("evidenceStatus").textContent =
        `${analysis.confirmed.length} confirmed items contain exact source evidence. ` +
        `${analysis.rejectedEvidence} items rejected by the source integrity check. ` +
        "Interpretations still require human review.";

    renderOriginal(analysis);

    renderDetails(analysis);

    renderItems(
        "confirmedList",
        analysis.confirmed,
        "confirmed"
    );

    renderItems(
        "unclearList",
        analysis.unclear,
        "unclear"
    );

    renderItems(
        "missingList",
        analysis.missing,
        "missing"
    );

    renderItems(
        "conflictList",
        analysis.conflicts,
        "conflict"
    );

    renderItems(
        "excludedList",
        analysis.excluded,
        "excluded"
    );

    renderQuestions(analysis);

    renderChecklist(
        analysis,
        saved ? saved.checked : []
    );

    briefOutput.value = saved && typeof saved.brief === "string"
        ? saved.brief
        : BriefEngine.generateBrief(
            analysis,
            projectName.value.trim()
        );

    $("results").hidden = false;
    renderRound3(analysis);

    refreshIcons();

    if (!document.body.dataset.route) $("results").scrollIntoView({behavior:"smooth",block:"start"});
}

function analyse() {

    const text = request.value.trim();

    $("errorMessage").textContent = "";

    if (text.length < 15) {

        $("errorMessage").textContent =
            "Enter a project request of at least 15 characters.";

        request.focus();

        return;
    }

    if (text.length > 10000) {

        $("errorMessage").textContent =
            "The request must not exceed 10,000 characters.";

        return;
    }

    try {

        currentAnalysis = BriefEngine.analyse(text);

        renderAnalysis(currentAnalysis);

        toast("Project analysis completed.");

    } catch (error) {

        console.error(error);

        $("errorMessage").textContent =
            "Analysis could not be completed. Please try again.";

        $("results").hidden = true;
    }
}

function getHistory() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(data)
            ? data.filter(item =>
                item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                typeof item.request === "string" &&
                typeof item.brief === "string" &&
                Array.isArray(item.checked)
            )
            : [];

    } catch {

        return [];
    }
}

function writeHistory(history) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(history)
        );

        return true;

    } catch {

        toast("Local storage is unavailable or full.");

        return false;
    }
}

function saveProject() {

    if (!currentAnalysis) return;

    const history = getHistory();

    const id = currentProjectId ||
        (
            window.crypto &&
            typeof crypto.randomUUID === "function"
                ? crypto.randomUUID()
                : Date.now().toString() +
                  Math.random().toString(36).slice(2)
        );

    const checked = [
        ...$("checklist").querySelectorAll("input:checked")
    ].map(input => input.dataset.name);

    const project = {
        id,
        name: projectName.value.trim() || "Untitled project",
        request: currentAnalysis.original,
        brief: briefOutput.value,
        checked,
        date: new Date().toISOString()
    };

    const updated = [
        project,
        ...history.filter(item => item.id !== id)
    ].slice(0, 20);

    if (writeHistory(updated)) {

        currentProjectId = id;

        renderHistory();

        toast("Project saved on this device.");
    }
}

function openProject(project) {

    request.value = project.request;
    projectName.value = project.name;

    currentProjectId = project.id;

    currentAnalysis = BriefEngine.analyse(
        project.request
    );

    updateCount();

    $("errorMessage").textContent = "";

    renderAnalysis(currentAnalysis, project);

    toast("Saved project reopened.");
}

function renderHistory() {

    const container = $("historyList");

    container.replaceChildren();

    const history = getHistory();

    if (!history.length) {

        empty(
            container,
            "No saved projects yet. Analyse a request and click Save project."
        );

        return;
    }

    history.forEach(project => {

        const row = element("div", "history-item");

        const info = element("div");

        info.append(
            element("strong", "", project.name),
            element(
                "p",
                "",
                new Date(project.date).toLocaleString()
            )
        );

        const actions = element(
            "div",
            "history-actions"
        );

        const open = element(
            "button",
            "button secondary small",
            "Open"
        );

        open.addEventListener(
            "click",
            () => {openProject(project); proGo("analysis.html");}
        );

        const remove = element(
            "button",
            "button ghost small",
            "Delete"
        );

        remove.addEventListener("click", () => {

            if (!confirm("Delete this saved project?")) return;

            const updated = getHistory().filter(
                item => item.id !== project.id
            );

            if (writeHistory(updated)) {

                if (currentProjectId === project.id) {
                    currentProjectId = null;
                }

                renderHistory();

                toast("Saved project deleted.");
            }
        });

        actions.append(open, remove);

        row.append(info, actions);

        container.append(row);
    });
}

async function copyText(text, message) {

    if (!text.trim()) return;

    try {

        await navigator.clipboard.writeText(text);

        toast(message);

    } catch {

        const temp = document.createElement("textarea");

        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";

        document.body.append(temp);

        temp.select();

        let success = false;

        try {

            success = document.execCommand("copy");

        } catch {}

        temp.remove();

        toast(
            success
                ? message
                : "Copy failed. Please copy the text manually."
        );
    }
}

$("analyseBtn").addEventListener("click", () => { analyse(); if(currentAnalysis) proGo("analysis.html"); });

$("sampleBtn").addEventListener("click", () => {
    loadSample(sample, "Bakery website");
});

$("heroSample").addEventListener("click", () => {
    loadSample(sample, "Bakery website"); analyse(); proGo("analysis.html");
});

$("conflictSampleBtn").addEventListener("click", () => {
    loadSample(conflictSample, "E-commerce conflict demo");
});

$("clearBtn").addEventListener("click", () => {

    request.value = "";
    projectName.value = "";

    resetAnalysis();
    updateCount();

    request.focus();

    toast("Workspace cleared.");
});

$("saveBtn").addEventListener("click", saveProject);

$("copyBriefBtn").addEventListener("click", () => {

    copyText(
        briefOutput.value,
        "Project brief copied."
    );
});

$("copyQuestionsBtn").addEventListener("click", () => {

    if (!currentAnalysis) return;

    const text = currentAnalysis.questions
        .map((question, index) =>
            `${index + 1}. [${question.priority}] ${question.text}`
        )
        .join("\n");

    copyText(text, "Client questions copied.");
});

$("clearHistoryBtn").addEventListener("click", () => {

    if (!confirm("Delete all saved projects from this browser?")) {
        return;
    }

    if (writeHistory([])) {

        currentProjectId = null;

        renderHistory();

        toast("Project history cleared.");
    }
});

request.addEventListener("input", () => {

    resetAnalysis();

    updateCount();
});

request.addEventListener("keydown", event => {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key === "Enter"
    ) {

        event.preventDefault();

        analyse(); if(currentAnalysis) proGo("analysis.html");
    }
});

projectName.addEventListener("input", () => {

    if (!currentAnalysis) return;

    const name = projectName.value.trim() || "Untitled project";

    briefOutput.value = briefOutput.value.replace(
        /^Project:.*$/m,
        () => `Project: ${name}`
    );
});

document.addEventListener("DOMContentLoaded", refreshIcons);

updateCount();
renderHistory();

// Round 3 workspace
let r3Pending = null;
function renderRound3(a) {
    r3Pending=null;
    $('r3Compare').hidden=true;
    $('r3Reply').value='';
    $('r3Error').textContent='';
    const r=BriefEngine.readiness(a);
    $('r3Score').textContent=r.score+'%';
    $('r3Status').textContent=r.status;
    $('r3Caps').textContent=r.caps.map(x=>x[1]+' (cap '+x[0]+'%)').join(' · ');
    $('r3Metrics').replaceChildren();
    r.dimensions.forEach(x=>{
        const row=element('div','r3-metric');
        row.append(element('strong','',x.name+' — '+x.earned+'/'+x.weight));
        const meter=document.createElement('progress'); meter.max=x.weight; meter.value=x.earned;
        row.append(meter,element('p','',x.earned===x.weight?'No issue detected':x.action));
        $('r3Metrics').append(row);
    });
    $('r3Message').value=BriefEngine.clientMessage(a,projectName.value.trim());
}
function r3Run(fn){return ()=>{try{$('r3Error').textContent='';fn();}catch(e){$('r3Error').textContent=e.message;}};}
function r3Current(){if(!currentAnalysis||request.value.trim()!==currentAnalysis.original)throw new Error('Analyse the current request first.');return currentAnalysis;}
$('r3Reply').addEventListener('input',()=>{r3Pending=null;$('r3Compare').hidden=true;});
$('r3Preview').addEventListener('click',r3Run(()=>{
    r3Pending=BriefEngine.analyseReply(r3Current().original,$('r3Reply').value);
    const c=r3Pending;
    $('r3Delta').textContent=c.beforeScore+'% → '+c.afterScore+'% ('+(c.afterScore-c.beforeScore)+' points)';
    $('r3Changes').replaceChildren();
    [['Resolved decisions',c.resolved],['New requirements',c.added],['Remaining decisions',c.after.missing],['Potential conflicts',c.after.conflicts]].forEach(([title,items])=>{
        $('r3Changes').append(element('h4','',title),element('p','',items.map(x=>x.name).join(' · ')||'None detected'));
    });
    $('r3Compare').hidden=false;
}));
function r3Checked(){return [...$('checklist').querySelectorAll('input:checked')].map(x=>x.dataset.name);}
$('r3Apply').addEventListener('click',r3Run(()=>{
    const a=r3Current(), c=r3Pending;
    if(!c||c.before.original!==a.original)throw new Error('Preview the reply again.');
    if(briefOutput.value!==BriefEngine.generateBrief(a,projectName.value.trim())&&!confirm('Applying the reply replaces your edited brief. Continue?'))return;
    const checked=r3Checked();
    request.value=c.combined; currentAnalysis=c.after; updateCount(); renderAnalysis(currentAnalysis,{checked}); toast('Clarification applied. Save to retain changes.');
}));
function r3Document(){return BriefEngine.markdown(r3Current(),projectName.value.trim(),briefOutput.value,r3Checked());}
$('r3MD').addEventListener('click',r3Run(()=>{
    const url=URL.createObjectURL(new Blob([r3Document()],{type:'text/markdown;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='briefready-specification.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}));
$('r3PDF').addEventListener('click',r3Run(()=>{
    const a=r3Current(),r=BriefEngine.readiness(a), report=$('r3Print');
    report.replaceChildren(element('h1','',projectName.value.trim()||'Project specification'),element('p','','BRIEFREADY 3.0 · Draft pending approval'),element('h2','','Readiness: '+r.score+'%'));
    r.dimensions.forEach(x=>report.append(element('p','',x.name+': '+x.earned+'/'+x.weight)));
    report.append(element('h2','','Reviewed specification'),element('pre','',briefOutput.value));
    report.append(element('p','','Client approval: __________________  Date: __________'));
    document.body.classList.add('r3-printing');report.hidden=false;
    try{window.print();}finally{report.hidden=true;document.body.classList.remove('r3-printing');}
}));
$('r3Copy').addEventListener('click',r3Run(()=>{r3Current();copyText($('r3Message').value,'Client message copied.');}));
// Studio navigation and guided demonstration.
const scoreObserver = new MutationObserver(()=>{
    $('actualRing').style.setProperty('--score',$('r3Score').textContent);
});
scoreObserver.observe($('r3Score'),{childList:true,subtree:true});
document.querySelectorAll('[data-result-link]').forEach(link=>link.addEventListener('click',event=>{
    if($('results').hidden){event.preventDefault();$('studio-input').scrollIntoView();toast('Analyse a request first.');}
}));
$('judgeDemo').addEventListener('click',()=>{
    loadSample('We need a responsive bakery website with a homepage, menu page and contact form. Maybe add online payments.','Judge demo — bakery');
    analyse();
    if($('results').hidden)return;
    $('r3Reply').value='Our approved budget is ₹25,000. Complete the project within 3 weeks. The client will provide content and images. We do not need online payments.';
    $('r3Preview').click();
    proGo('clarifications.html');
});
// Shared draft across the separate static pages. Saved history remains independent.
const PRO_KEY='briefready_studio_pro_draft';
const route=document.body.dataset.route||'home';
let restoring=false;
function proStore(){if(restoring)return;try{localStorage.setItem(PRO_KEY,JSON.stringify({name:projectName.value,request:request.value,analysed:!!currentAnalysis,brief:briefOutput.value,checked:r3Checked(),id:currentProjectId,reply:$('r3Reply').value,preview:!!r3Pending,message:$('r3Message').value}));}catch(e){console.warn('Draft storage unavailable',e);}}
function proGo(url){proStore();location.href=url;}
function proRestore(){try{const d=JSON.parse(localStorage.getItem(PRO_KEY)||'null');if(!d)return;restoring=true;request.value=d.request||'';projectName.value=d.name||'';updateCount();if(d.analysed&&request.value.trim().length>=15){currentAnalysis=BriefEngine.analyse(request.value.trim());currentProjectId=d.id||null;renderAnalysis(currentAnalysis,{brief:d.brief,checked:d.checked||[]});$('r3Reply').value=d.reply||'';if(d.message!==undefined)$('r3Message').value=d.message;if(d.preview&&d.reply)$('r3Preview').click();}}catch(e){console.warn('Draft restore failed',e);}finally{restoring=false;}}
const appRoutes=['workspace','analysis','clarifications','exports'];
const activePage=appRoutes.includes(route)?'workspace':route;
document.querySelectorAll('[data-page]').forEach(el=>el.hidden=el.dataset.page!==activePage);
document.querySelectorAll('[data-view]').forEach(el=>el.hidden=el.dataset.view!==route);
proRestore();
const body=document.querySelector('.workspace-body');
const titles={workspace:'Create a project',analysis:'Review project intelligence',clarifications:'Resolve open decisions',exports:'Review and export'};
if(appRoutes.includes(route)){body.prepend(element('h2','pro-route-title',titles[route]));if(route!=='workspace'&&!currentAnalysis){const empty=element('div','pro-empty','No analysis yet. ');const a=element('a','','Create a project first');a.href='workspace.html';empty.append(a);body.append(empty);}const next=element('div','pro-next');[['Request','workspace.html'],['Analysis','analysis.html'],['Clarifications','clarifications.html'],['Exports','exports.html']].forEach(([label,url])=>{const a=element('a','',label);a.href=url;next.append(a);});body.append(next);}
const doc=element('div','pro-document');doc.setAttribute('aria-label','Formatted document preview');$('briefOutput').after(doc);function proDoc(){doc.textContent=briefOutput.value||'Analyse a project to generate a document.';}proDoc();
document.addEventListener('input',()=>{proDoc();proStore();});document.addEventListener('change',()=>{proDoc();proStore();});document.addEventListener('click',()=>{proDoc();proStore();});window.addEventListener('pagehide',proStore);
const search=$('projectSearch');search.addEventListener('input',()=>{const q=search.value.toLowerCase();$('historyList').querySelectorAll('.history-item').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q));});
document.querySelectorAll('a[href]').forEach(a=>{const href=a.getAttribute('href');if(href.split('#')[0]===(route==='home'?'index':route)+'.html')a.setAttribute('aria-current','page');});
const mobile=element('nav','pro-mobile-nav');mobile.setAttribute('aria-label','Mobile navigation');document.querySelectorAll('.nav-links a').forEach(a=>mobile.append(a.cloneNode(true)));document.querySelector('.navbar').append(mobile);
// Keep the score indicator in sync even when restored before the observer fires.
$('actualRing').style.setProperty('--score',$('r3Score').textContent||'0%');

// Active project context — peer feedback improvement.
if (['analysis', 'clarifications', 'exports'].includes(route)) {
    const context = element('section', 'active-project-context');
    context.setAttribute('aria-label', 'Active project');
    context.style.cssText = 'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:16px 20px;margin:0 0 22px;border:1px solid rgba(94,234,212,.25);border-radius:14px;background:rgba(20,184,166,.08);min-width:0';
    const info = element('div');
    info.style.cssText = 'min-width:0;flex:1 1 180px';
    const label = element('div', '', 'ACTIVE PROJECT');
    label.style.cssText = 'font-size:11px;letter-spacing:.12em;font-weight:700;color:#5eead4;margin-bottom:5px';
    const name = element('div');
    name.style.cssText = 'font-size:clamp(16px,2vw,22px);font-weight:700;overflow-wrap:anywhere';
    name.setAttribute('aria-live', 'polite');
    const hint = element('div');
    hint.style.cssText = 'font-size:12px;color:var(--muted);margin-top:4px';
    info.append(label, name, hint);
    const link = element('a', '', 'Saved projects →');
    link.href = 'projects.html';
    link.style.cssText = 'color:#5eead4;font-size:13px;font-weight:600';
    context.append(info, link);
    body.querySelector('.pro-route-title').after(context);
    function updateActiveProjectContext() {
        name.textContent = currentAnalysis ? (projectName.value.trim() || 'Untitled project') : 'No active project';
        hint.textContent = currentAnalysis ? 'Currently reviewing this project' : 'Create or reopen a project to begin.';
    }
    updateActiveProjectContext();
    document.addEventListener('input', updateActiveProjectContext);
    document.addEventListener('change', updateActiveProjectContext);
    document.addEventListener('click', updateActiveProjectContext);
    window.addEventListener('pageshow', updateActiveProjectContext);
}
