console.log("Locator generator script loaded (placeholder)");
function getXPath(el) {
  if (el.id) return `//*[@id="${el.id}"]`;
  if (el === document.body) return "/html/body";
  let ix = 0;
  const siblings = el.parentNode.childNodes;
  for (let i = 0; i < siblings.length; i++) {
    const sib = siblings[i];
    if (sib === el)
      return (
        getXPath(el.parentNode) + "/" + el.tagName.toLowerCase() + `[${ix + 1}]`
      );
    if (sib.nodeType === 1 && sib.tagName === el.tagName) ix++;
  }
}

function getCssSelector(el) {
  if (el.id) return `#${el.id}`;
  if (el === document.body) return "body";
  const path = [];
  while (el.parentElement) {
    let selector = el.tagName.toLowerCase();
    if (el.className) selector += "." + [...el.classList].join(".");
    const siblings = [...el.parentElement.children].filter(
      (e) => e.tagName === el.tagName
    );
    if (siblings.length > 1)
      selector += `:nth-of-type(${siblings.indexOf(el) + 1})`;
    path.unshift(selector);
    el = el.parentElement;
  }
  return path.join(" > ");
}

function getAttributeBasedLocators(el, attrName) {
  const attrValue = el.getAttribute(attrName);
  if (!attrValue) return {};

  const xpath = `//*[@${attrName}='${attrValue}']`;
  const css = `[${attrName}='${attrValue}']`;

  return {
    xpath,
    css,
    cypress: `cy.get('${css}')`,
    selenium: `driver.findElement(By.css('${css}'))`,
    playwright: `page.locator('${css}')`,
    katalon: `TestObject('${css}')`,
  };
}
