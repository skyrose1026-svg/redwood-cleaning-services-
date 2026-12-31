const inquiry = document.querySelector('#inquiry');
const fields = inquiry.elements;

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    fields.service.value = link.dataset.service;
  });
}

inquiry.addEventListener('submit', event => {
  event.preventDefault();
  const topics = {
    'Appointment change': 'I’d like to discuss changing an upcoming appointment.',
    'Cleaning preferences': 'I’d like to share my cleaning preferences for our next visit.',
    'Additional service': 'Could we discuss adding a service to my next visit?',
    'General question': 'I have a question about cleaning.',
    'New client inquiry': 'I’m interested in learning more about your cleaning services.'
  };
  const topic = fields.topic.value;
  const message = fields.message.value.trim();
  const lines = ['Hello Redwood Cleaning team,', '', topics[topic]];
  if (fields.service.value) lines.push('Service: ' + fields.service.value);
  if (message) lines.push('', message);
  lines.push('', 'Thank you!');

  // Keep free text in the body and use only the selected topic as the subject.
  const draft = document.createElement('a');
  const body = lines.join('\n').replace(/\n/g, '\r\n');
  draft.href = 'mailto:redwoodcleaningservice@gmail.com?subject=' +
    encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
  draft.click();
});

inquiry.hidden = false;
