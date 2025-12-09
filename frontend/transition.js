// Fade in on load
document.body.classList.add("page-enter");

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-enter-active");
});

// Fade when leaving page
function navigateWithTransition(url) {
  document.body.classList.add("page-exit");
  setTimeout(() => {
    window.location.href = url;
  }, 350);
}

// Intercept navigation clicks
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href");
  if (!href || href.startsWith("http") || href.startsWith("mailto")) return;

  e.preventDefault();
  navigateWithTransition(href);
});
