// app.js turns the list in entries.js into the page.
// You usually don't need to touch this file. To add things, edit entries.js.

(function () {
  var container = document.getElementById("entries");
  var links = document.querySelectorAll(".filters a");
  var entries = window.ENTRIES || [];

  // Makes an HTML element with optional class and text.
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderEntry(item) {
    var card = el("article", "entry entry-" + item.kind);
    card.appendChild(el("div", "entry-kind", item.kind));

    if (item.kind === "art") {
      if (item.image) {
        var img = el("img", "entry-image");
        img.src = item.image;
        img.alt = item.title + (item.by ? " by " + item.by : "");
        img.loading = "lazy";
        card.appendChild(img);
      } else if (item.color) {
        var swatch = el("div", "entry-swatch");
        swatch.style.background = item.color;
        card.appendChild(swatch);
      }
    }

    if (item.kind === "writing" && item.quote) {
      card.appendChild(el("blockquote", "entry-quote", "“" + item.quote + "”"));
    }

    card.appendChild(el("h2", "entry-title", item.title));
    if (item.by) card.appendChild(el("p", "entry-by", item.by + (item.year ? ", " + item.year : "")));
    if (item.note) card.appendChild(el("p", "entry-note", item.note));

    if (item.link) {
      var a = el("a", "entry-link", item.kind === "music" ? "Listen" : "More");
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener";
      card.appendChild(a);
    }
    return card;
  }

  function render() {
    var filter = (location.hash || "#all").slice(1) || "all";
    container.innerHTML = "";

    links.forEach(function (link) {
      link.classList.toggle("active", link.dataset.filter === filter);
    });

    var shown = entries.filter(function (item) {
      return filter === "all" || item.kind === filter;
    });

    if (shown.length === 0) {
      container.appendChild(el("p", "empty", "Nothing here yet."));
      return;
    }
    shown.forEach(function (item) { container.appendChild(renderEntry(item)); });
  }

  window.addEventListener("hashchange", render);
  render();
})();
