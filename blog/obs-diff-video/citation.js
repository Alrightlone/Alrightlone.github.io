// The citation and download work without JavaScript.
(function () {
  "use strict";
  const button = document.querySelector(".copy-bib");
  const code = document.getElementById("bibtex");
  const label = button.querySelector("span");
  const initial = label.textContent;
  let reset;

  button.hidden = false;
  button.addEventListener("click", async function () {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = button.dataset.copied;
    } catch {
      window.getSelection().selectAllChildren(code);
      label.textContent = button.dataset.manual;
    }
    reset = setTimeout(() => { label.textContent = initial; }, 3200);
  });
})();
