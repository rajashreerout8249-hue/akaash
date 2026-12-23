// Update the verified business details in config.js before publishing.
const config = window.AKASH_CONFIG || {};
document.querySelectorAll('[data-config]').forEach(el => {
  const key = el.dataset.config;
  if (config[key]) el.textContent = config[key];
});
const phoneLink = document.querySelector('[data-phone-link]');
if (phoneLink && config.phone && !config.phone.toLowerCase().includes('add ')) {
  phoneLink.href = 'tel:' + config.phone.replace(/[^+\d]/g, '');
} else if (phoneLink) { phoneLink.href = '#contact'; }
document.querySelectorAll('[data-whatsapp]').forEach(link => {
  if (config.whatsappNumber) link.href = 'https://wa.me/' + config.whatsappNumber.replace(/\D/g, '');
  else { link.href = '#contact'; link.addEventListener('click', e => { e.preventDefault(); alert('Please add the verified WhatsApp number in js/config.js first.'); }); }
});
const mapLink = document.getElementById('mapLink');
if (mapLink && config.googleMapsUrl) mapLink.href = config.googleMapsUrl;
else if (mapLink) { mapLink.addEventListener('click', e => { e.preventDefault(); alert('Please add the verified Google Maps link in js/config.js first.'); }); }
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('mainNav');
toggle?.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); }));
const form = document.getElementById('contactForm');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const message = `Hello Akash Lifecare,\nName: ${data.get('name')}\nPhone: ${data.get('phone') || 'Not provided'}\nEnquiry: ${data.get('message')}`;
  if (!config.whatsappNumber) { alert('Add your verified WhatsApp number in js/config.js to enable enquiries.'); return; }
  window.open(`https://wa.me/${config.whatsappNumber.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
document.getElementById('year').textContent = new Date().getFullYear();
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav a')];
window.addEventListener('scroll', () => { let current = 'home'; sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) current = s.id; }); links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current)); }, {passive:true});
