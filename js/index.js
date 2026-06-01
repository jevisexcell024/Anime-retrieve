/* ── NAV ─────────────────────────────────────────── */
const header    = document.getElementById('head');
const hamburger = document.getElementById('hamburger');
const navbar    = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  header.classList.toggle('sticky', window.scrollY > 30);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navbar.classList.toggle('open');
  document.body.style.overflow = navbar.classList.contains('open') ? 'hidden' : '';
});

/* Close mobile nav on link click */
navbar.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navbar.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── HERO SLIDER ─────────────────────────────────── */
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.dot');
const titles = ['Attack on Titan', 'Jujutsu Kaisen', 'Demon Slayer', 'Levi Ackerman'];
const descs  = [
  "Military, Survival, Revenge — humanity's last stand against colossal titans beyond the walls.",
  "Jujutsu sorcerers battle cursed spirits in a world where death lurks behind every mission.",
  "A boy becomes a Demon Slayer to avenge his family and save his sister from eternal darkness.",
  "Humanity's strongest soldier cuts through titans with unmatched speed and cold precision."
];
const heroTitle = document.getElementById('heroTitle');
const heroDesc  = document.getElementById('heroDesc');

let current = 0;
let timer;

function goTo(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = idx;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
  heroTitle.style.opacity = '0';
  heroDesc.style.opacity  = '0';
  setTimeout(() => {
    heroTitle.textContent = titles[current];
    heroDesc.textContent  = descs[current];
    heroTitle.style.transition = 'opacity 0.6s';
    heroDesc.style.transition  = 'opacity 0.6s';
    heroTitle.style.opacity = '1';
    heroDesc.style.opacity  = '1';
  }, 300);
}

function autoplay() {
  timer = setInterval(() => {
    goTo((current + 1) % slides.length);
  }, 5000);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(timer);
    goTo(parseInt(dot.dataset.idx));
    autoplay();
  });
});

autoplay();

/* ── SCROLL REVEAL ───────────────────────────────── */
const revealEls = document.querySelectorAll(
  '.cards-grid .card, .section-header, .genre-card, .spotlight-content > *, .footer-inner > *'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 6) * 80}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));
