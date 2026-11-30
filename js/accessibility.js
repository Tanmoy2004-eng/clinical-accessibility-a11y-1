(() => {
  "use strict";

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  function activateTab(tab, moveFocus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  const auditButton = document.getElementById("run-audit");
  if (!auditButton) return;

  auditButton.addEventListener("click", () => {
    const results = [];
    const add = (label, passed, detail) => results.push({ label, passed, detail });

    add("Main landmark", Boolean(document.querySelector("main")), "A main landmark is present.");
    add("Page heading", Boolean(document.querySelector("h1")), "A primary page heading is present.");
    add("Skip link", Boolean(document.querySelector('a.skip-link[href="#main-content"]')), "A skip link targets the main content.");
    add("Form label", Boolean(document.querySelector('label[for="clinical-text"]')), "The text field has a visible associated label.");
    add("Textarea description", Boolean(document.getElementById("clinical-text")?.getAttribute("aria-describedby")), "The text field references help and error text.");
    add("Tab semantics", tabs.length === 3 && tabs.every(t => t.getAttribute("aria-controls") && document.getElementById(t.getAttribute("aria-controls"))), "Three language tabs are connected to tab panels.");
    add("Live status", Boolean(document.querySelector('[aria-live="polite"][role="status"]')), "A polite live region is available for status announcements.");
    add("Image alternatives", Array.from(document.images).every(img => img.hasAttribute("alt")), "All images have alt attributes (or the page has no images).");
    add("Document language", Boolean(document.documentElement.getAttribute("lang")), "The document declares its language.");

    const list = document.getElementById("audit-results");
    list.replaceChildren();
    results.forEach(({ label, passed, detail }) => {
      const li = document.createElement("li");
      li.className = passed ? "pass" : "warn";
      li.textContent = `${passed ? "PASS" : "CHECK"} — ${label}: ${detail}`;
      list.appendChild(li);
    });
    const passed = results.filter(r => r.passed).length;
    document.getElementById("audit-count").textContent = `${passed}/${results.length} checks passed`;
    document.getElementById("app-announcement").textContent = `Accessibility check complete. ${passed} of ${results.length} checks passed.`;
  });
})();
