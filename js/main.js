const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const desktop = window.matchMedia("(min-width: 48rem)");

function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  nav.hidden = !open;
}

// Above the breakpoint the links are always visible, so drop the `hidden`
// attribute outright rather than leaving it on and overriding it in CSS —
// screen readers follow the attribute, not just the computed display.
function syncToBreakpoint() {
  if (desktop.matches) {
    nav.hidden = false;
    toggle.setAttribute("aria-expanded", "false");
  } else {
    setOpen(false);
  }
}

toggle.addEventListener("click", () => {
  setOpen(toggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    toggle.focus();
  }
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a") && !desktop.matches) setOpen(false);
});

desktop.addEventListener("change", syncToBreakpoint);
syncToBreakpoint();
