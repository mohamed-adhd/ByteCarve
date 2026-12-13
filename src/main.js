import "./style.css";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-text");
const themeMeta = document.querySelector('meta[name="theme-color"]');

let initialTheme = "ultraviolet";
try {
  initialTheme = localStorage.getItem("bytecarve-theme-v2") || "ultraviolet";
} catch {
  // Keep the default theme when browser storage is unavailable.
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const voltage = theme === "voltage";
  themeButton?.setAttribute("aria-pressed", String(voltage));
  themeButton?.setAttribute("aria-label", voltage ? "Switch to ultraviolet theme" : "Switch to voltage theme");
  if (themeText) themeText.textContent = voltage ? "Ultraviolet" : "Voltage mode";
  if (themeMeta) themeMeta.content = voltage ? "#e4f957" : "#211431";
}

setTheme(initialTheme === "voltage" ? "voltage" : "ultraviolet");
themeButton?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "ultraviolet" ? "voltage" : "ultraviolet";
  setTheme(nextTheme);
  try {
    localStorage.setItem("bytecarve-theme-v2", nextTheme);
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
