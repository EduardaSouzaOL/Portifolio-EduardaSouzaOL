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

    const empty = fields.find(f => f.required && !f.value.trim());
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
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        body: new FormData(form)
      });
      if (!res.ok) throw new Error('Resposta inesperada do servidor.');
      showFeedback('Mensagem enviada. Obrigada!', 'success');
      form.reset();
    } catch {
      showFeedback('Não foi possível enviar agora. Tente pelo e-mail acima.', 'error');
    } finally {
      submitBtn.textContent = 'Enviar mensagem';
      submitBtn.disabled = false;
    }
  });
}
