# Privacidade e segurança do portfólio

Revisão da prévia local e leitura da [página pública](https://eduardasouzaol.github.io/Portifolio-EduardaSouzaOL/). A análise abrangeu o código do portfólio e a resposta HTTPS da página inicial. Não incluiu painel do Formspree, caixas de e-mail, ambiente de produção dos projetos ou testes ofensivos. Não certifica conformidade jurídica.

## Prioridades antes da publicação

1. **Exposição anterior.** Na consulta, a página publicada ainda mencionava a empresa de saúde, carregava fontes do Google e oferecia envio de mensagens ao Formspree. A prévia omite o nome e o estudo de caso corporativo, usa fontes locais e oferece um currículo separado. Antes de publicar, revisar também PDFs antigos, imagens, pranchas, documentação e o histórico público. Tirar um link do menu não restringe acesso a um arquivo público. Confirmar com a empresa o que pode ser divulgado.
2. **Formulário.** Nome opcional, e-mail e mensagem passam pelo Formspree. A V4 explica finalidade, destinatário, alternativa por e-mail e canal para direitos. Antes de ativar em produção, definir e informar o prazo ou critério de retenção, revisar a base legal por finalidade, o contrato e o mecanismo de transferência internacional aplicável. Conferir exclusão tanto no painel quanto no e-mail e em integrações. O fornecedor informa tratamento nos EUA. Enquanto essas decisões estiverem pendentes, considerar disponibilizar só contato direto.
3. **Acesso e abuso.** Restringir acesso às mensagens, habilitar autenticação em dois fatores e verificar antispam, limites de envio, domínios permitidos e validação do provedor. Limites no HTML facilitam o preenchimento e não protegem o servidor contra envios diretos. O endereço do formulário é público por desenho.
4. **Hospedagem.** A resposta pública tinha HSTS. Não observei CSP, proteção contra incorporação por terceiros ou X-Content-Type-Options na resposta consultada. A V4 restringe scripts, fontes, imagens e CSS à própria origem, envio ao endpoint do formulário e omite o referenciador. Para bloquear incorporação, configurar por cabeçalho HTTP `Content-Security-Policy: frame-ancestors 'none'` e adicionar `X-Content-Type-Options: nosniff` em hospedagem compatível. Validar novamente na URL publicada.
5. **Dados de terceiros.** A prévia retira a pasta compartilhada, nomes e fotografias da equipe. Confirmar autorização antes de reintroduzir essas informações. Os perfis do HACKA/TS são apresentados como fictícios. Não incluir bases de dados, detalhes de clientes ou registros internos.

## Fontes para a revisão

- [LGPD, especialmente arts. 4º, 6º, 7º, 9º, 15, 16, 18, 33 e 46](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/lei/l13709.htm)
- [Política de privacidade do Formspree](https://formspree.io/legal/privacy-policy/)
- [Registro de IP no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [MDN sobre a diretiva frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
