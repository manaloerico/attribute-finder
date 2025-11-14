chrome.runtime.onInstalled.addListener(() => {
  console.log("Attribute Finder installed.");
});

// chrome.action.onClicked.addListener((tab) => {
//   chrome.tabs.sendMessage(tab.id, { action: "togglePanel" });
// });

chrome.action.onClicked.addListener((tab) => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["floatingPanel.js"],
  });
});
