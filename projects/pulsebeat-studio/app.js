const tracks = [
  { id: 0, title: 'Lagos Midnight Groove', artist: 'Kora Collective', album: 'Midnight Sessions', genre: 'Afrobeats', durSec: 222, dur: '3:42', notes: [220, 277.18, 329.63], grad: 'linear-gradient(135deg,#ec4899,#6366f1)' },
  { id: 1, title: 'Sunset Over Victoria Island', artist: 'Zara & The Horns', album: 'Atlantic Gold', genre: 'Afrobeats', durSec: 245, dur: '4:05', notes: [246.94, 311.13, 369.99], grad: 'linear-gradient(135deg,#f97316,#db2777)' },
  { id: 2, title: 'Abuja Skyline Cruise', artist: 'Temson Beats', album: 'Capital Rhythm', genre: 'Afrobeats', durSec: 198, dur: '3:18', notes: [196, 246.94, 293.66], grad: 'linear-gradient(135deg,#eab308,#ea580c)' },
  { id: 3, title: 'Deep Code Flow State', artist: 'Ambient Lab', album: 'Zero Distraction', genre: 'Focus', durSec: 318, dur: '5:18', notes: [174.61, 220, 261.63], grad: 'linear-gradient(135deg,#06b6d4,#3b82f6)' },
  { id: 4, title: 'Rain on Studio Glass', artist: 'Nordic Lo-Fi', album: 'Quiet Hours', genre: 'Focus', durSec: 274, dur: '4:34', notes: [164.81, 196, 246.94], grad: 'linear-gradient(135deg,#0f766e,#0284c7)' },
  { id: 5, title: 'Late Night Figma Sprint', artist: 'Pixel Drift', album: 'Design Beats Vol. 2', genre: 'Focus', durSec: 236, dur: '3:56', notes: [220, 261.63, 329.63], grad: 'linear-gradient(135deg,#4f46e5,#06b6d4)' },
  { id: 6, title: 'Neon Highway 2099', artist: 'Vektor Pulse', album: 'Cyber Horizon', genre: 'Electronic', durSec: 254, dur: '4:14', notes: [261.63, 329.63, 392], grad: 'linear-gradient(135deg,#9333ea,#ec4899)' },
  { id: 7, title: 'Sub-50ms Latency', artist: 'Synth Architects', album: 'Fast Frames', genre: 'Electronic', durSec: 212, dur: '3:32', notes: [293.66, 369.99, 440], grad: 'linear-gradient(135deg,#10b981,#3b82f6)' },
  { id: 8, title: 'Glassmorphism Dreams', artist: 'Aura FM', album: 'Liquid Nights', genre: 'Electronic', durSec: 268, dur: '4:28', notes: [233.08, 293.66, 349.23], grad: 'linear-gradient(135deg,#6366f1,#a855f7)' },
  { id: 9, title: 'Design Systems at Scale', artist: 'Frontend Weekly', album: 'Ep. 48', genre: 'Podcast', durSec: 1690, dur: '28:10', notes: [196, 246.94, 293.66], grad: 'linear-gradient(135deg,#a3e635,#059669)' },
  { id: 10, title: 'Mastering CSS Grid & Motion', artist: 'Web Craft Pod', album: 'Ep. 112', genre: 'Podcast', durSec: 1420, dur: '23:40', notes: [220, 261.63, 329.63], grad: 'linear-gradient(135deg,#14b8a6,#0f766e)' },
  { id: 11, title: 'Shipping React Apps Globally', artist: 'Remote Dev Show', album: 'Ep. 79', genre: 'Podcast', durSec: 1915, dur: '31:55', notes: [246.94, 293.66, 369.99], grad: 'linear-gradient(135deg,#f59e0b,#b45309)' }
];

let likedIds = new Set(JSON.parse(localStorage.getItem('pb_liked') || '[0,3,9]'));
let queue = tracks.map((t) => t.id);
let currentIdx = 0;
let playing = false;
let shuffle = false;
let repeat = false;
let genreFilter = 'All';
let activeView = 'discover';
let elapsedSec = 0;
let volume = 0.04;
let audioCtx = null;
let oscs = [];
let gainNode = null;
let timer = null;

function toast(msg) {
  const el = document.getElementById('pbToast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function stopAudio() {
  oscs.forEach((o) => { try { o.stop(); } catch (e) {} });
  oscs = [];
  if (timer) { clearInterval(timer); timer = null; }
}

function startAudio(track) {
  stopAudio();
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.gain.value = volume;
    gainNode.connect(audioCtx.destination);
    oscs = track.notes.map((freq, idx) => {
      const o = audioCtx.createOscillator();
      o.type = idx === 0 ? 'triangle' : 'sine';
      o.frequency.value = freq;
      o.connect(gainNode);
      o.start();
      return o;
    });
  } catch (e) {}

  timer = setInterval(() => {
    elapsedSec += 1;
    if (elapsedSec >= track.durSec) {
      if (repeat) elapsedSec = 0;
      else stepTrack(1);
    }
    updateScrubber();
  }, 1000);
}

function updateScrubber() {
  const cur = tracks[currentIdx];
  document.getElementById('curTime').textContent = fmt(elapsedSec);
  document.getElementById('totTime').textContent = cur.dur;
  document.getElementById('seekBar').value = Math.min(100, Math.round((elapsedSec / cur.durSec) * 100));
}

function selectTrack(id) {
  if (currentIdx === id) {
    togglePlay();
    return;
  }
  currentIdx = id;
  elapsedSec = 0;
  playing = true;
  startAudio(tracks[id]);
  renderAll();
}

function togglePlay() {
  playing = !playing;
  if (playing) startAudio(tracks[currentIdx]);
  else stopAudio();
  renderAll();
}

