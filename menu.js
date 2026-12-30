const toggle = document.querySelector('button[aria-controls="links"]');
const navigation = document.querySelector('#links');
const compact = matchMedia('(max-width: 759px)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = compact.matches && !open;
}

toggle.onclick = () => setMenu(navigation.hidden);
navigation.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
compact.onchange = () => setMenu(false);
setMenu(false);
