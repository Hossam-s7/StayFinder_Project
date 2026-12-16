// Light / dark theme.
// Loaded in <head>, so the theme is set before the page is drawn (no flash).
// The choice is kept in localStorage. stays.html?theme=dark also works.

(function () {
  const KEY = "stayfinder-theme";
  const fromUrl = new URLSearchParams(location.search).get("theme");

  if (fromUrl === "light" || fromUrl === "dark") {
    localStorage.setItem(KEY, fromUrl);
  }

  document.documentElement.dataset.theme = localStorage.getItem(KEY) || "light";

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".theme-button")) return;

    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(KEY, next);
  });
})();
