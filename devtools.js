chrome.devtools.panels.create(
  "Attribute Finder",
  "icon.svg",
  "devtools.html", // could also be devtools.html itself
  function (panel) {
    console.log("DevTools panel created");
  }
);

// Listen for user actions inside the panel
document.getElementById("highlightBtn").addEventListener("click", () => {
  const attr = document.getElementById("attrInput").value.trim();
  if (!attr) return;

  // Evaluate highlightElements in the inspected page
  chrome.devtools.inspectedWindow.eval(`window.highlightElements("${attr}")`);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  chrome.devtools.inspectedWindow.eval(`window.clearHighlights()`);
});
