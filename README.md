# Eduarda Souza · Portfólio

[Visitar o portfólio](https://eduardasouzaol.github.io/Portifolio-EduardaSouzaOL/)

Site estático em HTML, CSS e JavaScript, publicado pelo GitHub Pages a partir da branch `main`. As fontes são locais e o contato usa e-mail direto.

## Executar localmente

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Depois, acesse `http://127.0.0.1:8000/`.

## Estrutura

```text
index.html         Conteúdo da página e estudos de caso
css/               Tokens, base, componentes, seções e ajustes da V4
js/                Menu, estudos de caso e proteção contra incorporação
assets/            Marca, adesivos e ilustrações
img/               Foto e grafismos
fonts/             Fontes locais e licenças
curriculo-v4.pdf   Currículo para download
```

Cada estudo de caso tem link próprio, por exemplo `index.html#projeto-hackats`.

## O que falta fazer

### Prioridade

- [ ] Incluir a formação no currículo em PDF (curso, instituição e período). A versão atual não tem essa seção.
- [ ] Adicionar imagem e metadados Open Graph, para o link aparecer com prévia no LinkedIn e no WhatsApp.
- [ ] Testar a V4 em um celular físico, só com o teclado, com leitor de tela e com zoom de 200%.

### Estudos de caso

- [ ] Jornal do Commercio: comparar o caminho até a notícia antes e depois, separando metas de resultados medidos.
- [ ] MesoShell: mostrar um comando com redirecionamento e a saída obtida.
- [ ] Produto Tensorial: mostrar o relatório do Valgrind com a entrada testada e, se houver medição, comparar as versões serial e OpenMP.

### Melhorias

- [ ] Pedir a três pessoas que olhem a primeira tela por cinco segundos e digam qual vaga procuro.
- [ ] Avaliar uma hospedagem que permita configurar os cabeçalhos `Content-Security-Policy: frame-ancestors 'none'` e `X-Content-Type-Options: nosniff`.

## Licença

As imagens e os textos pessoais não estão licenciados para reutilização.
