// Small interactions for the mobile navigation and demo contact form.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav-links');

// Toggle the mobile menu and keep its accessible state in sync.
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  navigation.classList.toggle('is-open', !isOpen);
});

// Close the mobile menu after a visitor follows a section link.
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    navigation.classList.remove('is-open');
  });
});

// Native required/type/minlength validation runs before this demo response.
const contactForm = document.querySelector('#contact-form');
const formFeedback = document.querySelector('#form-feedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const visitorName = contactForm.elements.name.value.trim();
  formFeedback.textContent = `Thanks, ${visitorName}! The form is a front-end demo, so your message was not sent.`;
  contactForm.reset();
});
