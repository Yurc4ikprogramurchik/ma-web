document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = Array.from(document.querySelectorAll(".tabs__button"));
    const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
    const tabTriggers = Array.from(document.querySelectorAll("[data-tab-target]"));
    const navLinks = Array.from(document.querySelectorAll(".nav__link"));
    const main = document.querySelector("main");

    const setActiveTab = (tabId, options = {}) => {
        if (!tabId) return;
        const targetPanel = tabPanels.find((panel) => panel.dataset.tab === tabId);
        if (!targetPanel) return;

        tabButtons.forEach((button, index) => {
            const isActive = button.dataset.tab === tabId;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-selected", String(isActive));
            button.setAttribute("tabindex", isActive ? "0" : "-1");
            if (isActive && options.focusButton) {
                button.focus();
            }
            if (!button.hasAttribute("aria-controls") && tabPanels[index]) {
                button.setAttribute("aria-controls", tabPanels[index].id || "");
            }
        });

        tabPanels.forEach((panel) => {
            const isActive = panel.dataset.tab === tabId;
            panel.classList.toggle("is-active", isActive);
            panel.setAttribute("aria-hidden", String(!isActive));
        });

        navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.tabTarget === tabId);
        });

        if (!options.skipScroll && main) {
            main.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        if (!options.skipHashUpdate) {
            window.history.replaceState(null, "", `#${tabId}`);
        }
    };

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setActiveTab(button.dataset.tab);
        });
    });

    tabTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const tabId = trigger.dataset.tabTarget;
            setActiveTab(tabId, { focusButton: trigger.classList.contains("nav__link") });
        });
    });

    const initialTabFromHash = () => {
        const hash = window.location.hash.replace("#", "");
        if (!hash) return null;
        const matchingPanel = tabPanels.find((panel) => panel.dataset.tab === hash);
        return matchingPanel ? matchingPanel.dataset.tab : null;
    };

    const defaultTab = tabButtons[0]?.dataset.tab || tabPanels[0]?.dataset.tab;
    setActiveTab(initialTabFromHash() || defaultTab, { skipScroll: true, skipHashUpdate: true });

    window.addEventListener("hashchange", () => {
        const tabId = initialTabFromHash();
        if (tabId) {
            setActiveTab(tabId, { skipScroll: false, skipHashUpdate: true });
        }
    });
});