function stepTrack(delta) {
  if (shuffle) {
    selectTrack(Math.floor(Math.random() * tracks.length));
    return;
  }
  const pos = queue.indexOf(currentIdx);
  const nextId = queue[(pos + delta + queue.length) % queue.length];
  selectTrack(nextId);
}

function seekTo(pct) {
  elapsedSec = Math.round((Number(pct) / 100) * tracks[currentIdx].durSec);
  updateScrubber();
}

function setVolume(val) {
  volume = (Number(val) / 100) * 0.1;
  if (gainNode) gainNode.gain.value = volume;
}

function toggleShuffle() {
  shuffle = !shuffle;
  document.getElementById('shufBtn').classList.toggle('on', shuffle);
  toast(shuffle ? 'Shuffle ON' : 'Shuffle OFF');
}

function shufflePlay() {
  shuffle = true;
  document.getElementById('shufBtn').classList.add('on');
  selectTrack(Math.floor(Math.random() * tracks.length));
}

function toggleRepeat() {
  repeat = !repeat;
  document.getElementById('repBtn').classList.toggle('on', repeat);
  toast(repeat ? 'Repeat Track ON' : 'Repeat OFF');
}

function toggleLike(id) {
  if (likedIds.has(id)) likedIds.delete(id);
  else likedIds.add(id);
  localStorage.setItem('pb_liked', JSON.stringify(Array.from(likedIds)));
  renderAll();
}

function toggleLikeCurrent() { toggleLike(currentIdx); }

function addToQueue(id) {
  queue.push(id);
  toast(`Added "${tracks[id].title}" to Up Next`);
  renderAll();
}

function resetQueue() {
  queue = tracks.map((t) => t.id);
  toast('Queue reset to all 12 tracks');
  renderAll();
}

function setView(view, btn) {
  activeView = view;
  if (view === 'discover') genreFilter = 'All';
  document.querySelectorAll('.pb-side-btn').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.pb-pill').forEach((p, idx) => p.classList.toggle('active', view === 'discover' && idx === 0));
  document.getElementById('sectionHeading').textContent =
    view === 'liked' ? 'Your Liked Tracks' : view === 'podcasts' ? 'Tech & Engineering Podcasts' : 'Trending Tracks & Episodes';
  renderAll();
}

function filterGenre(g, btn) {
  genreFilter = g;
  activeView = 'discover';
  document.querySelectorAll('.pb-pill').forEach((p) => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAll();
}

function filterPlaylist(g) {
  genreFilter = g;
  activeView = 'discover';
  document.getElementById('sectionHeading').textContent = `Playlist: ${g}`;
  renderAll();
}

function renderAll() {
  const cur = tracks[currentIdx];
  document.getElementById('nowTitle').textContent = cur.title;
  document.getElementById('nowArtist').textContent = `${cur.artist} • ${cur.genre}`;
  document.getElementById('nowArt').style.background = cur.grad;
  document.getElementById('playBtn').innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
  document.getElementById('eqBars').classList.toggle('playing', playing);
  document.getElementById('eqLabel').textContent = playing ? `PLAYING: ${cur.genre.toUpperCase()}` : 'PAUSED';
  document.getElementById('likedCount').textContent = likedIds.size;
  document.getElementById('likeNowBtn').classList.toggle('liked', likedIds.has(currentIdx));
  updateScrubber();

  const q = document.getElementById('pbSearch').value.trim().toLowerCase();
  const visible = tracks.filter((t) => {
    if (activeView === 'liked' && !likedIds.has(t.id)) return false;
    if (activeView === 'podcasts' && t.genre !== 'Podcast') return false;
    if (activeView === 'discover' && genreFilter !== 'All' && t.genre !== genreFilter) return false;
    if (q && !`${t.title} ${t.artist} ${t.album} ${t.genre}`.toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById('resultCount').textContent = `${visible.length} ${visible.length === 1 ? 'track' : 'tracks'}`;
  document.getElementById('trackGrid').innerHTML = visible.length
    ? visible.map((t) => `
      <article class="pb-card ${t.id === currentIdx ? 'active' : ''}">
        <div class="pb-art" style="background:${t.grad};" onclick="selectTrack(${t.id})">
          <div class="pb-art-top"><span>${t.genre.toUpperCase()}</span><span>${t.dur}</span></div>
          <div class="pb-art-bot">
            <span style="font-size:11px; opacity:0.9;">${t.album}</span>
            <span class="pb-play-badge">${t.id === currentIdx && playing ? '&#10074;&#10074;' : '&#9654;'}</span>
          </div>
        </div>
        <div class="pb-card-meta">
          <strong>${t.title}</strong>
          <span>${t.artist}</span>
        </div>
        <div class="pb-card-foot">
          <button type="button" class="pb-heart ${likedIds.has(t.id) ? 'liked' : ''}" onclick="toggleLike(${t.id})" aria-label="Like track">${likedIds.has(t.id) ? '&#9829;' : '&#9825;'}</button>
          <button type="button" class="pb-addq" onclick="addToQueue(${t.id})">+ Queue</button>
        </div>
      </article>
    `).join('')
    : '<p style="color:#a1a1aa; padding:24px 0;">No tracks matched your search. Try "Lagos", "Focus", or "Podcast".</p>';

  document.getElementById('queueList').innerHTML = queue.slice(0, 14).map((id) => {
    const t = tracks[id];
    return `
      <button type="button" class="pb-q-row ${t.id === currentIdx ? 'active' : ''}" onclick="selectTrack(${t.id})">
        <span>${t.title}</span><span>${t.dur}</span>
      </button>
    `;
  }).join('');
}

renderAll();
