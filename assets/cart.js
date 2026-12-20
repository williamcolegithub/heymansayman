/* Merch cart. Catalog comes from data attributes on the size buttons. */
(function () {
  var KEY = "hmsm-cart", MAX_LINES = 10, MAX_QTY = 10, MAX_UNITS = 20;
  var box = document.getElementById("cart");
  if (!box || !window.localStorage) return;
  var buttons = document.querySelectorAll(".shop .buy[data-item]");
  var cat = {}, items = {}, base = "";
  Array.prototype.forEach.call(buttons, function (b) {
    var d = b.dataset;
    cat[d.item + "." + d.size] = { item: d.item, size: d.size, label: d.label, name: d.name, price: +d.price, off: +d.off };
    items[d.item] = items[d.item] || { tee: /tee/.test(d.item) };
    if (!base) base = b.getAttribute("href").split("/api/buy")[0];
  });

  var cart = load();

  function load() {
    var out = [], units = 0, raw;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) { raw = null; }
    if (!Array.isArray(raw)) return out;
    raw.forEach(function (l) {
      if (!l || typeof l.k !== "string" || !cat[l.k] || out.length >= MAX_LINES) return;
      var q = Math.floor(Number(l.q));
      if (!(q >= 1)) return;
      q = Math.min(q, MAX_QTY, MAX_UNITS - units);
      if (q < 1 || out.some(function (o) { return o.k === l.k; })) return;
      units += q; out.push({ k: l.k, q: q });
    });
    return out;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function units() { return cart.reduce(function (n, l) { return n + l.q; }, 0); }
  function money(n) { return "$" + n; }

  // One unit pays full price (a tee if any), every other unit gets its item's discount.
  function price() {
    var full = 0, off = 0, fullOff = 0, hasTee = false;
    cart.forEach(function (l) {
      var c = cat[l.k];
      full += c.price * l.q; off += c.off * l.q;
      if (items[c.item].tee) hasTee = true;
    });
    cart.forEach(function (l) {
      var c = cat[l.k];
      if (items[c.item].tee === hasTee) fullOff = c.off;
    });
    if (!cart.length) return { total: 0, saved: 0 };
    return { total: full - off + fullOff, saved: off - fullOff };
  }

  function add(k) {
    var line = cart.filter(function (l) { return l.k === k; })[0];
    if (units() >= MAX_UNITS) return say("That's 20 things. Check out first.");
    if (line) {
      if (line.q >= MAX_QTY) return say("Ten of one thing is the limit.");
      line.q++;
    } else {
      if (cart.length >= MAX_LINES) return say("Ten different things is the limit.");
      cart.push({ k: k, q: 1 });
    }
    save(); render(true);
  }
  function bump(k, d) {
    cart = cart.filter(function (l) {
      if (l.k !== k) return true;
      if (d > 0 && (l.q >= MAX_QTY || units() >= MAX_UNITS)) return true;
      l.q += d; return l.q > 0;
    });
    save(); render();
  }

  var sum = box.querySelector(".cart-sum"), list = box.querySelector(".cart-list"),
      toggle = box.querySelector(".cart-toggle"), lines = box.querySelector(".cart-lines"),
      saved = box.querySelector(".cart-saved"), total = box.querySelector(".cart-total"),
      gos = box.querySelectorAll(".cart-go"), msg = "";

  function say(t) { msg = t; render(); msg = ""; }

  function href() {
    return base + "/api/checkout?cart=" + cart.map(function (l) {
      var c = cat[l.k]; return encodeURIComponent(c.item) + "." + encodeURIComponent(c.size) + "." + l.q;
    }).join(",");
  }

  function render(added) {
    var n = units(), p = price();
    box.hidden = !n;
    document.body.classList.toggle("has-cart", !!n);
    if (!n) { setOpen(false); return; }
    sum.textContent = msg || (n + (n === 1 ? " thing" : " things") + " \u00b7 " + money(p.total));
    lines.innerHTML = "";
    cart.forEach(function (l) {
      var c = cat[l.k], li = document.createElement("li");
      var nm = document.createElement("span"); nm.className = "cl-name";
      nm.textContent = c.name + " \u00b7 " + c.label;
      var q = document.createElement("span"); q.className = "cl-qty";
      var minus = btn("\u2212", "One less " + c.name + " " + c.label, function () { bump(l.k, -1); });
      var plus = btn("+", "One more " + c.name + " " + c.label, function () { bump(l.k, 1); });
      var num = document.createElement("b"); num.textContent = l.q;
      q.appendChild(minus); q.appendChild(num); q.appendChild(plus);
      var pr = document.createElement("span"); pr.className = "cl-price";
      pr.textContent = money(c.price * l.q);
      li.appendChild(nm); li.appendChild(q); li.appendChild(pr);
      lines.appendChild(li);
    });
    saved.hidden = !p.saved;
    saved.textContent = "You saved " + money(p.saved) + " shipping it together";
    total.textContent = "Total " + money(p.total);
    Array.prototype.forEach.call(gos, function (a) { a.href = href(); });
    if (added) { box.classList.remove("bump"); void box.offsetWidth; box.classList.add("bump"); }
  }
  function btn(t, label, fn) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = t; b.setAttribute("aria-label", label);
    b.addEventListener("click", fn); return b;
  }
  function setOpen(o) {
    toggle.setAttribute("aria-expanded", o ? "true" : "false");
    list.hidden = !o; box.classList.toggle("open", o);
  }

  toggle.addEventListener("click", function () { setOpen(list.hidden); });
  box.querySelector(".cart-empty").addEventListener("click", function () { cart = []; save(); render(); });
  Array.prototype.forEach.call(buttons, function (b) {
    b.setAttribute("role", "button");
    b.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); add(b.dataset.item + "." + b.dataset.size);
    });
    b.addEventListener("keydown", function (e) { if (e.key === " ") { e.preventDefault(); b.click(); } });
  });
  window.addEventListener("storage", function (e) { if (e.key === KEY) { cart = load(); render(); } });
  render();
})();
