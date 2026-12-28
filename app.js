(() => {
  'use strict';
  document.documentElement.classList.add('js');
  // Direct file:// previews cannot resolve clean absolute routes such as /proyectos.
  // Map internal links to their local HTML files only in that preview mode.
  if (window.location.protocol === 'file:') {
    const localPages = new Map([
      ['/', 'index.html'], ['/proyectos', 'mods.html'], ['/sobre', 'sobre.html'], ['/comunidad', 'comunidad.html']
    ]);
    document.querySelectorAll('a[href]').forEach((link) => {
      const raw = link.getAttribute('href');
      const [path, ...hashParts] = raw.split('#');
      if (!localPages.has(path)) return;
      const hash = hashParts.length ? '#' + hashParts.join('#') : '';
      link.setAttribute('href', localPages.get(path) + hash);
    });
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = '2027'; });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', (event) => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.hero-copy,.hero-art,.hero-bottom,.intro-section,.project-card,.manifesto,.home-connect,.page-hero,.project-detail,.coming-soon,.about-story,.skills-section,.about-end,.community-card,.contact-section');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealItems.forEach((item) => item.setAttribute('data-reveal', ''));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  document.querySelectorAll('[data-reveal-email]').forEach((button) => {
    button.addEventListener('click', () => {
      const output = document.querySelector('[data-email-output]');
      const label = button.querySelector('span');
      const showing = button.getAttribute('aria-expanded') === 'true';
      if (!showing) {
        const email = ['bn', '86531'].join('') + '@' + ['gmail', 'com'].join('.');
        const link = document.createElement('a');
        link.className = 'email-address';
        link.href = `mailto:${email}`;
        link.textContent = email;
        output.replaceChildren(link);
        output.classList.add('is-visible');
        button.setAttribute('aria-expanded', 'true');
        label.textContent = 'Ocultar correo';
      } else {
        output.textContent = 'El correo no aparece públicamente.';
        output.classList.remove('is-visible');
        button.setAttribute('aria-expanded', 'false');
        label.textContent = 'Mostrar correo';
      }
    });
  });
})();
