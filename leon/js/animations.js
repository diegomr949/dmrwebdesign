(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = x => Math.min(1, Math.max(0, x)), ramp = (a, b, p) => clamp((p - a) / (b - a));

  // Nombre letra por letra (para la revelación del cartel)
  const h1 = $(".board h1"); h1.innerHTML = [...h1.textContent].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  // Melena: polígonos de picos generados una sola vez
  const star = (n, ro, ri) => "polygon(" + Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n, r = i % 2 ? ri : ro; return `${(50 + r * Math.sin(a)).toFixed(1)}% ${(50 - r * Math.cos(a)).toFixed(1)}%`; }).join(",") + ")";
  [[30, 50, 40], [26, 50, 41], [22, 50, 43]].forEach((v, k) => $$(".mane i")[k].style.clipPath = star(...v));
  // Rayos del sol de la fecha
  $("#rays").innerHTML = Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="-58" x2="0" y2="-${i % 2 ? 72 : 90}" transform="rotate(${i * 22.5})"/>`).join("");
  if (rm) { $$("[data-anim]").forEach(e => e.classList.add("in")); return; }

  // Entradas al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .18 });
  $$("[data-anim]").forEach(e => io.observe(e));

  // Polvo y brillos dorados (livianos, solo transform/opacity)
  $$(".fx").forEach((fx, k) => { for (let i = 0; i < (k ? 12 : 16); i++) {
    const s = document.createElement("i"), z = 3 + Math.random() * 7;
    s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${10 + Math.random() * 10}s;animation-delay:${-Math.random() * 14}s;--dx:${(Math.random() - .5) * 90}px`; fx.appendChild(s); } });

  const reel = $("#prologo"), s1 = $(".s1"), s2 = $(".s2"), flash = $(".flash"), c1 = $(".c1"), c2 = $(".c2"), dawn = $(".dawn");
  const up = $(".up"), bar = $(".prog i");
  let tick = false;
  const frame = () => {
    tick = false;
    const r = reel.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight));
    reel.style.setProperty("--p", p.toFixed(4));
    s1.style.opacity = 1 - ramp(.26, .38, p); s2.style.opacity = ramp(.29, .4, p);
    flash.style.opacity = Math.max(0, 1 - Math.abs(p - .31) / .07) * .9;
    const a = ramp(.46, .53, p), b = ramp(.67, .73, p), c = ramp(.74, .82, p);
    c1.style.opacity = a * (1 - b); c1.style.transform = `translate3d(0,${(1 - a) * 24 - b * 18}px,0) scale(${.94 + .06 * a})`;
    c2.style.opacity = c; c2.style.transform = `translate3d(0,${(1 - c) * 26}px,0) scale(${.9 + .1 * c})`;
    dawn.style.opacity = ramp(.9, 1, p);
    // parallax suave de elementos sueltos
    $$("[data-par]").forEach(el => { const q = el.getBoundingClientRect(); el.style.translate = `0 ${((q.top + q.height / 2 - innerHeight / 2) * el.dataset.par).toFixed(1)}px`; });
    bar.style.transform = `scaleX(${(scrollY / (document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`;
    up.classList.toggle("show", scrollY > innerHeight);
  };
  // Montaje: cada pantalla inicia su plano de cámara al entrar
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io2.unobserve(e.target); } }), { threshold: .35 });
  $$(".scr").forEach(s => io2.observe(s));

  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("resize", frame); frame();
})();
