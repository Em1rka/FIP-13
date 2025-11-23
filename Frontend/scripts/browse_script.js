const searchInput = document.getElementById('filter-search');
const typeSelect = document.getElementById('filter-type');
const durationSelect = document.getElementById('filter-duration');
const paySelect = document.getElementById('filter-pay');
const rateSelect = document.getElementById('filter-rate');
const locationInput = document.getElementById('filter-location');
const resetBtn = document.getElementById('filter-reset');
const cards = Array.from(document.querySelectorAll('.opp-card'));
const countEl = document.getElementById('results-count');

function applyFilters() {
const search = searchInput.value.trim().toLowerCase();
const type = typeSelect.value;
const durationFilter = durationSelect.value;
const pay = paySelect.value;
const rateFilter = rateSelect.value;
const location = locationInput.value.trim().toLowerCase();
let visibleCount = 0;

cards.forEach(card => {
    let visible = true;

    const cardType = card.dataset.type;
    const duration = parseInt(card.dataset.duration, 10) || 0;
    const cardPay = card.dataset.pay;
    const rateMin = parseFloat(card.dataset.rateMin) || 0;
    const rateMax = parseFloat(card.dataset.rateMax) || 0;
    const cardLocation = (card.dataset.location || '').toLowerCase();
    const cardText = card.textContent.toLowerCase();

    if (type !== 'all' && cardType !== type) visible = false;

    if (durationFilter === 'short' && duration > 3) visible = false;
    if (durationFilter === 'medium' && (duration < 4 || duration > 5)) visible = false;
    if (durationFilter === 'long' && duration < 6) visible = false;

    if (pay !== 'all' && cardPay !== pay) visible = false;

    if (rateFilter !== 'any') {
    if (rateFilter === 'under20' && rateMax >= 20) visible = false;
    if (rateFilter === '20to25' && (rateMax < 20 || rateMin > 25)) visible = false;
    if (rateFilter === 'above25' && rateMin <= 25) visible = false;
    }

    if (location && !cardLocation.includes(location)) visible = false;
    if (search && !cardText.includes(search)) visible = false;

    card.style.display = visible ? '' : 'none';
    if (visible) visibleCount++;
});

countEl.textContent = `Showing ${visibleCount} opportunit${visibleCount === 1 ? 'y' : 'ies'}`;
}

[searchInput, typeSelect, durationSelect, paySelect, rateSelect, locationInput]
.forEach(el => {
    const evt = el.tagName === 'INPUT' ? 'input' : 'change';
    el.addEventListener(evt, applyFilters);
});

resetBtn.addEventListener('click', () => {
searchInput.value = '';
typeSelect.value = 'all';
durationSelect.value = 'any';
paySelect.value = 'all';
rateSelect.value = 'any';
locationInput.value = '';
applyFilters();
});

applyFilters();

const applyBackdrop = document.getElementById('apply-backdrop');
const applyForm = document.getElementById('apply-form');
const applyJobTitleSpan = document.getElementById('apply-job-title');
const applyCompanySpan = document.getElementById('apply-company');
const applyCloseBtn = document.getElementById('apply-close');
const applyCancelBtn = document.getElementById('apply-cancel');
const applyFullNameInput = document.getElementById('apply-full-name');

function openApplyModal(card) {
const titleEl = card.querySelector('.opp-title');
const companyEl = card.querySelector('.opp-company');
applyJobTitleSpan.textContent = titleEl ? titleEl.textContent.trim() : 'Opportunity';
applyCompanySpan.textContent = companyEl ? companyEl.textContent.trim() : 'Company';
applyBackdrop.removeAttribute('hidden');
document.body.style.overflow = 'hidden';
setTimeout(() => applyFullNameInput && applyFullNameInput.focus(), 50);
}

function closeApplyModal() {
applyBackdrop.setAttribute('hidden', '');
document.body.style.overflow = '';
applyForm.reset();
}

document.querySelectorAll('.btn-apply').forEach(btn => {
btn.addEventListener('click', () => {
    const card = btn.closest('.opp-card');
    if (card) openApplyModal(card);
});
});

applyCloseBtn.addEventListener('click', closeApplyModal);
applyCancelBtn.addEventListener('click', closeApplyModal);

applyBackdrop.addEventListener('click', (e) => {
if (e.target === applyBackdrop) closeApplyModal();
});

document.addEventListener('keydown', (e) => {
if (e.key === 'Escape' && !applyBackdrop.hasAttribute('hidden')) closeApplyModal();
});

applyForm.addEventListener('submit', (e) => {
e.preventDefault();
alert('Application submitted (demo only).');
closeApplyModal();
});
