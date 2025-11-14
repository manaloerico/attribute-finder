// Expose functions globally
window.highlightElements = function (attributeName) {
  if (!attributeName) return;

  // Clear previous highlights
  window.clearHighlights();

  // Highlight elements
  document.querySelectorAll(`[${attributeName}]`).forEach((el) => {
    el.style.outline = "1px solid #2962FF";
    el.classList.add("af-highlight");

    // Tooltip on hover
    const tooltip = document.createElement("span");
    tooltip.className = "af-tooltip";
    tooltip.textContent = el.getAttribute(attributeName);
    tooltip.style.position = "absolute";
    tooltip.style.background = "#2962FF";
    tooltip.style.color = "#fff";
    tooltip.style.fontSize = "12px";
    tooltip.style.padding = "2px 4px";
    tooltip.style.borderRadius = "4px";
    tooltip.style.zIndex = 9999;
    tooltip.style.pointerEvents = "none";
    tooltip.style.visibility = "hidden";
    document.body.appendChild(tooltip);

    el.addEventListener("mouseenter", () => {
      const rect = el.getBoundingClientRect();
      tooltip.style.top = `${
        window.scrollY + rect.top - tooltip.offsetHeight - 2
      }px`;
      tooltip.style.left = `${window.scrollX + rect.left}px`;
      tooltip.style.visibility = "visible";
    });

    el.addEventListener("mouseleave", () => {
      tooltip.style.visibility = "hidden";
    });
  });
};

window.clearHighlights = function () {
  document.querySelectorAll(".af-highlight").forEach((el) => {
    el.style.outline = "";
    el.classList.remove("af-highlight");
  });
  document.querySelectorAll(".af-tooltip").forEach((t) => t.remove());
};
