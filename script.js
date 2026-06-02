/* ---------------------------------------------------------------- theme */

const root = document.documentElement;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle = document.querySelector('#theme-toggle');
const toggleLabel = document.querySelector('[data-theme-label]');
const THEME_KEY = 'ebg-theme';

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (toggleLabel) toggleLabel.textContent = theme === 'dark' ? 'Night chart' : 'Paper chart';
  if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'light'));
}

const stored = localStorage.getItem(THEME_KEY);
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(stored || (prefersLight ? 'light' : 'dark'));

toggle?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

/* --------------------------------------------------------------- projects */

const grid = document.querySelector('#project-grid');

// per-category SVG chart motif — evokes what each tool actually does
const MOTIFS = {
  housing: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><polyline class="m-stroke" points="6,70 6,42 30,42 30,58 54,58 54,30 78,30 78,50"/><rect class="m-fill" x="92" y="36" width="14" height="48" opacity="0.5"/><rect class="m-fill" x="112" y="24" width="14" height="60"/><rect class="m-fill" x="132" y="46" width="14" height="38" opacity="0.5"/><circle class="m-dot" cx="170" cy="34" r="5"/></svg>`,
  finance: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><rect class="m-fill" x="14" y="50" width="16" height="34" opacity="0.5"/><rect class="m-fill" x="40" y="34" width="16" height="50"/><rect class="m-fill" x="66" y="44" width="16" height="40" opacity="0.6"/><rect class="m-fill" x="92" y="22" width="16" height="62"/><rect class="m-fill" x="118" y="40" width="16" height="44" opacity="0.6"/><polyline class="m-stroke" points="22,46 48,30 74,40 100,18 126,36 152,22 178,30"/></svg>`,
  transit: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><path class="m-stroke" d="M8 76 C46 76 50 24 92 24 S150 60 192 18"/><circle class="m-dot" cx="8" cy="76" r="5"/><circle class="m-dot" cx="92" cy="24" r="5"/><circle class="m-dot" cx="192" cy="18" r="5"/></svg>`,
  travel: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><path class="m-stroke" style="stroke-dasharray:5 6" d="M22 70 L70 40 L120 64 L176 26"/><circle class="m-dot" cx="22" cy="70" r="5"/><circle class="m-dot" cx="70" cy="40" r="5"/><circle class="m-dot" cx="120" cy="64" r="5"/><circle class="m-dot" cx="176" cy="26" r="5"/></svg>`,
  strategy: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><rect class="m-stroke" x="20" y="20" width="42" height="56" rx="5"/><rect class="m-stroke" x="78" y="20" width="42" height="56" rx="5" opacity="0.7"/><rect class="m-fill" x="136" y="20" width="42" height="56" rx="5" opacity="0.5"/><circle class="m-dot" cx="41" cy="48" r="6"/></svg>`,
  agents: `<svg viewBox="0 0 200 96" preserveAspectRatio="none"><line class="m-stroke" x1="40" y1="48" x2="100" y2="24"/><line class="m-stroke" x1="40" y1="48" x2="100" y2="72"/><line class="m-stroke" x1="100" y1="24" x2="160" y2="48"/><line class="m-stroke" x1="100" y1="72" x2="160" y2="48"/><circle class="m-dot" cx="40" cy="48" r="6"/><circle class="m-dot" cx="100" cy="24" r="6"/><circle class="m-dot" cx="100" cy="72" r="6"/><circle class="m-dot" cx="160" cy="48" r="6"/></svg>`,
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

function tagList(tags) {
  return (tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('');
}

function card(project, i) {
  const idx = String(i + 1).padStart(2, '0');
  const motif = MOTIFS[project.category] || MOTIFS.travel;
  const demo = project.demoUrl
    ? `<a class="demo" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener">Live demo ↗</a>`
    : '';
  const repoClass = project.demoUrl ? 'repo' : 'repo-only';
  return `
    <article class="project-card" data-cat="${escapeHtml(project.category || 'travel')}" style="--i:${i}">
      <div class="card-top">
        <span class="card-index">${idx}</span>
        <span class="card-coords">${escapeHtml(project.coords || '')}</span>
      </div>
      <div class="card-motif" aria-hidden="true">${motif}</div>
      <div class="card-body">
        <p class="card-type">${escapeHtml(project.type)}</p>
        <h3>${escapeHtml(project.name)}</h3>
      </div>
      <p class="description">${escapeHtml(project.description)}</p>
      <div class="tags" aria-label="${escapeHtml(project.name)} stack">${tagList(project.stack)}</div>
      <div class="links">
        <a class="${repoClass}" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener">Source ↗</a>
        ${demo}
      </div>
    </article>
  `;
}

