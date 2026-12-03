const menus = [...document.querySelectorAll('.navbar > details')];
for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of menus) if (other !== menu) other.open = false;
  });
}
document.addEventListener('click', event => {
  for (const menu of menus) if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const open = menus.find(menu => menu.open);
  if (open) {
    const group = event.target.closest('.research-menu-papers[open]');
    const disclosure = group || open;
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  }
});
const toggle = document.querySelector('.anim-toggle');
if (toggle) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function setAnimation(playing) {
    for (const image of document.querySelectorAll('.preview img')) {
      image.src = playing ? image.dataset.gif : image.dataset.still;
    }
    toggle.textContent = playing ? 'Pause GIFs' : 'Play GIFs';
  }
  toggle.hidden = false;
  setAnimation(!preference.matches);
  preference.addEventListener('change', () => setAnimation(!preference.matches));
  toggle.addEventListener('click', () => setAnimation(toggle.textContent === 'Play GIFs'));
}
