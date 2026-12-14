const defaultShipments = [
  { id: 'KX-8841', origin: 'Lagos (LOS)', dest: 'London (LHR)', cargo: 'Precision Solar Inverters', mode: 'Air Express', carrier: 'Kinetix Air', progress: 74, status: 'In Transit', eta: '6 hrs 20 mins', temp: '18.4°C', weight: '2,400 kg' },
  { id: 'KX-8839', origin: 'Rotterdam (RTM)', dest: 'New York (JFK)', cargo: 'Industrial Robotics Parts', mode: 'Ocean Container', carrier: 'Maersk Partner', progress: 48, status: 'In Transit', eta: '2 days 11 hrs', temp: '14.0°C', weight: '18,200 kg' },
  { id: 'KX-8824', origin: 'Abuja (ABV)', dest: 'Frankfurt (FRA)', cargo: 'Cold-Chain Diagnostics', mode: 'Cold Chain Road', carrier: 'CryoFleet EU', progress: 88, status: 'Customs', eta: '3 hrs 10 mins', temp: '4.2°C', weight: '940 kg' },
  { id: 'KX-8802', origin: 'Dubai (DXB)', dest: 'Nairobi (NBO)', cargo: 'Cloud Server Racks', mode: 'Air Express', carrier: 'Kinetix Air', progress: 100, status: 'Delivered', eta: 'Completed', temp: '20.1°C', weight: '4,120 kg' },
  { id: 'KX-8795', origin: 'Shenzhen (SZX)', dest: 'Los Angeles (LAX)', cargo: 'EV Battery Modules', mode: 'Ocean Container', carrier: 'Pacific Line', progress: 62, status: 'In Transit', eta: '4 days 6 hrs', temp: '16.8°C', weight: '22,500 kg' },
  { id: 'KX-8788', origin: 'Accra (ACC)', dest: 'Amsterdam (AMS)', cargo: 'Organic Cocoa Extracts', mode: 'Air Express', carrier: 'WestJet Cargo', progress: 91, status: 'Customs', eta: '2 hrs 05 mins', temp: '12.5°C', weight: '3,600 kg' },
  { id: 'KX-8774', origin: 'Johannesburg (JNB)', dest: 'Singapore (SIN)', cargo: 'Telecom Fiber Switches', mode: 'Air Express', carrier: 'Kinetix Air', progress: 35, status: 'In Transit', eta: '14 hrs 50 mins', temp: '19.0°C', weight: '1,780 kg' },
  { id: 'KX-8761', origin: 'Hamburg (HAM)', dest: 'Toronto (YYZ)', cargo: 'Medical MRI Components', mode: 'Ocean Container', carrier: 'Atlantic Freight', progress: 100, status: 'Delivered', eta: 'Completed', temp: '15.2°C', weight: '11,400 kg' },
  { id: 'KX-8750', origin: 'Port Harcourt (PHC)', dest: 'Houston (IAH)', cargo: 'Subsea Telemetry Sensors', mode: 'Air Express', carrier: 'GlobalLift', progress: 55, status: 'In Transit', eta: '9 hrs 15 mins', temp: '17.3°C', weight: '2,950 kg' },
  { id: 'KX-8742', origin: 'Tokyo (NRT)', dest: 'London (LHR)', cargo: 'Semiconductor Wafers', mode: 'Cold Chain Road', carrier: 'Nippon Express', progress: 84, status: 'Customs', eta: '4 hrs 30 mins', temp: '6.0°C', weight: '620 kg' }
];

const shipments = JSON.parse(localStorage.getItem('kx_shipments') || 'null') || defaultShipments;
let activeId = shipments[0].id;

function saveShipments() { localStorage.setItem('kx_shipments', JSON.stringify(shipments)); }

