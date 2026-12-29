// Defesa adicional para hospedagem estática. CSP frame-ancestors exige cabeçalho HTTP.
if (window.self !== window.top) {
  document.documentElement.hidden = true;
}
