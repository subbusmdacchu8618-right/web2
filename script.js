const form = document.getElementById('registrationForm');
const successState = document.getElementById('successState');
const consentError = document.getElementById('consentError');

function showError(input, message) {
  const field = input.closest('.field');
  if (!field) return;
  field.classList.toggle('invalid', Boolean(message));
  field.querySelector('.error').textContent = message || '';
}

form.querySelectorAll('input, select, textarea').forEach(input => {
  input.addEventListener('input', () => showError(input, ''));
  input.addEventListener('change', () => showError(input, ''));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  let valid = true;

  const requiredFields = form.querySelectorAll('[required]:not([type="checkbox"])');
  requiredFields.forEach(input => {
    let message = '';
    if (!input.value.trim()) message = 'This field is required.';
    else if (input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) message = 'Enter a valid email address.';
    else if (input.name === 'phone' && !/^\d{10}$/.test(input.value.trim())) message = 'Enter a valid 10-digit phone number.';
    showError(input, message);
    if (message) valid = false;
  });

  const consent = form.querySelector('[name="consent"]');
  consentError.textContent = consent.checked ? '' : 'Please confirm the information is accurate.';
  if (!consent.checked) valid = false;

  if (!valid) {
    const firstInvalid = form.querySelector('.invalid input, .invalid select, .invalid textarea');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const name = escapeText(data.get('fullName'));
  const course = escapeText(data.get('course'));
  const year = escapeText(data.get('year'));
  const email = escapeText(data.get('email'));

  document.getElementById('successSummary').innerHTML =
    `<strong>Student:</strong> ${name}<br><strong>Course:</strong> ${course}<br><strong>Year:</strong> ${year}<br><strong>Email:</strong> ${email}`;

  form.hidden = true;
  document.querySelector('.form-heading').hidden = true;
  successState.hidden = false;
  successState.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

function escapeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[char]));
}

document.getElementById('newEntry').addEventListener('click', () => {
  form.reset();
  form.querySelectorAll('.field').forEach(field => field.classList.remove('invalid'));
  form.querySelectorAll('.error').forEach(error => error.textContent = '');
  consentError.textContent = '';
  successState.hidden = true;
  form.hidden = false;
  document.querySelector('.form-heading').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
