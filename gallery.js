// Only add matching, publication-approved local pairs. See README for fields.
const comparisons = [];

const gallery = document.querySelector('#gallery');
const grid = gallery.querySelector('.comparisons');
const galleryLink = document.querySelector('nav a[href="#gallery"]');

function validPhoto(photo) {
  return /^[a-z0-9_-]+\.(webp|avif|jpe?g)$/i.test(photo?.file) &&
    typeof photo.alt === 'string' && photo.alt.trim() &&
    Number.isInteger(photo.width) && photo.width > 0 &&
    Number.isInteger(photo.height) && photo.height > 0;
}

function updateVisibility() {
  gallery.hidden = galleryLink.hidden = !grid.childElementCount;
}

for (const pair of comparisons) {
  if (grid.childElementCount === 3) break;
  if (pair?.approved !== true || !validPhoto(pair.before) ||
      !validPhoto(pair.after) || pair.before.file === pair.after.file) continue;

  const frame = document.createElement('div');
  frame.className = 'comparison';
  for (const [label, photo] of [['Before', pair.before], ['After', pair.after]]) {
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    caption.textContent = label;
    const image = new Image(photo.width, photo.height);
    image.alt = photo.alt;
    image.loading = 'lazy';
    image.onerror = () => {
      // A single photo cannot stand in for a comparison.
      frame.remove();
      updateVisibility();
    };
    image.src = 'assets/gallery/' + photo.file;
    figure.append(caption, image);
    frame.append(figure);
  }
  grid.append(frame);
}
updateVisibility();