function revealCards() {
  const cards = grid.querySelectorAll('.project-card');
  if (!('IntersectionObserver' in window)) {
    cards.forEach((c) => c.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = (Number(el.style.getPropertyValue('--i')) % 3) * 90;
          setTimeout(() => el.classList.add('in'), delay);
          obs.unobserve(el);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' }
  );
  cards.forEach((c) => io.observe(c));
}

function countUp(el, to, total, ms = 900) {
  if (prefersReduced) {
    el.textContent = `${to} / ${total}`;
    return;
  }
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${Math.round(eased * to)} / ${total}`;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

async function loadProjects() {
  try {
    const response = await fetch('./projects.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    grid.innerHTML = projects.map(card).join('');
    grid.setAttribute('aria-busy', 'false');

    const liveCount = projects.filter((p) => p.demoUrl).length;
    const counter = document.querySelector('[data-count-live]');
    if (counter) countUp(counter, liveCount, projects.length);

    revealCards();
  } catch (error) {
    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = `
      <p class="card-error">
        Could not load the project log (${escapeHtml(error.message)}).
        Serve the site over HTTP (e.g. <code>python3 -m http.server</code>) so projects.json can be fetched.
      </p>
    `;
  }
}

loadProjects();

/* ----------------------------------------------------- chart instruments */

const SVGNS = 'http://www.w3.org/2000/svg';

function buildGraticule() {
  const host = document.querySelector('.grat-ticks');
  if (!host) return;
  const mk = (tag, attrs, text) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (text != null) el.textContent = text;
    host.appendChild(el);
  };
  // longitude ticks along top + bottom
  for (let x = 46; x <= 474; x += 32) {
    const major = (x - 46) % 96 === 0;
    mk('line', { x1: x, y1: 6, x2: x, y2: major ? 16 : 11 });
    mk('line', { x1: x, y1: 554, x2: x, y2: major ? 544 : 549 });
  }
  // latitude ticks along left + right
  for (let y = 46; y <= 514; y += 32) {
    const major = (y - 46) % 96 === 0;
    mk('line', { x1: 6, y1: y, x2: major ? 16 : 11, y2: y });
    mk('line', { x1: 514, y1: y, x2: major ? 504 : 509, y2: y });
  }
  // a few coordinate labels
  mk('text', { x: 142, y: 26, 'text-anchor': 'middle' }, '122°W');
  mk('text', { x: 334, y: 26, 'text-anchor': 'middle' }, '118°W');
  mk('text', { x: 24, y: 144, 'text-anchor': 'start' }, '48°N');
  mk('text', { x: 24, y: 336, 'text-anchor': 'start' }, '40°N');
}
buildGraticule();

/* mouse parallax + crosshair over the chart */
const chart = document.querySelector('#chart');
const crosshair = document.querySelector('.chart-crosshair');
const layers = [...document.querySelectorAll('.chart .layer')];

if (chart && !prefersReduced) {
  let raf = 0;
  let target = { x: 0, y: 0 };
  chart.addEventListener('pointermove', (e) => {
    const r = chart.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    target = { x: px - 0.5, y: py - 0.5 };
    if (crosshair) {
      crosshair.style.setProperty('--cx', `${px * 100}%`);
      crosshair.style.setProperty('--cy', `${py * 100}%`);
    }
    if (!raf) raf = requestAnimationFrame(apply);
  });
  chart.addEventListener('pointerleave', () => {
    target = { x: 0, y: 0 };
    if (!raf) raf = requestAnimationFrame(apply);
  });
  function apply() {
    raf = 0;
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 0;
      layer.style.transform = `translate(${(-target.x * depth).toFixed(2)}px, ${(-target.y * depth).toFixed(2)}px)`;
    });
  }
}

/* depth-rail scroll progress + section index */
const railFill = document.querySelector('[data-rail-fill]');
const railLabel = document.querySelector('[data-rail-label]');
const sections = ['top', 'projects', 'stack'];

function updateRail() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  if (railFill) railFill.style.height = `${(pct * 100).toFixed(1)}%`;
  if (railLabel) {
    const mid = window.scrollY + window.innerHeight / 2;
    let active = 0;
    sections.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= mid) active = i;
    });
    railLabel.textContent = String(active).padStart(2, '0');
  }
}
window.addEventListener('scroll', updateRail, { passive: true });
window.addEventListener('resize', updateRail);
updateRail();

/* live UTC clock in the chart readout */
const clock = document.querySelector('[data-clock]');
if (clock) {
  const tick = () => {
    const t = new Date().toISOString().slice(11, 19);
    clock.textContent = `${t}Z`;
  };
  tick();
  if (!prefersReduced) setInterval(tick, 1000);
}
