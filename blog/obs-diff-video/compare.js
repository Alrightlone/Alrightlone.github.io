// Each source figure is one contact sheet. All three windows move together.
(function () {
  "use strict";

  document.querySelectorAll(".comparison").forEach(function (figure) {
    const player = figure.querySelector(".viewer");
    const slider = player.querySelector(".timeline input");
    const marks = player.querySelectorAll(".marks span");
    const button = player.querySelector(".play");
    const images = Array.from(player.querySelectorAll(".window img"));
    const scene = player.querySelector("select");
    const end = Number(slider.max);
    let timer = null;
    let firstPlay = true;

    function show(second) {
      slider.value = second;
      player.style.setProperty("--second", second);
      slider.setAttribute("aria-valuetext", marks[second].textContent);
      marks.forEach(function (mark, i) {
        mark.classList.toggle("passed", i <= second);
        mark.classList.toggle("current", i === second);
      });
    }

    function stop() {
      clearInterval(timer);
      timer = null;
      button.classList.remove("playing");
      button.setAttribute("aria-label", button.dataset.start);
    }

    button.addEventListener("click", function () {
      if (timer !== null) {
        stop();
        return;
      }
      // Start playback with the first of the six sampled frames.
      if (firstPlay || slider.valueAsNumber === end) show(0);
      firstPlay = false;
      button.classList.add("playing");
      button.setAttribute("aria-label", button.dataset.stop);
      timer = setInterval(function () {
        show(slider.valueAsNumber + 1);
        if (slider.valueAsNumber === end) stop();
      }, 1000);
    });
    slider.addEventListener("pointerdown", stop);
    slider.addEventListener("input", function () {
      stop();
      firstPlay = false;
      show(slider.valueAsNumber);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) stop();
      }).observe(player);
    }

    if (scene) {
      const original = figure.querySelector(".original");
      const source = new URL(".", images[0].src);
      const targets = player.querySelector("fieldset");
      const samples = player.querySelectorAll(".sample");
      const prompt = player.querySelector(".prompt");
      const description = figure.querySelector(".description");
      scene.selectedIndex = 0;
      let current = scene.selectedOptions[0];

      function setTarget() {
        const target = targets.querySelector(":checked").value;
        const offset = target === "15" ? 1 : 2;
        samples[1].dataset.row = offset;
        samples[2].dataset.row = offset + 2;
        player.querySelectorAll(".label span").forEach(function (label) {
          label.textContent = target + "%";
        });
        // One whole-clip statistic per row of the source figure.
        const differences = current.dataset.change.split(" ");
        samples.forEach(function (sample) {
          sample.querySelector(".change").textContent = "Δ " + differences[sample.dataset.row];
        });
      }

      // Only fetch another scene when requested. Keep the current three
      // frames in place as a group until the new sheet is ready.
      async function loadScene() {
        stop();
        const option = scene.selectedOptions[0];
        const sheet = new Image();
        sheet.src = new URL(option.value + ".webp", source).href;
        player.setAttribute("aria-busy", "true");
        try {
          await sheet.decode();
          if (option !== scene.selectedOptions[0]) return;
          current = option;
          images.forEach(function (img) { img.src = sheet.src; });
          original.href = new URL(current.value + ".png", original.href).href;
          prompt.textContent = option.dataset.prompt;
          description.textContent = option.dataset.description;
          setTarget();
          firstPlay = true;
        } catch (error) {
          if (option !== scene.selectedOptions[0]) return;
          scene.value = current.value;
          prompt.textContent = player.dataset.error;
        } finally {
          if (scene.value === current.value) player.removeAttribute("aria-busy");
        }
      }

      targets.addEventListener("change", setTarget);
      scene.addEventListener("change", loadScene);
      setTarget();
      player.querySelector(".choices").hidden = false;
    }

    show(slider.valueAsNumber);
    player.querySelector(".transport").hidden = false;
    figure.querySelector(".static").hidden = true;
  });
})();
