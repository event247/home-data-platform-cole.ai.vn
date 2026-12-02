const navigation = document.getElementById('navigation');
const menuToggle = document.querySelector('.menu-toggle');
const solutionMenu = navigation.querySelector('.nav-dropdown');

function setMobileMenu(open) {
  navigation.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  if (!open) solutionMenu.open = false;
}

menuToggle.addEventListener('click', () => {
  setMobileMenu(!navigation.classList.contains('open'));
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav') || event.target.closest('#navigation a')) {
    setMobileMenu(false);
  } else if (!solutionMenu.contains(event.target)) {
    solutionMenu.open = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (solutionMenu.open) {
    solutionMenu.open = false;
    solutionMenu.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});
