// Gallery zoom frames
document.querySelectorAll('.gallery-grid>img').forEach(img => {
  const f = document.createElement('div'); f.className = 'gallery-frame';
  img.replaceWith(f); f.append(img);
});
// Product slider: one card at a time
(() => {
  const track = document.querySelector('.category-grid');
  const box = document.createElement('div'); box.className = 'category-slider';
  track.replaceWith(box); box.append(track);
  const go = dir => {
    const step = track.firstElementChild.offsetWidth + 24, end = track.scrollWidth - track.clientWidth - 5;
    const left = dir > 0 && track.scrollLeft >= end ? 0 : dir < 0 && track.scrollLeft <= 5 ? end + 5 : track.scrollLeft + dir * step;
    track.scrollTo({ left, behavior: 'smooth' });
  };
  [['prev', '‹', -1, 'Previous product'], ['next', '›', 1, 'Next product']].forEach(([name, text, dir, label]) => {
    const b = document.createElement('button'); b.className = 'arrow ' + name; b.textContent = text;
    b.setAttribute('aria-label', label); b.onclick = () => go(dir); box.append(b);
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(() => { if (!box.matches(':hover, :focus-within')) go(1); }, 3500);
})();
// Sections animate in while scrolling down and up
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.intersectionRatio >= .1) e.target.classList.add('in');
    else if (!e.isIntersecting) e.target.classList.remove('in');
  }), { threshold: [0, .1] });
  document.querySelectorAll('.trust-grid,.banner-copy,.frame,.section-heading,.about-photo,.about-copy,.lic-card,.lic-doc,.ph-head,.ph-field,.ph-note,.category-slider,.service-grid article,.partner,.gallery-head,.gallery-frame,.contact-grid>*,.footer-main').forEach(el => {
    el.style.setProperty('--d', ([...el.parentElement.children].indexOf(el) % 3) * .1 + 's');
    el.classList.add('rv'); io.observe(el);
  });
}
// Licence details filled from config.js
(() => {
  const c = window.AKASH_CONFIG || {};
  document.querySelectorAll('.pending[data-config]').forEach(el => { if (c[el.dataset.config]) el.classList.remove('pending'); });
  if (c.licenceNumber && c.licenceValidity) document.getElementById('licStatus').hidden = true;
  if (!c.licenceDoc) return;
  ['docView', 'docDown'].forEach(id => { const a = document.getElementById(id); a.href = c.licenceDoc; a.classList.remove('off'); });
  document.getElementById('docNote').textContent = 'View or download the Drug Licence copy.';
})();
if ((window.AKASH_CONFIG || {}).doctorRegNo) document.getElementById('docReg').hidden = false;
// Banner slider: auto-advance, arrows, dots, swipe
(() => {
  const root = document.querySelector('.slider'), track = root.querySelector('.track');
  const count = track.children.length, dots = root.querySelector('.dots');
  const index = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: (i + count) % count * track.clientWidth, behavior: 'smooth' });
  for (let i = 0; i < count; i++) {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Slide ' + (i + 1)); d.onclick = () => go(i); dots.append(d);
  }
  const mark = () => {
    [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === index()));
    [...track.children].forEach((s, i) => s.classList.toggle('on', i === index()));
  };
  track.addEventListener('scroll', mark, { passive: true }); mark();
  root.querySelector('.prev').onclick = () => go(index() - 1);
  root.querySelector('.next').onclick = () => go(index() + 1);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(() => { if (!root.matches(':hover, :focus-within')) go(index() + 1); }, 5000);
})();
// Tap a card to lift and colour it; tap again or elsewhere to reset
const cards = document.querySelectorAll('.category-card,.service-grid article,.partner,.lic-card,.lic-doc,.ph-field,.trust-grid>div,.contact-item');
cards.forEach(c => c.classList.add('pop'));
if (matchMedia('(hover: none)').matches) document.addEventListener('click', e => {
  const hit = e.target.closest('.pop');
  cards.forEach(c => c.classList.toggle('tap', c === hit && !c.classList.contains('tap')));
});
