/* ============================================================
   Kumar Venkatesan — AI PM Portfolio  ·  app.js
   ============================================================ */

/* ---------- HLS video helper ---------- */
function attachHls(video, src) {
  if (!video) return;
  if (window.Hls && window.Hls.isSupported()) {
    const hls = new window.Hls({ enableWorker: true });
    hls.loadSource(src);
    hls.attachMedia(video);
    hls.on(window.Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = src;
    video.play().catch(() => {});
  }
}

/* ---------- Loading screen ---------- */
function runLoader(done) {
  const loader = document.getElementById('loader');
  const countEl = document.getElementById('loader-count');
  const barEl = document.getElementById('loader-bar-fill');
  const wordEl = document.getElementById('loader-word');
  const words = ['Discover', 'Define', 'Deliver'];

  let wi = 0;
  const cycle = () => {
    wordEl.textContent = words[wi % words.length];
    wordEl.classList.remove('word-anim');
    void wordEl.offsetWidth;
    wordEl.classList.add('word-anim');
    wi++;
  };
  cycle();
  const wordTimer = setInterval(cycle, 900);

  const DURATION = 2700;
  const start = performance.now();
  function frame(now) {
    const t = Math.min((now - start) / DURATION, 1);
    const count = Math.round(t * 100);
    countEl.textContent = String(count).padStart(3, '0');
    barEl.style.transform = `scaleX(${count / 100})`;
    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      clearInterval(wordTimer);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.classList.remove('loading');
        done && done();
      }, 400);
    }
  }
  requestAnimationFrame(frame);
}

/* ---------- Navbar scroll shadow + active link ---------- */
function initNav() {
  const pill = document.getElementById('nav-pill');
  const links = [...document.querySelectorAll('.nav-link')];
  const onScroll = () => {
    pill.classList.toggle('scrolled', window.scrollY > 100);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // active link via section observers
  const map = { home: 'hero', work: 'work', resume: 'stats' };
  const sections = {};
  links.forEach(l => {
    const id = map[l.dataset.target];
    if (id) sections[id] = l;
  });
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = sections[e.target.id];
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  Object.keys(sections).forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
}

/* ---------- Hero role cycling ---------- */
function initRoles() {
  const el = document.getElementById('role-word');
  if (!el) return;
  const roles = (el.dataset.roles || '').split('|');
  let i = 0;
  setInterval(() => {
    i = (i + 1) % roles.length;
    el.textContent = roles[i];
    el.classList.remove('role-fade');
    void el.offsetWidth;
    el.classList.add('role-fade');
  }, 2200);
}

/* ---------- GSAP hero entrance ---------- */
function heroEntrance() {
  if (!window.gsap) return;
  const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.name-reveal', { opacity: 0, y: 50, duration: 1.2, delay: 0.1 });
  tl.from('.blur-in', { opacity: 0, filter: 'blur(10px)', y: 20, duration: 1, stagger: 0.1 }, '-=0.8');
}

/* ---------- Reveal on scroll (IntersectionObserver) ---------- */
function initReveals() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -100px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ---------- GSAP scroll parallax for Explorations ---------- */
function initParallax() {
  if (!window.gsap || !window.ScrollTrigger) return;
  window.gsap.registerPlugin(window.ScrollTrigger);

  const pin = document.querySelector('.explore-pin');
  const section = document.getElementById('explore');
  if (pin && section) {
    window.ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', pin: pin, pinSpacing: false });
  }
  // columns drift at different speeds
  const colA = document.querySelector('.pcol.a');
  const colB = document.querySelector('.pcol.b');
  if (colA) window.gsap.to(colA, { yPercent: -22, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 } });
  if (colB) window.gsap.to(colB, { yPercent: -42, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 } });
}

/* ---------- GSAP marquee ---------- */
function initMarquee() {
  if (!window.gsap) return;
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  window.gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
}

/* ---------- Boot ---------- */
window.addEventListener('DOMContentLoaded', () => {
  // Hero now uses a direct MP4 src in the markup; only the footer streams via HLS.
  const heroVid = document.getElementById('hero-video');
  if (heroVid) {
    heroVid.muted = true;
    const tryPlay = () => heroVid.play().catch(() => {});
    tryPlay();
    heroVid.addEventListener('loadeddata', tryPlay, { once: true });
    document.addEventListener('click', tryPlay, { once: true });
  }
  attachHls(document.getElementById('footer-video'), window.__HLS_SRC);

  initNav();
  initRoles();
  initReveals();
  initParallax();
  initMarquee();

  runLoader(() => {
    heroEntrance();
  });
});
