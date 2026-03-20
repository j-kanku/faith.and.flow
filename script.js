const burger = document.getElementById('burger');
const fullnav = document.getElementById('fullnav');

burger.addEventListener('click', () => {
  fullnav.classList.toggle('open');
  burger.classList.toggle('open');
});

fullnav.querySelectorAll('.nav-close').forEach(link => {
  link.addEventListener('click', () => {
    fullnav.classList.remove('open');
    burger.classList.remove('open');
  });
});

const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

sections.forEach(s => observer.observe(s));