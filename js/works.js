/* WECHEE Works: 3D reel ring + lightbox. Add new works to WORKS below. */
(function () {
  const WORKS = [
    { type: "video", src: "assets/works/v5870.mp4", poster: "assets/works/v5870.jpg", cat: "ai",
      fa: "ریلز بیوتی با ترنزیشن", en: "Beauty reel with transitions" },
    { type: "video", src: "assets/works/fun-reel.mp4", poster: "assets/works/fun-reel.jpg", cat: "reels",
      fa: "اسکچ طنز برای تریدرها", en: "Comedy sketch for traders" },
    { type: "video", src: "assets/works/v1003.mp4", poster: "assets/works/v1003.jpg", cat: "reels",
      fa: "چالش تعاملی ریلز", en: "Interactive Reel challenge" }
  ];
  const CATS = {
    all:   { fa: "همه", en: "All" },
    ai:    { fa: "ویدیو هوش مصنوعی", en: "AI video" },
    reels: { fa: "ریلز و سناریو", en: "Reels & scripts" }
  };

  const stage = document.querySelector(".ring-stage");
  if (!stage) return;
  const ring = stage.querySelector(".ring");
  const chips = document.querySelector(".ring-filters");
  const box = document.querySelector(".lightbox");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => document.documentElement.lang === "en" ? "en" : "fa";

  let cat = "all", cards = [], rot = 0, vel = reduce ? 0 : -0.06, step = 30, dragging = false, lastX = 0, moved = 0;

  function build() {
    const list = WORKS.filter(w => cat === "all" || w.cat === cat);
    const items = [];
    while (items.length < Math.max(10, list.length)) items.push(...list);
    const n = items.length;
    step = 360 / n;
    const cw = stage.clientWidth < 640 ? 150 : 210;
    const R = Math.round((cw / 2 + 14) / Math.tan(Math.PI / n));
    stage.style.setProperty("--cw", cw + "px");
    stage.style.setProperty("--R", R + "px");
    ring.innerHTML = items.map((w, i) => {
      const media = w.type === "video"
        ? `<video src="${w.src}" poster="${w.poster}" muted loop playsinline preload="none"></video>`
        : `<img src="${w.src}" alt="" loading="lazy">`;
      return `<button class="card3d" type="button" data-i="${WORKS.indexOf(w)}" style="--a:${i * step}deg;${w.poster ? `background-image:url(${w.poster})` : ""}">
        ${media}<span class="card-cap"><span class="card-cat">${CATS[w.cat][lang()]}</span><span class="card-t">${w[lang()]}</span></span>
        ${w.type === "video" ? '<span class="card-play" aria-hidden="true"></span>' : ""}</button>`;
    }).join("");
    cards = [...ring.children];
    cards.forEach(c => c.addEventListener("click", () => { if (moved < 6) open(+c.dataset.i); }));
  }

  function renderChips() {
    chips.innerHTML = Object.keys(CATS).map(k =>
      `<button type="button" class="chip${k === cat ? " on" : ""}" data-c="${k}">${CATS[k][lang()]}</button>`).join("");
    chips.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => { cat = b.dataset.c; renderChips(); build(); }));
  }

  function frame() {
    if (!dragging) rot += vel;
    ring.style.transform = `translateZ(calc(var(--R) * -1)) rotateY(${rot}deg)`;
    cards.forEach((c, i) => {
      let a = ((i * step + rot) % 360 + 540) % 360 - 180;
      const front = Math.abs(a) < 50;
      c.classList.toggle("front", Math.abs(a) < step / 2);
      const v = c.querySelector("video");
      if (v) {
        if (front && v.paused) { v.preload = "auto"; v.play().catch(() => {}); }
        else if (!front && !v.paused) v.pause();
      }
    });
    requestAnimationFrame(frame);
  }

  stage.addEventListener("pointerdown", e => { dragging = true; moved = 0; lastX = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    rot += dx * 0.25;
    vel = dx * 0.025 || vel;
  });
  const end = () => { dragging = false; if (!reduce) vel = Math.sign(vel || -1) * 0.06; };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
  document.querySelectorAll("[data-ring]").forEach(b => b.addEventListener("click", () => {
    rot += (b.dataset.ring === "next" ? -1 : 1) * step;
  }));

  function open(i) {
    const w = WORKS[i];
    const body = box.querySelector(".lb-media");
    body.innerHTML = w.type === "video"
      ? `<video src="${w.src}" poster="${w.poster}" controls autoplay playsinline></video>`
      : `<img src="${w.src}" alt="">`;
    box.querySelector(".lb-cap").textContent = w[lang()];
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close() {
    box.classList.remove("open", "wide");
    box.querySelector(".lb-media").innerHTML = "";
    if (!document.querySelector(".case-modal.open")) document.body.style.overflow = "";
  }
  box.addEventListener("click", e => { if (e.target === box || e.target.closest(".lb-close")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  /* project cards -> detail modal; screenshots -> lightbox */
  document.querySelectorAll("[data-case]").forEach(tile => tile.addEventListener("click", () => {
    const m = document.querySelector(`[data-modal="${tile.dataset.case}"]`);
    if (!m) return;
    m.classList.add("open"); m.scrollTop = 0; document.body.style.overflow = "hidden";
  }));
  document.querySelectorAll(".case-modal").forEach(m => m.addEventListener("click", e => {
    if (e.target === m || e.target.closest(".cm-close")) { m.classList.remove("open"); document.body.style.overflow = ""; }
    const shot = e.target.closest(".shot img");
    if (shot) {
      box.querySelector(".lb-media").innerHTML = `<img src="${shot.getAttribute("src")}" alt="">`;
      box.querySelector(".lb-cap").textContent = "";
      box.classList.add("open", "wide");
    }
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.classList.contains("open")) document.querySelectorAll(".case-modal.open").forEach(m => { m.classList.remove("open"); document.body.style.overflow = ""; }); });

  /* brands: stepped list, active name big beside the tile, neighbours fade by distance */
  const sl = document.querySelector(".steplist");
  if (sl) {
    const items = [...sl.querySelectorAll(".sl-item")], n = items.length;
    const ini = sl.querySelector(".sl-ini"), tile = sl.querySelector(".sl-tile");
    const look = [[1, 1, 0], [.55, .62, .6], [.28, .5, 1], [.1, .44, 1.4]];
    let idx = 0, prev = items.map(() => 0), hold = false;
    const place = () => {
      items.forEach((el, i) => {
        let d = ((i - idx) % n + n) % n; if (d > n / 2) d -= n;
        const k = look[Math.min(Math.abs(d), 3)];
        el.classList.toggle("jump", Math.abs(d - prev[i]) > 2);
        el.style.setProperty("--d", d); el.style.setProperty("--o", Math.abs(d) > 3 ? 0 : k[0]);
        el.style.setProperty("--s", k[1]); el.style.setProperty("--b", k[2] + "px");
        el.classList.toggle("on", d === 0); prev[i] = d;
      });
      ini.textContent = items[idx].textContent.trim()[0];
      tile.classList.remove("tick"); void tile.offsetWidth; tile.classList.add("tick");
    };
    place();
    if (!reduce) setInterval(() => { if (!hold && !document.hidden) { idx = (idx + 1) % n; place(); } }, 1500);
    sl.addEventListener("mouseenter", () => hold = true);
    sl.addEventListener("mouseleave", () => hold = false);
  }

  document.addEventListener("wechee:lang", () => { renderChips(); build(); });
  window.addEventListener("resize", () => build());
  renderChips(); build(); requestAnimationFrame(frame);
})();
