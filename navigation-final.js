
/* BriefReady Studio Pro 2.0
   Unified Navigation and Final Visual Polish */

(() => {
    "use strict";

    function initialise() {
        const currentPage =
            location.pathname.split("/").pop() || "index.html";

        const pages = [
            ["Home", "index.html"],
            ["Features", "features.html"],
            ["Workspace", "workspace.html"],
            ["My projects", "projects.html"],
            ["Collaboration", "collaboration.html"],
            ["Technology", "about.html"]
        ];

        const oldNav = document.querySelector(
            ".navbar, .cloud-nav"
        );

        if (!oldNav) return;

        const header = document.createElement("header");
        header.className = "br-final-navbar";

        header.innerHTML = `
            <div class="br-final-inner">
                <a class="br-final-brand" href="index.html">
                    <span class="br-final-logo">
                        <svg viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.8"
                             stroke-linecap="round"
                             stroke-linejoin="round">
                            <path d="m12 2 10 5-10 5L2 7l10-5Z"/>
                            <path d="m2 12 10 5 10-5"/>
                            <path d="m2 17 10 5 10-5"/>
                        </svg>
                    </span>
                    <span>Brief<span class="br-accent">Ready</span></span>
                </a>

                <button class="br-menu-toggle"
                        aria-label="Toggle navigation"
                        aria-expanded="false"
                        aria-controls="br-final-links">
                    ☰
                </button>

                <nav class="br-final-links"
                     id="br-final-links"
                     aria-label="Main navigation">
                    ${pages.map(([name, url]) => `
                        <a href="${url}"
                           ${currentPage === url
                               ? 'aria-current="page"'
                               : ''}>
                            ${name}
                        </a>
                    `).join("")}
                </nav>

                <a class="br-final-launch"
                   href="workspace.html">
                    Launch workspace
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        `;

        oldNav.replaceWith(header);

        const toggle = header.querySelector(".br-menu-toggle");
        const links = header.querySelector(".br-final-links");

        toggle.addEventListener("click", () => {
            const opened = links.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(opened));
            toggle.textContent = opened ? "✕" : "☰";
        });

        if (currentPage === "index.html") {
            document.querySelectorAll(".metric").forEach(metric => {
                const label = metric.querySelector("span");
                const value = metric.querySelector("strong");

                if (!label || !value) return;

                if (label.textContent.includes("Automated test cases")) {
                    value.textContent = "43";
                    label.textContent = "Regression test cases";
                }

                if (label.textContent.includes("API keys required")) {
                    label.textContent = "External AI API keys required";
                }
            });
        }

        document.querySelectorAll(".architecture-header .tag")
            .forEach(tag => {
                if (tag.textContent.trim() === "V2 Engine") {
                    tag.textContent = "V3 Engine";
                }
            });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialise);
    } else {
        initialise();
    }
})();
