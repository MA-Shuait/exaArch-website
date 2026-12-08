/* ExaArch — app slider */
(function () {
  /* Slider */
  var tr = document.getElementById("sTrack"),
    sl = [].slice.call(tr.children),
    dots = document.getElementById("sDots"),
    prev = document.getElementById("sPrev"),
    next = document.getElementById("sNext"),
    cur = 0;
  sl.forEach(function (_, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "الصورة " + (i + 1));
    b.onclick = function () {
      go(i);
    };
    dots.appendChild(b);
  });
  function go(i) {
    i = Math.max(0, Math.min(sl.length - 1, i));
    sl[i].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }
  function upd() {
    var c = tr.getBoundingClientRect(),
      mid = c.left + c.width / 2,
      best = 0,
      d = 1e9;
    sl.forEach(function (el, i) {
      var r = el.getBoundingClientRect(),
        x = Math.abs(r.left + r.width / 2 - mid);
      if (x < d) {
        d = x;
        best = i;
      }
    });
    cur = best;
    [].forEach.call(dots.children, function (b, i) {
      b.classList.toggle("on", i === cur);
    });
    prev.disabled = cur === 0;
    next.disabled = cur === sl.length - 1;
  }
  prev.onclick = function () {
    go(cur - 1);
  };
  next.onclick = function () {
    go(cur + 1);
  };
  tr.addEventListener(
    "scroll",
    function () {
      requestAnimationFrame(upd);
    },
    { passive: true },
  );
  upd();
})();
