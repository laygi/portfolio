const menu = document.querySelector('.home-menu');
const opener = document.querySelector('.menu-open');
const closer = menu.querySelector('.menu-close');
const sheet = menu.querySelector('.menu-sheet');

opener.addEventListener('click', () => {
  menu.showModal();
  opener.setAttribute('aria-expanded', 'true');
});

async function closeMenu() {
  if (!menu.open || menu.classList.contains('is-closing')) return;
  menu.classList.add('is-closing');
  await Promise.allSettled(sheet.getAnimations().map(animation => animation.finished));
  menu.close();
}

closer.addEventListener('click', closeMenu);
menu.addEventListener('cancel', event => {
  event.preventDefault();
  closeMenu();
});
menu.addEventListener('click', event => {
  if (event.target === menu) closeMenu();
  if (event.target.closest('.menu-links a')) menu.close();
});
menu.addEventListener('close', () => {
  menu.classList.remove('is-closing');
  opener.setAttribute('aria-expanded', 'false');
});
