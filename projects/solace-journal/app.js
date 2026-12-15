const STORAGE_KEY = 'solace_journal_entries_v3';

const sanctuaryCovers = [
  'assets/sanctuary-hero.jpg',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80'
];

const moodWisdom = {
  Grateful: {
    summary: 'Gratitude shifts attention from what feels incomplete to the quiet abundance already present in your daily craft.',
    quote: 'When you arise in the morning, think of what a precious privilege it is to be alive—to breathe, to think, to enjoy, to love.',
    author: 'Marcus Aurelius, Meditations'
  },
  Focused: {
    summary: 'Deep focus protects your creative energy from shallow noise, letting one meaningful problem receive your full attention.',
    quote: 'Concentrate every minute like a Roman—like a man—on doing what is in front of you with precise and genuine seriousness.',
    author: 'Marcus Aurelius, Meditations (Book II)'
  },
  Inspired: {
    summary: 'Inspiration thrives in curiosity and restraint—observing light, typography, and human stories before rushing to build.',
    quote: 'Live the questions now. Perhaps you will then gradually, without noticing it, live along some distant day into the answer.',
    author: 'Rainer Maria Rilke, Letters to a Young Poet'
  },
  Calm: {
    summary: 'Calmness is not the absence of motion, but the steadiness of mind that lets you respond thoughtfully rather than react.',
    quote: 'Muddy water is best cleared by leaving it alone.',
    author: 'Alan Watts, The Way of Zen (Tao Te Ching tradition)'
  }
};

const defaultEntries = [
  {
    id: 1,
    title: 'Morning Clarity Before Shipping v2',
    mood: 'Grateful',
    time: 'Today, 07:45 AM',
    bookmarked: true,
    photo: 'assets/sanctuary-hero.jpg',
    body: 'Started the morning offline with coffee before opening Figma. Taking 20 quiet minutes to sketch layout hierarchies on paper made the component structure click immediately and reminded me how fortunate I am to build things for a living.'
  },
  {
    id: 2,
    title: 'Notes on Visual Rhythm & Restraint',
    mood: 'Inspired',
    time: 'Yesterday, 09:15 PM',
    bookmarked: false,
    photo: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    body: 'The best interfaces rarely shout. Giving typography room to breathe and using one warm accent color intentionally creates far more confidence than stacking five competing gradients.'
  },
  {
    id: 3,
    title: 'Deep Focus Session on Grid Systems',
    mood: 'Focused',
    time: '2 days ago',
    bookmarked: false,
    photo: '',
    body: 'Silenced all notifications for two hours and refactored the responsive breakpoint system using intrinsic CSS Grid tracks. Zero horizontal overflow on 360px viewports.'
  },
  {
    id: 4,
    title: 'Evening Walk After Solving a State Bug',
    mood: 'Calm',
    time: '3 days ago',
    bookmarked: true,
    photo: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    body: 'Stepping away from the screen for twenty minutes solved what two hours of staring at DevTools could not. Stepping back restores perspective.'
  },
  {
    id: 5,
    title: 'Design Handoff Appreciation',
    mood: 'Grateful',
    time: '5 days ago',
    bookmarked: false,
    photo: '',
    body: 'Collaborating with teammates who care deeply about spacing tokens and accessible contrast makes every sprint feel energizing.'
  }
];

const reflectionPrompts = [
  'What problem did you solve today that felt effortless?',
  'Which design or engineering detail gave you the most pride this week?',
  'What is one distraction you can remove tomorrow morning?',
  'Who helped you move a project forward recently, and how?',
  'What quiet moment today deserves to be remembered a month from now?',
  'If you could simplify one routine in your week, what would it be?'
];

let entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || defaultEntries;
let moodFilter = 'All';
let selectedPhoto = 'assets/sanctuary-hero.jpg';

function saveStore() { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); }

