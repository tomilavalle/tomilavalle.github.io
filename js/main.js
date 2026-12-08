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

/* MUNDO: grilla 3D tipo escena de Unity detrás de toda la web.
   Avanza sola despacio y un poco más cuando bajás (como volar sobre la escena). */
(function(){
  var cv=document.createElement('canvas'); cv.className='world'; cv.setAttribute('aria-hidden','true');
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx=cv.getContext('2d'); if(!ctx) return;
  var W=0,H=0,dpr=1,off=0,lastT=0,lastY=window.scrollY||0;
  var HZ=0.22, SPEED=0.32, SCROLL=0.0032;
  function size(){
    var r=cv.getBoundingClientRect(), w=Math.round(r.width), h=Math.round(r.height);
    dpr=Math.min(window.devicePixelRatio||1,2);
    if(w===W&&h===H&&cv.width===Math.round(w*dpr)) return;
    W=w;H=h;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  }
  function draw(){
    var w=W,h=H; if(!w||!h) return;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    var hy=Math.round(h*HZ), fh=h-hy, cell=w<700?62:(w<1100?84:104);
    var zN=fh/(0.6*cell), F=cell*zN, A=fh*zN, cx=w/2, zF=Math.sqrt(A/2.4);
    // neblina roja en el horizonte
    var g=ctx.createLinearGradient(0,hy-110,0,hy+170);
    g.addColorStop(0,'rgba(172,5,5,0)'); g.addColorStop(.4,'rgba(172,5,5,.15)'); g.addColorStop(1,'rgba(172,5,5,0)');
    ctx.fillStyle=g; ctx.fillRect(0,hy-110,w,280);
    // líneas del piso (se desvanecen hacia el horizonte)
    var lg=ctx.createLinearGradient(0,hy,0,h);
    lg.addColorStop(0,'rgba(255,255,255,0)'); lg.addColorStop(.12,'rgba(255,255,255,.035)');
    lg.addColorStop(.5,'rgba(255,255,255,.10)'); lg.addColorStop(1,'rgba(255,255,255,.14)');
    ctx.strokeStyle=lg; ctx.lineWidth=1.2; ctx.beginPath();
    var o=((off%1)+1)%1;
    for(var n=Math.floor(zN);n<=zF+1;n++){var z=n+1-o; if(z<zN*0.97) continue; var y=hy+A/z; ctx.moveTo(0,y); ctx.lineTo(w,y);}
    var xm=Math.ceil((w/2)*zF/F)+2, z1=zN*0.9, z2=zF*1.8;
    for(var i=-xm;i<=xm;i++){ctx.moveTo(cx+i*F/z1,hy+A/z1); ctx.lineTo(cx+i*F/z2,hy+A/z2);}
    ctx.stroke();
    // línea del horizonte, suave
    var hg=ctx.createLinearGradient(0,0,w,0);
    hg.addColorStop(0,'rgba(172,5,5,0)'); hg.addColorStop(.5,'rgba(224,49,47,.45)'); hg.addColorStop(1,'rgba(172,5,5,0)');
    ctx.fillStyle=hg; ctx.fillRect(0,hy-1,w,2);
  }
  function frame(t){
    if(!document.hidden){
      var dt=lastT?Math.min((t-lastT)/1000,0.1):0; lastT=t;
      var y=window.scrollY||0; off+=dt*SPEED+(y-lastY)*SCROLL; lastY=y;
      draw();
    } else lastT=0;
    requestAnimationFrame(frame);
  }
  size(); draw();
  window.addEventListener('resize',function(){size();draw();});
  requestAnimationFrame(frame);
})();
