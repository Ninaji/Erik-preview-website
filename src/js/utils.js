/* utils.js — small shared helpers. DOM is built with createElement/textContent
   (never innerHTML), so data from the JSON files is always treated as text. */
(function () {
  "use strict";

  function fetchJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + " (" + r.status + ")");
      return r.json();
    });
  }

  // el("div", { class: "x", href: "...", "aria-label": "..." }, [children or text])
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined) return;
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    [].concat(children || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function img(src, alt) {
    return el("img", { src: src, alt: alt || "", loading: "lazy", decoding: "async" });
  }

  // simple chevron icon (SVG, not an emoji)
  function chevron(direction) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", direction === "left" ? "M15 4 L7 12 L15 20" : "M9 4 L17 12 L9 20");
    p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor");
    p.setAttribute("stroke-width", "3.5"); p.setAttribute("stroke-linecap", "square");
    svg.appendChild(p);
    return svg;
  }

  function showError(box, message) {
    box.textContent = "";
    box.appendChild(el("p", { class: "text-center fw-bold", text: message }));
  }

  window.Portal = window.Portal || {};
  window.Portal.utils = { fetchJSON: fetchJSON, el: el, img: img, chevron: chevron, showError: showError };
})();
