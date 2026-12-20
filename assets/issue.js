(function () {
  var book = document.getElementById("book");
  if (!book) return;
  var wide = window.matchMedia("(min-width: 56rem)");
  var pages = [], at = 0, leaves = [];
  var count = document.getElementById("book-count");

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function face(p, n) {
    var f = el("div", "pg pg-" + (p ? p.type : "blank"));
    if (!p) return f;
    if (p.img) {
      var im = el("img");
      im.src = p.img; im.alt = p.alt || ""; im.draggable = false;
      if (p.fit === "contain") f.className += " fit";
      f.appendChild(im);
    }
    if (p.type === "cover") {
      var h = el("h1");
      h.appendChild(document.createTextNode("Hey man,"));
      h.appendChild(el("br"));
      h.appendChild(el("span", "", "say man."));
      f.appendChild(h);
      f.appendChild(el("p", "note", p.note));
    }
    if (p.type === "text") {
      f.appendChild(el("p", "big", p.big));
      if (p.small) f.appendChild(el("p", "small", p.small));
    }
    if (p.cap) f.appendChild(el("p", "cap", p.cap));
    if (p.type === "links") {
      p.links.forEach(function (l) {
        var a = el("a", "", l[0]); a.href = l[1]; f.appendChild(a);
      });
    }
    if (p.type === "back") {
      var b = el("p", "big");
      b.appendChild(document.createTextNode("Hey man, "));
      b.appendChild(el("span", "", "say man."));
      f.appendChild(b);
      f.appendChild(el("p", "small", p.note));
    }
    if (n > 1 && p.type === "photo") f.appendChild(el("i", "num", String(n)));
    return f;
  }

  function build() {
    var per = wide.matches ? 2 : 1;
    var first = at * (leaves.length && leaves.per ? leaves.per : per);
    book.innerHTML = "";
    leaves = []; leaves.per = per;
    for (var i = 0; i < pages.length; i += per) {
      var leaf = el("div", "leaf");
      var front = face(pages[i], i + 1); front.className += " front";
      leaf.appendChild(front);
      if (per === 2) {
        var back = face(pages[i + 1], i + 2); back.className += " back";
        leaf.appendChild(back);
      }
      book.appendChild(leaf);
      leaves.push(leaf);
    }
    at = Math.min(Math.round(first / per), max());
    paint(true);
  }

  function max() { return leaves.per === 2 ? leaves.length : leaves.length - 1; }

  function paint(still) {
    leaves.forEach(function (leaf, i) {
      var flipped = i < at;
      leaf.style.transition = still ? "none" : "";
      leaf.classList.toggle("flipped", flipped);
      leaf.style.zIndex = flipped ? i + 1 : leaves.length - i;
    });
    book.classList.toggle("closed-front", at === 0);
    book.classList.toggle("closed-back", leaves.per === 2 && at === leaves.length);
    var per = leaves.per, n = pages.length;
    var a = per === 2 ? Math.max(1, at * 2) : at + 1;
    var b = per === 2 ? Math.min(n, at * 2 + 1) : a;
    if (count) count.textContent = (a === b ? a : a + "–" + b) + " / " + n;
  }

  function go(d) {
    var to = Math.max(0, Math.min(max(), at + d));
    if (to === at) return;
    var moving = leaves[d > 0 ? at : to];
    at = to;
    paint(false);
    if (moving) moving.style.zIndex = leaves.length + 2;
  }

  book.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var r = book.getBoundingClientRect();
    go(e.clientX - r.left > r.width / 2 ? 1 : -1);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });
  var x0 = null;
  book.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  book.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { go(dx < 0 ? 1 : -1); e.preventDefault(); }
  });
  var prev = document.getElementById("book-prev"), next = document.getElementById("book-next");
  if (prev) prev.addEventListener("click", function () { go(-1); });
  if (next) next.addEventListener("click", function () { go(1); });
  wide.addEventListener("change", build);

  fetch(book.getAttribute("data-issue")).then(function (r) { return r.json(); }).then(function (d) {
    pages = d.pages; build();
  });
})();
