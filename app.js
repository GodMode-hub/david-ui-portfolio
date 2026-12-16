/*
 * Cursor spotlight effect for bento tiles.
 * Updates CSS custom properties relative to each card so the radial glow tracks the pointer
 * without triggering layout recalculations.
 */
document.querySelectorAll('.bento-tile').forEach((tile) => {
  tile.addEventListener('mousemove', (e) => {
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    tile.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

/*
 * Active-section scroll-spy for both desktop topbar and mobile strip.
 * Keeps the active pill centered in the horizontal mobile nav when scrolling.
 */
const sectionIds = ['overview', 'work', 'experience', 'notes', 'contact'];
const navLinks = Array.from(document.querySelectorAll('.top-nav a[data-section], .mobile-nav-strip a[data-section]'));

function setActiveNav(id) {
  if (!id) return;
  navLinks.forEach((link) => {
    const isActive = link.dataset.section === id;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
      if (link.closest('.mobile-nav-strip')) {
        link.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function updateActiveSectionFromScroll() {
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;

  // Snap to the last section when scrolled near the footer so short contact blocks still activate
  const scrollY = window.scrollY;
  const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
  if (nearBottom) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }

  // Offset by header height (~150px) so the active state switches right as a section clears the sticky bar
  const triggerLine = scrollY + 150;
  let current = sections[0].id;
  for (const sec of sections) {
    if (sec.offsetTop <= triggerLine) {
      current = sec.id;
    }
  }
  setActiveNav(current);
}

// Throttle scroll-spy updates to one per animation frame to avoid jank on high-refresh displays
let scrollTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateActiveSectionFromScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  },
  { passive: true }
);

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setActiveNav(link.dataset.section);
  });
});

window.addEventListener('load', updateActiveSectionFromScroll);

/* Subtle Scroll Reveal for Sections */
if ('IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.section-block');
  revealTargets.forEach((el) => el.classList.add('reveal-up'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
}

/* Project Category Filter */
function filterProjects(category) {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cat === category);
  });
  document.querySelectorAll('.project-card').forEach((card) => {
    card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category);
  });
}

