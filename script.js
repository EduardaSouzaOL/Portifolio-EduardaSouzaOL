/* ============================================================
   CURSOR PERSONALIZADO
============================================================ */
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

// Cresce ao passar sobre elementos clicáveis
const interactives = document.querySelectorAll('a, button, input, textarea, .project-card, .interest-tag');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

/* ============================================================
   NAVBAR — shrink no scroll + link ativo
============================================================ */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const onScroll = () => {
  // Encolhe a navbar ao rolar
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Marca o link ativo conforme a seção visível
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
};

window.addEventListener('scroll', onScroll, { passive: true });

/* ============================================================
   MENU MOBILE
============================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const overlay    = document.getElementById('overlay');

const toggleMenu = (state) => {
  // Se state não for passado, inverte o estado atual (hidden → aberto, sem hidden → fechado)
  const open = state ?? mobileMenu.hasAttribute('hidden');
  // hidden controla visibilidade e remove o elemento da árvore de acessibilidade quando fechado
  if (open) {
    mobileMenu.removeAttribute('hidden');
  } else {
    mobileMenu.setAttribute('hidden', '');
  }
  overlay.classList.toggle('show', open);
  hamburger.classList.toggle('open', open);
  // aria-expanded informa leitores de tela se o menu está aberto
  hamburger.setAttribute('aria-expanded', String(open));
  // Atualiza o label do botão conforme estado
  hamburger.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  document.body.style.overflow = open ? 'hidden' : '';
  // Ao abrir, move o foco para o primeiro link do menu
  if (open) {
    const firstLink = mobileMenu.querySelector('a');
    if (firstLink) firstLink.focus();
  }
};

hamburger.addEventListener('click', () => toggleMenu());
overlay.addEventListener('click',   () => toggleMenu(false));

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

/* ============================================================
   ANIMAÇÕES DE ENTRADA (Intersection Observer)
============================================================ */
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // anima só uma vez
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => observer.observe(el));

/* ============================================================
   FORMULÁRIO DE CONTATO
   --
   Por padrão, o envio é feito via Formspree.
   Para ativar: crie uma conta em https://formspree.io,
   crie um formulário e cole o ID no atributo `action` do
   <form> no HTML (substitua SEU_ID).
   
   Alternativas gratuitas: EmailJS, Web3Forms.
============================================================ */
const form      = document.getElementById('contactForm');
const feedback  = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // --- Validação simples ---
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    showFeedback('Por favor, preencha todos os campos.', 'error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFeedback('Informe um email válido.', 'error');
    return;
  }

  // --- Envio ---
  submitBtn.textContent = 'Enviando...';
  submitBtn.disabled = true;

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });

    if (res.ok) {
      showFeedback('Mensagem enviada com sucesso! ✓', 'success');
      form.reset();
    } else {
      throw new Error('Resposta inesperada do servidor.');
    }
  } catch {
    // Se ainda não houver backend configurado, orienta o usuário
    showFeedback('Configure o Formspree ou EmailJS para ativar o envio.', 'error');
  } finally {
    submitBtn.textContent = 'Enviar mensagem';
    submitBtn.disabled = false;
  }
});

/** Exibe mensagem de feedback e some após 5 s */
function showFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.className = 'form-feedback ' + type;
  setTimeout(() => {
    feedback.textContent = '';
    feedback.className = 'form-feedback';
  }, 5000);
}