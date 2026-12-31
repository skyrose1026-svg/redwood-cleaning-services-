const toggle = document.querySelector('button[aria-controls="links"]');
const navigation = document.querySelector('#links');
const compact = matchMedia('(max-width: 759px)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = compact.matches && !open;
}

toggle.onclick = () => setMenu(navigation.hidden);
navigation.onclick = event => {
  if (event.target.closest('a')) setMenu(false);
};
function closeOutside(event) {
  if (compact.matches && !navigation.hidden && !event.target.closest('.bar')) setMenu(false);
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
compact.onchange = () => setMenu(false);
setMenu(false);
