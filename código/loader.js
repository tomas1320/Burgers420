(() => {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loader-bar");
  const track = loader.querySelector('[role="progressbar"]');
  const startedAt = Date.now();
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(90, progress + Math.max((90 - progress) * .08, .25));
    bar.style.width = progress + "%";
    track.setAttribute("aria-valuenow", Math.round(progress));
  }, 120);
  window.addEventListener("load", () => {
    clearInterval(timer);
    bar.style.width = "100%";
    track.setAttribute("aria-valuenow", "100");
    const remaining = Math.max(0, 1000 - (Date.now() - startedAt));
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
    }, remaining + 180);
  }, { once: true });
})();
