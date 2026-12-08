{
  // ---------- Idioma ES / EN ----------
  const EN = {
    "nav.home": "home", "nav.ia": "ai", "nav.contact": "contact",
    "hero.h1": "HI, I'M TOMÁS!",
    "hero.p": "I make games in Unity: I code, model in Blender from scratch and work with AI agents connected to both.",
    "about.hl": "Hi, I'm Tomás Lavalle",
    "about.p1": "I'm a Game Design and Development technician, graduated from Siglo 21 University.",
    "about.p2": "With Session FPV I turned that training into a complete game, <span class=\"u\">shortlisted for the 2026 Design Yearbook</span> at Siglo 21. I built it <span class=\"u\">from scratch</span>: multiplayer, sound and UI included.",
    "about.p3": "I'm self-taught at heart: I'm always learning and quick to adapt to new technology, like the AI agents I work with today.",
        "s.tag": "MAIN PROJECT · APR 2026 – PRESENT",
    "s.d": "An FPV drone simulator you fly with a real radio over USB, with custom flight physics, simulated analog video signal and online multiplayer. Solo development in Unity · URP · C# · HLSL.",
    "s.badge": "★ SHORTLISTED · 2026 DESIGN YEARBOOK · SIGLO 21 UNIVERSITY",
    "s.trailer": "WATCH THE TRAILER ↗",
    "c1.h": "Real radio over USB", "c1.p": "Plug your radio in over USB and the game detects it right away. It walks you through calibration step by step, then you fly with Betaflight-style rates, just like a real drone.",
    "c2.h": "Custom menus", "c2.p": "UI designed from scratch: main menu, map selection, online and options.",
    "c3.h": "Drone workshop", "c3.p": "Pick your drone and customize it: colors, props and codes that unlock parts.",
    "c4.h": "Analog signal", "c4.p": "The image breaks up with distance and crashes, just like a real drone.",
    "s.more": "Follow the whole devlog on LinkedIn ↗",
    "ia.hl": "HOW I WORK", "ia.big": "AI + MCP",
    "ia.p": "I code alongside AI agents (Claude Code) connected through MCP to Unity and Blender, using them to research, test and fix faster. I design and decide every change; the result shows in the quality of Session FPV.", "ia.cap": "TIMELAPSE · CODING SESSION FPV",
    "m3.t": "3D MODELING",
    "m3.sub": "All my models, made in Blender. Tap one to see more photos, videos and how I made it.",
    "m3.all": "See everything on Behance ↗", "m3.ct": "CERTIFICATE · 2026", "m3.ch": "3D Design · Coderhouse",
    "cta.q": "Looking for a Unity developer who can do a bit of everything?",
    "cta.b": "LET'S TALK", "cta.w": "BUENOS AIRES, ARGENTINA · REMOTE OR HYBRID",
    "f.loc": "LOCATION", "f.contact": "CONTACT"
  };
  const nodes = [...document.querySelectorAll("[data-i]")];
  const ES = {};
  nodes.forEach(n => { ES[n.dataset.i] = n.innerHTML; });

  const setLang = lang => {
    const dict = lang === "en" ? EN : ES;
    nodes.forEach(n => { const v = dict[n.dataset.i]; if (v !== undefined) n.innerHTML = v; });
    document.documentElement.lang = lang;
    document.getElementById("l-en").style.color = lang === "en" ? "#e0312f" : "";
    document.getElementById("l-es").style.color = lang === "es" ? "#e0312f" : "";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  };

  let lang = "es";
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") lang = saved;
    else if (!(navigator.language || "es").toLowerCase().startsWith("es")) lang = "en";
  } catch (e) {}
  setLang(lang);
  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    setLang(lang);
  });

  // ---------- Videos: si un bloque tiene data-video con un archivo, reemplaza la imagen ----------
  const vids = [];
  document.querySelectorAll("[data-video]").forEach(box => {
    const src = box.dataset.video;
    if (!src) return;
    const img = box.querySelector("img");
    const v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    if (img) { v.poster = img.getAttribute("src"); v.setAttribute("aria-label", img.alt || ""); img.replaceWith(v); }
    else box.prepend(v);
    // Si el navegador o el sitio bloquean cargar el archivo directo, se baja entero y se reproduce desde memoria
    v.addEventListener("error", () => {
      if (v.dataset.blob) return;
      v.dataset.blob = "1";
      fetch(src).then(r => r.blob()).then(b => {
        v.src = URL.createObjectURL(b);
        v.load();
        if (v._vis) v.play().catch(() => {});
      }).catch(() => {});
    });
    if (box.dataset.start) v.addEventListener("loadedmetadata", () => { v.currentTime = +box.dataset.start; }, { once: true });
    v.src = src;
    vids.push(v);
  });
  // Botón de sonido: el video arranca muteado y se activa a pedido
  document.querySelectorAll("[data-sound]").forEach(box => {
    const v = box.querySelector("video"), b = box.querySelector(".snd");
    if (!v || !b) return;
    b.addEventListener("click", () => {
      v.muted = !v.muted;
      if (!v.muted) v.play().catch(() => {});
      b.classList.toggle("on", !v.muted);
      b.setAttribute("aria-pressed", String(!v.muted));
      const en = document.documentElement.lang === "en";
      b.setAttribute("aria-label", v.muted ? (en ? "Turn sound on" : "Activar sonido") : (en ? "Mute" : "Silenciar"));
    });
  });
  if (vids.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        e.target._vis = e.isIntersecting;
        if (e.isIntersecting) e.target.play().catch(() => {});
        else e.target.pause();
      });
    }, { threshold: 0.2 });
    vids.forEach(v => io.observe(v));
  }



  // ---------- Mail: en celular o tablet abre la app de mail en vez de Gmail web ----------
  if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
    document.querySelectorAll("a[data-mail]").forEach(m => {
      m.href = "mailto:tomilavalle01@gmail.com";
      m.removeAttribute("target");
    });
  }

  // ---------- Menú: marca la sección visible ----------
  const links = [...document.querySelectorAll(".nav a")];
  const secs = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => so.observe(s));
  }
}

/* grilla de "Unity Developer": ubica el horizonte a la altura del subrayado rojo */
(function(){
  var sec=document.querySelector('#sobre-mi .in'), sw=document.querySelector('#sobre-mi .swoosh');
  if(!sec||!sw) return;
  function place(){
    var a=sec.getBoundingClientRect(), b=sw.getBoundingClientRect();
    sec.style.setProperty('--hz', Math.round(b.top-a.top+b.height*0.55)+'px');
  }
  place(); addEventListener('resize',place); addEventListener('load',place);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(place);
})();
