{
  // Líneas rojas muy sutiles que se dibujan, quedan un momento y se apagan,
  // como lazos. Solo se animan cuando están en pantalla.
  const COLS = [[172, 5, 5], [224, 49, 47]];
  const rnd = (a, b) => a + Math.random() * (b - a);

  const start = cv => {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, curves = [], raf = 0, visible = false;
    const N = 160;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const edge = () => {
      const s = Math.floor(Math.random() * 4);
      if (s === 0) return [rnd(-0.1, 1.1) * W, -30];
      if (s === 1) return [W + 30, rnd(-0.1, 1.1) * H];
      if (s === 2) return [rnd(-0.1, 1.1) * W, H + 30];
      return [-30, rnd(-0.1, 1.1) * H];
    };

    const make = (now, delay = 0) => {
      const p0 = edge(), p3 = edge();
      let c1, c2;
      if (Math.random() < 0.5) {
        // puntos de control cruzados: la curva hace un lazo
        const cx = rnd(0.2, 0.8) * W, cy = rnd(0.25, 0.75) * H, r = rnd(0.35, 0.7) * Math.min(W, H);
        const flip = Math.random() < 0.5 ? 1 : -1;
        c1 = [cx + r * flip, cy - r * 0.7]; c2 = [cx - r * flip, cy - r * 0.7];
      } else {
        c1 = [rnd(0.1, 0.9) * W, rnd(0.1, 0.9) * H]; c2 = [rnd(0.1, 0.9) * W, rnd(0.1, 0.9) * H];
      }
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, u = 1 - t;
        pts.push([
          u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p3[0],
          u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p3[1]
        ]);
      }
      return {
        pts, born: now + delay, draw: rnd(3500, 6500), hold: rnd(900, 2200), fade: rnd(2200, 3500),
        w: rnd(1, 1.8), col: COLS[Math.random() < 0.7 ? 0 : 1], a: rnd(0.18, 0.34)
      };
    };

    const count = () => (W < 700 ? 3 : 6);

    const frame = now => {
      raf = 0;
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      curves.forEach((c, k) => {
        const age = now - c.born;
        if (age < 0) return;
        let alpha = c.a;
        if (age > c.draw + c.hold) alpha = c.a * (1 - (age - c.draw - c.hold) / c.fade);
        if (alpha <= 0) { curves[k] = make(now, rnd(200, 1600)); return; }
        const p = Math.min(1, age / c.draw);
        const eased = 1 - Math.pow(1 - p, 2.2);
        const n = Math.max(1, Math.floor(eased * N));
        const [r, g, b] = c.col;
        ctx.beginPath();
        ctx.moveTo(c.pts[0][0], c.pts[0][1]);
        for (let i = 1; i <= n; i++) ctx.lineTo(c.pts[i][0], c.pts[i][1]);
        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = c.w;
        ctx.shadowColor = `rgba(${r},${g},${b},${(alpha * 0.9).toFixed(3)})`;
        ctx.shadowBlur = 8;
        ctx.stroke();
        if (p < 1) {
          // punta que "enciende" la línea mientras se dibuja
          ctx.beginPath();
          ctx.arc(c.pts[n][0], c.pts[n][1], c.w + 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,80,70,${Math.min(0.6, alpha * 1.8).toFixed(3)})`;
          ctx.fill();
        }
      });
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(frame);
    };

    const play = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
    resize();
    const now = performance.now();
    for (let i = 0; i < count(); i++) curves.push(make(now, i * rnd(600, 1400)));

    let rt = 0;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        resize();
        const t = performance.now();
        curves = Array.from({ length: count() }, (_, i) => make(t, i * 500));
      }, 150);
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { visible = es[0].isIntersecting; play(); }).observe(cv);
    } else { visible = true; play(); }
    document.addEventListener("visibilitychange", () => { if (document.hidden) { visible = false; } else { visible = true; play(); } });
  };

  document.querySelectorAll("canvas.lines").forEach(start);
}
