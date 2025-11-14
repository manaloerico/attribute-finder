const highlightBtn = document.getElementById("highlightBtn");
const clearBtn = document.getElementById("clearBtn");
const attrInput = document.getElementById("attrInput");

highlightBtn.addEventListener("click", () => {
  const attr = attrInput.value.trim();
  if (!attr) return;
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "highlight",
      attribute: attr,
    });
  });
});

clearBtn.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "clearHighlights" });
  });
});
