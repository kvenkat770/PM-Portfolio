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

/* ---------- Project modal ---------- */
const PROJECTS = {
  bimodal: {
    img: 'portfolio/img/work-1.png?v=1',
    eyebrow: 'Verizon · Conversational AI · 2023–24',
    title: 'Bi-Modal IVR — Voice + Chat self-service',
    lead: 'A unified self-service agent that lets customers move fluidly between voice and chat in a single session, resolving routine intents without an agent and handing off cleanly when they need one.',
    stats: [
      { v: '$3M', l: 'Saved per year' },
      { v: 'Voice + Chat', l: 'Single session' },
      { v: 'Verizon', l: 'Scale: national' },
    ],
    sections: [
      { h: 'The challenge', p: 'High call volumes were funneling routine, self-serviceable intents to live agents. The existing IVR was rigid and voice-only, so customers dropped off rather than complete tasks — driving cost and frustration on both sides.' },
      { h: 'What I built', p: 'I led product for a bi-modal IVR that pairs natural-language voice with a parallel chat channel, sharing one context model. I owned intent taxonomy, the routing and hand-off logic to live agents, and the success metrics that defined "contained" vs. "escalated" sessions.' },
      { h: 'Impact', p: 'Containment on targeted intents rose sharply, removing roughly $3M of annual call-handling cost while keeping CSAT steady — customers finished tasks faster and only reached an agent when they truly needed one.' },
    ],
  },
  personalization: {
    img: 'portfolio/img/work-2.png?v=1',
    eyebrow: 'Verizon · Personalization · 2022–23',
    title: 'Personalization × Apple Messaging',
    lead: 'A behavior-driven personalization layer delivered through Apple Messaging for Business, surfacing the right upgrade and trade-in offers to the right customers at the right moment.',
    stats: [
      { v: '+$1.3M', l: 'Incremental revenue' },
      { v: '+13%', l: 'Trade-in lift' },
      { v: 'AI / ML', l: 'On customer behavior' },
    ],
    sections: [
      { h: 'The challenge', p: 'Generic upgrade messaging converted poorly. Customers received offers that ignored their device age, plan, and history — so high-intent users were under-served and the rest tuned out.' },
      { h: 'What I built', p: 'I shipped a personalization engine that scored customers on upgrade and trade-in propensity using behavioral and account signals, then delivered tailored offers inside Apple Messaging. I defined the segmentation, the offer logic, and the experiment design.' },
      { h: 'Impact', p: 'Personalized journeys drove a 13% lift in trade-ins and roughly $1.3M in incremental revenue, validated against a holdout — proving the model and the channel before broader rollout.' },
    ],
  },
  salesbot: {
    img: 'portfolio/img/work-3.png?v=1',
    eyebrow: 'Verizon · AI Sales Bot · 2023',
    title: 'Sales Chatbot personalization',
    lead: 'A conversational sales assistant that adapts its recommendations and copy to each visitor, turning a static product chat into a guided, personalized buying path.',
    stats: [
      { v: '+40%', l: 'Click-through' },
      { v: 'AI Sales Bot', l: 'Conversational' },
      { v: 'Real-time', l: 'Personalization' },
    ],
    sections: [
      { h: 'The challenge', p: 'The sales chatbot treated every visitor identically, leading with the same products and prompts. Engagement stalled because the experience never reflected what a given customer was actually shopping for.' },
      { h: 'What I built', p: 'I drove personalization into the bot — dynamic recommendations, contextual prompts, and offer surfacing based on browse and account signals. I prioritized the model inputs and ran the A/B program that proved each change.' },
      { h: 'Impact', p: 'Personalized recommendations lifted click-through by 40%, moving more shoppers from idle chat into qualified, intent-rich conversations.' },
    ],
  },
  ddos: {
    img: 'portfolio/img/work-4.png?v=1',
    eyebrow: 'Incedo · B2B SaaS · 0→1',
    title: 'DDoS Threat Intelligence cloud platform',
    lead: 'A zero-to-one B2B SaaS platform that aggregates and operationalizes DDoS threat intelligence, giving security teams a live view of attack signals and a prioritized response workflow.',
    stats: [
      { v: '0→1', l: 'New product' },
      { v: 'B2B SaaS', l: 'Cloud platform' },
      { v: '40+', l: 'Stakeholders aligned' },
    ],
    sections: [
      { h: 'The challenge', p: 'Threat data lived in silos and arrived too late to act on. There was no single product surface where security teams could see DDoS signals, assess severity, and decide what to do — and no roadmap to build one.' },
      { h: 'What I built', p: 'I owned product from the ground up: discovery with security teams, the data model for ingesting and scoring threat intel, and a prioritized roadmap I drove across 40+ stakeholders. I defined the MVP that proved the platform was worth scaling.' },
      { h: 'Impact', p: 'The platform took DDoS intelligence from scattered feeds to a single, actionable cloud product — establishing the foundation and stakeholder alignment for a new B2B SaaS line.' },
    ],
  },
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  const imgEl = document.getElementById('pm-img');
  const eyebrowEl = document.getElementById('pm-eyebrow');
  const titleEl = document.getElementById('pm-title');
  const leadEl = document.getElementById('pm-lead');
  const statsEl = document.getElementById('pm-stats');
  const sectionsEl = document.getElementById('pm-sections');
  const scrollEl = modal.querySelector('.pm-scroll');

  function open(key) {
    const p = PROJECTS[key];
    if (!p) return;
    imgEl.src = p.img; imgEl.alt = p.title;
    eyebrowEl.textContent = p.eyebrow;
    titleEl.textContent = p.title;
    leadEl.textContent = p.lead;
    statsEl.innerHTML = p.stats.map(s => `<div class="pm-stat"><div class="v">${s.v}</div><div class="l">${s.l}</div></div>`).join('');
    sectionsEl.innerHTML = p.sections.map(s => `<div class="pm-sec"><h4>${s.h}</h4><p>${s.p}</p></div>`).join('');
    if (scrollEl) scrollEl.scrollTop = 0;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pm-lock');
  }
  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pm-lock');
  }

  document.querySelectorAll('.card[data-project]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      open(card.dataset.project);
    });
  });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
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
  initProjectModal();

  runLoader(() => {
    heroEntrance();
  });
});
