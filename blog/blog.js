/* The complete index and the language links also work without JavaScript. */
(function () {
  "use strict";

  var tools = document.querySelector(".tools");
  var posts = document.querySelectorAll("[data-topic]");
  var stories = document.querySelector(".stories");
  var filters = tools.querySelectorAll("[data-filter]");
  var views = tools.querySelectorAll("[data-view]");

  function select(buttons, selected) {
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button === selected));
    });
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      select(filters, button);
      var topic = button.dataset.filter;
      posts.forEach(function (post) {
        post.hidden = topic !== "all" && topic !== post.dataset.topic;
      });
    });
  });

  function setView(view) {
    stories.classList.toggle("grid", view === "grid");
    select(views, tools.querySelector('[data-view="' + view + '"]'));
  }
  views.forEach(function (button) {
    button.addEventListener("click", function () {
      setView(button.dataset.view);
      try { localStorage.setItem("blog-view", button.dataset.view); } catch (e) {}
    });
  });
  try {
    if (localStorage.getItem("blog-view") === "grid") setView("grid");
  } catch (e) {}
  tools.hidden = false;
})();
