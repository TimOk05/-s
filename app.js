const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

function closeMenu(returnFocus = false) {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
navigation.addEventListener('focusout', event => {
  if (!navigation.contains(event.relatedTarget) && event.relatedTarget !== menuButton) closeMenu();
});
window.matchMedia('(min-width: 601px)').addEventListener('change', () => closeMenu());

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.work-card')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    filter.setAttribute('aria-pressed', String(filter === button));
    filter.classList.toggle('active', filter === button);
  });
  cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
  const count = cards.filter(card => !card.hidden).length;
  document.querySelector('#filter-status').textContent = `Showing ${count} ${button.dataset.filter === 'all' ? '' : button.textContent.toLowerCase() + ' '}works.`;
}));

const artDialog = document.querySelector('#art-dialog');
const artImage = document.querySelector('#art-image');
document.querySelectorAll('.work-image').forEach(button => button.addEventListener('click', () => {
  const image = button.querySelector('img');
  artImage.src = image.src;
  artImage.alt = image.alt;
  document.querySelector('#art-title').textContent = button.dataset.title;
  document.querySelector('#art-category').textContent = button.dataset.categoryLabel;
  artDialog.showModal();
  document.body.classList.add('scroll-locked');
}));
document.querySelector('.close-dialog').addEventListener('click', () => artDialog.close());
artDialog.addEventListener('close', () => document.body.classList.remove('scroll-locked'));
artDialog.addEventListener('keydown', event => {
  if (event.key === 'Tab') {
    event.preventDefault();
    artDialog.querySelector('.close-dialog').focus();
  }
});
artDialog.addEventListener('click', event => {
  const bounds = artDialog.getBoundingClientRect();
  if (event.target === artDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) artDialog.close();
});

const form = document.querySelector('#tattoo-form');
const preview = document.querySelector('#project-preview');
const previewText = document.querySelector('#preview-text');
const status = document.querySelector('.copy-status');
const requiredFields = ['idea', 'placement', 'size', 'references'];

function validateField(id) {
  const field = form.elements[id];
  const value = field.value.trim();
  let valid = id === 'idea' ? value.length >= 8 : id === 'references' ? true : value.length >= 2;
  if (id === 'references' && value) {
    try { valid = ['https:', 'http:'].includes(new URL(value).protocol); } catch { valid = false; }
  }
  field.setAttribute('aria-invalid', String(!valid));
  document.querySelector(`#${id}-error`).hidden = valid;
  return valid;
}
requiredFields.forEach(id => form.elements[id].addEventListener('input', () => {
  if (form.elements[id].hasAttribute('aria-invalid')) validateField(id);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalidFields = requiredFields.filter(id => !validateField(id));
  if (invalidFields.length) {
    form.elements[invalidFields[0]].focus();
    return;
  }
  const values = Object.fromEntries(new FormData(form));
  const note = [
    'My tattoo idea for Ruby',
    `Style: ${values.style}`,
    `Idea: ${values.idea.trim()}`,
    `Placement: ${values.placement.trim()}`,
    `Approximate size: ${values.size.trim()}`,
    values.date.trim() ? `Preferred date: ${values.date.trim()}` : '',
    values.references.trim() ? `Reference: ${values.references.trim()}` : '',
    values.questions.trim() ? `Questions: ${values.questions.trim()}` : ''
  ].filter(Boolean).join('\n\n');
  previewText.textContent = note;
  form.hidden = true;
  preview.hidden = false;
  status.textContent = '';
  document.querySelector('#preview-title').focus();
});
document.querySelector('#edit-note').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  form.elements.idea.focus();
});
document.querySelector('#copy-note').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(previewText.textContent);
    status.textContent = 'Copied. Nothing has been sent to Ruby.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(previewText);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Automatic copying is unavailable. Your note is selected; use your device’s Copy command. Nothing has been sent.';
  }
});
