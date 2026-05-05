// Simple form handler for the contact form in the English clone
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || 'Friend';
    status.textContent = `Thanks, ${name}! Your message has been captured (demo).`;
    form.reset();
  });
});
