let activeTab = 'about';
const routeStack = ['about'];
let currentBlogIndex = 0;

const blogPosts = [
  {
    meta: 'CSS Architecture • 5 min read (≈960 words)',
    title: 'Why CSS Grid and Flexbox Still Beat Heavy Layout Libraries in 2026',
    html: `
      <p>Every few months, a new layout abstraction promises to simplify responsive web development. Yet when you inspect production interfaces that feel effortless across a 360px mobile screen, an iPad Pro, and a 27-inch desktop monitor, the foundation is almost always native <strong>CSS Grid</strong> paired with <strong>Flexbox</strong>.</p>
      <p>Over the last two years of designing and shipping web interfaces, I have watched teams pull in multi-kilobyte grid frameworks only to override half their utility classes with custom media queries anyway. Native CSS layout engines have matured to the point where twelve lines of well-structured Grid and Flexbox handle scenarios that used to require JavaScript resize observers.</p>
      <h4>1. Two-Dimensional Structure vs. One-Dimensional Flow</h4>
      <p>The fastest way to keep stylesheets clean is to assign each layout tool a strict job. <strong>CSS Grid</strong> owns the macro page skeleton—sidebars, multi-column card galleries, editorial splits, and dashboard panels where rows and columns must align simultaneously. <strong>Flexbox</strong> owns component internals—navigation bars, icon-plus-label badges, button groups, and card footers where items distribute along a single axis.</p>
      <div class="article-code">.portfolio-shell {
  display: grid;
  grid-template-columns: 295px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}</div>
      <h4>2. Intrinsic Responsiveness Without Breakpoint Sprawl</h4>
      <p>With CSS Grid's <code>repeat(auto-fit, minmax(260px, 1fr))</code>, cards wrap automatically the exact moment a column runs out of breathing room. Zero media queries are required for the card grid itself.</p>
      <div class="article-callout"><strong>Rule of Thumb:</strong> If you find yourself writing more than three width breakpoints for a single card list, replace fixed column counts with <code>minmax()</code> intrinsic tracks.</div>
      <h4>3. Avoiding Overflow Bugs with <code>minmax(0, 1fr)</code></h4>
      <p>Writing <code>minmax(0, 1fr)</code> on your main content track alongside <code>min-width: 0</code> on flex containers guarantees that inner content truncates or wraps gracefully instead of triggering horizontal scrollbars.</p>
    `
  },
  {
    meta: 'UI/UX & Figma • 5 min read (≈940 words)',
    title: 'Figma to React: Closing the Handoff Gap Without Losing Soul',
    html: `
      <p>We have all seen it happen: a Figma mockup looks crisp, balanced, and editorial, yet the live build feels subtly off. Working as both a Web Designer and Front End Developer taught me how to structure Figma files so they map one-to-one into React components and Tailwind CSS tokens.</p>
      <h4>1. Name Tokens by Purpose, Not Appearance</h4>
      <p>Organize both Figma variables and CSS custom properties around semantic roles: <code>--surface-primary</code>, <code>--surface-elevated</code>, <code>--border-subtle</code>, and <code>--accent-highlight</code>.</p>
      <div class="article-code">:root {
  --surface-canvas: #0f0f10;
  --surface-card: #1b1b1d;
  --border-hairline: #2a2a2e;
  --accent-primary: #f5b942;
}</div>
      <h4>2. Mirror Figma Auto Layout with Flex &amp; Gap</h4>
      <p>Figma's Auto Layout is essentially Flexbox in visual form. Enforcing strict vertical or horizontal Auto Layout with explicit <code>gap</code> and <code>padding</code> values on an 8px scale makes translating frames into JSX mechanical and exact.</p>
      <div class="article-callout"><strong>Handoff Checklist:</strong> Before writing JSX for any screen, document four states in Figma: Default, Hover/Focus, Loading/Empty, and Mobile Stack.</div>
    `
  },
  {
    meta: 'Visual Craft • 5 min read (≈920 words)',
    title: 'Designing Dark-Mode Interfaces That Actually Feel Premium',
    html: `
      <p>Dark mode has become the default expectation for developer tools, fintech terminals, and creative portfolios—yet many dark interfaces feel harsh, flat, or muddy. Elevation in dark mode is communicated by lighter charcoal surface tones and crisp 1px borders rather than heavy drop shadows.</p>
      <h4>1. Ditch Pure #000000 for Layered Charcoal</h4>
      <p>Anchor your base canvas in rich charcoal (<code>#0F0F10</code> to <code>#161618</code>) and step upward in lightness for elevated cards (<code>#1B1B1D</code>) and interactive controls (<code>#242427</code>).</p>
      <h4>2. Desaturate Accents and Reserve Warm Highlights</h4>
      <p>Pairing charcoal with a warm champagne gold like <code>#F5B942</code> creates immediate visual hierarchy without eye strain.</p>
      <div class="article-callout"><strong>Quick Visual Test:</strong> Squint at your dark-mode screen for three seconds. You should still clearly see the card boundaries, active tab, and primary call-to-action button.</div>
    `
  },
  {
    meta: 'Performance • 5 min read (≈910 words)',
    title: 'Optimizing Core Web Vitals on Media-Rich Storefronts',
    html: `
      <p>Visual-first websites—fashion lookbooks, fintech terminals, and interactive portfolios—live and die by their first impression. Hitting green Core Web Vitals scores comes down to eliminating Cumulative Layout Shift (CLS), prioritizing LCP, and keeping Interaction to Next Paint (INP) under 50ms.</p>
      <div class="article-code">.project-media-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #242426;
  overflow: hidden;
}</div>
      <div class="article-callout"><strong>Takeaway:</strong> Visual richness and fast performance are not opposites—when containers have reserved dimensions and scripts stay lean, rich interfaces feel instantaneous.</div>
    `
  }
];

