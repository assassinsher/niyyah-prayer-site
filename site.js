const root = document.documentElement;
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
const theme = document.querySelector('.theme');
const mobile = matchMedia('(max-width: 760px)');

function setMenu(open) {
  nav.classList.toggle('visible', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a').focus({preventScroll: true});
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
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
mobile.addEventListener?.('change', () => setMenu(false));

// Keep the previous screenshot visible until the requested one is ready.
// A slow request must never replace a more recent selection.
function phonePreview(container) {
  const images = [...container.querySelectorAll('img')];
  const status = container.querySelector('[role=status]');
  let requested;
  return async function show(shot) {
    const image = images.find(item => item.dataset.shot === shot);
    requested = image;
    if (!image.hasAttribute('aria-hidden') && image.naturalWidth) return;
    image.loading = 'eager';
    try {
      await image.decode();
    } catch {
      if (requested !== image) return;
      // Fall back to the small image if the higher-resolution asset failed.
      if (!image.naturalWidth && image.srcset) {
        image.removeAttribute('srcset');
        return show(shot);
      }
    }
    if (requested !== image) return;
    const available = image.naturalWidth > 0;
    status.textContent = available ? '' : 'Preview unavailable';
    for (const item of images) {
      if (available && item === image) item.removeAttribute('aria-hidden');
      else item.setAttribute('aria-hidden', 'true');
    }
  };
}

const choices = document.querySelector('.choices');
if (choices) {
  const showFeature = phonePreview(document.querySelector('.preview .screens'));
  const showHome = phonePreview(document.querySelector('.scene .screens'));
  function syncFeature() {
    showFeature(choices.querySelector(':checked').value);
  }
  choices.addEventListener('change', syncFeature);
  // The browser may restore a radio choice on back navigation.
  window.addEventListener('pageshow', syncFeature);
  showHome('prayer');
  theme.hidden = false;
  theme.addEventListener('click', () => {
    const day = root.classList.toggle('day');
    theme.setAttribute('aria-label', day ? 'Show evening theme' : 'Show daylight theme');
    showHome(day ? 'day' : 'prayer');
    document.querySelector('meta[name="theme-color"]').content = day ? '#f6f5e8' : '#062f2c';
  });
}
root.classList.add('ready');
