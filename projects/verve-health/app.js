const doctors = [
  { id: 1, name: 'Dr. Zainab Musa, MD', initials: 'ZM', spec: 'Cardiology', hospital: 'Cedarcrest Heart Clinic, Abuja', rating: '4.99', reviews: 214, exp: '11 yrs', fee: '$45', modes: ['Video', 'In-Clinic'], insurance: ['AXA Mansard', 'Bupa Global', 'Hygeia HMO'], keywords: 'heart chest blood pressure ecg palpitations', bio: 'Preventive cardiology, hypertension care & remote ECG review.', slots: ['Today 14:30', 'Today 16:00', 'Tomorrow 09:30'] },
  { id: 2, name: 'Dr. Emeka Obi, MD', initials: 'EO', spec: 'General Care', hospital: 'Verve Digital Primary Care', rating: '4.96', reviews: 389, exp: '9 yrs', fee: '$30', modes: ['Video', 'In-Clinic'], insurance: ['AXA Mansard', 'Reliance HMO', 'Hygeia HMO'], keywords: 'fever flu headache cold prescription lab checkup', bio: 'Primary care, rapid prescriptions, travel medicine & lab reviews.', slots: ['Today 13:15', 'Today 15:45', 'Tomorrow 11:00'] },
  { id: 3, name: 'Dr. Clara Chen, MD', initials: 'CC', spec: 'Dermatology', hospital: 'ClearSkin Clinical Practice', rating: '4.98', reviews: 176, exp: '8 yrs', fee: '$40', modes: ['Video'], insurance: ['Bupa Global', 'AXA Mansard'], keywords: 'skin acne rash eczema hair allergy', bio: 'Clinical dermatology, photo skin evaluations & tailored routines.', slots: ['Today 17:00', 'Tomorrow 10:15', 'Tomorrow 14:00'] },
  { id: 4, name: 'Dr. Tobi Adewale, PsyD', initials: 'TA', spec: 'Mental Health', hospital: 'MindBridge Behavioral Health', rating: '4.99', reviews: 162, exp: '10 yrs', fee: '$50', modes: ['Video'], insurance: ['Reliance HMO', 'Bupa Global'], keywords: 'anxiety stress sleep burnout therapy depression', bio: 'Evidence-based CBT, burnout recovery & confidential video therapy.', slots: ['Today 18:00', 'Tomorrow 11:30', 'Tomorrow 16:30'] },
  { id: 5, name: 'Dr. Amina Sule, MD', initials: 'AS', spec: 'Pediatrics', hospital: 'Maitama Family Pediatrics', rating: '4.97', reviews: 245, exp: '12 yrs', fee: '$35', modes: ['Video', 'In-Clinic'], insurance: ['Hygeia HMO', 'Reliance HMO', 'AXA Mansard'], keywords: 'child baby infant cough vaccine fever', bio: 'Pediatric wellness, newborn guidance & acute childhood care.', slots: ['Today 15:00', 'Tomorrow 09:00', 'Tomorrow 13:00'] },
  { id: 6, name: 'Dr. Lucas Meyer, MD', initials: 'LM', spec: 'Cardiology', hospital: 'London-Abuja TeleCardiology', rating: '4.95', reviews: 128, exp: '14 yrs', fee: '$55', modes: ['Video'], insurance: ['Bupa Global'], keywords: 'heart cholesterol marathon sports ecg', bio: 'Sports cardiology, lipid optimization & wearable telemetry review.', slots: ['Tomorrow 10:00', 'Tomorrow 15:00', 'Thu 11:00'] },
  { id: 7, name: 'Dr. Priya Nair, MD', initials: 'PN', spec: 'General Care', hospital: 'Verve Digital Primary Care', rating: '4.98', reviews: 298, exp: '7 yrs', fee: '$30', modes: ['Video', 'In-Clinic'], insurance: ['Reliance HMO', 'AXA Mansard', 'Hygeia HMO'], keywords: 'cold sore throat fatigue nutrition checkup', bio: 'Holistic primary care, preventive blood panels & chronic care.', slots: ['Today 14:00', 'Today 16:30', 'Tomorrow 12:00'] },
  { id: 8, name: 'Dr. Hannah Brooks, MD', initials: 'HB', spec: 'Mental Health', hospital: 'CalmFocus Psychiatry', rating: '4.96', reviews: 141, exp: '9 yrs', fee: '$48', modes: ['Video'], insurance: ['Bupa Global', 'AXA Mansard'], keywords: 'focus adhd sleep anxiety mindfulness', bio: 'Adult focus assessments, sleep medicine & clinical mindfulness.', slots: ['Today 19:00', 'Tomorrow 13:30', 'Thu 10:00'] },
  { id: 9, name: 'Dr. Chinedu Eze, MD', initials: 'CE', spec: 'Dermatology', hospital: 'Wuse II Dermatology Suite', rating: '4.97', reviews: 193, exp: '10 yrs', fee: '$42', modes: ['Video', 'In-Clinic'], insurance: ['Hygeia HMO', 'Reliance HMO'], keywords: 'skin hyperpigmentation scalp eczema acne', bio: 'Melanin-rich skin specialist, scalp care & clinical prescriptions.', slots: ['Today 15:30', 'Tomorrow 09:45', 'Tomorrow 16:00'] }
];