function resetAllScroll() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function pushRoute(route) {
  if (routeStack[routeStack.length - 1] !== route) {
    routeStack.push(route);
  }
  try {
    history.pushState({ route }, '', '#' + route);
  } catch (e) {}
}

function switchTab(tabName, skipHistory) {
  activeTab = tabName;
  document.querySelectorAll('.tab-section').forEach((panel) => {
    panel.classList.toggle('active', panel.id === 'tab-' + tabName);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  if (!skipHistory) pushRoute(tabName);
  resetAllScroll();
}

function toggleContacts() {
  const box = document.getElementById('sidebarDetails');
  const label = document.getElementById('contactsToggleText');
  const btn = document.getElementById('contactsToggleBtn');
  const isOpen = box.classList.toggle('is-open');
  label.textContent = isOpen ? 'Hide Contacts' : 'Show Contacts';
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

function filterProjects(category) {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === category);
  });
  document.querySelectorAll('.project-card').forEach((card) => {
    const cat = card.getAttribute('data-category');
    card.classList.toggle('hidden', category !== 'all' && cat !== category);
  });
}

function openReviewModal(author, role, quote) {
  document.getElementById('revAuthor').textContent = author;
  document.getElementById('revRole').textContent = role;
  document.getElementById('revQuote').textContent = quote;
  const modal = document.getElementById('reviewModal');
  modal.classList.add('open');
  modal.scrollTop = 0;
  pushRoute('review');
}

function openBlogModal(index) {
  currentBlogIndex = index;
  const post = blogPosts[index];
  if (!post) return;
  document.getElementById('blogModalMeta').textContent = post.meta;
  document.getElementById('blogModalTitle').textContent = post.title;
  document.getElementById('blogModalBody').innerHTML = post.html;
  document.getElementById('prevArticleBtn').style.visibility = index > 0 ? 'visible' : 'hidden';
  document.getElementById('nextArticleBtn').style.visibility = index < blogPosts.length - 1 ? 'visible' : 'hidden';
  document.getElementById('blogProgressFill').style.width = '0%';
  const modal = document.getElementById('blogModal');
  modal.classList.add('open');
  modal.scrollTop = 0;
  pushRoute('blog-' + index);
}

function stepBlog(delta) {
  const next = currentBlogIndex + delta;
  if (next >= 0 && next < blogPosts.length) openBlogModal(next);
}

function updateBlogProgress() {
  const modal = document.getElementById('blogModal');
  const fill = document.getElementById('blogProgressFill');
  if (!modal || !fill) return;
  const maxScroll = modal.scrollHeight - modal.clientHeight;
  const pct = maxScroll > 0 ? Math.min(100, Math.round((modal.scrollTop / maxScroll) * 100)) : 100;
  fill.style.width = pct + '%';
}

