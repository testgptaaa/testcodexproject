// Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('open');
});

// Close menu on link click
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('open');
  });
});

// Header background on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.borderBottomColor = window.scrollY > 50
    ? 'var(--border)'
    : 'transparent';
});

// Fade-in on scroll (Intersection Observer)
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(
  '.card, .plan, .testimonial, .about__grid, .subscribe__inner'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Subscribe form
document.getElementById('subscribeForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('.subscribe__input');
  const email = input.value.trim();
  if (email) {
    input.value = '';
    alert('Спасибо за подписку! Гайд отправлен на ' + email);
  }
});