function toast(msg) {
  const t = document.getElementById('kxToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function badgeClass(status) {
  if (status === 'Delivered') return 'delivered';
  if (status === 'Customs') return 'customs';
  return 'transit';
}

function calcQuote() {
  const lane = Number(document.getElementById('qLane')?.value || 1);
  const modeRate = Number(document.getElementById('qMode')?.value || 4.8);
  const weight = Math.max(50, Number(document.getElementById('qWeight')?.value || 500));
  const est = Math.round(weight * modeRate * lane);
  const out = document.getElementById('qResult');
  if (out) out.textContent = `$${est.toLocaleString()}`;
}

function selectShipment(id) {
  activeId = id;
  renderShipments();
}

function advanceStatus(id) {
  const s = shipments.find((x) => x.id === id);
  if (!s) return;
  if (s.status === 'In Transit') { s.status = 'Customs'; s.progress = 88; }
  else if (s.status === 'Customs') { s.status = 'Delivered'; s.progress = 100; s.eta = 'Completed'; }
  else { s.status = 'In Transit'; s.progress = 42; s.eta = '1 day 4 hrs'; }
  saveShipments();
  toast(`${s.id} updated to ${s.status}`);
  renderShipments();
}

function exportCSV() {
  const header = 'ID,Origin,Destination,Cargo,Mode,Carrier,Status,Progress,ETA,Weight';
  const rows = shipments.map((s) => `"${s.id}","${s.origin}","${s.dest}","${s.cargo}","${s.mode}","${s.carrier}","${s.status}",${s.progress}%,"${s.eta}","${s.weight}"`);
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kinetix-manifest.csv';
  a.click();
  toast('Exported manifest CSV (10+ corridors)');
}

function renderShipments() {
  const q = document.getElementById('kxSearch').value.trim().toLowerCase();
  const st = document.getElementById('kxStatus').value;
  const list = shipments.filter((s) =>
    (st === 'All' || s.status === st) &&
    `${s.id} ${s.origin} ${s.dest} ${s.cargo} ${s.carrier} ${s.mode}`.toLowerCase().includes(q)
  );

  document.getElementById('kTotal').textContent = shipments.length;
  document.getElementById('kTransit').textContent = shipments.filter((s) => s.status === 'In Transit').length;
  document.getElementById('kCleared').textContent = shipments.filter((s) => s.status === 'Delivered').length;

  document.getElementById('shipmentList').innerHTML = list.length
    ? list.map((s) => `
      <button type="button" class="kx-card ${s.id === activeId ? 'active' : ''}" onclick="selectShipment('${s.id}')">
        <div class="kx-card-top">
          <span class="kx-id">${s.id} &bull; ${s.mode}</span>
          <span class="kx-badge ${badgeClass(s.status)}">${s.status.toUpperCase()}</span>
        </div>
        <div class="kx-route">${s.origin} &rarr; ${s.dest}</div>
        <div class="kx-meta">${s.cargo} &bull; ${s.carrier} &bull; ETA: ${s.eta}</div>
        <div class="kx-bar"><div style="width:${s.progress}%;"></div></div>
      </button>
    `).join('')
    : '<p style="color:#64748b; padding:24px 0;">No shipments matched your search. Try "Lagos", "London", "Air", or "KX-8841".</p>';

  const cur = shipments.find((s) => s.id === activeId) || shipments[0];
  document.getElementById('detailPane').innerHTML = `
    <span class="kx-kicker">TELEMETRY INSPECTOR &bull; ${cur.carrier.toUpperCase()}</span>
    <h2>${cur.id}: ${cur.origin} &rarr; ${cur.dest}</h2>
    <p style="font-size:13.5px; color:#64748b;">${cur.cargo} (${cur.weight})</p>
    <div class="kx-kv">
      <div><span>Status</span><strong>${cur.status}</strong></div>
      <div><span>Freight Mode</span><strong>${cur.mode}</strong></div>
      <div><span>ETA Window</span><strong>${cur.eta}</strong></div>
      <div><span>Container Temp</span><strong>${cur.temp}</strong></div>
    </div>
    <div style="margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
        <span>Corridor Completion</span><strong>${cur.progress}%</strong>
      </div>
      <div class="kx-bar"><div style="width:${cur.progress}%;"></div></div>
    </div>
    <div style="font-size:12px; color:#475569; background:#f4f6fb; border-radius:12px; padding:12px; margin-bottom:16px; display:flex; flex-direction:column; gap:5px;">
      <div><strong>1. Dispatched:</strong> ${cur.origin} Hub &#10003;</div>
      <div><strong>2. Transit Corridor:</strong> ${cur.progress >= 40 ? 'Active GPS Telemetry &#10003;' : 'Scheduled'}</div>
      <div><strong>3. Customs Clearance:</strong> ${cur.progress >= 85 ? 'Verified &#10003;' : 'Pending Arrival'}</div>
      <div><strong>4. Final Delivery:</strong> ${cur.progress === 100 ? `${cur.dest} Signed &#10003;` : `Est. ${cur.eta}`}</div>
    </div>
    <button type="button" class="kx-btn-primary" style="width:100%;" onclick="advanceStatus('${cur.id}')">Advance Checkpoint Status &rarr;</button>
  `;
}

function openDispatch() { document.getElementById('dispatchModal').classList.add('open'); }
function closeDispatch() { document.getElementById('dispatchModal').classList.remove('open'); }

function createDispatch(e) {
  e.preventDefault();
  const id = `KX-${Math.floor(8900 + Math.random() * 900)}`;
  shipments.unshift({
    id,
    origin: document.getElementById('dOrigin').value.trim(),
    dest: document.getElementById('dDest').value.trim(),
    cargo: document.getElementById('dCargo').value.trim(),
    mode: document.getElementById('dMode').value,
    carrier: 'Kinetix Priority',
    progress: 18,
    status: 'In Transit',
    eta: '18 hrs 40 mins',
    temp: '16.5°C',
    weight: '3,200 kg'
  });
  activeId = id;
  saveShipments();
  e.target.reset();
  closeDispatch();
  renderShipments();
  toast(`Dispatched ${id} to live manifest`);
}

renderShipments();
calcQuote();
