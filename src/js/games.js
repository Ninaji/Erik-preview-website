/* games.js — renders the games grid from src/data/games.json */
(function () {
  "use strict";
  var u = window.Portal.utils, el = u.el;

  function gameTile(g) {
    var actions = [ el("a", { class: "btn btn-yellow", href: g.play, text: "Play" }) ];
    // the APK button only appears once the file is hosted (apkReady: true in games.json)
    if (g.apk && g.apkReady) actions.push(el("a", { class: "btn btn-blue", href: g.apk, text: "Download APK" }));

    return el("div", { class: "col" }, [
      el("article", { class: "tile game" }, [
        el("div", { class: "tile-media" }, [ u.img(g.image, g.imageAlt) ]),
        el("div", { class: "tile-body" }, [
          el("h3", { text: g.name }),
          g.blurb ? el("p", { text: g.blurb }) : null,
          el("div", { class: "game-actions" }, actions)
        ])
      ])
    ]);
  }

  function renderGames(boxId, url) {
    var box = document.getElementById(boxId);
    if (!box) return;
    u.fetchJSON(url).then(function (data) {
      box.textContent = "";
      data.games.forEach(function (g) { box.appendChild(gameTile(g)); });
    }).catch(function (e) { u.showError(box, "Could not load games: " + e.message); });
  }

  window.Portal.renderGames = renderGames;
})();
