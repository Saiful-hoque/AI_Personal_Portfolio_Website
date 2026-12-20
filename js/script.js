// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Navbar Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Dark / Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('portfolio-theme', next);
});

// AI-Powered Bio Generator (Cycles curated AI-style bios)
const aiBios = [
  'Computer Science & Engineering student at International Islamic University Chittagong (IIUC), specializing in scalable Flutter & Django applications and rigorous Software Quality Assurance.',
  'Full-Stack Developer & SQA Engineer focused on turning complex requirements into clean, tested web and mobile products using React, Django, Flutter, and Jira.',
  'Passionate CSE undergraduate combining full-stack development with manual & black-box QA testing and Bangla NLP research to build dependable digital experiences.'
];
let bioIndex = 0;
const heroBio = document.getElementById('heroBio');
const aiBioBtn = document.getElementById('aiBioBtn');

aiBioBtn.addEventListener('click', () => {
  bioIndex = (bioIndex + 1) % aiBios.length;
  heroBio.style.opacity = '0';
  setTimeout(() => {
    heroBio.textContent = aiBios[bioIndex];
    heroBio.style.opacity = '1';
  }, 180);
});

// Project Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category');
      if (filter === 'all' || categories.includes(filter)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Scroll Reveal & Animated Skill Progress Bars
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.progress-fill').forEach((bar) => {
          bar.style.width = bar.getAttribute('data-width');
        });
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = '#ef4444';
    formStatus.textContent = 'Please fill in all fields before sending.';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.style.color = '#ef4444';
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }

  formStatus.style.color = '#10b981';
  formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
  contactForm.reset();
});

// Custom Cursor
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

window.addEventListener('mousemove', (e) => {
  cursorDot.style.left = `${e.clientX}px`;
  cursorDot.style.top = `${e.clientY}px`;
  cursorRing.style.left = `${e.clientX}px`;
  cursorRing.style.top = `${e.clientY}px`;
});
