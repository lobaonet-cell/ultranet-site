'use strict';
const dialog = document.querySelector('#gallery-dialog');
const galleryImage = document.querySelector('#gallery-image');
const count = document.querySelector('#gallery-count');
let current = 1;
const total = 9;
let trigger;
function render(index) {
  current = ((index - 1 + total) % total) + 1;
  galleryImage.src = `assets/post-${current}.jpg`;
  galleryImage.alt = `Arte publicitária Ultra Net ${current}`;
  count.textContent = `${current} / ${total}`;
}
function openGallery(index, source) {
  trigger = source;
  render(index);
  if (!dialog.open) dialog.showModal();
}
document.querySelectorAll('[data-post]').forEach(button => {
  button.addEventListener('click', () => openGallery(Number(button.dataset.post), button));
});
document.querySelector('#open-gallery').addEventListener('click', event => openGallery(1, event.currentTarget));
document.querySelector('#close-gallery').addEventListener('click', () => dialog.close());
document.querySelector('#prev').addEventListener('click', () => render(current - 1));
document.querySelector('#next').addEventListener('click', () => render(current + 1));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => trigger?.focus());
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') render(current - 1);
  if (event.key === 'ArrowRight') render(current + 1);
});
const questions = [...document.querySelectorAll('.faq details')];
questions.forEach(question => question.addEventListener('toggle', () => {
  if (question.open) questions.forEach(other => { if (other !== question) other.open = false; });
}));
