/* ============================================================
   Marca que o JS está ativo (as animações de entrada só
   escondem conteúdo quando o script roda)
============================================================ */
document.documentElement.classList.add('js');

/* ============================================================
   NAVEGAÇÃO — destaca o link da seção visível
============================================================ */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const markActive = () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};
window.addEventListener('scroll', markActive, { passive: true });
markActive();

/* ============================================================
   ANIMAÇÕES DE ENTRADA
============================================================ */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

/* ============================================================
   POP-UPS DOS PROJETOS (<dialog> nativo: prende o foco,
   fecha com Esc e devolve o foco ao botão que abriu)
============================================================ */
let opener = null;

document.querySelectorAll('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const dialog = document.getElementById(btn.dataset.open);
    if (!dialog) return;
    opener = btn;
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});

document.querySelectorAll('dialog.modal').forEach(dialog => {
  dialog.querySelectorAll('[data-close]').forEach(btn =>
    btn.addEventListener('click', () => dialog.close())
  );
  // Clique fora do conteúdo (no fundo escuro) fecha o pop-up
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (opener) opener.focus();
  });
});

/* ============================================================
   FORMULÁRIO DE CONTATO (Formspree)
============================================================ */
const form      = document.getElementById('contactForm');
const feedback  = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');

const showFeedback = (msg, type) => {
  feedback.textContent = msg;
  feedback.className = 'form-feedback ' + type;
};

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const fields = ['name', 'email', 'message'].map(n => form.elements[n]);
    fields.forEach(f => { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
    const markInvalid = f => { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'formFeedback'); f.focus(); };

    const empty = fields.find(f => !f.value.trim());
    if (empty) {
      markInvalid(empty);
      showFeedback('Preencha o campo "' + form.querySelector('label[for="' + empty.id + '"]').textContent + '".', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.elements.email.value.trim())) {
      markInvalid(form.elements.email);
      showFeedback('Informe um e-mail válido.', 'error');
      return;
    }

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error('Resposta inesperada do servidor.');
      showFeedback('Mensagem enviada. Obrigada!', 'success');
      form.reset();
    } catch {
      showFeedback('Não foi possível enviar agora. Tente pelo e-mail ao lado.', 'error');
    } finally {
      submitBtn.textContent = 'Enviar mensagem';
      submitBtn.disabled = false;
    }
  });
}

// Menus de currículos: fecham ao clicar fora ou apertar Esc
(() => {
  const menus = document.querySelectorAll('.nav-cv-menu');
  document.addEventListener('click', (e) => {
    menus.forEach((m) => { if (!m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
  });
})();
