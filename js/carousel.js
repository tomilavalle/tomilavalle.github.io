{
  // ---------- Carrusel infinito de modelos 3D ----------
  const M = window.MODELS || [];
  const track = document.getElementById("car-track");
  const car = document.getElementById("car");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const imgTag = (src, fb, alt, lazy = true) =>
    `<img src="${esc(src)}" data-fb="${esc(fb)}" alt="${esc(alt)}" loading="${lazy ? "lazy" : "eager"}" onerror="if(this.dataset.fb&&this.src.indexOf(this.dataset.fb)<0){this.classList.add('fb');this.src=this.dataset.fb}">`;

  if (track && M.length) {
    track.innerHTML = M.map((m, k) => `<button class="card3d" type="button" data-k="${k}">
      <span class="ci">${imgTag(m.cover, m.coverFb, m.title, false)}</span>
      <span class="ct">${esc(m.title)}</span><span class="cg">${esc(m.tools)}</span></button>`).join("");

    // Carrusel centrado: cada modelo se ubica según su distancia al del medio.
    // Al salir del centro se achica y se oscurece; al irse del todo, se desvanece.
    const cards = [...track.children];
    const N = cards.length;
    let a = 0;
    const POS = [0, 0.88, 1.58, 2.15, 2.5];   // distancia al centro, en anchos de tarjeta
    const SC = [1, 0.82, 0.66, 0.56, 0.5];    // tamaño
    const OP = [1, 0.9, 0.38, 0, 0];          // opacidad
    const BR = [1, 0.55, 0.4, 0.3, 0.3];      // brillo
    const layout = () => {
      const W = cards[0].offsetWidth;
      cards.forEach((c, i) => {
        let off = ((i - a) % N + N) % N;
        if (off > N / 2) off -= N;
        const d = Math.min(Math.abs(off), 4), s = Math.sign(off);
        c.style.transform = `translateX(-50%) translateX(${(POS[d] * W * s).toFixed(1)}px) scale(${SC[d]})`;
        c.style.opacity = OP[d];
        c.style.filter = d ? `brightness(${BR[d]})` : "none";
        c.style.zIndex = 10 - d;
        c.style.pointerEvents = d <= 2 ? "auto" : "none";
        c.classList.toggle("on", off === 0);
        c.tabIndex = off === 0 ? 0 : -1;
        c.setAttribute("aria-hidden", d > 1 ? "true" : "false");
      });
    };
    const go = k => { a = (k % N + N) % N; layout(); };
    const next = () => go(a + 1);
    const prev = () => go(a - 1);
    layout();
    // la primera vez se ubican sin animación
    requestAnimationFrame(() => cards.forEach(c => c.classList.add("ready")));
    window.addEventListener("resize", layout);
    document.getElementById("car-next").addEventListener("click", next);
    document.getElementById("car-prev").addEventListener("click", prev);
    car.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); next(); } if (e.key === "ArrowLeft") { e.preventDefault(); prev(); } });

    // deslizar con el dedo o el mouse
    let x0 = null, swiped = false;
    car.addEventListener("pointerdown", e => { x0 = e.clientX; swiped = false; });
    car.addEventListener("pointerup", e => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { swiped = true; dx < 0 ? next() : prev(); }
    });
    car.addEventListener("pointercancel", () => { x0 = null; });

    // ---------- Ventana de detalle ----------
    const dlg = document.getElementById("m3d");
    const $ = id => document.getElementById(id);
    const open = k => {
      const m = M[k], en = document.documentElement.lang === "en";
      $("m3d-tools").textContent = m.tools;
      $("m3d-t").textContent = m.title;
      $("m3d-d").textContent = en ? m.en : m.es;
      const imgs = m.imgs.map(([src, fb], i) => imgTag(src, fb, `${m.title} — ${i + 1}`)).join("");
      $("m3d-media").innerHTML = imgs;
      const l = $("m3d-link");
      if (m.link) {
        l.hidden = false; l.href = m.link;
        const internal = m.link.startsWith("#");
        l.textContent = internal ? (en ? m.linkEn : m.linkEs) : m.vids.length ? (en ? "WATCH THE VIDEOS ON BEHANCE ↗" : "VER LOS VIDEOS EN BEHANCE ↗") : (en ? "VIEW ON BEHANCE ↗" : "VER EN BEHANCE ↗");
        if (internal) { l.removeAttribute("target"); l.onclick = () => dlg.close(); }
        else { l.target = "_blank"; l.onclick = null; }
      } else l.hidden = true;
      document.documentElement.style.overflow = "hidden";
      dlg.showModal();
      dlg.querySelector(".m3d-in").scrollTop = 0;
    };
    track.addEventListener("click", e => {
      const b = e.target.closest(".card3d");
      if (!b || swiped) { swiped = false; return; }
      const k = +b.dataset.k;
      if (k !== a) go(k); else open(k);
    });
    $("m3d-x").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; $("m3d-media").innerHTML = ""; });
  }
}