let activeSpec = 'All';
let pendingBooking = null;
const bookings = JSON.parse(localStorage.getItem('vv_bookings_v2') || '[]');

function toast(msg) {
  const t = document.getElementById('vvToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function setSpec(spec, btn) {
  activeSpec = spec;
  document.querySelectorAll('.vv-chip').forEach((c) => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderDoctors();
}

function openBookModal(docId, slot) {
  const d = doctors.find((x) => x.id === docId);
  pendingBooking = { doc: d, slot };
  document.getElementById('bmDoctor').textContent = d.name;
  document.getElementById('bmMeta').textContent = `${d.spec} • ${slot} • Consultation Fee: ${d.fee}`;
  document.getElementById('bookModal').classList.add('open');
}

function closeBookModal() { document.getElementById('bookModal').classList.remove('open'); }

function confirmAppointment(e) {
  e.preventDefault();
  if (!pendingBooking) return;
  bookings.unshift({
    id: Date.now(),
    docName: pendingBooking.doc.name,
    spec: pendingBooking.doc.spec,
    slot: pendingBooking.slot,
    patient: document.getElementById('pName').value.trim(),
    reason: document.getElementById('pReason').value.trim(),
    ins: document.getElementById('pIns').value
  });
  localStorage.setItem('vv_bookings_v2', JSON.stringify(bookings));
  e.target.reset();
  closeBookModal();
  renderBookings();
  toast(`Appointment confirmed with ${pendingBooking.doc.name}!`);
}

function cancelBooking(id) {
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx !== -1) bookings.splice(idx, 1);
  localStorage.setItem('vv_bookings_v2', JSON.stringify(bookings));
  renderBookings();
  toast('Appointment cancelled');
}

function openVideoRoom(docName) {
  document.getElementById('vrTitle').textContent = `Video Visit with ${docName}`;
  document.getElementById('videoModal').classList.add('open');
}
function closeVideoRoom() { document.getElementById('videoModal').classList.remove('open'); }

function renderBookings() {
  const wrap = document.getElementById('my-visits');
  document.getElementById('navVisitCount').textContent = bookings.length;
  if (!bookings.length) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'block';
  document.getElementById('bookedList').innerHTML = bookings.map((b) => `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:12px 14px; background:#f0fdfa; border:1px solid #99f6e4; border-radius:12px; font-size:13.5px;">
      <div>
        <strong>${b.docName}</strong> (${b.spec}) &bull; <span style="color:#0f766e; font-weight:700;">${b.slot}</span>
        <div style="font-size:12px; color:#475569;">Patient: ${b.patient} &bull; ${b.ins} &bull; Reason: ${b.reason}</div>
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" style="background:#0d9488; color:#fff; padding:6px 12px; border-radius:8px; font-size:12px; font-weight:700;" onclick="openVideoRoom('${b.docName}')">Join Video Room</button>
        <button type="button" style="border:1px solid #fecaca; color:#dc2626; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:600;" onclick="cancelBooking(${b.id})">Cancel</button>
      </div>
    </div>
  `).join('');
}

function renderDoctors() {
  const q = document.getElementById('docSearch').value.trim().toLowerCase();
  const ins = document.getElementById('insFilter').value;
  const mode = document.getElementById('modeFilter').value;

  const list = doctors.filter((d) => {
    if (activeSpec !== 'All' && d.spec !== activeSpec) return false;
    if (ins !== 'All' && !d.insurance.includes(ins)) return false;
    if (mode !== 'All' && !d.modes.includes(mode)) return false;
    if (q && !`${d.name} ${d.spec} ${d.hospital} ${d.bio} ${d.keywords}`.toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById('docCount').textContent = `Showing ${list.length} of ${doctors.length} verified doctors`;
  document.getElementById('doctorGrid').innerHTML = list.length
    ? list.map((d) => `
      <article class="vv-card">
        <div class="vv-doc-top">
          <div class="vv-avatar">${d.initials}</div>
          <div>
            <strong>${d.name}</strong>
            <div class="vv-doc-spec">${d.spec} &bull; &#9733; ${d.rating} (${d.reviews} reviews)</div>
            <div class="vv-doc-hosp">${d.hospital} &bull; ${d.exp} exp &bull; ${d.fee}</div>
          </div>
        </div>
        <p style="font-size:13px; color:#475569;">${d.bio}</p>
        <div class="vv-badges">
          ${d.modes.map((m) => `<span class="vv-badge">${m}</span>`).join('')}
          ${d.insurance.slice(0, 2).map((i) => `<span class="vv-badge">${i}</span>`).join('')}
        </div>
        <div>
          <div style="font-size:11.5px; font-weight:700; color:#475569; margin-bottom:7px;">Next available slots:</div>
          <div class="vv-slots">
            ${d.slots.map((s) => `<button type="button" class="vv-slot" onclick="openBookModal(${d.id}, '${s}')">${s}</button>`).join('')}
          </div>
        </div>
      </article>
    `).join('')
    : '<p style="grid-column:1/-1; color:#64748b; padding:32px 0;">No doctors matched your filters. Try clearing your insurance filter or searching "heart", "skin", or "anxiety".</p>';
}

renderBookings();
renderDoctors();
