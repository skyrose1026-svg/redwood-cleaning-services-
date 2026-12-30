const quote = document.querySelector('#quote');
const fields = quote.elements;

function showError(field, invalid) {
  document.getElementById(field.id + '-error').hidden = !invalid;
  field.setAttribute('aria-invalid', String(invalid));
}

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    fields.service.value = link.dataset.service;
    showError(fields.service, false);
  });
}

quote.addEventListener('input', ({ target }) => {
  if (target.required && target.value.trim()) showError(target, false);
});

quote.addEventListener('submit', event => {
  event.preventDefault();
  let firstInvalid;
  for (const field of quote.querySelectorAll('[required]')) {
    const invalid = !field.value.trim();
    showError(field, invalid);
    if (invalid && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const message = fields.message.value.trim();
  const body = [
    'Hi Fern,',
    '',
    'Could you let me know your pricing and availability?',
    'Town: ' + fields.town.value.trim(),
    'Service: ' + fields.service.value,
    'Preferred frequency: ' + fields.frequency.value,
    '',
    ...(message ? [message, ''] : []),
    'Thank you,',
    fields.customer.value.trim()
  ].join('\n').replace(/\n/g, '\r\n');

  // Keep all customer text inside the encoded body, never in email headers.
  const draft = document.createElement('a');
  draft.href = 'mailto:redwoodcleaningservice@gmail.com?subject=Cleaning%20quote%20inquiry&body=' +
    encodeURIComponent(body);
  draft.click();
});

quote.hidden = false;
