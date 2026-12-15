const defaultStays = [
  { id: 1, name: 'Maitama Courtyard Residence', loc: 'Abuja, Nigeria', cat: 'Villas', rentMo: 1450, shortNight: 225, buyPrice: 480000, beds: 4, rating: 4.98, agent: 'Chidi Nwosu (Verified Agent)', amenities: ['24/7 Power', 'Fiber Wi-Fi', 'Private Pool'], img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Ikoyi Glasshouse Loft', loc: 'Lagos, Nigeria', cat: 'City Lofts', rentMo: 1200, shortNight: 210, buyPrice: 360000, beds: 3, rating: 4.95, agent: 'Tolu Adesina (Direct Landlord)', amenities: ['Starlink Wi-Fi', 'Rooftop Pool', 'Gym'], img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Caldera White Cliff Villa', loc: 'Santorini, Greece', cat: 'Beachfront', rentMo: 2900, shortNight: 340, buyPrice: 740000, beds: 4, rating: 4.99, agent: 'Elena Papadopoulos (Leasing Lead)', amenities: ['Infinity Pool', 'Sea View', 'Fiber Wi-Fi'], img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Shoreditch Designer Penthouse', loc: 'London, UK', cat: 'City Lofts', rentMo: 2650, shortNight: 330, buyPrice: 820000, beds: 2, rating: 4.94, agent: 'Oliver Grant (UK Rentals)', amenities: ['Skyline View', 'Workspace', 'Concierge'], img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Clifton Ocean Terrace', loc: 'Cape Town, South Africa', cat: 'Beachfront', rentMo: 2100, shortNight: 310, buyPrice: 650000, beds: 4, rating: 4.97, agent: 'Naledi Mokoena (Verified Agent)', amenities: ['Ocean Deck', 'Heated Pool', 'Security'], img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Arashiyama Cedar Pavilion', loc: 'Kyoto, Japan', cat: 'Villas', rentMo: 1950, shortNight: 290, buyPrice: 590000, beds: 3, rating: 4.96, agent: 'Kenji Sato (Direct Host)', amenities: ['Private Onsen', 'Zen Garden', 'Fast Wi-Fi'], img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80' },
  { id: 7, name: 'Chiado Sunlit Atelier Loft', loc: 'Lisbon, Portugal', cat: 'City Lofts', rentMo: 1550, shortNight: 195, buyPrice: 440000, beds: 2, rating: 4.92, agent: 'Sofia Costa (Verified Agent)', amenities: ['Terrace', 'Standing Desk', 'Fiber'], img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80' },
  { id: 8, name: 'Ubud Bamboo Canopy Villa', loc: 'Bali, Indonesia', cat: 'Villas', rentMo: 1100, shortNight: 185, buyPrice: 310000, beds: 2, rating: 4.94, agent: 'Putu Wijaya (Villa Manager)', amenities: ['Jungle Pool', 'Yoga Deck', 'Wi-Fi'], img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
  { id: 9, name: 'Positano Lemon Grove Suite', loc: 'Amalfi Coast, Italy', cat: 'Beachfront', rentMo: 3200, shortNight: 420, buyPrice: 910000, beds: 3, rating: 4.99, agent: 'Marco Rossi (Verified Agent)', amenities: ['Cliff Balcony', 'Private Cove', 'AC'], img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80' },
  { id: 10, name: 'Zermatt Timber Chalet', loc: 'Swiss Alps, Switzerland', cat: 'Mountain', rentMo: 3600, shortNight: 460, buyPrice: 1150000, beds: 5, rating: 4.98, agent: 'Lukas Weber (Alpine Homes)', amenities: ['Fireplace', 'Sauna', 'Ski-In'], img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80' },
  { id: 11, name: 'Aspen Pine Ridge Cabin', loc: 'Colorado, USA', cat: 'Mountain', rentMo: 2800, shortNight: 390, buyPrice: 870000, beds: 4, rating: 4.95, agent: 'Rachel Adams (Verified Agent)', amenities: ['Hot Tub', 'Mountain View', 'Fire Pit'], img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80' },
  { id: 12, name: 'Tulum Cenote Sanctuary', loc: 'Quintana Roo, Mexico', cat: 'Beachfront', rentMo: 1850, shortNight: 275, buyPrice: 520000, beds: 3, rating: 4.93, agent: 'Mateo Rivera (Direct Landlord)', amenities: ['Plunge Pool', 'Beach Club', 'Wi-Fi'], img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' }
];

const stays = JSON.parse(localStorage.getItem('nm_listings_v2') || 'null') || defaultStays;
let savedIds = new Set(JSON.parse(localStorage.getItem('nm_saved_v2') || '[1,2]'));
let listingMode = 'Rent';
let savedOnly = false;
let activeChatPropId = 1;
const chatLogs = {};

function toast(msg) {
  const t = document.getElementById('nmToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function getDisplayPrice(s) {
  if (listingMode === 'Buy') return `$${s.buyPrice.toLocaleString()}`;
  if (listingMode === 'Short-Let') return `$${s.shortNight}/night`;
  return `$${s.rentMo.toLocaleString()}/mo`;
}

function setListingMode(mode, btn) {
  listingMode = mode;
  document.querySelectorAll('.nm-mode').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderStays();
}

function toggleSavedOnly() {
  savedOnly = !savedOnly;
  document.getElementById('savedToggle').style.background = savedOnly ? '#fde8e4' : '#fff';
  renderStays();
}

function toggleSave(id) {
  if (savedIds.has(id)) savedIds.delete(id);
  else savedIds.add(id);
  localStorage.setItem('nm_saved_v2', JSON.stringify(Array.from(savedIds)));
  renderStays();
}

function openBook(id) {
  const s = stays.find((x) => x.id === id);
  const months = Number(document.getElementById('nmDuration').value);
  document.getElementById('bookTitle').textContent = s.name;
  document.getElementById('bookLocation').textContent = `${s.loc} • ${s.beds} Beds • ${listingMode} Listing`;
  document.getElementById('bookAgentRow').innerHTML = `
    <span><strong>Assigned Agent:</strong> ${s.agent}</span>
    <button type="button" style="color:#0f766e; font-weight:700;" onclick="closeBook(); openChat(${s.id});">Chat First &rarr;</button>
  `;

  let lines = '';
  if (listingMode === 'Buy') {
    const escrow = Math.round(s.buyPrice * 0.05);
    lines = `
      <div style="display:flex; justify-content:space-between;"><span>Agreed Purchase Price</span><strong>$${s.buyPrice.toLocaleString()}</strong></div>
      <div style="display:flex; justify-content:space-between;"><span>Refundable Escrow Deposit (5%)</span><strong>$${escrow.toLocaleString()}</strong></div>`;
  } else if (listingMode === 'Short-Let') {
    const total = s.shortNight * 5;
    lines = `
      <div style="display:flex; justify-content:space-between;"><span>Short-Let Rate ($${s.shortNight} &times; 5 nights)</span><strong>$${total.toLocaleString()}</strong></div>
      <div style="display:flex; justify-content:space-between;"><span>Agent Verification &amp; Key Handover</span><strong>Included</strong></div>`;
  } else {
    const total = s.rentMo * months;
    lines = `
      <div style="display:flex; justify-content:space-between; gap:12px;"><span>Monthly Rent ($${s.rentMo.toLocaleString()} &times; ${months} mo)</span><strong>$${total.toLocaleString()}</strong></div>
      <div style="display:flex; justify-content:space-between; gap:12px;"><span>Escrow Protection &amp; Agreement</span><strong>Included</strong></div>`;
  }
  document.getElementById('bookBreakdown').innerHTML = lines;
  document.getElementById('bookModal').classList.add('open');
}

function closeBook() { document.getElementById('bookModal').classList.remove('open'); }

function confirmBook(e) {
  e.preventDefault();
  e.target.reset();
  closeBook();
  toast('Booking confirmed! Your assigned housing agent has been notified.');
}

/* LIVE AGENT CHAT */
function openChat(id) {
  activeChatPropId = id;
  const s = stays.find((x) => x.id === id);
  document.getElementById('chatAgentName').textContent = s.agent;
  document.getElementById('chatPropName').textContent = `${s.name} (${getDisplayPrice(s)}) • Online`;
  if (!chatLogs[id]) {
    chatLogs[id] = [
      { from: 'agent', text: `Hi! I'm ${s.agent.split(' (')[0]} handling ${s.name} in ${s.loc}. The current ${listingMode.toLowerCase()} rate is ${getDisplayPrice(s)}. Would you like to book an inspection or lock in this price?` }
    ];
  }
  renderChat();
  document.getElementById('chatDrawer').classList.add('open');
}

function closeChat() { document.getElementById('chatDrawer').classList.remove('open'); }

function renderChat() {
  const msgs = chatLogs[activeChatPropId] || [];
  const box = document.getElementById('chatMessages');
  box.innerHTML = msgs.map((m) => `<div class="nm-msg ${m.from}">${m.text}</div>`).join('');
  box.scrollTop = box.scrollHeight;
}

function pushUserMsg(text) {
  const s = stays.find((x) => x.id === activeChatPropId);
  chatLogs[activeChatPropId].push({ from: 'user', text });
  renderChat();
  setTimeout(() => {
    let reply = `Yes! ${s.name} is verified and available. You can click "Agree on Price & Book This House" below whenever you're ready to lock it in.`;
    if (text.toLowerCase().includes('negoti')) {
      reply = `For a 6–12 month commitment, the landlord can offer a 5% discount off ${getDisplayPrice(s)}. Want me to hold the unit for you?`;
    } else if (text.toLowerCase().includes('inspect')) {
      reply = `Absolutely—I have inspection slots open tomorrow at 11:00 AM or 3:30 PM, or I can do a live WhatsApp video walkthrough today!`;
    }
    chatLogs[activeChatPropId].push({ from: 'agent', text: reply });
    renderChat();
  }, 550);
}

function sendQuickMsg(text) { pushUserMsg(text); }

function sendChat(e) {
  e.preventDefault();
  const inp = document.getElementById('chatInput');
  if (!inp.value.trim()) return;
  pushUserMsg(inp.value.trim());
  inp.value = '';
}

function bookFromChat() {
  closeChat();
  openBook(activeChatPropId);
}

/* LANDLORD / AGENT LISTING */
function openListModal() { document.getElementById('listModal').classList.add('open'); }
function closeListModal() { document.getElementById('listModal').classList.remove('open'); }

function submitListing(e) {
  e.preventDefault();
  const rent = Number(document.getElementById('lPrice').value);
  stays.unshift({
    id: Date.now(),
    name: document.getElementById('lName').value.trim(),
    loc: document.getElementById('lLoc').value.trim(),
    cat: 'Villas',
    rentMo: rent,
    shortNight: Math.max(85, Math.round(rent / 10)),
    buyPrice: rent * 260,
    beds: 3,
    rating: 5.0,
    agent: `${document.getElementById('lAgent').value.trim()} (New Listing)`,
    amenities: ['Verified Agent', 'Direct Chat', 'Instant Move-In'],
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
  });
  localStorage.setItem('nm_listings_v2', JSON.stringify(stays));
  e.target.reset();
  closeListModal();
  renderStays();
  toast('Property published live to the marketplace!');
}

function renderStays() {
  const q = document.getElementById('nmSearch').value.trim().toLowerCase();
  const cat = document.getElementById('nmCat').value;
  const sort = document.getElementById('nmSort').value;
  document.getElementById('savedCount').textContent = savedIds.size;

  let list = stays.filter((s) => {
    if (savedOnly && !savedIds.has(s.id)) return false;
    if (cat !== 'All' && s.cat !== cat) return false;
    if (q && !`${s.name} ${s.loc} ${s.cat} ${s.agent} ${s.amenities.join(' ')}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const key = listingMode === 'Buy' ? 'buyPrice' : listingMode === 'Short-Let' ? 'shortNight' : 'rentMo';
  if (sort === 'low') list.sort((a, b) => a[key] - b[key]);
  else if (sort === 'high') list.sort((a, b) => b[key] - a[key]);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  document.getElementById('staysCount').textContent = `Showing ${list.length} of ${stays.length} ${listingMode.toLowerCase()} homes`;
  document.getElementById('staysGrid').innerHTML = list.length
    ? list.map((s) => `
      <article class="nm-card">
        <div class="nm-photo">
          <img src="${s.img}" alt="${s.name}" loading="lazy" />
          <span class="nm-mode-tag">${listingMode.toUpperCase()}</span>
          <button type="button" class="nm-heart ${savedIds.has(s.id) ? 'saved' : ''}" onclick="toggleSave(${s.id})" aria-label="Save home">${savedIds.has(s.id) ? '&#9829;' : '&#9825;'}</button>
        </div>
        <div class="nm-body">
          <div class="nm-top"><span>${s.loc} &bull; ${s.beds} Beds</span><span>&#9733; ${s.rating}</span></div>
          <h3>${s.name}</h3>
          <div class="nm-agent"><span class="nm-agent-dot"></span>${s.agent}</div>
          <div style="display:flex; flex-wrap:wrap; gap:5px;">
            ${s.amenities.map((a) => `<span style="font-size:11px; background:#fdf8f3; border:1px solid #e7dfd5; padding:2px 7px; border-radius:999px; color:#57534e;">${a}</span>`).join('')}
          </div>
          <div class="nm-price">${getDisplayPrice(s)}</div>
          <div class="nm-card-btns">
            <button type="button" class="nm-btn" onclick="openBook(${s.id})">Book Home</button>
            <button type="button" class="nm-btn-chat" onclick="openChat(${s.id})">Chat Agent</button>
          </div>
        </div>
      </article>
    `).join('')
    : '<p style="grid-column:1/-1; text-align:center; color:#78716c; padding:40px 0;">No properties matched. Try searching "Abuja", "Lagos", "London", or "Pool".</p>';
}

renderStays();
