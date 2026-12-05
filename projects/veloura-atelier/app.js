const heroLooks = [
  'assets/hero-lookbook.jpg',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80'
];

const products = [
  {
    id: 0,
    name: 'Noir Structured Bomber',
    category: 'outerwear',
    price: 240,
    swatches: ['#1c1917', '#c2593f', '#526658'],
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    desc: 'Cropped boxy fit with matte gunmetal zip and satin lining.'
  },
  {
    id: 1,
    name: 'Atelier Silk Crossbody',
    category: 'bags',
    price: 165,
    swatches: ['#c2593f', '#1c1917', '#d6c7b2'],
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    desc: 'Structured evening carry with adjustable calfskin strap.'
  },
  {
    id: 2,
    name: 'Terracotta Pleated Trousers',
    category: 'tailoring',
    price: 195,
    swatches: ['#c2593f', '#6b635b', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
    desc: 'Wide-leg Japanese wool blend tailored with double front pleats.'
  },
  {
    id: 3,
    name: 'Champagne Merino Knit',
    category: 'knitwear',
    price: 180,
    swatches: ['#e8dfd3', '#526658', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    desc: 'Relaxed drop-shoulder ribbed knit in extra-fine merino wool.'
  },
  {
    id: 4,
    name: 'Travertine Wool Overcoat',
    category: 'outerwear',
    price: 340,
    swatches: ['#e8dfd3', '#1c1917'],
    img: 'assets/hero-lookbook.jpg',
    desc: 'Architectural oversized wool coat featured in Collection 04.'
  },
  {
    id: 5,
    name: 'Monolith Leather Weekender',
    category: 'bags',
    price: 290,
    swatches: ['#1c1917', '#7c5338'],
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    desc: 'Full-grain matte leather duffle built for 48-hour city escapes.'
  },
  {
    id: 6,
    name: 'Sienna Cashmere Scarf',
    category: 'knitwear',
    price: 125,
    swatches: ['#c2593f', '#e8dfd3'],
    img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    desc: 'Brushed 100% Scottish cashmere wrap with hand-rolled edges.'
  },
  {
    id: 7,
    name: 'Linen Architectural Shirt',
    category: 'tailoring',
    price: 155,
    swatches: ['#faf7f2', '#1c1917', '#526658'],
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    desc: 'Relaxed dropped-shoulder shirting in breathable Belgian linen.'
  },
  {
    id: 8,
    name: 'Obsidian Atelier Trench',
    category: 'outerwear',
    price: 385,
    swatches: ['#1c1917', '#6b635b'],
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
    desc: 'Full-length double-breasted trench with storm-flap detailing.'
  }
];

let activeCategory = 'all';
let wishlist = JSON.parse(localStorage.getItem('veloura_wish_v1') || '[0]');
let bag = JSON.parse(localStorage.getItem('veloura_bag_v1') || '[{"id":0,"size":"L","qty":1}]');
let discountRate = 0;
let selectedSize = 'M';

function saveState() {
  localStorage.setItem('veloura_wish_v1', JSON.stringify(wishlist));
  localStorage.setItem('veloura_bag_v1', JSON.stringify(bag));
}

function showToast(msg) {
  const el = document.getElementById('vToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function setHeroLook(idx, btn) {
  const img = document.getElementById('heroLookImg');
  if (img) img.src = heroLooks[idx];
  document.querySelectorAll('.v-look-thumb').forEach((b) => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function openLightbox(src, caption) {
  const m = document.getElementById('lightboxModal');
  if (!m) return;
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  m.classList.add('open');
}

function closeLightbox() {
  const m = document.getElementById('lightboxModal');
  if (m) m.classList.remove('open');
}

function productCardHtml(p) {
  const isSaved = wishlist.includes(p.id);
  const swatches = p.swatches.map((c) => `<span class="v-swatch" style="background:${c};"></span>`).join('');
  return `
    <article class="v-card">
      <div class="v-card-art" onclick="openLightbox('${p.img}', '${p.name} — $${p.price}')">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <button type="button" class="v-wish-btn ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation(); toggleWish(${p.id})" aria-label="Save to Wishlist">
          ${isSaved ? '&#9829;' : '&#9825;'}
        </button>
      </div>
      <div class="v-card-body">
        <div class="v-card-top">
          <h3>${p.name}</h3>
          <span class="v-price">$${p.price}</span>
        </div>
        <p class="v-card-desc">${p.desc}</p>
        <div class="v-swatch-row">${swatches}</div>
        <div class="v-card-actions">
          <button type="button" class="v-btn-primary" onclick="addToBag(${p.id}, 'M')">Add to Bag</button>
          <button type="button" class="v-btn-ghost" onclick="openQuickView(${p.id})">Quick View</button>
        </div>
      </div>
    </article>`;
}

function renderFeatured() {
  const el = document.getElementById('featuredGrid');
  if (el) el.innerHTML = products.slice(0, 3).map(productCardHtml).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.v-chip').forEach((c) => c.classList.toggle('active', c.dataset.cat === cat));
  renderShop();
}

function renderShop() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  const q = (document.getElementById('shopSearch')?.value || '').trim().toLowerCase();
  const sort = document.getElementById('shopSort')?.value || 'featured';
  let list = products.filter((p) => {
    const matchCat = activeCategory === 'all' || (activeCategory === 'wishlist' ? wishlist.includes(p.id) : p.category === activeCategory);
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
  grid.innerHTML = list.length ? list.map(productCardHtml).join('') : '<p style="color:#6b635b;">No garments match your filter.</p>';
}

function toggleWish(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id];
  saveState();
  showToast(wishlist.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
  const wc = document.getElementById('wishCount');
  if (wc) wc.textContent = wishlist.length;
  renderFeatured();
  renderShop();
}

function openQuickView(id) {
  const p = products.find((x) => x.id === id);
  const modal = document.getElementById('quickViewModal');
  if (!p || !modal) return;
  selectedSize = 'M';
  document.getElementById('quickViewBody').innerHTML = `
    <div style="border-radius:16px; overflow:hidden; aspect-ratio:4/4.2;">
      <img src="${p.img}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;" />
    </div>
    <div>
      <span class="v-kicker">${p.category.toUpperCase()}</span>
      <h3 style="font-family:'Cormorant Garamond',serif; font-size:28px; margin-bottom:6px;">${p.name}</h3>
      <div class="v-price" style="font-size:18px; margin-bottom:12px;">$${p.price}.00</div>
      <p style="font-size:14px; color:#6b635b; margin-bottom:16px;">${p.desc}</p>
      <div style="font-size:12px; font-weight:600;">Select Size</div>
      <div class="v-size-row">
        ${['S', 'M', 'L', 'XL'].map((s) => `<button type="button" class="v-size-pill ${s === 'M' ? 'active' : ''}" onclick="selectSize(this, '${s}')">${s}</button>`).join('')}
      </div>
      <button type="button" class="v-btn-primary" style="width:100%;" onclick="addToBag(${p.id}, selectedSize); closeQuickView();">Add to Bag &mdash; $${p.price}</button>
    </div>`;
  modal.classList.add('open');
}

function selectSize(btn, size) {
  selectedSize = size;
  document.querySelectorAll('.v-size-pill').forEach((el) => el.classList.remove('active'));
  btn.classList.add('active');
}

function closeQuickView() { document.getElementById('quickViewModal')?.classList.remove('open'); }

function addToBag(id, size) {
  const existing = bag.find((item) => item.id === id && item.size === size);
  if (existing) existing.qty += 1;
  else bag.push({ id, size, qty: 1 });
  saveState();
  updateBagUI();
  showToast('Added to your atelier bag');
}

function changeQty(idx, delta) {
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) bag.splice(idx, 1);
  saveState();
  updateBagUI();
}

function applyPromo() {
  const code = (document.getElementById('promoInput')?.value || '').trim().toUpperCase();
  discountRate = code === 'VELOURA10' ? 0.1 : 0;
  showToast(discountRate ? 'VELOURA10 applied: 10% off' : 'Try promo code VELOURA10');
  updateBagUI();
}

function checkoutOrder(e) {
  e.preventDefault();
  bag = [];
  discountRate = 0;
  saveState();
  updateBagUI();
  toggleBag(false);
  showToast('Order confirmed! Atelier dispatch queued.');
}

function updateBagUI() {
  const bc = document.getElementById('bagCount');
  if (bc) bc.textContent = bag.reduce((s, i) => s + i.qty, 0);
  const wc = document.getElementById('wishCount');
  if (wc) wc.textContent = wishlist.length;

  const container = document.getElementById('bagItemsContainer');
  const footer = document.getElementById('bagFooter');
  const checkoutBox = document.getElementById('checkoutPageContainer');

  if (!bag.length) {
    if (container) container.innerHTML = '<p style="color:#6b635b; font-size:14px;">Your atelier bag is currently empty.</p>';
    if (footer) footer.innerHTML = '';
    if (checkoutBox) checkoutBox.innerHTML = '<p style="color:#6b635b;">Your atelier bag is empty. <a href="shop.html" style="color:#c2593f; font-weight:600;">Browse Drop 04 &rarr;</a></p>';
    return;
  }

  let subtotal = 0;
  const itemsHtml = bag.map((item, idx) => {
    const p = products.find((x) => x.id === item.id);
    subtotal += p.price * item.qty;
    return `
      <div class="v-bag-item">
        <div>
          <strong style="font-size:14px;">${p.name}</strong>
          <div style="font-size:12px; color:#6b635b;">Size ${item.size} &bull; $${p.price}</div>
        </div>
        <div class="v-qty-ctrl">
          <button type="button" onclick="changeQty(${idx}, -1)">-</button>
          <span style="font-size:13px;">${item.qty}</span>
          <button type="button" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>`;
  }).join('');

  const total = (subtotal * (1 - discountRate)).toFixed(2);
  if (container) container.innerHTML = itemsHtml;
  if (footer) {
    footer.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-weight:700; margin-bottom:14px;">
        <span>Total</span>
        <span style="color:#c2593f;">$${total}</span>
      </div>
      <a href="checkout.html" class="v-btn-primary" style="display:block; text-align:center; width:100%;">Proceed to Checkout &rarr;</a>`;
  }
  if (checkoutBox) {
    checkoutBox.innerHTML = `
      <div style="margin-bottom:18px;">${itemsHtml}</div>
      <div style="display:flex; gap:8px; margin-bottom:14px;">
        <input id="promoInput" class="v-input" style="flex:1;" placeholder="Promo (VELOURA10)" />
        <button type="button" class="v-btn-ghost" onclick="applyPromo()">Apply</button>
      </div>
      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:18px; margin-bottom:18px;">
        <span>Order Total</span>
        <span style="color:#c2593f;">$${total}</span>
      </div>
      <form onsubmit="checkoutOrder(event)" style="display:grid; gap:10px; max-width:460px;">
        <input class="v-input" type="text" placeholder="Full Name" required />
        <input class="v-input" type="email" placeholder="Shipping Email" required />
        <input class="v-input" type="text" placeholder="Delivery Address & City" required />
        <button type="submit" class="v-btn-primary">Confirm Express Order &mdash; $${total}</button>
      </form>`;
  }
}

function toggleBag(open) { document.getElementById('bagDrawer')?.classList.toggle('open', open); }

/* Interactive Parallax Hero */
const pHero = document.getElementById('parallaxHero');
if (pHero) {
  pHero.addEventListener('mousemove', (e) => {
    const img = document.getElementById('heroLookImg');
    if (!img) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -18;
    const y = (e.clientY / window.innerHeight - 0.5) * -14;
    img.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
  });
}

/* Scroll Reveal */
const revEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('in-view'); });
  }, { threshold: 0.1 });
  revEls.forEach((el) => io.observe(el));
} else {
  revEls.forEach((el) => el.classList.add('in-view'));
}

function toggleFaq(btn) {
  const item = btn.closest('.v-faq-item');
  const open = item.classList.toggle('open');
  btn.querySelector('span').textContent = open ? '−' : '+';
}

function subscribeNewsletter(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Welcome to the VELOURA Private Dispatch');
}

/* Auth & Session */
let authMode = 'signin';
function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById('tabSignIn')?.classList.toggle('active', mode === 'signin');
  document.getElementById('tabSignUp')?.classList.toggle('active', mode === 'signup');
  const nw = document.getElementById('authNameWrap');
  if (nw) nw.style.display = mode === 'signup' ? 'block' : 'none';
  const sb = document.getElementById('authSubmitBtn');
  if (sb) sb.textContent = mode === 'signup' ? 'Create Atelier Account' : 'Sign In to Atelier';
}

function togglePassVisibility() {
  const inp = document.getElementById('authPass');
  if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const name = (document.getElementById('authName')?.value || '').trim() || email.split('@')[0];
  localStorage.setItem('veloura_user', JSON.stringify({ name, email }));
  document.getElementById('authStatusMsg').textContent = `Signed in as ${name}. Redirecting to Lookbook...`;
  showToast(`Welcome, ${name}`);
  setTimeout(() => { window.location.href = 'index.html'; }, 800);
}

function demoQuickLogin() {
  localStorage.setItem('veloura_user', JSON.stringify({ name: 'David Odemilin', email: 'david@veloura.studio' }));
  showToast('Signed in as David Odemilin');
  setTimeout(() => { window.location.href = 'index.html'; }, 600);
}

const savedUser = JSON.parse(localStorage.getItem('veloura_user') || 'null');
const navAuth = document.getElementById('navAuthLink');
if (savedUser && navAuth) navAuth.textContent = savedUser.name.split(' ')[0];

renderFeatured();
renderShop();
updateBagUI();
