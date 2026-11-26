/* layout.js — one source for the header (top strip + Bootstrap navbar) and the footer.
   Each page only has <header id="site-header"></header> and <footer id="site-footer"></footer>.
   All visible words come from Erik's site (banner line, nav names, copyright line). */
(function () {
  "use strict";
  var el = window.Portal.utils.el;

  var LINKS = [
    { href: "index.html", label: "Home" },
    { href: "games.html", label: "Games" },
    { href: "cards.html", label: "Wildlife Kids Cards" },
    { href: "https://edventureshow.com/programs%2F-reservation", label: "Programs/ Reservation" },
    { href: "https://edventureshow.com/about-us", label: "About us" }
  ];
  var SOCIAL = [
    { href: "https://www.facebook.com/192011810833733", label: "Facebook" },
    { href: "https://www.instagram.com/erikreptileguy", label: "Instagram" },
    { href: "https://www.youtube.com/@speciesadventures-lovenature23", label: "YouTube" }
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  function navItem(l) {
    var current = l.href === here;
    return el("li", { class: "nav-item" }, [
      el("a", { class: "nav-link" + (current ? " active" : ""), href: l.href, "aria-current": current ? "page" : null, text: l.label })
    ]);
  }

  function buildHeader() {
    var strip = el("div", { class: "topstrip", text: "EXPERIENCE THE JOY OF NATURE IN THE WILD AND ON PBS" });
    var nav = el("nav", { class: "navbar navbar-expand-lg site-nav", "aria-label": "Main" }, [
      el("div", { class: "container" }, [
        el("a", { class: "navbar-brand", href: "index.html" }, [
          el("img", { class: "brand-badge", src: "src/images/stickers/erik.png", alt: "Erik's Reptile Edventures", width: "96", height: "100" })
        ]),
        el("button", { class: "navbar-toggler", type: "button", "data-bs-toggle": "collapse", "data-bs-target": "#mainNav",
                       "aria-controls": "mainNav", "aria-expanded": "false", "aria-label": "Menu", text: "Menu" }),
        el("div", { class: "collapse navbar-collapse", id: "mainNav" }, [
          el("ul", { class: "navbar-nav ms-auto" }, LINKS.map(navItem))
        ])
      ])
    ]);
    return [strip, nav];
  }

  function buildFooter() {
    return el("div", { class: "container" }, [
      el("div", { class: "row g-4 align-items-center" }, [
        el("div", { class: "col-12 col-md-3" }, [
          el("a", { href: "index.html" }, [ el("img", { class: "brand-logo", src: "src/images/brand/erik-logo.jpg", alt: "Erik's Reptile Edventures", width: "88", height: "85" }) ])
        ]),
        el("nav", { class: "col-12 col-md-5", "aria-label": "Footer" }, [
          el("ul", { class: "list-inline m-0" }, LINKS.map(function (l) {
            return el("li", { class: "list-inline-item me-3" }, [ el("a", { href: l.href, text: l.label }) ]);
          }))
        ]),
        el("div", { class: "col-12 col-md-4 text-md-end" }, SOCIAL.map(function (s) {
          return el("a", { class: "ms-md-3 me-3 me-md-0", href: s.href, text: s.label });
        }))
      ]),
      el("p", { class: "copyright", text: "Copyright © 2026 Erik's Reptile Edventures - All Rights Reserved." })
    ]);
  }

  var h = document.getElementById("site-header");
  if (h) buildHeader().forEach(function (n) { h.appendChild(n); });
  var f = document.getElementById("site-footer");
  if (f) { f.className = "site-footer"; f.appendChild(buildFooter()); }
})();
