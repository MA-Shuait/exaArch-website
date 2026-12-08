/* ExaArch — themes && menu*/
(function () {
  var root = document.documentElement;
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t
      ? t === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  document.getElementById("theme").addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("exaarch-theme", next);
    } catch (e) {}
  });

  var menu = document.getElementById("menu"),
    links = document.getElementById("links");
  menu.addEventListener("click", function () {
    var o = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", o);
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  /* Reveal on scroll */
  var items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* Download counter: starts at a placeholder value and counts up when reached */
  var cn = document.getElementById("dl-count");
  function fmt(n) {
    return "+" + Math.round(n).toLocaleString("en-US");
  }
  function runCount() {
    var a = +cn.dataset.start,
      b = +cn.dataset.target;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cn.textContent = fmt(b);
      return;
    }
    var t0 = performance.now(),
      dur = 2200;
    (function f(t) {
      var p = Math.min(1, (t - t0) / dur),
        e = 1 - Math.pow(1 - p, 3);
      cn.textContent = fmt(a + (b - a) * e);
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(
      function (es) {
        if (es[0].isIntersecting) {
          runCount();
          co.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    co.observe(cn);
  } else {
    cn.textContent = fmt(+cn.dataset.target);
  }

  /* Active nav link */
  var navA = document.querySelectorAll(".links a");
  var secs = ["home", "features", "how", "contact"].map(function (id) {
    return document.getElementById(id);
  });
  addEventListener(
    "scroll",
    function () {
      var y = scrollY + 120,
        cur = 0;
      secs.forEach(function (s, i) {
        if (s && s.offsetTop <= y) cur = i;
      });
      navA.forEach(function (a, i) {
        a.classList.toggle("on", i === cur);
      });
    },
    { passive: true },
  );
})();
