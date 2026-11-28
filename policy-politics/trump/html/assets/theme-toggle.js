  (() => {
    const root = document.documentElement;
    const key = "cta-color-theme";
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (_) {}
    const preferred = saved === "dark" || saved === "light"
      ? saved
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.ctaTheme = preferred;

    const updateButtons = () => {
      const dark = root.dataset.ctaTheme === "dark";
      document.querySelectorAll(".cta-theme-toggle").forEach((button) => {
        button.textContent = dark ? "Light mode" : "Dark mode";
        button.setAttribute("aria-pressed", String(dark));
      });
    };

    document.querySelectorAll(".cta-theme-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const next = root.dataset.ctaTheme === "dark" ? "light" : "dark";
        root.dataset.ctaTheme = next;
        try { localStorage.setItem(key, next); } catch (_) {}
        updateButtons();
      });
    });
    updateButtons();
  })();
