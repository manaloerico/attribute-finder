// floatingPanel.js
// At the top of floatingPanel.js
if (document.getElementById("af-floating-panel")) {
  document.getElementById("af-floating-panel").remove();
  // return; // panel removed, toggle off
}

(function () {
  // Avoid injecting twice
  if (document.getElementById("af-floating-panel")) return;

  const panel = document.createElement("div");
  panel.id = "af-floating-panel";
  panel.style.position = "fixed";
  panel.style.top = "50px";
  panel.style.right = "20px";
  panel.style.width = "300px";
  panel.style.height = "400px";
  panel.style.background = "#fff";
  panel.style.border = "1px solid #ccc";
  panel.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
  panel.style.zIndex = 99999;
  panel.style.padding = "10px";
  panel.style.overflow = "auto";
  panel.style.fontFamily = "Arial, sans-serif";
  panel.style.borderRadius = "6px";

  panel.innerHTML = `
    <h3>Attribute Finder Panel</h3>
    <input id="af-attr-input" placeholder="Enter attribute" style="width: 100%; padding: 5px; margin-bottom: 5px;">
    <button id="af-highlight-btn" style="width: 100%; margin-bottom: 5px;">Highlight</button>
    <button id="af-clear-btn" style="width: 100%; margin-bottom: 5px;">Clear Highlights</button>
    <button id="af-close-btn" style="width: 100%; margin-top: 5px;">Close Panel</button>

     <div id="af-locators">
    <h4>Selected Element Locators</h4>
    <pre  class="af-locator" id="af-xpath"></pre>
    <pre  class="af-locator" id="af-css"></pre>
    <pre  class="af-locator" id="af-cypress"></pre>
    <pre  class="af-locator" id="af-selenium"></pre>
    <pre  class="af-locator" id="af-playwright"></pre>
    <pre  class="af-locator" id="af-katalon"></pre>
  </div>
  `;

  document.body.appendChild(panel);

  // Panel buttons
  const highlightBtn = panel.querySelector("#af-highlight-btn");
  const clearBtn = panel.querySelector("#af-clear-btn");
  const closeBtn = panel.querySelector("#af-close-btn");
  const input = panel.querySelector("#af-attr-input");
  const infoBox = panel.querySelector("#af-info");

  highlightBtn.addEventListener("click", () => {
    const attr = input.value.trim();
    if (!attr) return;
    highlightElements(attr); // call highlighter.js function
  });

  clearBtn.addEventListener("click", () => {
    clearHighlights();
  });

  closeBtn.addEventListener("click", () => {
    panel.remove();
  });

  // Click elements to show info
  document.addEventListener(
    "click",
    function onClick(e) {
      if (!e.target.closest("#af-floating-panel")) {
        e.preventDefault();
        e.stopPropagation();
        // const el = e.target;
        const attrName = input.value.trim();
        const el = e.target.closest(`[${attrName}]`);
        if (!el) {
          alert(`No element found with attribute '${attrName}'`);
          return;
        }

        const locators = getAttributeBasedLocators(el, attrName);
        // Compute locators
        // document.getElementById("af-xpath").textContent = getXPath(el);
        // document.getElementById("af-css").textContent = getCssSelector(el);
        // document.getElementById(
        //   "af-cypress"
        // ).textContent = `cy.get('${getCssSelector(el)}')`;
        // document.getElementById(
        //   "af-selenium"
        // ).textContent = `driver.findElement(By.css('${getCssSelector(el)}'))`;
        // document.getElementById(
        //   "af-playwright"
        // ).textContent = `page.locator('${getCssSelector(el)}')`;
        // document.getElementById(
        //   "af-katalon"
        // ).textContent = `TestObject('${getCssSelector(el)}')`;

        document.getElementById("af-xpath").textContent = locators.xpath;
        document.getElementById("af-css").textContent = locators.css;
        document.getElementById("af-cypress").textContent = locators.cypress;
        document.getElementById("af-selenium").textContent = locators.selenium;
        document.getElementById("af-playwright").textContent =
          locators.playwright;
        document.getElementById("af-katalon").textContent = locators.katalon;
      }
    },
    true
  );

  function setupLocatorCopy(locatorEl) {
    locatorEl.style.cursor = "pointer";

    // Tooltip
    const tooltip = document.createElement("span");
    tooltip.textContent = "Click to copy";
    tooltip.style.position = "absolute";
    tooltip.style.background = "#333";
    tooltip.style.color = "#fff";
    tooltip.style.padding = "2px 6px";
    tooltip.style.fontSize = "12px";
    tooltip.style.borderRadius = "4px";
    tooltip.style.display = "none";
    tooltip.style.zIndex = "10000000";
    document.body.appendChild(tooltip);

    locatorEl.addEventListener("mouseenter", (e) => {
      tooltip.style.display = "block";
      tooltip.style.left = e.pageX + 10 + "px";
      tooltip.style.top = e.pageY + 10 + "px";
    });

    locatorEl.addEventListener("mousemove", (e) => {
      tooltip.style.left = e.pageX + 10 + "px";
      tooltip.style.top = e.pageY + 10 + "px";
    });

    locatorEl.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });

    locatorEl.addEventListener("click", () => {
      navigator.clipboard.writeText(locatorEl.textContent).then(() => {
        tooltip.textContent = "Copied!";
        setTimeout(() => (tooltip.textContent = "Click to copy"), 1000);
      });
    });
  }

  [
    "af-xpath",
    "af-css",
    "af-cypress",
    "af-selenium",
    "af-playwright",
    "af-katalon",
  ].forEach((id) => setupLocatorCopy(document.getElementById(id)));
})();
