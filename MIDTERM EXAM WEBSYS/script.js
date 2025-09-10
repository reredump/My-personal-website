// Smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Play only one audio at a time
const audios = document.querySelectorAll('audio');
audios.forEach(audio => {
  audio.addEventListener('play', () => {
    audios.forEach(other => {
      if (other !== audio) other.pause();
    });
  });
});

// Contact form validation + fake submit
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    // Basic email check
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    alert('✅ Message sent successfully!');
    contactForm.reset();
  });
}

// Reveal elements on scroll
const revealElements = document.querySelectorAll('.card, .section-title, .profile-frame');
const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.9;
  revealElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Add fade-in animation class
document.querySelectorAll('.card, .profile-frame').forEach(el => {
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  el.style.transform = 'translateY(40px)';
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .profile-frame').forEach(el => {
  observer.observe(el);
});

// ===== Galaxy Background Animation =====
const canvas = document.getElementById('galaxy-bg');
const ctx = canvas.getContext('2d');
let stars = [], asteroids = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Create stars
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5 + 0.2
  });
}

// Create asteroids
for (let i = 0; i < 5; i++) {
  asteroids.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 20 + 10,
    dx: Math.random() * 2 - 1,
    dy: Math.random() * 2 - 1
  });
}

function drawGalaxy() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  // Asteroids
  ctx.fillStyle = "rgba(200,200,200,0.7)";
  asteroids.forEach(ast => {
    ctx.beginPath();
    ctx.arc(ast.x, ast.y, ast.r, 0, Math.PI * 2);
    ctx.fill();
    ast.x += ast.dx;
    ast.y += ast.dy;

    if (ast.x < -50) ast.x = canvas.width + 50;
    if (ast.x > canvas.width + 50) ast.x = -50;
    if (ast.y < -50) ast.y = canvas.height + 50;
    if (ast.y > canvas.height + 50) ast.y = -50;
  });

  requestAnimationFrame(drawGalaxy);
}
drawGalaxy();
