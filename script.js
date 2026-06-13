/* ============================================================
   ENGENHEIRO MECÂNICO — LANDING PAGE
   JavaScript Puro (Vanilla) — Sem dependências externas
   ============================================================ */

'use strict';

// ============================================================
// 1. NAVBAR — Scroll Effect & Hamburger Menu
// ============================================================
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const navMenu    = document.getElementById('nav-menu');
  const navLinks   = navMenu.querySelectorAll('a');

  // Adiciona classe .scrolled quando rola mais de 60px
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Abre / fecha menu mobile
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Anima as barras do ícone ☰ → ✕
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Fecha menu ao clicar em um link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
})();


// ============================================================
// 2. REVEAL ON SCROLL — Intersection Observer
// ============================================================
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);

      setTimeout(() => {
        el.classList.add('visible');
      }, delay);

      observer.unobserve(el); // Anima apenas uma vez
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();


// ============================================================
// 3. CONTADOR ANIMADO — Métricas da Hero
// ============================================================
(function initCounters() {
  const counters = document.querySelectorAll('.metric__num[data-target]');
  let started    = false;

  function startCounting() {
    if (started) return;
    started = true;

    counters.forEach(counter => {
      const target   = parseInt(counter.dataset.target, 10);
      const duration = 2000; // ms
      const step     = target / (duration / 16); // ~60fps
      let current    = 0;

      const tick = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(tick);
        } else {
          counter.textContent = target;
        }
      };
      requestAnimationFrame(tick);
    });
  }

  // Observa quando a seção hero está visível
  const heroMetrics = document.querySelector('.hero__metrics');
  if (!heroMetrics) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      startCounting();
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(heroMetrics);
})();


// ============================================================
// 4. BARRAS DE HABILIDADE — Anima ao entrar na viewport
// ============================================================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill__fill[data-width]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const bar   = entry.target;
      const width = bar.dataset.width + '%';
      // Pequeno delay para o CSS transition funcionar após display
      setTimeout(() => { bar.style.width = width; }, 200);
      observer.unobserve(bar);
    });
  }, { threshold: 0.4 });

  bars.forEach(bar => observer.observe(bar));
})();


// ============================================================
// 5. FORMULÁRIO DE CONTATO — Validação e Feedback
// ============================================================
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validação simples
    const nome     = form.querySelector('#nome');
    const email    = form.querySelector('#email');
    const mensagem = form.querySelector('#mensagem');
    let valid      = true;

    [nome, email, mensagem].forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#e8590c';
        valid = false;
      }
    });

    // Validação básica de email
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#e8590c';
      valid = false;
    }

    if (!valid) return;

    // Simulação de envio (substitua por fetch() para integração real)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled    = true;

    setTimeout(() => {
      form.reset();
      submitBtn.textContent = 'Enviar Mensagem';
      submitBtn.disabled    = false;
      success.classList.add('show');

      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });
})();


// ============================================================
// 6. SMOOTH SCROLL — Para links internos (#)
// ============================================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('navbar').offsetHeight;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


// ============================================================
// 7. EFEITO PARALLAX SUAVE — Grade do Hero
// ============================================================
(function initParallax() {
  const grid = document.querySelector('.hero__grid');
  if (!grid) return;

  window.addEventListener('scroll', () => {
    const scrollY   = window.scrollY;
    const maxScroll = window.innerHeight;
    if (scrollY > maxScroll) return;

    const offset = (scrollY / maxScroll) * 40;
    grid.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
})();


// ============================================================
// 8. ACTIVE NAV LINK — Destaca o link ativo no scroll
// ============================================================
(function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__nav a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    const navHeight = document.getElementById('navbar').offsetHeight + 20;

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - navHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--yellow)';
      }
    });
  }, { passive: true });
})();
