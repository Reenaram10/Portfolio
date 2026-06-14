/* ═══════════════════════════════════════════
   PORTFOLIO – REENA R | script.js
═══════════════════════════════════════════ */

/* ── Navbar scroll effect & active link ── */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // add scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // highlight active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });

  // back to top button visibility
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

/* ── Hamburger mobile menu ── */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});


/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* ── Animated stat counters ── */
function animateCounter(el) {
  const target = +el.dataset.target;
  let cur = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur + (target >= 100 ? '+' : target > 2 ? '+' : '');
    if (cur >= target) clearInterval(timer);
  }, 35);
}
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));

/* ── Skill bar fill on scroll ── */
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.bar-fill').forEach(el => barObs.observe(el));

/* ── Contact form ── */
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const msg = document.getElementById('form-msg').value.trim();

  if (!name || !email || !msg) {
    status.textContent = '⚠️ Please fill in all required fields.';
    status.className = 'form-status error';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = '⚠️ Please enter a valid email address.';
    status.className = 'form-status error';
    return;
  }

  const btn = document.getElementById('send-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  const data = new FormData(form);

  fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      status.textContent = '✅ Message sent! I\'ll get back to you soon.';
      status.className = 'form-status success';
      form.reset();
      setTimeout(() => status.textContent = '', 6000);
    } else {
      response.json().then(data => {
        if (Object.hasOwn(data, 'errors')) {
          status.textContent = '⚠️ ' + data["errors"].map(error => error["message"]).join(", ");
        } else {
          status.textContent = '⚠️ Oops! There was a problem submitting your form.';
        }
        status.className = 'form-status error';
      });
    }
  }).catch(error => {
    status.textContent = '⚠️ Oops! There was a problem connecting to the server.';
    status.className = 'form-status error';
  }).finally(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
  });
});

/* ── Back to top ── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── Tilt effect on project cards ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 12;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -12;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Cursor sparkle (desktop only) ── */
if (window.innerWidth > 768) {
  document.addEventListener('mousemove', e => {
    const spark = document.createElement('span');
    spark.className = 'sparkle';
    spark.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 600);
  });
}
