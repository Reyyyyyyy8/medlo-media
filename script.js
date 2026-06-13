// navbar scroll + back to top
const header = document.getElementById('header');
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  topBtn.classList.toggle('show', y > 500);
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// animated counters
const counters = document.querySelectorAll('[data-count]');
const cObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; const target = +el.dataset.count; let cur = 0;
    const step = Math.ceil(target / 60);
    const tick = () => { cur += step; if (cur >= target) { el.textContent = target + '+'; } else { el.textContent = cur + '+'; requestAnimationFrame(tick); } };
    tick(); cObserver.unobserve(el);
  });
}, { threshold: .5 });
counters.forEach(c => cObserver.observe(c));

// testimonial slider
const slides = document.querySelectorAll('.testi-slide');
const dots = document.querySelectorAll('.dots span');
let idx = 0;
function show(i) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  idx = i;
}
dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
setInterval(() => show((idx + 1) % slides.length), 5000);

// faq accordion
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  });
});

// contact form (dummy submit)
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formMsg').classList.add('show');
  form.reset();
  setTimeout(() => document.getElementById('formMsg').classList.remove('show'), 5000);
});