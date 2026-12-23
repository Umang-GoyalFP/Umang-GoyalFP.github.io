// Dark-mode toggle: follows the system setting until the visitor picks one, then remembers it.
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");
  var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (dark) root.classList.add("dark");
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".toggle");
    if (!btn) return;
    var paint = function () { btn.textContent = root.classList.contains("dark") ? "☀" : "☾"; };
    paint();
    btn.addEventListener("click", function () {
      root.classList.toggle("dark");
      localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
      paint();
    });
  });
})();
