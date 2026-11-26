/* cards.js — Wildlife Kids Cards: a big card on a stage (Pokémon TCG style) with arrows,
   plus a collection of thumbnails ("slots") that choose which card is on the stage.
   A card listed with "repeat": n fills n slots. Cards with front + back flip on click / tap /
   Enter / Space; one-sided cards don't flip. Each thumbnail shows the face the stage opens on. */
(function () {
  "use strict";
  var u = window.Portal.utils, el = u.el;

  var slots = [];     // one entry per thumbnail (repeats expanded)
  var index = 0;      // slot currently on the stage
  var stageCard, stageName, stageMeta, thumbs = [];

  function flipIcon() {
    var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M4 12a8 8 0 0 1 13.7-5.6M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6M4 20v-5h5");
    p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "2.6");
    svg.appendChild(p);
    return svg;
  }

  function buildCardView(c) {
    if (c.front && c.back) {
      // no aria-label: the button's accessible name comes from the two images' alt text (the card transcription)
      var flip = el("button", { class: "flip", type: "button", "aria-pressed": "false" }, [
        el("span", { class: "flip-inner" }, [
          el("span", { class: "flip-face flip-front" }, [ u.img(c.front, c.frontAlt) ]),
          el("span", { class: "flip-face flip-back" }, [ u.img(c.back, c.backAlt) ])
        ]),
        el("span", { class: "flip-badge" }, [ flipIcon() ])
      ]);
      flip.addEventListener("click", function () {
        var on = flip.classList.toggle("is-flipped");
        flip.setAttribute("aria-pressed", on ? "true" : "false");
      });
      return flip;
    }
    var side = c.front ? [c.front, c.frontAlt] : [c.back, c.backAlt];
    return el("div", { class: "flip" }, [ el("div", { class: "flip-inner" }, [ el("div", { class: "flip-face" }, [ u.img(side[0], side[1]) ]) ]) ]);
  }

  function show(i) {
    index = (i + slots.length) % slots.length;
    var c = slots[index];
    stageCard.textContent = "";
    stageCard.appendChild(buildCardView(c));
    stageName.textContent = c.name;
    stageMeta.textContent = c.meta + "  ·  " + (index + 1) + " / " + slots.length;
    thumbs.forEach(function (t, k) { t.setAttribute("aria-pressed", k === index ? "true" : "false"); });
  }

  function buildStage(box) {
    stageCard = el("div", { class: "stage-card" });
    stageName = el("div", { class: "stage-name" });
    stageMeta = el("div", { class: "stage-meta" });
    var prev = el("button", { class: "stage-arrow stage-prev", type: "button", "aria-label": "Previous card" }, [ u.chevron("left") ]);
    var next = el("button", { class: "stage-arrow stage-next", type: "button", "aria-label": "Next card" }, [ u.chevron("right") ]);
    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
    // DOM order = card, previous, next (matches the phone layout); CSS grid areas place the arrows beside the card on wide screens
    box.appendChild(el("div", { class: "stage" }, [
      el("div", { class: "stage-main" }, [ stageCard, el("div", { class: "stage-caption", "aria-live": "polite" }, [ stageName, stageMeta ]) ]),
      prev,
      next
    ]));
  }

  function buildCollection(box) {
    slots.forEach(function (c, k) {
      var t = el("button", { class: "collection-item", type: "button", "aria-pressed": "false", "aria-label": "Show " + c.name + " (" + (k + 1) + ")" }, [
        u.img(c.front || c.back, "")
      ]);
      t.addEventListener("click", function () {
        show(k);
        document.getElementById("stage").scrollIntoView({ behavior: "smooth", block: "center" });
      });
      thumbs.push(t); box.appendChild(t);
    });
  }

  function renderCards(stageId, collectionId, url) {
    var stageBox = document.getElementById(stageId), colBox = document.getElementById(collectionId);
    if (!stageBox || !colBox) return;
    u.fetchJSON(url).then(function (data) {
      data.cards.forEach(function (c) {
        var n = c.repeat && c.repeat > 1 ? c.repeat : 1;
        for (var k = 0; k < n; k++) slots.push(c);
      });
      buildStage(stageBox);
      buildCollection(colBox);
      show(0);
    }).catch(function (e) { u.showError(stageBox, "Could not load cards: " + e.message); });
  }

  window.Portal.renderCards = renderCards;
})();
