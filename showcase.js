
/* =========================================
   BRIEFREADY STUDIO PRO
   Animated Product Showcase
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (document.body.dataset.route !== "home") return;

    const oldHero = document.querySelector(".hero-section");

    if (!oldHero) return;

    const showcase = document.createElement("div");

    showcase.id = "productShowcase";
    showcase.dataset.page = "home";

    showcase.innerHTML = `

    <section class="br-hero">

        <div class="br-grid"></div>
        <div class="br-glow br-glow-one"></div>
        <div class="br-glow br-glow-two"></div>

        <div class="br-hero-content">

            <div class="br-pill">
                <span class="br-live-dot"></span>
                Introducing BriefReady Studio Pro 2.0
            </div>

            <h1>
                Less uncertainty.<br>
                <span>Better decisions.</span>
            </h1>

            <p>
                Turn complex client conversations into
                development-ready project briefs with
                explainable intelligence, private AI
                and connected teams.
            </p>

            <div class="br-actions">

                <a class="br-primary" href="workspace.html">
                    Start analysing
                    <i data-lucide="arrow-up-right"></i>
                </a>

                <a class="br-secondary" href="collaboration.html">
                    <i data-lucide="users"></i>
                    Team workspace
                </a>

            </div>

            <div class="br-hero-note">
                No external AI API key required
                <span>·</span>
                Built for developers and teams
            </div>

        </div>

        <div class="br-orbit-scene">

            <div class="br-orbit orbit-one"></div>
            <div class="br-orbit orbit-two"></div>
            <div class="br-orbit orbit-three"></div>

            <div class="br-core">

                <div class="br-core-inner">
                    <i data-lucide="layers"></i>
                </div>

            </div>

            <div class="br-float-card float-one">

                <div class="br-float-icon violet">
                    <i data-lucide="message-square"></i>
                </div>

                <div>
                    <small>INPUT</small>
                    <strong>Client request</strong>
                </div>

            </div>

            <div class="br-float-card float-two">

                <div class="br-float-icon teal">
                    <i data-lucide="brain-circuit"></i>
                </div>

                <div>
                    <small>INTELLIGENCE</small>
                    <strong>Hybrid AI</strong>
                </div>

            </div>

            <div class="br-float-card float-three">

                <div class="br-float-icon blue">
                    <i data-lucide="file-check"></i>
                </div>

                <div>
                    <small>OUTPUT</small>
                    <strong>Structured brief</strong>
                </div>

            </div>

            <div class="br-float-card float-four">

                <div class="br-float-icon teal">
                    <i data-lucide="users"></i>
                </div>

                <div>
                    <small>CONNECTED</small>
                    <strong>Cloud teams</strong>
                </div>

            </div>

        </div>

        <div class="br-scroll-label">
            <i data-lucide="chevrons-down"></i>
            Discover the platform
        </div>

    </section>


    <!-- PRODUCT PREVIEW -->

    <section class="br-section br-product">

        <div class="br-heading br-reveal">

            <span class="br-kicker">
                THE PRODUCT EXPERIENCE
            </span>

            <h2>
                Everything in one workspace.
            </h2>

            <p>
                From the first conversation to
                the final project brief.
            </p>

        </div>

        <div class="br-dashboard br-reveal">

            <div class="br-window-bar">

                <div class="br-window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <span>
                    BriefReady / Project Studio
                </span>

                <span class="br-demo-tag">
                    Interactive preview
                </span>

            </div>

            <div class="br-dashboard-layout">

                <aside class="br-sidebar">

                    <div class="br-sidebar-brand">
                        <i data-lucide="layers"></i>
                        BriefReady
                    </div>

                    <small>WORKSPACE</small>

                    <button class="br-tab active"
                            data-preview="overview">
                        <i data-lucide="layout-dashboard"></i>
                        Overview
                    </button>

                    <button class="br-tab"
                            data-preview="requirements">
                        <i data-lucide="list-checks"></i>
                        Requirements
                    </button>

                    <button class="br-tab"
                            data-preview="clarifications">
                        <i data-lucide="messages-square"></i>
                        Clarifications
                    </button>

                    <button class="br-tab"
                            data-preview="intelligence">
                        <i data-lucide="brain-circuit"></i>
                        Intelligence
                    </button>

                    <button class="br-tab"
                            data-preview="team">
                        <i data-lucide="users"></i>
                        Team
                    </button>

                    <button class="br-tab"
                            data-preview="exports">
                        <i data-lucide="download"></i>
                        Exports
                    </button>

                    <div class="br-sidebar-bottom">
                        <span class="br-live-dot"></span>
                        Studio Pro 2.0
                    </div>

                </aside>

                <div class="br-dashboard-main">

                    <div class="br-dashboard-heading">

                        <div>
                            <small>EXAMPLE PROJECT</small>
                            <h3>Bakery website</h3>
                        </div>

                        <span class="br-demo-tag">
                            Illustrative data
                        </span>

                    </div>

                    <div id="brPreviewContent"></div>

                </div>

            </div>

        </div>

    </section>


    <!-- STATISTICS -->

    <section class="br-stat-strip br-reveal">

        <div>
            <strong data-count="43">43</strong>
            <span>Regression tests passed</span>
        </div>

        <div>
            <strong data-count="0">0</strong>
            <span>Failed regression tests</span>
        </div>

        <div>
            <strong>Local</strong>
            <span>AI model inference</span>
        </div>

        <div>
            <strong>Cloud</strong>
            <span>Shared project workspace</span>
        </div>

    </section>


    <!-- BENTO FEATURES -->

    <section class="br-section">

        <div class="br-heading br-reveal">

            <span class="br-kicker">
                BUILT DIFFERENTLY
            </span>

            <h2>
                Intelligence you can understand.
            </h2>

            <p>
                Powerful technology without
                unnecessary complexity.
            </p>

        </div>

        <div class="br-bento">

            <article class="br-feature br-feature-large br-reveal">

                <div class="br-feature-icon">
                    <i data-lucide="brain-circuit"></i>
                </div>

                <span class="br-kicker">
                    HYBRID INTELLIGENCE
                </span>

                <h3>Two engines. One clear direction.</h3>

                <p>
                    Deterministic requirement extraction
                    combined with on-device Qwen AI
                    for advisory analysis.
                </p>

                <div class="br-engine-visual">

                    <div class="br-engine-node">
                        <i data-lucide="cpu"></i>
                        <strong>Decision engine</strong>
                        <small>Rule-based analysis</small>
                    </div>

                    <div class="br-connection">
                        <span></span>
                    </div>

                    <div class="br-engine-node">
                        <i data-lucide="brain-circuit"></i>
                        <strong>Qwen 2.5</strong>
                        <small>On-device inference</small>
                    </div>

                </div>

                <a href="collaboration.html">
                    Explore hybrid intelligence
                    <i data-lucide="arrow-up-right"></i>
                </a>

            </article>

            <article class="br-feature br-reveal">

                <div class="br-feature-icon">
                    <i data-lucide="shield-check"></i>
                </div>

                <h3>Evidence first.</h3>

                <p>
                    Trace detected requirements back
                    to the original client request.
                </p>

                <div class="br-evidence-example">
                    “We need
                    <mark>online ordering</mark>
                    and a mobile-friendly website.”
                </div>

                <div class="br-verified">
                    <i data-lucide="check-circle"></i>
                    Example source evidence
                </div>

            </article>

            <article class="br-feature br-reveal">

                <div class="br-feature-icon">
                    <i data-lucide="git-compare"></i>
                </div>

                <h3>Catch conflicts early.</h3>

                <p>
                    Identify contradictory instructions
                    before they become development problems.
                </p>

                <div class="br-conflict">
                    Customer login required
                </div>

                <div class="br-conflict-line">
                    <i data-lucide="triangle-alert"></i>
                    Potential conflict
                </div>

                <div class="br-conflict">
                    No customer login
                </div>

            </article>

            <article class="br-feature br-feature-large br-reveal">

                <div class="br-feature-icon">
                    <i data-lucide="users"></i>
                </div>

                <span class="br-kicker">
                    CONNECTED WORKSPACE
                </span>

                <h3>Better decisions, together.</h3>

                <p>
                    Create shared projects, invite
                    collaborators and access your
                    team's project requests.
                </p>

                <div class="br-team-visual">

                    <div class="br-avatar avatar-one">K</div>
                    <div class="br-avatar avatar-two">D</div>

                    <div>
                        <strong>Project team</strong>
                        <small>Shared cloud workspace</small>
                    </div>

                    <i data-lucide="cloud"></i>

                </div>

                <a href="collaboration.html">
                    Open team workspace
                    <i data-lucide="arrow-up-right"></i>
                </a>

            </article>

        </div>

    </section>


    <!-- CLARIFICATION SHOWCASE -->

    <section class="br-section">

        <div class="br-heading br-reveal">

            <span class="br-kicker">
                ITERATIVE CLARIFICATION
            </span>

            <h2>Watch uncertainty disappear.</h2>

            <p>
                Review new client replies and measure
                how project readiness changes.
            </p>

        </div>

        <div class="br-transformation br-reveal">

            <div class="br-before">

                <small>INITIAL REQUEST</small>

                <strong>78%</strong>

                <div class="br-transform-track">
                    <span style="width:78%"></span>
                </div>

                <p>Outstanding project decisions</p>

            </div>

            <div class="br-transform-arrow">
                <i data-lucide="arrow-right"></i>
            </div>

            <div class="br-after">

                <small>AFTER CLARIFICATION</small>

                <strong>96%</strong>

                <div class="br-transform-track">
                    <span style="width:96%"></span>
                </div>

                <p>More complete project information</p>

            </div>

        </div>

        <p class="br-example-caption">
            Example readiness improvement from
            the bakery project demonstration.
            Readiness is a heuristic, not a guarantee.
        </p>

    </section>


    <!-- FINAL CTA -->

    <section class="br-final br-reveal">

        <div class="br-final-glow"></div>

        <i data-lucide="layers"></i>

        <h2>
            Build with clarity.<br>
            Deliver with confidence.
        </h2>

        <p>
            Your next project deserves a better beginning.
        </p>

        <div class="br-actions">

            <a class="br-primary" href="workspace.html">
                Launch BriefReady
                <i data-lucide="arrow-right"></i>
            </a>

            <a class="br-secondary" href="features.html">
                Explore all features
            </a>

        </div>

    </section>

    `;

    oldHero.before(showcase);

    /*
       Hide the old landing-page sections.
       Existing elements remain available
       to the original application scripts.
    */

    document.body.classList.add("br-showcase-active");

    const previews = {

        overview: `

            <div class="br-preview-metrics">

                <div>
                    <small>READINESS</small>
                    <strong>96%</strong>
                    <span>Example score</span>
                </div>

                <div>
                    <small>BUDGET</small>
                    <strong>₹25k</strong>
                    <span>Confirmed</span>
                </div>

                <div>
                    <small>TIMELINE</small>
                    <strong>3 weeks</strong>
                    <span>Confirmed</span>
                </div>

            </div>

            <div class="br-preview-card">

                <h4>Project readiness</h4>

                <div class="br-preview-progress">
                    <span></span>
                </div>

                <div class="br-preview-row">
                    <span>Decision completeness</span>
                    <strong>96 / 100</strong>
                </div>

            </div>

            <div class="br-preview-card">

                <h4>Confirmed requirements</h4>

                ${requirementRow("Mobile-friendly website")}
                ${requirementRow("Online ordering")}
                ${requirementRow("Menu and contact pages")}

            </div>

        `,

        requirements: `

            <div class="br-preview-card">

                <h4>Required features</h4>

                ${requirementRow("Homepage")}
                ${requirementRow("Menu page")}
                ${requirementRow("Contact page")}
                ${requirementRow("Online ordering")}

            </div>

            <div class="br-preview-card">

                <h4>Optional and excluded features</h4>

                <p>Optional: Online payments</p>
                <p>Excluded: Customer login</p>

            </div>

        `,

        clarifications: `

            <div class="br-preview-card">

                <h4>Example clarification questions</h4>

                <p>01. Who will provide the website content?</p>

                <p>02. Who will manage hosting?</p>

                <p>03. Is post-launch support required?</p>

                <a class="br-primary"
                   href="clarifications.html">
                    Open clarifications
                </a>

            </div>

        `,

        intelligence: `

            <div class="br-preview-card">

                <div class="br-feature-icon">
                    <i data-lucide="brain-circuit"></i>
                </div>

                <h4>Hybrid intelligence</h4>

                <p>Deterministic requirement analysis</p>
                <p>Qwen 2.5 · 0.5B local model</p>
                <p>WebGPU-compatible browser required</p>
                <p>AI suggestions require human review.</p>

                <a class="br-primary"
                   href="collaboration.html">
                    Open AI workspace
                </a>

            </div>

        `,

        team: `

            <div class="br-preview-card">

                <h4>Shared project workspace</h4>

                <div class="br-team-visual">

                    <div class="br-avatar avatar-one">K</div>
                    <div class="br-avatar avatar-two">D</div>

                    <div>
                        <strong>Prompt Pirates</strong>
                        <small>Example project team</small>
                    </div>

                </div>

                <p>
                    Sign in to access your actual
                    cloud projects.
                </p>

                <a class="br-primary"
                   href="collaboration.html">
                    Open collaboration
                </a>

            </div>

        `,

        exports: `

            <div class="br-preview-card">

                <h4>Document centre</h4>

                ${requirementRow("PDF project brief")}
                ${requirementRow("Markdown export")}
                ${requirementRow("Client clarification message")}

                <a class="br-primary"
                   href="exports.html">
                    Open document centre
                </a>

            </div>

        `

    };

    function requirementRow(label) {

        return `
            <div class="br-requirement-row">

                <i data-lucide="check-circle"></i>

                <span>${label}</span>

                <small>Included</small>

            </div>
        `;

    }

    function renderIcons() {

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }

    function renderPreview(name) {

        const content =
            document.getElementById("brPreviewContent");

        if (!content || !previews[name]) return;

        content.innerHTML = previews[name];

        document.querySelectorAll(".br-tab")
            .forEach(button => {

                const active =
                    button.dataset.preview === name;

                button.classList.toggle("active", active);

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

        renderIcons();

    }

    document.querySelectorAll(".br-tab")
        .forEach(button => {

            button.addEventListener("click", () => {

                renderPreview(button.dataset.preview);

            });

        });

    renderPreview("overview");

    /*
       Scroll entrance animations
    */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("br-visible");

                observer.unobserve(entry.target);

            });

        }, {
            threshold: 0.12
        });

        document.querySelectorAll(".br-reveal")
            .forEach(element => {

                element.classList.add("br-animate");

                observer.observe(element);

            });

    }

    /*
       Interactive card lighting
    */

    if (!reducedMotion) {

        document.querySelectorAll(".br-feature")
            .forEach(card => {

                card.addEventListener("pointermove", event => {

                    const rect =
                        card.getBoundingClientRect();

                    card.style.setProperty(
                        "--mouse-x",
                        `${event.clientX - rect.left}px`
                    );

                    card.style.setProperty(
                        "--mouse-y",
                        `${event.clientY - rect.top}px`
                    );

                });

            });

    }

    renderIcons();

});
// Remove the duplicate legacy homepage CTA

document.addEventListener("DOMContentLoaded", () => {

    if (!document.getElementById("productShowcase")) return;

    document.querySelectorAll("h2").forEach(heading => {

        if (heading.closest("#productShowcase")) return;

        const text = heading.textContent
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();

        if (
            text.includes("build with clarity") &&
            text.includes("not assumptions")
        ) {

            const section = heading.closest("section");

            if (section) {
                section.style.display = "none";
            }

        }

    });

});