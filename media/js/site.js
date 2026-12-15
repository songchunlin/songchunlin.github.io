const toggle = document.querySelector('header button');
const menu = document.querySelector('#menu');
const compact = matchMedia('(max-width: 960px)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = compact.matches && !open;
}

setMenu(false);
compact.addEventListener('change', () => setMenu(false));
toggle.onclick = () => setMenu(menu.hidden);
document.querySelector('header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches) {
    setMenu(false);
    toggle.focus();
  }
});

document.querySelector('footer details').addEventListener('toggle', () => {
  const script = document.createElement('script');
  script.src = 'https://cse.google.com/cse.js?cx=006295899379521077361:pwotjnjztng';
  document.head.append(script);
}, { once: true });
