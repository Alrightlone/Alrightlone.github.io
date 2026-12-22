/* The essay and the film also work without scripting. */
(function () {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const replay = document.querySelector(".replay");
  const bars = Array.from(document.querySelectorAll(".cover"));
  const panel = document.querySelector(".panel img");

  // The screenshot has about 50 character cells per row, including the empty ones.
  function fillBars() {
    const steps = [15, 20, 45, 5];
    bars.forEach((mask, row) => {
      mask.getAnimations().forEach(animation => animation.cancel());
      mask.animate(
        [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }],
        { duration: steps[row] * 47, delay: 130 + row * 135,
          easing: "steps(" + steps[row] + ", end)", fill: "backwards" }
      );
    });
  }

  if (bars[0].animate) {
    replay.hidden = false;
    replay.addEventListener("click", fillBars);
    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (panel.complete) fillBars();
        else panel.addEventListener("load", fillBars, { once: true });
      }, { threshold: .35 });
      observer.observe(panel.parentElement);
    }
  }

  // A single playable exchange. The game renders the sprites in a 5 x 4 atlas.
  const stage = document.querySelector(".stage");
  const canvas = stage.querySelector("canvas");
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const cast = document.getElementById("cast");
  const dodge = document.getElementById("dodge");
  const result = document.querySelector(".result");
  const sheet = new Image();
  const delay = document.getElementById("delay");
  let windup = Number(delay.value);  // fixed for the duration of one strike
  const ground = 450;
  const x = 355, y = 839;
  let start = null, jump = null, lastMessage = "";
  function tell(message) {
    if (lastMessage === message) return;
    lastMessage = message;
    result.textContent = message === "safe"
      ? result.dataset.safe.replace("{time}", ((jump - start) / 1000).toFixed(2))
      : result.dataset[message];
  }

  function ellipse(cx, cy, rx, ry, fill, outline) {
    pen.beginPath();
    pen.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
    pen.fillStyle = fill;
    pen.fill();
    if (outline) {
      pen.strokeStyle = outline;
      pen.lineWidth = 3;
      pen.stroke();
    }
  }

  function hero(second, cx, cy, flash) {
    ellipse(cx, ground, 62, 9, "#040a1cb0", second ? "#ff796d" : "#4edff9");
    pen.save();
    if (flash) pen.filter = "brightness(2)";
    pen.drawImage(sheet, 0, second ? 240 : 0, 440, 237, cx - 220, cy - (second ? 202 : 205), 440, 237);
    pen.restore();
  }

  function sprite(frame, cx, dy) {
    pen.drawImage(sheet, frame % 5 * 440, Math.floor(frame / 5) * 500, 440, 500, cx - 220, dy, 440, 500);
  }

  function paint(now) {
    const elapsed = start === null ? -1 : Math.max(0, now - start);
    const sinceHit = elapsed - windup;
    const jumping = jump !== null;
    const leap = Math.max(0, (now - jump) / 1000);
    const offset = jumping ? 206 * (1 - Math.exp(-12 * leap)) : 0;
    const height = jumping ? Math.max(0, 535 * leap - 1060 * leap * leap) : 0;
    const hit = sinceHit >= 0 && !jumping;
    const recoil = hit ? Math.min(1, sinceHit / 260) : 0;
    const hurt = hit && !reducedMotion.matches ? Math.sin(recoil * Math.PI) : 0;

    pen.clearRect(0, 0, canvas.width, canvas.height);
    if (elapsed >= 0 && sinceHit < 0) {
      const p = elapsed / windup;
      ellipse(y, ground, 126, 20, "#fc45476b", "#ff6969");
      ellipse(y, ground, 126 * p, 20 * p, "#ffcb70bb");
      sprite(1, y, 72 * p);
    }
    hero(false, x, ground, false);
    hero(true, y + offset + recoil * 51, ground - height - 32 * hurt, hit && sinceHit < 135);

    if (sinceHit >= 0 && sinceHit < 610) {
      sprite(2 + Math.floor(sinceHit * 18 / 610), y, 0);
    }
    if (elapsed < 0) return;
    if (sinceHit >= 0) {
      dodge.setAttribute("aria-disabled", "true");
      tell(jumping ? "safe" : "hit");
    }
    if (sinceHit < 800) {
      requestAnimationFrame(paint);
    } else {
      start = null;
      delay.disabled = false;
      cast.setAttribute("aria-disabled", "false");
      cast.classList.remove("active");
      dodge.classList.remove("active");
    }
  }

  function strike() {
    if (start !== null) return;
    jump = null;
    windup = Number(delay.value);
    delay.disabled = true;
    start = performance.now();
    cast.setAttribute("aria-disabled", "true");
    dodge.setAttribute("aria-disabled", "false");
    cast.classList.add("active");
    tell("alert");
    paint(start);
  }

  function jumpBack() {
    const now = performance.now();
    if (start === null || jump !== null || now - start >= windup) return;
    jump = now;
    dodge.classList.add("active");
    dodge.setAttribute("aria-disabled", "true");
    tell("safe");
  }

  sheet.onload = () => {
    paint(0);
    tell("ready");
    cast.parentElement.hidden = false;
    delay.addEventListener("change", () => {
      jump = null;
      paint(0);
      tell("ready");
    });
    cast.addEventListener("click", strike);
    dodge.addEventListener("click", jumpBack);
    document.addEventListener("keydown", event => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (event.target !== delay && event.target.closest("input,textarea,select,[contenteditable],video")) return;
      const box = stage.getBoundingClientRect();
      if (box.top + box.height / 2 < 0 || box.top + box.height / 2 > innerHeight) return;
      if (event.code === "KeyI") strike();
      if (event.code === "KeyL") jumpBack();
    });
  };
  sheet.src = canvas.dataset.sheet;
})();
