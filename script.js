/* ============================================
   ALEX MORGAN — PORTFOLIO JS
   Features: Theme Toggle, Typing Animation,
   Scroll Reveal, Skill Bars, Project Filter,
   Sticky Nav, Contact Form, Hamburger Menu
   ============================================ */

'use strict';

// ── DOM HELPERS ──
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ── THEME ──
const html = document.documentElement;
const themeBtn = $('#themeToggle');
let currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);

themeBtn.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
});

// ── TYPING ANIMATION ──
const typingTarget = $('#typingTarget');
const typingPhrases = [
  'Aspiring Software Developer',
  'Problem Solver',
  'Open Source Enthusiast',
  'Algorithm Lover',
  'Clean Code Advocate',
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingPause = false;

function typeLoop() {
  if (typingPause) return;
  const phrase = typingPhrases[phraseIdx];

  if (!isDeleting) {
    typingTarget.textContent = phrase.slice(0, ++charIdx);
    if (charIdx === phrase.length) {
      isDeleting = true;
      setTimeout(typeLoop, 2200);
      return;
    }
    setTimeout(typeLoop, 72);
  } else {
    typingTarget.textContent = phrase.slice(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % typingPhrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 38);
  }
}
setTimeout(typeLoop, 1400);

// ── STICKY NAV ──
const navbar = $('#navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 20);
  lastScroll = y;
}, { passive: true });

// ── HAMBURGER ──
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click
$$('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars when they come into view
      const fill = entry.target.querySelector('.skill-fill');
      if (fill) {
        const pct = fill.getAttribute('data-pct');
        setTimeout(() => { fill.style.width = pct + '%'; }, 200);
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach(el => revealObserver.observe(el));

// Also handle standalone skill cards that might already be visible
window.addEventListener('load', () => {
  $$('.skill-fill').forEach(fill => {
    const card = fill.closest('.skill-card');
    if (card && card.classList.contains('visible')) {
      fill.style.width = fill.getAttribute('data-pct') + '%';
    }
  });
});

// ── PROJECT FILTER ──
const filterBtns = $$('.filter-btn');
const projectCards = $$('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach((card, i) => {
      const cats = card.getAttribute('data-cat') || '';
      const show = filter === 'all' || cats.includes(filter);

      if (show) {
        card.classList.remove('hidden');
        // Re-trigger animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '';
          card.style.transform = '';
        }, 50 + i * 60);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── SMOOTH SCROLLING (for older browsers) ──
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(html).getPropertyValue('--nav-h')) || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── ACTIVE NAV LINK ──
const sections = $$('section[id]');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      $$('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

// Add active nav styles dynamically
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--text); }
.nav-links a.active::after { width: 100%; }`;
document.head.appendChild(style);

// ── CONTACT FORM ──
const contactForm = $('#contactForm');
const formSuccess = $('#formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      formSuccess.style.display = 'block';
      contactForm.reset();
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1200);
  });
}

// ── CURSOR GLOW EFFECT ── (desktop only)
if (window.matchMedia('(pointer: fine)').matches) {
  const glow1 = $('.glow-1');
  const glow2 = $('.glow-2');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    const hero = $('#hero');
    if (hero) {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0) {
        glowX += (mouseX - window.innerWidth / 2 - glowX) * 0.05;
        glowY += (mouseY - window.innerHeight / 2 - glowY) * 0.05;
        if (glow1) {
          glow1.style.transform = `translate(${glowX * 0.2}px, ${glowY * 0.2}px)`;
        }
        if (glow2) {
          glow2.style.transform = `translate(${glowX * -0.1}px, ${glowY * -0.1}px)`;
        }
      }
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

// ── NUMBER COUNTER ANIMATION ──
function animateCounter(el, target, suffix = '') {
  const isSpecial = isNaN(parseInt(target));
  if (isSpecial) return;
  
  const num = parseInt(target);
  const dur = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(ease * num);
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

// Observe stat cards
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.stat-num');
      if (numEl && !numEl.dataset.animated) {
        numEl.dataset.animated = 'true';
        const original = numEl.textContent;
        if (!isNaN(parseInt(original))) {
          animateCounter(numEl, original);
        }
      }
    }
  });
}, { threshold: 0.5 });

$$('.stat-card').forEach(card => statObserver.observe(card));

// ── PAGE VISIBILITY ──
document.addEventListener('visibilitychange', () => {
  typingPause = document.hidden;
  if (!document.hidden) typeLoop();
});

// ── CONSOLE EASTER EGG ──
console.log(
  `%c AM. %c Alex Morgan — Developer Portfolio`,
  'background:#e8b84b;color:#0c0c0e;font-weight:bold;padding:4px 8px;border-radius:4px;',
  'color:#e8b84b;font-weight:bold;'
);
console.log('%cBuilt with HTML, CSS & JavaScript 🛠', 'color:#9898a8;font-size:12px;');