function toast(msg) {
  const el = document.getElementById('sToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function updateMoodCompanion() {
  const box = document.getElementById('moodCompanionBox');
  const sel = document.getElementById('entryMood');
  if (!box || !sel) return;
  const w = moodWisdom[sel.value] || moodWisdom.Grateful;
  box.innerHTML = `
    <div><strong>${sel.value} Reflection:</strong> ${w.summary}</div>
    <blockquote>"${w.quote}"</blockquote>
    <cite>&mdash; ${w.author}</cite>`;
}

function setSanctuaryCover(idx, btn) {
  const img = document.getElementById('sanctuaryHeroImg');
  if (img) img.src = sanctuaryCovers[idx];
  const bgImg = document.getElementById('sCanvasBgImg');
  if (bgImg) bgImg.src = sanctuaryCovers[idx];
  document.querySelectorAll('.s-ambient-btn').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

const sHero = document.getElementById('sParallaxHero');
if (sHero) {
  sHero.addEventListener('mousemove', (e) => {
    const img = document.getElementById('sCanvasBgImg');
    if (!img) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -14;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    img.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
  });
}

let breathTimer = null;
function toggleBreathPacer() {
  const orb = document.getElementById('breathOrb');
  const lbl = document.getElementById('breathLabel');
  const btn = document.getElementById('breathBtn');
  if (breathTimer) {
    clearInterval(breathTimer);
    breathTimer = null;
    orb.className = 's-breath-orb';
    lbl.textContent = 'Ready';
    btn.textContent = 'Start Breathing Cycle';
    return;
  }
  btn.textContent = 'Stop Pacer';
  const phases = [
    { name: 'Inhale', secs: 4, cls: 's-breath-orb inhale' },
    { name: 'Hold', secs: 7, cls: 's-breath-orb inhale' },
    { name: 'Exhale', secs: 8, cls: 's-breath-orb exhale' }
  ];
  let pIdx = 0;
  let rem = phases[0].secs;

  const renderPhase = () => {
    const p = phases[pIdx];
    orb.className = p.cls;
    lbl.innerHTML = `<div style="text-align:center;line-height:1.2;"><div>${p.name}</div><strong style="font-size:20px;">${rem}s</strong></div>`;
  };

  renderPhase();
  breathTimer = setInterval(() => {
    rem -= 1;
    if (rem <= 0) {
      pIdx = (pIdx + 1) % phases.length;
      rem = phases[pIdx].secs;
    }
    renderPhase();
  }, 1000);
}

function switchSolAuth(mode) {
  document.getElementById('sTabIn')?.classList.toggle('active', mode === 'signin');
  document.getElementById('sTabUp')?.classList.toggle('active', mode === 'signup');
  const nw = document.getElementById('sNameWrap');
  if (nw) nw.style.display = mode === 'signup' ? 'block' : 'none';
  const btn = document.getElementById('sAuthBtn');
  if (btn) btn.textContent = mode === 'signup' ? 'Create Sanctuary' : 'Enter Sanctuary';
}

function handleSolAuth(e) {
  e.preventDefault();
  const email = document.getElementById('sAuthEmail').value.trim();
  const name = (document.getElementById('sAuthName')?.value || '').trim() || email.split('@')[0];
  localStorage.setItem('solace_user', JSON.stringify({ name, email }));
  document.getElementById('sAuthMsg').textContent = `Welcome back, ${name}. Opening journal...`;
  setTimeout(() => { window.location.href = 'index.html'; }, 700);
}

function solDemoLogin() {
  localStorage.setItem('solace_user', JSON.stringify({ name: 'David Odemilin', email: 'david@solace.app' }));
  setTimeout(() => { window.location.href = 'index.html'; }, 500);
}

const solUser = JSON.parse(localStorage.getItem('solace_user') || 'null');
const sNav = document.getElementById('sAuthNav');
if (solUser && sNav) sNav.textContent = solUser.name.split(' ')[0];

function selectEntryPhoto(btn) {
  selectedPhoto = btn.dataset.img || '';
  document.querySelectorAll('.s-pick-thumb').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
}

function updateWordCount() {
  const body = document.getElementById('entryBody');
  const wc = document.getElementById('wordCount');
  if (!body || !wc) return;
  const text = body.value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  wc.textContent = count + (count === 1 ? ' word' : ' words');
}

function insertRandomPrompt() {
  const inp = document.getElementById('entryTitle');
  if (inp) inp.value = reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)];
  toast('Prompt inserted');
}

function publishEntry(e) {
  e.preventDefault();
  const title = document.getElementById('entryTitle').value.trim();
  const mood = document.getElementById('entryMood').value;
  const body = document.getElementById('entryBody').value.trim();
  if (!title || !body) return;
  entries.unshift({ id: Date.now(), title, mood, time: 'Just now', bookmarked: false, photo: selectedPhoto, body });
  saveStore();
  e.target.reset();
  updateWordCount();
  updateMoodCompanion();
  renderFeed();
  toast('Reflection saved');
}

function setMoodFilter(mood) {
  moodFilter = mood;
  document.querySelectorAll('#moodFilterBar .s-chip').forEach((c) => c.classList.toggle('active', c.dataset.mood === mood));
  renderFeed();
}

function toggleBookmark(id) {
  const item = entries.find((x) => x.id === id);
  if (!item) return;
  item.bookmarked = !item.bookmarked;
  saveStore();
  renderFeed();
  renderBookmarks();
}

function deleteEntry(id) {
  entries = entries.filter((x) => x.id !== id);
  saveStore();
  renderFeed();
  renderBookmarks();
  toast('Entry removed');
}

