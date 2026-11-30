const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [
      ['Name', data.get('fullName')], ['Business', data.get('businessName')],
      ['Phone', data.get('phone')], ['Email', data.get('email')],
      ['Business type', data.get('businessType')], ['Location', data.get('location')],
      ['Requirement', data.get('requirements')], ['Message', data.get('message')]
    ];
    const message = 'Hello Rayees Gourmet, I would like to request a consultation.\n\n' +
      fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n');
    document.getElementById('formStatus').textContent = 'Opening WhatsApp with your enquiry…';
    window.open(`https://wa.me/919967867800?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
}
