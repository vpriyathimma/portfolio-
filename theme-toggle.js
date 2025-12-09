// theme-toggle.js

// Apply saved theme immediately
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  if (!btn || !icon) return;

  const moonIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
      fill="none" viewBox="0 0 24 24"
      stroke-width="1.8" stroke="currentColor"
      class="w-5 h-5 text-brandPink">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M21 12.79A9 9 0 0 1 12.21 3 
        7.5 7.5 0 1 0 21 12.79z"/>
    </svg>
  `;

  const sunIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
      fill="none" viewBox="0 0 24 24"
      stroke-width="1.8" stroke="currentColor"
      class="w-5 h-5 text-rose-600 dark:text-brandPink">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M12 3v2m0 14v2m9-9h-2M5 12H3
        m15.364 6.364-1.414-1.414M7.05 7.05
        5.636 5.636m12.728 12.728-1.414-1.414
        M12 8.25a3.75 3.75 0 11-3.75 3.75
        3.75 3.75 0 0 1 3.75-3.75z" />
    </svg>
  `;

  function updateIcon() {
    if (document.documentElement.classList.contains("dark")) {
      icon.innerHTML = moonIcon;
    } else {
      icon.innerHTML = sunIcon;
    }
  }

  updateIcon();

  btn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.documentElement.classList.contains("dark") ? "dark" : "light"
    );
    updateIcon();
  });
});