/* Command Palette (Ctrl+K / Cmd+K) */
const commands = [
  { label: 'Jump to Overview', hint: '#overview', action: () => { location.hash = '#overview'; setActiveNav('overview'); closeModal('cmdModal'); } },
  { label: 'Jump to Featured Projects', hint: '#work', action: () => { location.hash = '#work'; setActiveNav('work'); closeModal('cmdModal'); } },
  { label: 'Jump to Experience & Skills', hint: '#experience', action: () => { location.hash = '#experience'; setActiveNav('experience'); closeModal('cmdModal'); } },
  { label: 'Jump to Design & Code Notes', hint: '#notes', action: () => { location.hash = '#notes'; setActiveNav('notes'); closeModal('cmdModal'); } },
  { label: 'Jump to Contact & Hiring', hint: '#contact', action: () => { location.hash = '#contact'; setActiveNav('contact'); closeModal('cmdModal'); } },
  { label: 'Launch KINETIX Logistics Platform', hint: 'Vercel', action: () => window.open('https://kinetix-ops.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch NOMADIC Travel Booking', hint: 'Vercel', action: () => window.open('https://nomadic-stays.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch PULSEBEAT Audio Studio', hint: 'Vercel', action: () => window.open('https://pulsebeat-studio.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch VERVE Telehealth Portal', hint: 'Vercel', action: () => window.open('https://verve-health.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch VELOURA Next.js Store', hint: 'Next.js', action: () => window.open('https://veloura-nextjs.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch AURALIS Next.js Hardware Store', hint: 'Next.js', action: () => window.open('https://auralis-store-psi.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch VINCE TRADE Terminal', hint: 'Vercel', action: () => window.open('https://vince-trade-terminal.vercel.app/?from=portfolio', '_blank') },
  { label: 'Launch SOLACE Mindful Journal', hint: 'Vercel', action: () => window.open('https://solace-journal-sigma.vercel.app/?from=portfolio', '_blank') },
  { label: 'Download / Print Resume PDF', hint: 'PDF', action: () => { closeModal('cmdModal'); printResume(); } },
  { label: 'Chat on WhatsApp', hint: 'WhatsApp', action: () => window.open('https://wa.me/2347042387220?text=Hi%20David%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.', '_blank', 'noopener') },
  { label: 'Copy Email (davidodemilin96@gmail.com)', hint: 'Clipboard', action: () => { copyEmail(); closeModal('cmdModal'); } },
  { label: 'Open GitHub Profile', hint: 'External', action: () => window.open('https://github.com/GodMode-hub', '_blank', 'noopener') },
  { label: 'Open Discord Profile', hint: 'External', action: () => window.open('https://discord.com/users/1575450080473780360', '_blank', 'noopener') }
];

function openCmdPalette() {
  document.getElementById('cmdModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('cmdInput');
  input.value = '';
  filterCmds();
  setTimeout(() => input.focus(), 50);
}

function filterCmds() {
  const q = (document.getElementById('cmdInput').value || '').toLowerCase();
  const list = document.getElementById('cmdList');
  list.innerHTML = '';
  commands.filter((c) => c.label.toLowerCase().includes(q)).forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item';
    btn.innerHTML = `<span>${c.label}</span><span style="font-size:11.5px; color:#71717a;">${c.hint}</span>`;
    btn.onclick = c.action;
    list.appendChild(btn);
  });
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCmdPalette();
  } else if (e.key === 'Escape') {
    ['cmdModal', 'blogModal', 'reviewModal'].forEach(closeModal);
  }
});

/* Modals & Full 2-Minute Technical Notes */
const blogPosts = [
  {
    meta: 'React & JavaScript (ES6+) • 2 min read',
    title: 'How I Architect Modular React & ES6+ Interfaces',
    html: `
      <p>Across my 4+ years of production frontend work—including <strong>Praci Limited</strong>, <strong>Homadil Realtor</strong>, and my independent flagship builds—the biggest difference between a fragile prototype and a maintainable product comes down to how state and UI boundaries are drawn from day one.</p>

      <h4>1. Separate Data Ownership from Presentation</h4>
      <p>Before writing JSX or DOM templates, I map every screen into two clear buckets: <strong>stateful containers</strong> (which own API data, filters, cart totals, or active asset tickers) and <strong>pure presentational components</strong> (which simply render props and emit intent callbacks). When a product card or order book row has zero hidden side effects, reusing it on a modal, mobile drawer, or checkout summary takes minutes instead of hours.</p>
      <ul>
        <li><strong>Single source of truth:</strong> Derived values like filtered product counts, subtotal discounts, or portfolio PnL are computed on the fly with pure functions rather than duplicated in state.</li>
        <li><strong>Predictable event flows:</strong> User actions pass explicit payloads (<code>{ id, size, qty }</code>) up to a central reducer or store function so state transitions are easy to trace and debug.</li>
        <li><strong>Isolated persistence:</strong> Reading and writing <code>localStorage</code> happens inside a small storage adapter with safe <code>try/catch</code> fallbacks so corrupted JSON never crashes the UI.</li>
      </ul>

      <h4>2. Lean ES6+ Patterns for Sub-50ms Interactions</h4>
      <p>Modern JavaScript gives us expressive, immutable primitives that keep UI updates clean and fast. I rely heavily on object destructuring, <code>Map</code>/<code>Set</code> lookups for O(1) checks (such as wishlist membership or active filters), and pure array pipelines (<code>filter</code>, <code>map</code>, <code>reduce</code>) to avoid accidental mutation bugs.</p>
      <div class="article-code">// Computing bag summary purely from state without side effects
const getBagSummary = (items, promoCode) =&gt; {
  const subtotal = items.reduce((sum, item) =&gt; sum + item.price * item.qty, 0);
  const discount = promoCode === 'VELOURA10' ? subtotal * 0.1 : 0;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
};</div>

      <h4>3. Micro-Interactions &amp; Accessibility Built In</h4>
      <p>Speed is only half the story—interfaces also need to feel intentional. I pair lightweight CSS transitions with keyboard ergonomics: <code>Escape</code> always dismisses active modals, <code>Ctrl+K</code> opens quick navigation, and interactive controls use semantic <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code> elements with visible focus rings rather than clickable <code>&lt;div&gt;</code> tags.</p>

      <div class="article-callout"><strong>Engineering Principle:</strong> Write every component so another frontend engineer can open the file, understand its state flow in 30 seconds, and extend it without introducing layout regressions.</div>`
  },
  {
    meta: 'Tailwind CSS, HTML5, CSS3, Grid & Flexbox • 2 min read',
    title: 'How I Build Responsive Layouts with Tailwind, Grid & Flexbox',
    html: `
      <p>Responsive web design isn't about shrinking a desktop layout until it barely fits on a phone—it's about building an <strong>intrinsic layout architecture</strong> where every viewport from 360px mobile to 1440px+ ultrawide feels purpose-built. That starts with clean semantic HTML5 and a deliberate split between CSS Grid and Flexbox.</p>

      <h4>1. Semantic HTML5 as the Structural Skeleton</h4>
      <p>Before styling a single card, I verify the document outline: one <code>&lt;h1&gt;</code> per page, proper landmarks (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>), and explicit <code>&lt;label&gt;</code> associations on every form input. Clean semantics give screen readers, keyboard users, and search engines a reliable map before CSS even loads.</p>

      <h4>2. Two-Dimensional Grid, One-Dimensional Flexbox</h4>
      <p>Most layout bugs happen when developers force Flexbox to do Grid's job—or vice versa. My rule of thumb across both vanilla CSS3 and <strong>Tailwind CSS</strong> is simple:</p>
      <ul>
        <li><strong>CSS Grid owns the macro layout:</strong> 12-column bento shells, asymmetric hero splits (8 cols / 4 cols), 3-pane trading desks (watchlist, chart, order ticket), and responsive <code>auto-fit</code> card grids.</li>
        <li><strong>Flexbox owns micro alignment:</strong> Navbar pill groups, button icon-and-label centering, card footers pinned to the bottom via <code>flex: 1</code>, and wrapping badge rows.</li>
        <li><strong>Guard against overflow:</strong> Always pair Grid tracks with <code>minmax(0, 1fr)</code> and set <code>min-width: 0</code> on nested flex/grid columns so long code blocks, URLs, or tables never blow out mobile viewports.</li>
      </ul>

      <div class="article-code">/* Mobile-first 12-column bento grid with zero horizontal overflow */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 18px;
}
.span-8, .span-4 { grid-column: span 12; }
@media (min-width: 820px) {
  .span-8 { grid-column: span 8; }
  .span-4 { grid-column: span 4; }
}</div>

      <h4>3. Fluid Typography &amp; Tokenized Spacing</h4>
      <p>Instead of writing brittle font-size overrides at five breakpoints, I use <code>clamp()</code> for display headings and CSS custom properties (or Tailwind theme tokens) for surface colors, borders, and radii. Combined with <code>scroll-margin-top</code> for sticky headers and <code>prefers-reduced-motion</code> guards, the result is a layout that feels calm, balanced, and rock-solid on every device.</p>

      <div class="article-callout"><strong>Layout Checklist:</strong> Test at 360px, 768px, 1024px, and 1440px—verify zero horizontal scroll, readable 45–75ch line lengths, and comfortable 40px+ touch targets on mobile.</div>`
  },
  {
    meta: 'Figma UI/UX & Design Systems • 2 min read',
    title: 'How I Translate Figma Prototypes Into Production Code',
    html: `
      <p>Wearing both the <strong>Web Designer</strong> and <strong>Frontend Developer</strong> hats changes how I work inside <strong>Figma</strong>. Rather than painting static mockups that are painful to engineer later, I design components the exact same way a browser renders them—using constraints, Auto Layout, and semantic tokens from the very first frame.</p>

      <h4>1. Mirror CSS Box Models Inside Figma Auto Layout</h4>
      <p>Every frame I build in Figma maps directly to a Flexbox or Grid container in code. Padding values follow an 8px spatial scale (<code>8</code>, <code>12</code>, <code>16</code>, <code>24</code>, <code>32</code>), fill containers map to <code>flex: 1</code> or <code>width: 100%</code>, and hug-contents frames map to intrinsic sizing. Because the geometry already matches CSS, translating a hero section or checkout drawer into React and Tailwind takes a fraction of the usual time.</p>

      <h4>2. One-to-One Token Mapping</h4>
      <p>Hardcoded hex colors scattered across a stylesheet are the fastest way for a brand system to drift. Before writing layout CSS, I export Figma variables straight into a single <code>:root</code> token block or <code>tailwind.config.js</code> theme:</p>
      <div class="article-code">:root {
  --bg: #09090b;          /* Surface / Canvas */
  --glass: rgba(22, 22, 27, 0.76); /* Surface / Elevated */
  --border: rgba(255, 255, 255, 0.09);
  --gold: #f5b942;        /* Brand / Primary Accent */
  --muted: #a1a1aa;       /* Text / Secondary */
}</div>

      <h4>3. Designing the "Missing" States Before Handoff</h4>
      <p>Static portfolios often only show the happy path. In real production teams like <strong>Praci Limited</strong>, the polish lives in the edge states. Before I consider a Figma component ready for code, I define five states:</p>
      <ul>
        <li><strong>Default &amp; Hover/Focus:</strong> Clear elevation, border shifts, and accessible keyboard focus outlines.</li>
        <li><strong>Active / Selected:</strong> Unmistakable visual feedback for active tabs, filter pills, and current nav sections.</li>
        <li><strong>Empty &amp; Loading:</strong> Helpful empty-state prompts (like an empty shopping bag or zero search matches) instead of blank white space.</li>
        <li><strong>Validation &amp; Feedback:</strong> Inline confirmation banners, toast notifications, and clear error copy.</li>
        <li><strong>Mobile Stack:</strong> Explicit column collapse rules so imagery and CTAs stay above the fold on small screens.</li>
      </ul>

      <div class="article-callout"><strong>Handoff Rule:</strong> When Figma variables map 1-to-1 to CSS custom properties and every interactive state is specified upfront, visual QA becomes a quick sanity check instead of a rewrite.</div>`
  },
  {
    meta: 'Git, GitHub & REST API Integration • 2 min read',
    title: 'How I Ship Clean Code with Git, GitHub & REST APIs',
    html: `
      <p>Strong visual craft gets attention, but reliable engineering habits are what teams trust in production. Whether I'm collaborating with backend engineers on an API release or shipping an independent web application, I rely on disciplined <strong>Git/GitHub workflows</strong> and defensive <strong>REST API integration</strong> patterns.</p>

      <h4>1. Atomic Commits &amp; Clean Branch Hygiene</h4>
      <p>A messy commit history slows down code reviews and makes rollbacks stressful. I keep feature branches focused on a single deliverable and write concise conventional commit messages (<code>feat:</code>, <code>fix:</code>, <code>refactor:</code>, <code>chore:</code>) so any teammate can scan <code>git log</code> and understand why a change was made without digging through 40 unrelated file diffs.</p>
      <ul>
        <li><strong>Small, reviewable PRs:</strong> Separate styling polish from business-logic changes whenever possible so reviewers can approve with confidence.</li>
        <li><strong>Pre-push sanity check:</strong> Always inspect <code>git diff</code> before pushing to catch stray debug logs, broken relative paths, or unintended edits.</li>
        <li><strong>CI/CD friendly builds:</strong> Keep asset paths relative and environment-agnostic so deployments to Vercel or GitHub Pages work cleanly out of the box.</li>
      </ul>

      <h4>2. Defensive REST API Fetching</h4>
      <p>Real networks are unpredictable—requests time out, payloads change, and users double-click submit buttons. I wrap API calls in a clean async helper that checks <code>res.ok</code>, supports request cancellation with <code>AbortController</code>, and surfaces clear UI states for loading, empty data, and retryable errors:</p>
      <div class="article-code">async function fetchJson(url, { signal } = {}) {
  const res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
  if (!res.ok) throw new Error(\`Request failed (\${res.status})\`);
  return res.json();
}</div>

      <h4>3. Shipping Like an Owner</h4>
      <p>Before sharing any live URL with a recruiter, client, or engineering lead, I run a final production pass: verify every external link opens safely with <code>rel="noopener noreferrer"</code>, confirm console output is clean, test interactive flows end-to-end, and make sure the repository README clearly explains the architecture and live preview URL.</p>

      <div class="article-callout"><strong>Shipping Standard:</strong> Treat every push to <code>main</code> as production—clean diff, verified links, resilient error handling, and zero broken views on desktop or mobile.</div>`
  }
];
let currentBlogIndex = 0;

function openReviewModal(author, role, quote) {
  document.getElementById('revAuthor').textContent = author;
  document.getElementById('revRole').textContent = role;
  document.getElementById('revQuote').textContent = quote;
  document.getElementById('reviewModal').classList.add('open');
  document.body.style.overflow = 'hidden';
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
  const m = document.getElementById('blogModal');
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
  const scrollArea = document.getElementById('blogScrollArea');
  if (scrollArea) scrollArea.scrollTop = 0;
}

function stepBlog(delta) {
  const next = currentBlogIndex + delta;
  if (next >= 0 && next < blogPosts.length) openBlogModal(next);
}

function updateBlogProgress() {
  const scrollArea = document.getElementById('blogScrollArea');
  const fill = document.getElementById('blogProgressFill');
  if (!scrollArea || !fill) return;
  const max = scrollArea.scrollHeight - scrollArea.clientHeight;
  fill.style.width = (max > 0 ? Math.min(100, Math.round((scrollArea.scrollTop / max) * 100)) : 100) + '%';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
  const anyOpen = document.querySelector('.modal-backdrop.open');
  if (!anyOpen) document.body.style.overflow = '';
}

function copyEmail() {
  const email = 'davidodemilin96@gmail.com';
  const btn = document.getElementById('copyEmailBtn');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      if (btn) {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy Email'; }, 2000);
      }
    }).catch(() => {});
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const msg = document.getElementById('senderMsg').value.trim();
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  const notice = document.getElementById('contactNotice');
  notice.innerHTML = `Thanks, ${name}! Your message is ready — <a href="mailto:davidodemilin96@gmail.com?subject=${subject}&body=${body}" style="color:#f5b942; text-decoration:underline; font-weight:700;">click here to open in your email app</a> or reach me directly at <strong>davidodemilin96@gmail.com</strong>.`;
  notice.style.display = 'block';
  e.target.reset();
}

function printResume() {
  window.open('resume.html', '_blank', 'noopener');
}
