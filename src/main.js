import "./style.css";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-text");
const themeMeta = document.querySelector('meta[name="theme-color"]');

let initialTheme = "daylight";
try {
  initialTheme = localStorage.getItem("bytecarve-theme") || "daylight";
} catch {
  // Keep the default theme when browser storage is unavailable.
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const midnight = theme === "midnight";
  themeButton?.setAttribute("aria-pressed", String(midnight));
  themeButton?.setAttribute("aria-label", midnight ? "Switch to daylight theme" : "Switch to midnight theme");
  if (themeText) themeText.textContent = midnight ? "Daylight" : "Midnight";
  if (themeMeta) themeMeta.content = midnight ? "#111a21" : "#edf2f5";
}

setTheme(initialTheme === "midnight" ? "midnight" : "daylight");
themeButton?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "daylight" ? "midnight" : "daylight";
  setTheme(nextTheme);
  try {
    localStorage.setItem("bytecarve-theme", nextTheme);
  } catch {
    // Theme selection still applies until this page is closed.
  }
});

const toast = document.querySelector(".toast");
let toastTimer;
document.querySelector(".copy-discord")?.addEventListener("click", async (event) => {
  const handle = event.currentTarget.dataset.copy;
  try {
    await navigator.clipboard.writeText(handle);
    if (toast) toast.textContent = `Discord username copied: ${handle}`;
  } catch {
    if (toast) toast.textContent = `Discord: ${handle}`;
  }
  toast?.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast?.classList.remove("show"), 2300);
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
}
