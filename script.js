/* ============================================================
   PABLO OLIVEIRA — PORTFÓLIO
   script.js
   Comportamentos: cursor, nav scroll, typed, counters,
                   reveal on scroll, proficiency bars, mobile menu
   ============================================================ */

/* ─── UTILITÁRIOS ─── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ─── CURSOR PERSONALIZADO ─── */
(function initCursor() {
  const cursor    = $('#cursor');
  const cursorDot = $('#cursorDot');
  if (!cursor || !cursorDot) return;

  // Só ativa em dispositivos com hover real
  if (!window.matchMedia('(hover: hover)').matches) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // O dot segue imediatamente
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  // O anel segue com lag suave
  function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover em links/botões — expande o anel
  document.querySelectorAll('a, button, .tech-item, .stat-card, .contact-link').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '50px';
      cursor.style.height = '50px';
      cursor.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '32px';
      cursor.style.height = '32px';
      cursor.style.opacity = '0.7';
    });
  });
})();

/* ─── NAV: EFEITO AO ROLAR ─── */
(function initNav() {
  const nav = $('#nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // roda ao carregar
})();

/* ─── MENU MOBILE ─── */
(function initMobileMenu() {
  const btn  = $('#mobileBtn');
  const menu = $('#mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Fecha ao clicar em um link
  $$('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ─── TYPED EFFECT ─── */
(function initTyped() {
  const el = $('#typed');
  if (!el) return;

  const phrases = [
    'Analista de Dados',
    'Business Intelligence',
    'Automação com Power Automate',
    'Power BI',
    'Pós-grad. IA & Ciência de Dados',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let speed     = 70;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        speed = 40;
        setTimeout(type, 1800); // pausa antes de apagar
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        speed = 70;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, speed);
  }

  type();
})();

/* ─── REVEAL ON SCROLL (Intersection Observer) ─── */
(function initReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Atraso escalonado para grupos de elementos
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
})();

/* ─── CONTADORES ANIMADOS ─── */
(function initCounters() {
  const nums = $$('.stat-num[data-target]');
  if (!nums.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function animateNum(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start    = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNum(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  nums.forEach((el) => observer.observe(el));
})();

/* ─── BARRAS DE PROFICIÊNCIA ─── */
(function initProfBars() {
  const fills = $$('.prof-fill[data-width]');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width + '%';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach((el) => observer.observe(el));
})();

/* ─── ANO NO FOOTER ─── */
(function initYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ─── SMOOTH SCROLL ─── */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 70; // altura do nav fixo
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ─── PARALLAX SUAVE NOS ORBS ─── */
(function initParallax() {
  const orbs = $$('.orb');
  if (!orbs.length) return;

  // Desativa em mobile para performance
  if (window.innerWidth < 768) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    orbs[0] && (orbs[0].style.transform = `translateY(${y * 0.08}px)`);
    orbs[1] && (orbs[1].style.transform = `translateY(${-y * 0.05}px)`);
  }, { passive: true });
})();

/* ─── ADICIONAR NOVOS PROJETOS (helper comentado) ─── */
/*
  Para adicionar projetos, descomente e edite o array abaixo.
  A função renderProjects() insere os cards automaticamente.

  const projects = [
    {
      title: "Nome do projeto",
      desc: "Breve descrição do projeto e impacto no negócio.",
      tags: ["Power BI", "SQL", "Python"],
      link: "https://github.com/pablovvoliveira/nome-do-repo",
    },
    // Adicione mais objetos aqui...
  ];

  function renderProjects() {
    const grid = document.createElement('div');
    grid.className = 'projects-grid';
    // Estilo inline (ou adicione ao style.css):
    grid.style.cssText = `
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
      margin-top: 3rem;
    `;

    projects.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'reveal';
      card.innerHTML = `
        <a href="${p.link}" target="_blank" rel="noopener" style="
          display: block;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 1.8rem;
          transition: all var(--transition);
          height: 100%;
          text-decoration: none;
        "
        onmouseenter="this.style.borderColor='var(--border-accent)';this.style.transform='translateY(-4px)';this.style.boxShadow='0 20px 40px rgba(0,0,0,0.4)'"
        onmouseleave="this.style.borderColor='var(--border)';this.style.transform='';this.style.boxShadow=''"
        >
          <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;margin-bottom:0.6rem">${p.title}</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1.2rem;line-height:1.6">${p.desc}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem">
            ${p.tags.map(t => `<span style="font-size:0.7rem;padding:3px 10px;background:var(--accent-dim);border:1px solid var(--border-accent);border-radius:20px;color:var(--accent)">${t}</span>`).join('')}
          </div>
        </a>
      `;
      grid.appendChild(card);
    });

    // Substitui o bloco "em breve" pelo grid
    const soon = document.querySelector('.projects-soon');
    if (soon) soon.replaceWith(grid);

    // Re-inicializa o reveal para os novos cards
    initReveal();
  }

  // Chama se há projetos
  if (projects.length > 0) renderProjects();
*/
