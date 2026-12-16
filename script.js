(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* theme */
  const root = document.documentElement;
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
  $('#theme').addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* mobile menu */
  const links = $('#links');
  $('#burger').addEventListener('click', () => links.classList.toggle('open'));
  $$('a', links).forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* typed text */
  const words = ['Software Engineer', 'Backend Developer', 'Algorithm Enthusiast', 'Security-minded Learner'];
  const el = $('#typed');
  let w = 0, c = 0, del = false;
  (function type() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(type, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(type, del ? 40 : 85);
  })();

  /* reveal on scroll (staggered) */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((n, i) => { n.style.setProperty('--d', (i % 4) * 0.08 + 's'); io.observe(n); });

  /* counters */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, to = parseFloat(b.dataset.count), dec = +(b.dataset.dec || 0);
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1400, 1);
      b.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
    co.unobserve(b);
  }), { threshold: .6 });
  $$('[data-count]').forEach(b => co.observe(b));

  /* scroll: progress bar, active link, to-top */
  const prog = $('#progress'), top = $('#toTop');
  const secs = $$('main section');
  const navLinks = $$('a', links);
  const onScroll = () => {
    const h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    top.classList.toggle('show', h.scrollTop > 600);
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* card tilt + spotlight */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
        card.style.transform = `perspective(800px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 7}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => card.style.transform = '');
    });
  }

  /* particle network background */
  const cv = $('#bg'), ctx = cv.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    const n = Math.min(60, Math.floor(innerWidth * innerHeight / 22000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35 * d, vy: (Math.random() - .5) * .35 * d, r: (Math.random() * 1.6 + .8) * d }));
  };
  resize(); addEventListener('resize', resize);
  addEventListener('mousemove', e => { const d = W / innerWidth; mouse.x = e.clientX * d; mouse.y = e.clientY * d; });
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const light = root.dataset.theme === 'light';
    const col = light ? '90,80,200' : '150,140,255';
    const max = 140 * (W / innerWidth);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, dm = Math.hypot(dx, dy);
      if (dm < 120 * (W / innerWidth)) { p.x += dx / dm * 1.2; p.y += dy / dm * 1.2; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${col},.7)`; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const ddx = pts[i].x - pts[j].x, ddy = pts[i].y - pts[j].y;
      if (ddx > max || ddy > max || -ddx > max || -ddy > max) continue;
      const d = Math.hypot(ddx, ddy);
      if (d < max) { ctx.strokeStyle = `rgba(${col},${(1 - d / max) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  };
  if (!reduce) draw();

  /* mouse effects: custom cursor, sparkle trail, click ripple, magnetic buttons, hero parallax */
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const dot = $('#cDot'), ring = $('#cRing');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, lastSpark = 0;
    document.body.classList.add('has-cursor');
    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      const now = performance.now();
      if (now - lastSpark > 70) {
        lastSpark = now;
        const s = document.createElement('i'); s.className = 'spark';
        s.style.left = mx + 'px'; s.style.top = my + 'px';
        s.style.setProperty('--dx', (Math.random() - .5) * 60 + 'px'); s.style.setProperty('--dy', (Math.random() * 50 + 10) + 'px');
        s.style.background = Math.random() > .5 ? 'var(--a1)' : 'var(--a2)';
        document.body.appendChild(s); setTimeout(() => s.remove(), 800);
      }
    }, { passive: true });
    const chips = $$('.chip'), av = $('.avatar');
    (function follow() {
      const vx = mx / innerWidth - .5, vy = my / innerHeight - .5;
      chips.forEach((c, i) => c.style.translate = `${vx * (14 + i * 6)}px ${vy * (14 + i * 6)}px`);
      if (av) av.style.translate = `${vx * -20}px ${vy * -20}px`;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`; rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(follow); })();
    const hov = 'a,button,.card,.project,.stat,.c-card,.chip';
    document.addEventListener('mouseover', e => ring.classList.toggle('hover', !!e.target.closest(hov)));
    addEventListener('mousedown', e => {
      ring.classList.add('down');
      const r = document.createElement('i'); r.className = 'ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      document.body.appendChild(r); setTimeout(() => r.remove(), 700);
    });
    addEventListener('mouseup', () => ring.classList.remove('down'));
    document.addEventListener('mouseleave', () => { dot.style.opacity = ring.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = ring.style.opacity = ''; });
    /* magnetic buttons */
    $$('.btn').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
  }

  $('#yr').textContent = new Date().getFullYear();
})();
