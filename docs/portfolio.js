const filters = document.querySelector(".filters");
const projects = document.querySelectorAll(".project");
const status = document.querySelector("#filter-status");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  const filter = selected.dataset.filter;
  let visibleCount = 0;
  for (const project of projects) {
    const visible = filter === "all" || project.dataset.category.split(" ").includes(filter);
    project.hidden = !visible;
    if (visible) visibleCount += 1;
  }

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  status.textContent = `${visibleCount} projects shown.`;
});
