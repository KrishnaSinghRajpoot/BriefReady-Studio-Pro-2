/* BRIEFREADY — PREMIUM WORKSPACE INTERFACE */

(() => {

    "use strict";

    function initialisePremiumWorkspace() {

        const route = document.body.dataset.route;

        const routes = [
            "workspace",
            "analysis",
            "clarifications",
            "exports"
        ];

        if (!routes.includes(route)) return;

        if (document.body.classList.contains(
            "studio-premium"
        )) return;

        document.body.classList.add(
            "studio-premium"
        );

        const body = document.querySelector(
            ".workspace-body"
        );

        if (!body) return;

        /* SIDEBAR ICONS */

        const navigation = document.querySelectorAll(
            ".studio-nav > a"
        );

        const icons = [
            "file-text",
            "chart-no-axes-combined",
            "messages-square",
            "shield-check",
            "download",
            "folder-open"
        ];

        navigation.forEach((link, index) => {

            const label = link.textContent
                .replace(/^\s*\d+\s*/, "")
                .trim();

            const icon = document.createElement("i");

            icon.setAttribute(
                "data-lucide",
                icons[index] || "circle"
            );

            const text = document.createElement("span");

            text.textContent = label;

            link.replaceChildren(icon, text);

            const href = link.getAttribute("href");

            if (href === location.pathname.split("/").pop()
                + location.hash) {

                link.setAttribute(
                    "aria-current",
                    "page"
                );
            }

        });

        /* BREADCRUMB */

        const titles = {
            workspace: "New project",
            analysis: "Project intelligence",
            clarifications: "Clarifications",
            exports: "Document centre"
        };

        const breadcrumb = document.createElement("div");

        breadcrumb.className = "studio-breadcrumb";

        breadcrumb.innerHTML = `
            <i data-lucide="layout-dashboard"></i>
            <span>Studio</span>
            <i data-lucide="chevron-right"></i>
            <strong>${titles[route]}</strong>
        `;

        body.prepend(breadcrumb);

        /* UPDATED PRODUCT NAME */

        const studioTitle = document.querySelector(
            ".workspace-title strong"
        );

        if (studioTitle) {

            studioTitle.textContent =
                "BriefReady Studio Pro 2.0";

        }

        /* ANIMATED INTELLIGENCE GRAPHIC */

        if (route === "workspace") {

            const inputPanel =
                document.getElementById("studio-input");

            if (inputPanel) {

                const intelligence =
                    document.createElement("section");

                intelligence.className =
                    "studio-intelligence studio-enter";

                intelligence.innerHTML = `

                    <div class="studio-intelligence-content">

                        <small>HYBRID INTELLIGENCE</small>

                        <h3>
                            Intelligent analysis.
                            Transparent decisions.
                        </h3>

                        <p>
                            Combine evidence-linked requirement
                            analysis with optional on-device AI
                            in the collaboration workspace.
                        </p>

                        <a href="collaboration.html">
                            Explore hybrid intelligence
                            <i data-lucide="arrow-up-right"></i>
                        </a>

                    </div>

                    <svg
                        class="studio-orbit"
                        viewBox="0 0 150 150"
                        fill="none"
                        aria-hidden="true"
                    >

                        <defs>

                            <radialGradient id="studioCoreGlow">
                                <stop
                                    offset="0%"
                                    stop-color="#818cf8"
                                    stop-opacity=".35"
                                />

                                <stop
                                    offset="100%"
                                    stop-color="#818cf8"
                                    stop-opacity="0"
                                />
                            </radialGradient>

                        </defs>

                        <circle
                            cx="75"
                            cy="75"
                            r="70"
                            fill="url(#studioCoreGlow)"
                        />

                        <circle
                            cx="75"
                            cy="75"
                            r="58"
                            stroke="#818cf8"
                            stroke-opacity=".2"
                        />

                        <circle
                            cx="75"
                            cy="75"
                            r="42"
                            stroke="#5eead4"
                            stroke-opacity=".25"
                        />

                        <g class="orbit-one">

                            <circle
                                cx="75"
                                cy="17"
                                r="5"
                                fill="#a5b4fc"
                            />

                            <circle
                                cx="75"
                                cy="133"
                                r="3"
                                fill="#5eead4"
                            />

                        </g>

                        <g class="orbit-two">

                            <circle
                                cx="117"
                                cy="75"
                                r="4"
                                fill="#5eead4"
                            />

                            <circle
                                cx="33"
                                cy="75"
                                r="3"
                                fill="#818cf8"
                            />

                        </g>

                        <g class="orbit-core">

                            <rect
                                x="53"
                                y="53"
                                width="44"
                                height="44"
                                rx="12"
                                fill="#252b49"
                                stroke="#a5b4fc"
                            />

                            <path
                                d="M75 61 L89 69 L75 77 L61 69 Z"
                                stroke="#5eead4"
                                stroke-width="2"
                                stroke-linejoin="round"
                            />

                            <path
                                d="M61 76 L75 84 L89 76"
                                stroke="#5eead4"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />

                            <path
                                d="M61 83 L75 91 L89 83"
                                stroke="#5eead4"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />

                        </g>

                    </svg>

                `;

                inputPanel.after(intelligence);

            }

        }

        /* ENTRANCE ANIMATIONS */

        const cards = body.querySelectorAll(
            ".panel, .r3-panel, .stat"
        );

        cards.forEach((card, index) => {

            card.classList.add("studio-enter");

            card.style.animationDelay =
                `${Math.min(index * 45, 250)}ms`;

        });

        /* REFRESH ICONS */

        if (window.lucide) {

            window.lucide.createIcons();

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialisePremiumWorkspace
        );

    } else {

        initialisePremiumWorkspace();

    }

})();