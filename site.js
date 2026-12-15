const root = document.documentElement;
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
const theme = document.querySelector('.theme');
const homeShot = document.querySelector('.home-shot');
const preview = document.getElementById('preview');

function setMenu(open) {
  nav.classList.toggle('visible', open);
  if (open) nav.querySelector('a').focus({preventScroll: true});
  menu.setAttribute('aria-expanded', String(open));
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!nav.classList.contains('visible')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener?.('change', () => setMenu(false));

if (homeShot) {
  theme.hidden = false;
  theme.addEventListener('click', () => {
    const day = root.classList.toggle('day');
    theme.setAttribute('aria-label', day ? 'Show evening theme' : 'Show daylight theme');
    const route = day ? 'media/day' : 'media/prayer';
    homeShot.srcset = route + '.png 3x';
    homeShot.src = route + '-sm.png';
    homeShot.alt = day ? 'Daylight view with Fajr and the Sunnah times in Dubai' :
      'Evening view with the next prayer, reading progress and Sunnah times';
    document.querySelector('meta[name="theme-color"]').content = day ? '#f6f5e9' : '#062f2c';
  });
  for (const item of document.querySelectorAll('[data-shot]')) {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      preview.alt = item.dataset.alt;
      preview.srcset = 'media/' + item.dataset.shot + '.png 3x';
      preview.src = 'media/' + item.dataset.shot + '-sm.png';
    });
  }
}
const install = document.getElementById('install');
if (install) {
  document.querySelector('.install-link').addEventListener('click', () => { install.open = true; });
}
root.classList.add('ready');
