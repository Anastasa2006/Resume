const toggle = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");
const html = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (
  savedTheme === "dark" ||
  (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  html.setAttribute("data-theme", "dark");
  icon.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  const isDark = html.getAttribute("data-theme") === "dark";
  if (isDark) {
    html.removeAttribute("data-theme");
    icon.textContent = "🌙";
    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-theme", "dark");
    icon.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  }
});
