export const THEME_SCRIPT = `try {
  var root = document.documentElement;
  if (location.pathname.startsWith("/frame/") && parent !== window && parent.location.origin === location.origin) {
    for (var key of ["theme", "accent"]) {
      var value = parent.document.documentElement.dataset[key];
      if (value) root.dataset[key] = value;
      else delete root.dataset[key];
    }
  } else {
    var theme = localStorage.getItem("uiora-theme");
    var dark = theme === "dark" || theme === "light" ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "dark" : "light";
    var accent = localStorage.getItem("uiora-accent");
    if (accent) root.dataset.accent = accent;
  }
} catch {}`;
