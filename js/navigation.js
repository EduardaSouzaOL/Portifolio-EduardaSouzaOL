const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('#links a')];

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu +';
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) setMenu(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const sections = links.map(link => document.querySelector(link.hash));
function updateSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= 110);
  links.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, { passive: true });
updateSection();