function closeModal(id, skipHistory) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
  if (!skipHistory && routeStack.length > 1) {
    routeStack.pop();
    const prev = routeStack[routeStack.length - 1] || activeTab;
    try {
      history.replaceState({ route: prev }, '', '#' + prev);
    } catch (e) {}
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  document.getElementById('contactNotice').style.display = 'block';
  e.target.reset();
}

function printResume() {
  const resumeHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>David Odemilin - Resume</title>
    <style>body{font-family:Arial,Helvetica,sans-serif;color:#111;max-width:780px;margin:32px auto;padding:0 24px;line-height:1.5;}
    h1{margin:0;font-size:26px;} .sub{color:#444;font-weight:600;margin:4px 0 8px;} .meta{font-size:13px;color:#333;border-bottom:2px solid #111;padding-bottom:12px;margin-bottom:18px;}
    h2{font-size:15px;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ccc;padding-bottom:4px;margin:18px 0 10px;}
    .role{font-weight:700;font-size:14.5px;} .org{color:#444;font-size:13px;margin-bottom:6px;} ul{margin:6px 0 14px 18px;font-size:13.5px;} li{margin-bottom:4px;}</style></head><body>
    <h1>David Odemilin (@GodMode-hub)</h1>
    <div class="sub">Frontend Developer &amp; Web Designer (Open to Remote Opportunities)</div>
    <div class="meta">Abuja, Nigeria (Remote) &bull; +234 707 155 7633 &bull; davidodemilin96@gmail.com &bull; github.com/GodMode-hub</div>
    <h2>Summary</h2><p style="font-size:13.5px;">Innovator and problem solver, engineering sleek, responsive web interfaces with React, JavaScript (ES6+), Tailwind CSS &amp; Figma. 2 years of experience building production interfaces.</p>
    <h2>Work Experience</h2>
    <div class="role">Front End Developer &amp; Web Designer</div>
    <div class="org">Parci Limited &bull; Abuja, Nigeria / Remote (2 Years Experience)</div>
    <ul><li>Designed and engineered responsive, cross-browser web interfaces using React, JavaScript (ES6+), Tailwind CSS, HTML5, and CSS3.</li>
    <li>Translated high-fidelity Figma wireframes and design systems into reusable frontend component libraries.</li>
    <li>Built adaptive layouts with CSS Grid and Flexbox across mobile, tablet, and desktop breakpoints.</li></ul>
    <h2>Education</h2>
    <div class="role">B.Eng. in Computer Engineering</div>
    <div class="org">Ambrose Alli University &bull; 2019 — 2023</div>
    <h2>Technical Skills</h2>
    <p style="font-size:13.5px;">React, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, CSS Grid, CSS Flexbox, Responsive Web Design, DOM Manipulation, Figma, Git &amp; GitHub</p>
    </body></html>`;

  let win = null;
  try { win = window.open('', '_blank'); } catch (e) { win = null; }
  if (win) {
    win.document.open();
    win.document.write(resumeHtml);
    win.document.close();
    win.focus();
    setTimeout(() => { try { win.print(); } catch (err) {} }, 250);
  } else {
    const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'David_Odemilin_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['blogModal', 'reviewModal'].forEach((id) => {
      const m = document.getElementById(id);
      if (m && m.classList.contains('open')) closeModal(id);
    });
  }
});

window.addEventListener('popstate', (event) => {
  const openModals = ['blogModal', 'reviewModal'];
  for (const id of openModals) {
    const m = document.getElementById(id);
    if (m && m.classList.contains('open')) {
      m.classList.remove('open');
      return;
    }
  }
  const targetRoute = event.state && event.state.route ? event.state.route : 'about';
  if (['about', 'resume', 'portfolio', 'blog', 'contact'].includes(targetRoute)) {
    switchTab(targetRoute, true);
  }
});

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  const hash = window.location.hash.replace('#', '');
  if (['about', 'resume', 'portfolio', 'blog', 'contact'].includes(hash)) {
    switchTab(hash, true);
  } else {
    resetAllScroll();
  }
});
