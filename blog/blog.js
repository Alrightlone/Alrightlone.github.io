/* The complete index and the language links also work without JavaScript. */
(function () {
  "use strict";

  var tools = document.querySelector(".tools");
  var posts = document.querySelectorAll("[data-topic]");
  var stories = document.querySelector(".stories");
  var filters = tools.querySelectorAll("[data-filter]");
  var viewControls = tools.querySelector(".views");
  var views = viewControls.querySelectorAll("[data-view]");
  var archive = document.querySelector(".archive");
  var language = document.querySelector(".languages a");
  var gamesButton = tools.querySelector('[data-filter="games"]');

  function select(buttons, selected) {
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button === selected));
    });
  }

  function filterBy(button) {
    var topic = button.dataset.filter;
    var gamesOnly = topic === "games";
    select(filters, button);
    stories.hidden = gamesOnly;
    archive.hidden = gamesOnly;
    viewControls.hidden = gamesOnly;
    language.hash = gamesOnly ? "games" : "";
    posts.forEach(function (post) {
      post.hidden = topic !== "all" && topic !== post.dataset.topic;
    });
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      filterBy(button);
      if (button === gamesButton || location.hash === "#games") {
        var url = new URL(location.href);
        url.hash = button === gamesButton ? "games" : "";
        history.replaceState(null, "", url);
      }
    });
  });
  function showLinkedGames() {
    if (location.hash === "#games") filterBy(gamesButton);
  }
  showLinkedGames();
  window.addEventListener("hashchange", showLinkedGames);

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
