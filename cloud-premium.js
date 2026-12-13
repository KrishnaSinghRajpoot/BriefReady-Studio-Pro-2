/* =========================================
   BRIEFREADY STUDIO PRO 2.0
   CLOUD PREMIUM INTERFACE
========================================= */

(function () {
    "use strict";

    function initCloudPremium() {

        if (document.getElementById("cloudPremiumHero")) {
            return;
        }

        const heading = Array.from(
            document.querySelectorAll("h1")
        ).find(element =>
            element.textContent
                .trim()
                .toLowerCase()
                .includes("better briefs")
        );

        if (!heading) return;

        document.body.classList.add("cloud-premium");

        const parent = heading.parentElement;

        const description = heading.nextElementSibling;

        const previous = heading.previousElementSibling;

        const hero = document.createElement("section");

        hero.id = "cloudPremiumHero";
        hero.className = "cloud-premium-hero";

        const content = document.createElement("div");

        content.className = "cloud-hero-content";

        parent.insertBefore(hero, heading);

        hero.appendChild(content);

        if (
            previous &&
            previous.textContent.trim().toLowerCase()
            === "briefready cloud"
        ) {
            previous.classList.add("cloud-hero-badge");
            content.appendChild(previous);
        } else {

            const badge = document.createElement("span");

            badge.className = "cloud-hero-badge";
            badge.textContent = "BRIEFREADY CLOUD";

            content.appendChild(badge);
        }

        content.appendChild(heading);

        if (
            description &&
            description.tagName === "P"
        ) {
            content.appendChild(description);
        }

        const features = document.createElement("div");

        features.className = "cloud-hero-features";

        features.innerHTML = `
            <span>
                <i class="cloud-status-dot"></i>
                Shared workspaces
            </span>

            <span>
                <i class="cloud-status-dot"></i>
                Evidence-backed analysis
            </span>

            <span>
                <i class="cloud-status-dot"></i>
                On-device AI
            </span>
        `;

        content.appendChild(features);

        const visual = document.createElement("div");

        visual.className = "cloud-hero-visual";

        visual.setAttribute("aria-hidden", "true");

        visual.innerHTML = `
            <div class="cloud-orbit-system">

                <div class="cloud-orbit orbit-one">
                    <span class="cloud-orbit-dot"></span>
                </div>

                <div class="cloud-orbit orbit-two">
                    <span class="cloud-orbit-dot"></span>
                </div>

                <div class="cloud-orbit orbit-three">
                    <span class="cloud-orbit-dot"></span>
                </div>

                <div class="cloud-core">

                    <svg
                        width="76"
                        height="76"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >

                        <path
                            d="M50 15 L87 36 L50 57 L13 36 Z"
                            stroke="#65EBD7"
                            stroke-width="4"
                            stroke-linejoin="round"
                        />

                        <path
                            d="M13 49 L50 70 L87 49"
                            stroke="#65EBD7"
                            stroke-width="4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />

                        <path
                            d="M13 62 L50 83 L87 62"
                            stroke="#A99BFF"
                            stroke-width="4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />

                    </svg>

                </div>

            </div>

            <div class="cloud-floating-label">

                <span class="cloud-status-dot"></span>

                Connected intelligence

            </div>
        `;

        hero.appendChild(visual);

        decorateDashboard();
        refreshIcons();
    }

    /* =========================================
       DASHBOARD STYLING
    ========================================= */

    function decorateDashboard() {

        const headings = document.querySelectorAll(
            "h2, h3"
        );

        headings.forEach(heading => {

            const text = heading.textContent
                .trim()
                .toLowerCase();

            const card = heading.parentElement;

            if (!card) return;

            if (text === "team workspace") {

                card.classList.add(
                    "cloud-account-card"
                );

                decorateHeading(
                    heading,
                    "users"
                );
            }

            if (text === "your cloud projects") {

                card.classList.add(
                    "cloud-project-list"
                );

                decorateHeading(
                    heading,
                    "folder-open"
                );
            }

            if (text === "project workspace") {

                card.classList.add(
                    "cloud-workspace-card"
                );

                decorateHeading(
                    heading,
                    "layout-dashboard"
                );
            }

            if (text === "team collaboration") {

                decorateHeading(
                    heading,
                    "user-plus"
                );
            }

            if (
                text === "intelligent project analysis"
            ) {

                decorateHeading(
                    heading,
                    "chart-no-axes-combined"
                );
            }
        });
    }

    function decorateHeading(heading, iconName) {

        if (
            heading.querySelector(
                ".cloud-heading-icon"
            )
        ) return;

        const icon = document.createElement("i");

        icon.className = "cloud-heading-icon";

        icon.setAttribute("data-lucide", iconName);

        icon.setAttribute("aria-hidden", "true");

        heading.classList.add(
            "cloud-decorated-heading"
        );

        heading.prepend(icon);
    }

    function refreshIcons() {

        if (
            window.lucide &&
            typeof window.lucide.createIcons
                === "function"
        ) {

            window.lucide.createIcons();
        }
    }

    /* =========================================
       INITIALIZATION
    ========================================= */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initCloudPremium
        );

    } else {

        initCloudPremium();
    }

})();