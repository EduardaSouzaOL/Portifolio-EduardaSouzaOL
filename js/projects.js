const cases = [...document.querySelectorAll('dialog.modal')];
const projectLinks = document.querySelectorAll('a[data-case]');
let trigger;

function syncProject() {
  const target = cases.find(item => '#projeto-' + item.id.slice(6) === location.hash);
  for (const item of cases) {
    if (item.open && item !== target) item.close();
  }
  if (target && !target.open) {
    target.showModal();
    target.scrollTop = 0;
  }
}

projectLinks.forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  trigger = link;
  history.pushState({ project: link.hash }, '', link.hash);
  syncProject();
}));

function leaveProject() {
  if (history.state?.project === location.hash) {
    history.back();
  } else {
    history.replaceState(null, '', '#projetos');
    syncProject();
    document.querySelector('#projetos').scrollIntoView();
    document.querySelector('#projetos').focus({ preventScroll: true });
  }
}

cases.forEach(item => {
  item.querySelector('[data-close]').addEventListener('click', leaveProject);
  item.addEventListener('cancel', event => {
    event.preventDefault();
    leaveProject();
  });
  item.addEventListener('click', event => {
    if (event.target !== item) return;
    const rect = item.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) leaveProject();
  });
  item.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) trigger?.focus({ preventScroll: true });
  });
});
window.addEventListener('popstate', syncProject);
window.addEventListener('hashchange', syncProject);
syncProject();
