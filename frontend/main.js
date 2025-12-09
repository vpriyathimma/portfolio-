// Scroll progress bar (all pages)
const progressBar = document.getElementById("scroll-progress");

if (progressBar) {
  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + "%";
  };

  window.addEventListener("scroll", updateProgress);
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

// Skill filters (skills.html)
const filterButtons = document.querySelectorAll("[data-skill-filter]");
const skillCards = document.querySelectorAll("[data-skill-tags]");

if (filterButtons.length && skillCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");

      // active button styling
      filterButtons.forEach((b) => b.classList.remove("skill-filter-active"));
      btn.classList.add("skill-filter-active");

      skillCards.forEach((card) => {
        const tags = card.getAttribute("data-skill-tags").split(",");
        const trimmed = tags.map((t) => t.trim().toLowerCase());

        const show = filter === "all" || trimmed.includes(filter.toLowerCase());

        if (show) {
          card.classList.remove("opacity-0", "scale-95", "pointer-events-none");
        } else {
          card.classList.add("opacity-0", "scale-95", "pointer-events-none");
        }
      });
    });
  });
}
