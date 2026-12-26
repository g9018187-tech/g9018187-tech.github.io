(() => {
  "use strict";
  const themeToggle = document.getElementById("themeToggle");
  const themeColor = document.getElementById("themeColor");

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeColor) themeColor.setAttribute("content", next === "light" ? "#f4efe6" : "#070708");
    if (themeToggle) {
      const light = next === "light";
      themeToggle.setAttribute("aria-pressed", light ? "true" : "false");
      themeToggle.setAttribute("aria-label", light ? "Включить тёмную тему" : "Включить светлую тему");
    }
    if (persist) {
      try { localStorage.setItem("xvigay-theme", next); } catch (e) {}
    }
  }

  applyTheme(currentTheme(), false);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const root = document.documentElement;
      root.classList.add("theme-anim");
      applyTheme(currentTheme() === "light" ? "dark" : "light", true);
      window.setTimeout(() => root.classList.remove("theme-anim"), 500);
    });
  }
})();
