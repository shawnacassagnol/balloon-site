// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Quote form: visual-only validation (no backend yet)
const form = document.getElementById('quote-form');
const msg = document.getElementById('form-msg');

// Block past dates (uses the visitor's local date, not UTC)
const dateInput = form.elements.date;
const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0'),
].join('-');
dateInput.min = today;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = 'Please enter your name and a valid email.';
    msg.className = 'form-msg error';
    return;
  }
  // Typing a past date by hand can bypass the picker, so check again here
  if (dateInput.value && dateInput.value < today) {
    msg.textContent = 'Please choose today or a future date.';
    msg.className = 'form-msg error';
    return;
  }
  msg.textContent = 'Thanks! This is a demo form, so nothing was sent.';
  msg.className = 'form-msg ok';
  form.reset();
});
