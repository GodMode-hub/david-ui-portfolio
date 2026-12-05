/* Liquid Glass Cursor Spotlight */
document.querySelectorAll('.bento-tile').forEach((tile) => {
  tile.addEventListener('mousemove', (e) => {
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    tile.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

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
  { label: 'Jump to Overview', hint: '#overview', action: () => { location.hash = '#overview'; closeModal('cmdModal'); } },
  { label: 'Jump to Featured Projects', hint: '#work', action: () => { location.hash = '#work'; closeModal('cmdModal'); } },
  { label: 'Launch VELOURA Multi-Page Store', hint: 'New Tab', action: () => window.open('../veloura-atelier/index.html', '_blank', 'noopener') },
  { label: 'Launch VINCE TRADE Terminal', hint: 'New Tab', action: () => window.open('../vince-trade-terminal/index.html', '_blank', 'noopener') },
  { label: 'Launch SOLACE Mindful Journal', hint: 'New Tab', action: () => window.open('../solace-journal/index.html', '_blank', 'noopener') },
  { label: 'Download / Print Resume PDF', hint: 'PDF', action: () => { closeModal('cmdModal'); printResume(); } },
  { label: 'Open GitHub Profile', hint: 'External', action: () => window.open('https://github.com/GodMode-hub', '_blank', 'noopener') },
  { label: 'Open Discord Profile', hint: 'External', action: () => window.open('https://discord.com/users/1575450080473780360', '_blank', 'noopener') }
];

function openCmdPalette() {
  document.getElementById('cmdModal').classList.add('open');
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

/* Modals & Blog (2-Min Reads) */
const blogPosts = [
  {
    meta: 'React & JavaScript (ES6+) • 2 min read',
    title: 'How I Architect Modular React & ES6+ Interfaces',
    html: `
      <p>Across my production work at <strong>Parci Limited</strong> and my independent builds, I treat every interface as a system of small, predictable building blocks. Using <strong>React</strong> and modern <strong>JavaScript (ES6+)</strong>, I separate data state from presentational components so features like live filtering, shopping bags, and multi-asset order tickets stay fast and easy to maintain.</p>
      <h4>My Daily React &amp; JS Workflow</h4>
      <p>I lean on ES6+ destructuring, pure array transformations (<code>map</code>, <code>filter</code>, <code>reduce</code>), and targeted DOM updates to keep interaction latency low. Whether I am wiring a quick-view modal or persisting user state in <code>localStorage</code>, I keep side effects isolated and state transitions explicit.</p>
      <div class="article-callout"><strong>Professional Principle:</strong> Write components that another frontend engineer can read in 30 seconds and extend without breaking layout or state.</div>`
  },
  {
    meta: 'Tailwind CSS, HTML5, CSS3, Grid & Flexbox • 2 min read',
    title: 'How I Build Responsive Layouts with Tailwind, Grid & Flexbox',
    html: `
      <p>Every great interface starts with semantic <strong>HTML5</strong>—proper landmarks, accessible buttons, and clean form labels. From there, I layer <strong>CSS3</strong> custom properties and <strong>Tailwind CSS</strong> utility tokens to keep spacing, color contrast, and typography consistent across every screen.</p>
      <h4>Grid for Structure, Flexbox for Alignment</h4>
      <p>I use <strong>CSS Grid</strong> (<code>minmax(0, 1fr)</code>, asymmetric bento spans, and <code>auto-fit</code> tracks) to own the macro page skeleton, and <strong>Flexbox</strong> for card headers, navigation pills, and button groups. This eliminates horizontal overflow bugs on 360px mobile screens while scaling cleanly to 1440px+ monitors.</p>
      <div class="article-code">.bento-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 18px; }</div>`
  },
  {
    meta: 'Figma UI/UX & Design Systems • 2 min read',
    title: 'How I Translate Figma Prototypes Into Production Code',
    html: `
      <p>Working as both a <strong>Web Designer</strong> and <strong>Frontend Developer</strong> means I design in <strong>Figma</strong> the same way I code. I structure every frame with strict Auto Layout, an 8px spacing scale, and semantic color variables before writing a single line of CSS.</p>
      <h4>Closing the Design-to-Code Gap</h4>
      <p>Before moving from Figma to React or HTML/CSS, I define four states for every interactive component: Default, Hover/Focus, Empty/Loading, and Mobile Stack. That habit keeps my live builds faithful to the original visual polish with zero guesswork during implementation.</p>
      <div class="article-callout"><strong>Handoff Rule:</strong> Design tokens in Figma should map 1-to-1 to your CSS custom properties and Tailwind theme.</div>`
  },
  {
    meta: 'Git, GitHub & REST API Integration • 2 min read',
    title: 'How I Ship Clean Code with Git, GitHub & REST APIs',
    html: `
      <p>Great frontend craft also depends on reliable engineering hygiene. I use <strong>Git</strong> and <strong>GitHub</strong> with small, descriptive, incremental commits (<code>feat:</code>, <code>fix:</code>, <code>chore:</code>) so every milestone is traceable and easy to review.</p>
      <h4>Connecting Frontends to Real Data</h4>
      <p>When integrating <strong>REST APIs</strong>, I build defensive UI states—handling loading skeletons, empty responses, and network errors gracefully so the user is never left staring at a broken screen.</p>
      <div class="article-callout"><strong>Shipping Standard:</strong> Every repository includes a clear README, clean commit history, and responsive verification before deployment.</div>`
  }
];
let currentBlogIndex = 0;

function openReviewModal(author, role, quote) {
  document.getElementById('revAuthor').textContent = author;
  document.getElementById('revRole').textContent = role;
  document.getElementById('revQuote').textContent = quote;
  document.getElementById('reviewModal').classList.add('open');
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
  m.scrollTop = 0;
}

function stepBlog(delta) {
  const next = currentBlogIndex + delta;
  if (next >= 0 && next < blogPosts.length) openBlogModal(next);
}

function updateBlogProgress() {
  const m = document.getElementById('blogModal');
  const f = document.getElementById('blogProgressFill');
  if (!m || !f) return;
  const max = m.scrollHeight - m.clientHeight;
  f.style.width = (max > 0 ? Math.min(100, Math.round((m.scrollTop / max) * 100)) : 100) + '%';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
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
    .role{font-weight:700;font-size:14.5px;} .org{color:#444;font-size:13px;margin-bottom:6px;} ul{margin:6px 0 14px 18px;font-size:13.5px;}</style></head><body>
    <h1>David Odemilin (@GodMode-hub)</h1>
    <div class="sub">Frontend Developer &amp; Web Designer (Open to Remote Opportunities)</div>
    <div class="meta">Abuja, Nigeria (Remote) &bull; +234 707 155 7633 &bull; davidodemilin96@gmail.com &bull; github.com/GodMode-hub</div>
    <h2>Summary</h2><p>Innovator and problem solver, engineering sleek, responsive web interfaces with React, JavaScript (ES6+), Tailwind CSS &amp; Figma.</p>
    <h2>Work Experience</h2><div class="role">Front End Developer &amp; Web Designer</div><div class="org">Parci Limited &bull; Abuja, Nigeria / Remote (2 Years Experience)</div>
    <ul><li>Designed and engineered responsive web interfaces with React, JavaScript, Tailwind CSS, HTML5, and CSS3.</li><li>Translated Figma design systems into reusable frontend component libraries.</li></ul>
    <h2>Education</h2><div class="role">B.Eng. in Computer Engineering</div><div class="org">Ambrose Alli University &bull; 2019 — 2023</div>
    </body></html>`;
  const win = window.open('', '_blank');
  if (win) {
    win.document.write(resumeHtml);
    win.document.close();
    win.focus();
    setTimeout(() => { try { win.print(); } catch (err) {} }, 250);
  }
}
