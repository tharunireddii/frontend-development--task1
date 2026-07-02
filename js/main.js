/* =============================================
   PORTFOLIO — main.js
   ============================================= */

/* ── NAVBAR: shrink + active link on scroll ─── */
const nav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // shrink
  nav.classList.toggle('scrolled', window.scrollY > 60);

  // active link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}, { passive: true });

/* ── SMOOTH SCROLL ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // close mobile menu
    const bsCollapse = document.getElementById('navMenu');
    if (bsCollapse && bsCollapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(bsCollapse)?.hide();
    }
  });
});

/* ── SCROLL REVEAL ──────────────────────────── */
const revealEls = document.querySelectorAll(
  '.skill-card, .project-card, .stat-item, .hero-text, .about-img-wrap, .col-lg-6'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach(el => observer.observe(el));

/* ── SKILL BAR ANIMATION ────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.style.getPropertyValue('--fill');
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
skillFills.forEach(fill => {
  fill.style.width = '0';
  skillObserver.observe(fill);
});

/* ── CONTACT FORM ───────────────────────────── */
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

form?.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    showFeedback('Please fill in all fields.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFeedback('Please enter a valid email address.', 'error');
    return;
  }

  // Simulate send
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    showFeedback('Message sent! I\'ll get back to you soon.', 'success');
    form.reset();
    btn.innerHTML = 'Send message <i class="bi bi-send ms-2"></i>';
    btn.disabled = false;
  }, 1400);
});

function showFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.className = `form-feedback mt-3 ${type}`;
  feedback.classList.remove('d-none');
  setTimeout(() => feedback.classList.add('d-none'), 5000);
}
