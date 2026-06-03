// Green Corner Plant Shop — script.js
// Minimal JavaScript: mobile nav toggle + contact form confirmation message

// ── Mobile nav toggle ──────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close nav when a link is tapped on mobile
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Contact form success message ───────────────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form && formSuccess) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formSuccess.style.color = '#c0622b';
      formSuccess.textContent = 'Please fill in all fields before sending.';
      return;
    }

    formSuccess.style.color = '';
    formSuccess.textContent = '🌿 Thanks, ' + name + '! We\'ll get back to you soon.';
    form.reset();
  });
}
