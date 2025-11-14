chrome.devtools.panels.elements.onSelectionChanged.addListener(() => {
  chrome.devtools.inspectedWindow.eval(
    "(" + inspectElement.toString() + ")()",
    (result) => {
      document.getElementById("details").textContent = result;
    }
  );
});

function inspectElement() {
  const el = $0; // Chrome DevTools selected element
  if (!el) return "No element selected.";

  const attrs = {};
  for (const a of el.attributes) {
    attrs[a.name] = a.value;
  }

  return JSON.stringify(
    {
      tag: el.tagName,
      id: el.id,
      class: [...el.classList],
      attributes: attrs,
      text: el.innerText?.trim(),
    },
    null,
    2
  );
}
