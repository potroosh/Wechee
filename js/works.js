/* WECHEE Works: 3D reel ring + lightbox. Add new works to WORKS below. */
(function () {
  const WORKS = [
    { cat: "amber", id: "kiz-kulesi-with-animation", fa: "Amber در کیز کولسی", en: "Amber at Kız Kulesi" },
    { cat: "ai", id: "ai-mother", fa: "مادر", en: "Mother" },
    { cat: "motion", id: "branding-roadmap-motion", fa: "نقشه راه برندینگ", en: "Branding roadmap" },
    { cat: "scripts", id: "core-2", fa: "زندگی تریدر: خانواده · FORFX", en: "Trader Life: the family · FORFX" },
    { cat: "camp", id: "itn-tv", fa: "تیزر تلویزیونی Istmoon", en: "Istmoon TV commercial", wide: true },
    { cat: "amber", id: "post-1", fa: "Amber در هواپیما", en: "Amber on the plane" },
    { cat: "ai", id: "ai-nature", fa: "به دل طبیعت", en: "Into the wild" },
    { cat: "motion", id: "tapu-preview", fa: "پیش‌نمایش طابو", en: "Tapu preview" },
    { cat: "scripts", id: "traders-personality", fa: "تست شخصیت تریدر", en: "Trader’s personality test" },
    { cat: "ai", id: "new-year-ai", fa: "کمپین سال نو · FORFX", en: "New Year campaign · FORFX" },
    { cat: "amber", id: "post-2", fa: "بوم‌باکس", en: "The boombox" },
    { cat: "ai", id: "ai-bazaar", fa: "بازار", en: "The bazaar" },
    { cat: "motion", id: "reel-update-narration", fa: "آپدیت ریلز با روایت", en: "Narrated reel update" },
    { cat: "scripts", id: "trade-core-1", fa: "زندگی تریدر: Core · FORFX", en: "Trader Life: Core · FORFX" },
    { cat: "camp", id: "hello-2026-1", fa: "سلام ۲۰۲۶", en: "Hello 2026" },
    { cat: "amber", id: "post-4", fa: "کفش‌های نارنجی", en: "Orange heels" },
    { cat: "ai", id: "ai-billboard", fa: "بیلبورد", en: "Billboard" },
    { cat: "scripts", id: "3-sec-answers", fa: "جواب در ۳ ثانیه", en: "Answers in 3 seconds" },
    { cat: "scripts", id: "pullback-06-insta", fa: "Pullback 06 · Opofinance", en: "Pullback 06 · Opofinance" },
    { cat: "amber", id: "post-5", fa: "پس‌انداز", en: "Saving money" },
    { cat: "ai", id: "ai-drive", fa: "رانندگی", en: "The drive" },
    { cat: "scripts", id: "get-funded", fa: "Get Funded", en: "Get funded" },
    { cat: "camp", id: "1003", fa: "به پشت سر نگاه نکن", en: "Don’t look back" },
    { cat: "amber", id: "post-6", fa: "بازدید از مسجد", en: "Mosque visit" },
    { cat: "ai", id: "ai-swipe", fa: "اسکرول صفحه", en: "Swipe the screen" },
    { cat: "scripts", id: "get-funded-campaign", fa: "فیلم کمپین Get Funded", en: "Get funded, campaign film" },
    { cat: "scripts", id: "pullback-07-1-insta", fa: "Pullback 07 · Opofinance", en: "Pullback 07 · Opofinance" },
    { cat: "amber", id: "post-8", fa: "منظره دریا", en: "Sea view" },
    { cat: "ai", id: "ai-library", fa: "گفت‌وگوی قفسه کتاب", en: "Bookshelf talk" },
    { cat: "scripts", id: "transition-day-story-3", fa: "داستان روز ترنزیشن", en: "Transition day story" },
    { cat: "camp", id: "competition", fa: "مسابقه", en: "Competition" },
    { cat: "scripts", id: "accounts-1", fa: "حساب‌های Legend", en: "Legend accounts" },
    { cat: "scripts", id: "pullback-08", fa: "Pullback 08 · Opofinance", en: "Pullback 08 · Opofinance" },
    { cat: "scripts", id: "choose-one", fa: "یکی را انتخاب کن", en: "Choose one" },
    { cat: "scripts", id: "beauty-transition", fa: "ریلز بیوتی با ترنزیشن", en: "Beauty reel with transitions" },
    { cat: "scripts", id: "who-fails-prop-challenges", fa: "چه کسی در چالش پراپ می‌بازد؟", en: "Who fails prop challenges?" },
    { cat: "scripts", id: "pulback-10-tel", fa: "Pullback 10 · Opofinance", en: "Pullback 10 · Opofinance" },
    { cat: "scripts", id: "fun-reel", fa: "پیشنهاد چالش رایگان", en: "The free challenge offer" },
    { cat: "scripts", id: "trading-conspiracy-repair", fa: "توطئه ترید", en: "Trading conspiracy" },
    { cat: "scripts", id: "big-or-small", fa: "بزرگ یا کوچک؟", en: "Big or small?" },
    { cat: "scripts", id: "competition-countdown-02", fa: "شمارش معکوس مسابقه", en: "Competition countdown" }
  ].map(w => ({ ...w, type: "video", src: `assets/works/v/${w.id}.mp4`, pv: `assets/works/pv/${w.id}.mp4`, poster: `assets/works/p/${w.id}.jpg` }));
  const CATS = {
    all:     { fa: "همه", en: "All" },
    amber:   { fa: "Amber · اینفلوئنسر هوش مصنوعی", en: "Amber · AI influencer" },
    ai:      { fa: "ویدیو هوش مصنوعی", en: "AI video" },
    motion:  { fa: "موشن‌گرافیک", en: "Motion graphics" },
    scripts: { fa: "سناریو و ریلز", en: "Scripts & Reels" },
    camp:    { fa: "کمپین و ترند", en: "Campaigns & trends" }
  };

  const stage = document.querySelector(".ring-stage");
  if (!stage) return;
  const ring = stage.querySelector(".ring");
  const chips = document.querySelector(".ring-filters");
  const box = document.querySelector(".lightbox");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => document.documentElement.lang === "en" ? "en" : "fa";

  let cat = (location.hash === "#motion") ? "motion" : "all", cards = [], rot = 0, vel = reduce ? 0 : -0.06, step = 30, dragging = false, lastX = 0, moved = 0;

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
        ? `<video data-src="${w.pv}" poster="${w.poster}" muted loop playsinline preload="none"></video>`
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
      const front = Math.abs(a) < Math.max(step * 2.6, 22);
      c.classList.toggle("front", Math.abs(a) < step / 2);
      const v = c.querySelector("video");
      if (v) {
        if (front && v.paused) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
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
      ? `<video src="${w.src}" poster="${w.poster}" controls autoplay playsinline controlslist="nodownload noplaybackrate" disablepictureinpicture></video>`
      : `<img src="${w.src}" alt="" draggable="false">`;
    box.querySelector(".lb-cap").textContent = w[lang()];
    box.classList.toggle("wide", !!w.wide);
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
    const shotF = e.target.closest(".shot");
    const shot = shotF && shotF.querySelector("img");
    if (shot) {
      box.querySelector(".lb-media").innerHTML = `<img src="${shot.getAttribute("src")}" alt="" draggable="false">`;
      box.querySelector(".lb-cap").textContent = "";
      box.classList.add("open", "wide");
    }
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.classList.contains("open")) document.querySelectorAll(".case-modal.open").forEach(m => { m.classList.remove("open"); document.body.style.overflow = ""; }); });

  /* ---------- brands: showreel-style stage. Letters burst out of the WECHEE dot, hold, fold back into it, the dot hops to the next brand. Everything is a pure function of time. ---------- */
  const rs = document.querySelector(".reel-stage");
  if (rs) {
    const names = [...document.querySelectorAll(".rs-list li")].map(li => li.textContent.trim());
    const listEls = [...document.querySelectorAll(".rs-list li")];
    const word = rs.querySelector(".rs-word"), dot = rs.querySelector(".rs-dot"), line = rs.querySelector(".rs-line"), count = rs.querySelector(".rs-count");
    const BEAT = 0.5, CYC = 4 * BEAT, N = names.length;
    const eo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x), ei = x => x <= 0 ? 0 : Math.pow(2, 10 * x - 10);
    const cl = x => Math.max(0, Math.min(1, x));
    let cur = -2, layout = [], visible = true, t0 = performance.now(), paused = 0, pauseAt = 0;

    function rsMeasure(i) {
      const W = rs.clientWidth, D = parseFloat(getComputedStyle(dot).width);
      word.style.fontSize = "";
      word.innerHTML = [...names[i]].map(ch => `<span>${ch === " " ? "&nbsp;" : ch}</span>`).join("");
      let base = parseFloat(getComputedStyle(word).fontSize), ww = word.scrollWidth;
      const maxW = W * 0.82 - D * 2;
      if (ww > maxW) { word.style.fontSize = (base * maxW / ww) + "px"; ww = word.scrollWidth; }
      const gap = D * 0.6, total = ww + gap + D, x0 = (W - total) / 2;
      const wh = word.offsetHeight, top = (rs.clientHeight - wh) / 2 - wh * 0.06;
      word.style.left = x0 + "px"; word.style.top = top + "px";
      const spans = [...word.children], dotX = x0 + ww + gap + D / 2;
      const probe = document.createElement("i");
      probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      word.appendChild(probe); const bl = probe.offsetTop; probe.remove();
      return { spans, x0, ww, dotX, rel: spans.map(s => dotX - (x0 + s.offsetLeft + s.offsetWidth / 2)), base: top + bl };
    }
    function rsFrame(now) {
      if (!visible) { requestAnimationFrame(rsFrame); return; }
      const T = Math.max(0, (now - t0) / 1000) % (N * CYC), i = Math.floor(T / CYC), u = T - i * CYC;
      if (i !== cur) {
        layout[i] = rsMeasure(i); layout[(i + N - 1) % N] = layout[(i + N - 1) % N] || null; cur = i;
        count.textContent = String(i + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
        listEls.forEach((li, k) => li.classList.toggle("on", k === i));
      }
      const L = layout[i], odd = i % 2 === 1;
      const D = dot.offsetWidth, dotY = L.base - D;
      // letters: enter (0 - 0.7s), hold with creep, exit into the dot (1.45 - 1.75s)
      const n = L.spans.length;
      L.spans.forEach((s, j) => {
        const near = (n - 1 - j) / Math.max(1, n - 1);           // 0 = next to the dot
        const pIn = eo(cl((u - 0.08 - near * 0.22) / 0.55));
        const pOut = ei(cl((u - 1.45 - (1 - near) * 0.1) / 0.3));
        let tx, ty = 0, sx, op;
        if (odd) { ty = (1 - pIn) * 110; tx = 0; sx = 1; op = cl(pIn * 1.4); }
        else { tx = L.rel[j] * (1 - pIn); sx = 0.08 + 0.92 * pIn; op = cl(pIn * 2); }
        tx += L.rel[j] * pOut; sx *= (1 - 0.92 * pOut); op *= (1 - pOut);
        const creep = 1 + 0.02 * cl((u - 0.6) / 0.9);
        s.style.transform = `translate(${tx}px, ${ty}%) scaleX(${sx}) scale(${creep})`;
        s.style.opacity = op;
      });
      word.style.clipPath = odd ? `inset(-20% -5% 0 -5%)` : "none";
      // underline draws from the dot back across the word on beat 2, retracts on beat 4
      const lIn = eo(cl((u - 0.5) / 0.45)), lOut = ei(cl((u - 1.4) / 0.3));
      const lw = L.ww * lIn * (1 - lOut);
      line.style.width = lw + "px"; line.style.left = (L.x0 + L.ww - lw) + "px"; line.style.top = (L.base + D * 0.45) + "px";
      // dot: squash on landing, then hop to the next brand's spot
      const nxt = (i + 1) % N;
      if (u > 1.6 && !layout[nxt]) { /* next layout measured lazily below */ }
      let x = L.dotX, y = 0, sxD = 1, syD = 1;
      const land = cl(u / 0.18); if (u < 0.18) { sxD = 1 + 0.35 * (1 - eo(land)); syD = 1 - 0.3 * (1 - eo(land)); }
      if (u > 1.7) {
        const p = cl((u - 1.7) / 0.3), nx = rs._next ?? L.dotX;
        x = L.dotX + (nx - L.dotX) * (0.5 - Math.cos(Math.PI * p) / 2);
        y = -Math.sin(Math.PI * p) * Math.min(90, rs.clientHeight * 0.3);
        sxD = 0.86; syD = 1.18;
      } else if (u > 1.55 && rs._for !== nxt) {
        const keep = word.innerHTML, ks = word.style.cssText;
        rs._next = rsMeasure(nxt).dotX; rs._for = nxt;
        word.innerHTML = keep; word.style.cssText = ks; layout[i].spans = [...word.children];
      }
      dot.style.transform = `translate(${x - D / 2}px, ${dotY + y}px) scale(${sxD}, ${syD})`;
      requestAnimationFrame(rsFrame);
    }
    if (reduce) {
      rs.classList.add("static");
    } else {
      new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting && !visible) t0 += performance.now() - pauseAt;
        if (!e.isIntersecting && visible) pauseAt = performance.now();
        visible = e.isIntersecting;
      })).observe(rs);
      window.addEventListener("resize", () => { cur = -2; rs._for = -1; });
      requestAnimationFrame(rsFrame);
    }
  }

  /* ---------- Istmoon detail: motion on open, collab videos, protected images ---------- */
  const animIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); animIO.unobserve(e.target); } }), { threshold: .2 });
  document.querySelectorAll("[data-case]").forEach(tile => tile.addEventListener("click", () => {
    const m = document.querySelector(`[data-modal="${tile.dataset.case}"]`);
    if (!m) return;
    m.querySelectorAll(".anim").forEach(el => { el.classList.remove("in"); animIO.observe(el); });
    m.querySelectorAll(".collab video, .collab-tv video").forEach(v => { v.preload = "auto"; v.play().catch(() => {}); });
  }));
  document.querySelectorAll(".collab-v, .collab-tv").forEach(b => b.addEventListener("click", () => {
    box.querySelector(".lb-media").innerHTML = `<video src="${b.dataset.src}" poster="${b.dataset.poster}" controls autoplay playsinline controlslist="nodownload noplaybackrate" disablepictureinpicture></video>`;
    box.querySelector(".lb-cap").textContent = "";
    box.classList.toggle("wide", b.classList.contains("collab-tv")); box.classList.add("open");
  }));
  document.querySelectorAll(".cover, .dphone, .badges-strip").forEach(f => f.addEventListener("click", () => {
    const src = f.querySelector("img").getAttribute("src");
    box.querySelector(".lb-media").innerHTML = `<img src="${src}" alt="" draggable="false">`;
    box.querySelector(".lb-cap").textContent = "";
    box.classList.toggle("wide", f.classList.contains("badges-strip")); box.classList.add("open");
  }));
  const guarded = ".case-modal, .lightbox, .ring-stage, .case-tile, .cover-wall, .deck";
  document.addEventListener("contextmenu", e => { if (e.target.closest(guarded) && e.target.matches("img, video, figure, .lb-media, .lb-media *")) e.preventDefault(); });
  document.addEventListener("dragstart", e => { if (e.target.closest(guarded)) e.preventDefault(); });

  if (location.hash === "#motion") setTimeout(() => document.getElementById("works-ring").scrollIntoView({ behavior: "smooth", block: "center" }), 300);
  /* works.html#istmoon opens the Istmoon project */
  if (location.hash === "#istmoon") { const tile = document.querySelector('[data-case="istmoon"]'); if (tile) setTimeout(() => tile.click(), 300); }

  document.addEventListener("wechee:lang", () => { renderChips(); build(); });
  window.addEventListener("resize", () => build());
  renderChips(); build(); requestAnimationFrame(frame);
})();
