const chaiCss = {
  "chai-p-2": "padding:10px",
  "chai-bg-red": "background-color:red",
  "chai-bg-green": "background-color:green",
  "chai-bg-blue": "background-color:blue",
  "chai-text-white": "color:white",
  "chai-text-center": "text-align:center",
  "chai-border": "border:1px solid black",
  "chai-border-radius": "border-radius:5px",
  "chai-m-2": "margin:10px",
  "chai-font-size-20": "font-size:20px",
  "chai-font-weight-bold": "font-weight:bold",
  "chai-display-block": "display:block",
  "chai-display-inline-block": "display:inline-block",
  "chai-width-100": "width:100px",
  "chai-height-100": "height:100px",
};

const processed = new WeakSet();

function applyChaiCss(el) {
  if (processed.has(el)) return;

  const classList = el.classList;
  if (!classList || classList.length === 0) return;

  let styles = [];

  for (const className of classList) {
    const rule = chaiCss[className];
    if (rule) styles.push(rule);
  }

  if (styles.length > 0) {
    el.style.cssText += ";" + styles.join(";");
  }

  processed.add(el);
}

document.querySelectorAll("[class]").forEach(applyChaiCss);

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType !== 1) continue;

      applyChaiCss(node);

      node.querySelectorAll("*").forEach(applyChaiCss);
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
