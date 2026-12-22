/* Optional enhancements. Without JavaScript the page is fully readable and
   every news entry is shown. */
(function () {
  "use strict";

  /* 1. Highlight the nav link for the section in view. */
  var nav = document.querySelector(".site-nav");
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var pairs = links
    .map(function (link) {
      var section = document.getElementById(link.hash.slice(1));
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  if (pairs.length && "IntersectionObserver" in window) {
    var visible = new Map();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.set(entry.target, entry.intersectionRatio);
          else visible.delete(entry.target);
        });
        var best = null;
        visible.forEach(function (ratio, section) {
          if (!best || section.offsetTop < best.offsetTop) best = section;
        });
        if (best) {
          pairs.forEach(function (pair) {
            if (pair.section === best) pair.link.setAttribute("aria-current", "location");
            else pair.link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    pairs.forEach(function (pair) { observer.observe(pair.section); });
  }

  /* 2. Light / dark theme toggle. Without a stored choice the page follows
     the operating system. */
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    var root = document.documentElement;
    var media = window.matchMedia("(prefers-color-scheme: dark)");

    function currentTheme() {
      var chosen = root.getAttribute("data-theme");
      return chosen === "light" || chosen === "dark" ? chosen : media.matches ? "dark" : "light";
    }

    function labelToggle() {
      var next = currentTheme() === "dark" ? "light" : "dark";
      var label = root.lang === "zh-CN"
        ? (next === "dark" ? "切换到深色模式" : "切换到浅色模式")
        : "Switch to " + next + " theme";
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }

    labelToggle();
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      labelToggle();
    });

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", function () {
        if (!root.getAttribute("data-theme")) labelToggle();
      });
    }
  }

  /* 3. Keep the news list short, with a button for the full archive. */
  var list = document.getElementById("news-items");
  var more = document.querySelector(".news-more");
  if (!list || !more) return;

  var items = Array.prototype.slice.call(list.children);
  var visibleCount = 6;
  if (items.length <= visibleCount) return;

  function setExpanded(expanded) {
    list.classList.toggle("is-collapsed", !expanded);
    more.setAttribute("aria-expanded", String(expanded));
    more.textContent = expanded
      ? "Show fewer news items"
      : "Show all " + items.length + " news items";
  }

  setExpanded(false);
  more.hidden = false;
  more.addEventListener("click", function () {
    setExpanded(list.classList.contains("is-collapsed"));
  });
})();