function entryCardHtml(item) {
  const imgHtml = item.photo ? `<img class="s-entry-photo" src="${item.photo}" alt="${item.title}" loading="lazy" />` : '';
  const w = moodWisdom[item.mood] || moodWisdom.Grateful;
  return `
    <article class="s-entry-card">
      ${imgHtml}
      <div class="s-entry-inner">
        <div class="s-entry-top">
          <strong>${item.title}</strong>
          <span class="s-mood-pill">${item.mood}</span>
        </div>
        <div class="s-entry-meta">${item.time}</div>
        <p class="s-entry-body">${item.body}</p>
        <div class="s-card-quote">
          "${w.quote}"
          <cite>&mdash; ${w.author}</cite>
        </div>
        <div class="s-entry-actions">
          <button type="button" onclick="toggleBookmark(${item.id})">${item.bookmarked ? 'Bookmarked ★' : 'Bookmark ☆'}</button>
          <button type="button" onclick="deleteEntry(${item.id})">Delete</button>
        </div>
      </div>
    </article>`;
}

function renderFeed() {
  const el = document.getElementById('entriesContainer');
  if (!el) return;
  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const filtered = entries.filter((item) => {
    const matchMood = moodFilter === 'All' || item.mood === moodFilter;
    const matchQ = !q || item.title.toLowerCase().includes(q) || item.body.toLowerCase().includes(q);
    return matchMood && matchQ;
  });
  el.innerHTML = filtered.length ? filtered.map(entryCardHtml).join('') : '<p style="color:#646b65;">No matching reflections yet.</p>';
}

function renderBookmarks() {
  const el = document.getElementById('bookmarksContainer');
  if (!el) return;
  const saved = entries.filter((e) => e.bookmarked);
  el.innerHTML = saved.length ? saved.map(entryCardHtml).join('') : '<p style="color:#646b65;">No bookmarked reflections yet.</p>';
}

function renderInsights() {
  const el = document.getElementById('insightsContent');
  if (!el) return;
  const moods = ['Grateful', 'Focused', 'Inspired', 'Calm'];
  const total = entries.length || 1;
  el.innerHTML = `
    <p style="color:#646b65; margin-bottom:18px;">Total Reflections: <strong style="color:#233d2c;">${entries.length}</strong></p>
    ${moods.map((m) => {
      const count = entries.filter((e) => e.mood === m).length;
      const pct = Math.round((count / total) * 100);
      const w = moodWisdom[m];
      return `
        <div class="s-insight-card">
          <div class="s-bar-row" style="margin-bottom:10px;">
            <div class="s-bar-head"><strong>${m}</strong><span>${count} entries (${pct}%)</span></div>
            <div class="s-bar-track"><div class="s-bar-fill" style="width:${pct}%;"></div></div>
          </div>
          <p style="font-size:13px; color:#646b65; margin-bottom:8px;">${w.summary}</p>
          <div class="s-card-quote" style="margin-bottom:0;">
            "${w.quote}"
            <cite>&mdash; ${w.author}</cite>
          </div>
        </div>`;
    }).join('')}`;
}

function renderPrompts() {
  const el = document.getElementById('promptsGrid');
  if (!el) return;
  el.innerHTML = reflectionPrompts.map((p, idx) => `
    <div class="s-prompt-card">
      <p>${p}</p>
      <button type="button" class="s-prompt-btn" onclick="usePrompt(${idx})">Write with this prompt &rarr;</button>
    </div>`).join('');
}

function usePrompt(idx) {
  localStorage.setItem('solace_prefill_prompt', reflectionPrompts[idx]);
  window.location.href = 'index.html';
}

function exportMarkdown() {
  const md = entries.map((e) => `## ${e.title}\n*Mood: ${e.mood} | ${e.time}*\n\n${e.body}\n`).join('\n---\n\n');
  const blob = new Blob(['# SOLACE Journal Export\n\n' + md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'solace-journal-export.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Exported solace-journal-export.md');
}

const prefill = localStorage.getItem('solace_prefill_prompt');
if (prefill && document.getElementById('entryTitle')) {
  document.getElementById('entryTitle').value = prefill;
  localStorage.removeItem('solace_prefill_prompt');
}

updateMoodCompanion();
renderFeed();
renderBookmarks();
renderInsights();
renderPrompts();

/* Show Portfolio button ONLY when launched from portfolio + close tab on Back/Escape */
(function initPortfolioTabClose() {
  var fromP = new URLSearchParams(window.location.search).get('from') === 'portfolio' || sessionStorage.getItem('from_portfolio') === '1';
  if (fromP) sessionStorage.setItem('from_portfolio', '1');
  document.querySelectorAll('a').forEach(function (a) {
    if (a.textContent && a.textContent.indexOf('Portfolio') !== -1) {
      if (!fromP) {
        a.style.display = 'none';
      } else {
        a.href = 'https://david-ui-portfolio.vercel.app/';
      }
    }
  });
  if (window.opener && !window.opener.closed && history.length <= 2) {
    history.replaceState({ portfolioSentinel: true }, '');
    history.pushState({ active: true }, '');
    window.addEventListener('popstate', function (ev) {
      if (ev.state && ev.state.portfolioSentinel) {
        try { window.opener.focus(); } catch {}
        window.close();
      }
    });
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && window.opener && !window.opener.closed) {
      try { window.opener.focus(); } catch {}
      window.close();
    }
  });
})();
