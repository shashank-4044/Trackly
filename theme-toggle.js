(() => {
    const preferenceKey = "trackly.theme.v1";
    const root = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const toggle = document.createElement("button");
    const icon = document.createElement("span");
    const label = document.createElement("span");

    toggle.id = "theme-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-pressed", "false");
    icon.className = "theme-toggle-icon";
    icon.setAttribute("aria-hidden", "true");
    label.className = "theme-toggle-label";
    toggle.append(icon, label);

    function updateToggle(theme) {
        const isDark = theme === "dark";
        const nextTheme = isDark ? "light" : "dark";
        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        toggle.title = `Switch to ${nextTheme} mode`;
        icon.textContent = isDark ? "☀" : "☾";
        label.textContent = `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mode`;
        themeColor?.setAttribute("content", isDark
            ? (document.body.classList.contains("landing-page") ? "#121212" : "#18181B")
            : "#EEEFF5");
    }

    toggle.addEventListener("click", () => {
        const theme = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = theme;
        updateToggle(theme);

        try {
            localStorage.setItem(preferenceKey, theme);
        } catch (error) {
            console.error("Could not save the Trackly theme preference.", error);
            toggle.title = "Theme changed for this page only; the preference could not be saved.";
        }
    });

    updateToggle(root.dataset.theme === "dark" ? "dark" : "light");
    document.body.append(toggle);
})();
