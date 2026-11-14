(() => {
  "use strict";
  // Quarto 1.9 initializes pagination even when a short listing omits its container.
  document.querySelectorAll(".quarto-listing").forEach(listing => {
    const filter = listing.querySelector("input.search");
    if (filter && !filter.hasAttribute("aria-label")) filter.setAttribute("aria-label", "Filter notes by title or excerpt");
    if (!listing.querySelector(".pagination")) {
      const pagination = document.createElement("ul");
      pagination.className = "pagination";
      pagination.hidden = true;
      listing.append(pagination);
    }
  });
  // Give long article titles the full width, including on phones.
  const codeButton = document.querySelector("#quarto-code-tools-menu");
  const codeMenu = codeButton?.nextElementSibling;
  const header = document.querySelector("#title-block-header");
  if (codeButton && codeMenu?.matches(".dropdown-menu") && header) {
    const controls = document.createElement("div");
    controls.className = "post-code-controls dropdown d-flex justify-content-end mt-3";
    codeMenu.removeAttribute("aria-labelelledby");
    codeMenu.setAttribute("aria-labelledby", codeButton.id);
    controls.append(codeButton, codeMenu);
    header.append(controls);
  }
  // Quarto 1.9's copy wrapper sits between details and sourceCode; support both structures.
  const toggleCode = (show) => {
    document.querySelectorAll("main details.code-fold").forEach(block => { block.open = show; });
    document.querySelectorAll("main .cell > .code-copy-outer-scaffold, main .cell > .sourceCode").forEach(block => {
      block.classList.toggle("d-none", !show);
    });
  };
  document.querySelector("#quarto-show-all-code")?.addEventListener("click", () => toggleCode(true));
  document.querySelector("#quarto-hide-all-code")?.addEventListener("click", () => toggleCode(false));
  // Native margin contents collapse on small screens. Offer the same links in-flow.
  const toc = document.querySelector("#TOC");
  const articleHeader = document.querySelector("#title-block-header");
  if (toc?.querySelector("ul") && articleHeader) {
    const details = document.createElement("details");
    details.className = "mobile-contents";
    const summary = document.createElement("summary");
    summary.textContent = "On this page";
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Article contents");
    const list = toc.querySelector("ul").cloneNode(true);
    list.removeAttribute("id");
    list.querySelectorAll("[id]").forEach(item => item.removeAttribute("id"));
    list.querySelectorAll("a").forEach(link => {
      link.removeAttribute("data-scroll-target");
      link.addEventListener("click", () => { details.open = false; });
    });
    nav.append(list);
    details.append(summary, nav);
    articleHeader.insertAdjacentElement("afterend", details);
  }
})();
