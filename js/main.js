// ===================== Mobile Nav Toggle =====================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===================== Unlock Step 2 (Calendly) after Jotform submission =====================
const step2Locked = document.getElementById('step2Locked');
const step2Content = document.getElementById('step2Content');
const unlockStep2Btn = document.getElementById('unlockStep2Btn');

function unlockStep2() {
  step2Locked.classList.add('hidden');
  step2Content.classList.remove('hidden');
}

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://form.jotform.com') return;
  if (event.data && event.data.action === 'submission-completed') {
    unlockStep2();
  }
});

unlockStep2Btn.addEventListener('click', unlockStep2);

// ===================== Mock Contact Form =====================
const contactForm = document.getElementById('contactForm');
const contactConfirmation = document.getElementById('contactConfirmation');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  contactConfirmation.classList.remove('hidden');
  contactForm.reset();
});
