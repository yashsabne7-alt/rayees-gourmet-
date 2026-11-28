/* RAYEES GOURMET — INTERACTIONS */
(() => {
  const header = document.querySelector('.header');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const phone = '919967867800';

  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('active');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('active');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('active');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const revealItems = document.querySelectorAll(
    '.section-heading,.industry-card,.service-card,.module-card,.audience-grid article,.timeline article,.engagement-grid article,.why-grid article,.contact-info,.contact-form,.about-content,.about-image'
  );
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => { item.classList.add('reveal'); observer.observe(item); });
  }

  // Highlight the current navigation section while scrolling.
  const sections = [...document.querySelectorAll('main section[id], main section.hero')];
  if ('IntersectionObserver' in window && nav) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id || 'home';
        nav.querySelectorAll('a[href^="#"]').forEach(a => {
          a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // The form prepares a real enquiry in WhatsApp; it does not claim a server submission.
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [
        ['Name', data.get('fullName')], ['Business', data.get('businessName')],
        ['Phone', data.get('phone')], ['Email', data.get('email')],
        ['Business type', data.get('businessType')], ['Location', data.get('location')],
        ['Consultation needed', data.get('requirements')], ['Message', data.get('message')]
      ];
      const message = 'Hello Rayees Gourmet, I would like to request a consultation.\n\n' +
        fields.filter(([, value]) => String(value || '').trim())
          .map(([label, value]) => `${label}: ${String(value).trim()}`).join('\n');
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      if (status) {
        status.textContent = 'WhatsApp is opening with your enquiry. Review the message and press Send to submit it.';
        status.className = 'form-note success';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Lazy-load content images without changing their source paths.
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading')) img.loading = 'lazy';
    img.addEventListener('error', () => img.classList.add('image-error'));
  });

  const copyright = document.querySelector('.footer-bottom p');
  if (copyright) copyright.textContent = `© ${new Date().getFullYear()} Rayees Gourmet Food Consultancy. All Rights Reserved.`;
})();
      
