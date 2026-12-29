# Portfólio de desenvolvimento · Plano de melhorias

## Revisão da seção de projetos · V3

[Versão atual no Figma](https://www.figma.com/design/Vp7k5FCrtbRiObivl4304u/Identidade-Visual?node-id=127-6769) · [SVG da V3](Portfolio-V3.svg)

A V3 prioriza a experiência profissional no MedBooker, seguida pela liderança no BROTOLAB e pelo trabalho com o Jornal do Commercio. MesoShell e Produto Tensorial têm cartões próprios. A página inicial e os dois estudos de caso foram desenhados para desktop e celular.

As interfaces do MedBooker e do BROTOLAB são ilustrações conceituais. Validar os fluxos e substituir por capturas autorizadas antes da publicação. A imagem do Jornal do Commercio vem de `jornal-commercio.jpg`. Os botões representam ações previstas para a implementação. O site permanece inalterado.

## Proposta inicial · V2

[Prancha no Figma](https://www.figma.com/design/Vp7k5FCrtbRiObivl4304u/Identidade-Visual?node-id=126-6426) · [Arquivo SVG](Portfolio-V2.svg) · [Diagnóstico inicial](relatorio-portfolio.md)

**Objetivo** — quem recruta deve conseguir identificar a vaga buscada, consultar o currículo e explicar uma contribuição técnica de Eduarda. A proposta adota a identidade Duda Souza do ZIP e preserva o nome profissional Eduarda Souza.

## 1. Aprovar a direção visual e o conteúdo

| Skill | Decisão representada nas telas | Critério para avançar |
|---|---|---|
| design-critique | Inter em peso alto para o nome, IBM Plex Mono nas etiquetas, retrato separado do texto no desktop e ilustração no celular. | Comparar em 1440 e 390 px. Nome, objetivo e ações precisam caber na primeira tela de 844 px. |
| site-architecture | Abertura → dois destaques → três projetos complementares → experiência → sobre → contato. | Acessar qualquer um dos cinco projetos sem repetir o índice nem depender de arrastar. |
| ux-copy | Abrir com a busca por estágio. Nos estudos de caso, apresentar primeiro o papel de Eduarda. | Diferenciar contribuição individual, função do produto e resultado da equipe. |
| accessibility-review | Texto em áreas sólidas, botões com 48 px de altura e rótulos junto às setas. | Validar contraste, foco, ordem de leitura e ampliação na implementação. |

## 2. Completar os estudos de caso antes de publicar

- **BROTOLAB** — manter a decisão de separar regras e interface. Acrescentar uma captura autorizada do agendamento e explicar o que mudou depois dos testes. Identificar o prêmio como primeiro lugar do Desafio 1.
- **MedBooker** — confirmar uma entrega específica de Eduarda, o problema, o trecho implementado e como foi verificado. A tela atual usa somente a atuação confirmada. Usar dados fictícios em qualquer demonstração.
- **Jornal do Commercio, MesoShell e Produto Tensorial** — reaproveitar os detalhes existentes. Aplicar o modelo de estudo de caso com uma comparação de fluxos, um exemplo de terminal e um resultado de teste, respectivamente.

## 3. Construir os fluxos

As seis composições são estáticas, agrupadas numa prancha SVG. Antes de desenvolver, separar em frames responsivos e criar variantes para menu aberto, foco e seleção. Usar as telas de detalhe de 780 e 390 px como referência para diálogo e página móvel.

1. Ligar o menu às âncoras atuais. No celular, abrir os quatro destinos e devolver o foco ao botão ao fechar.
2. Ligar “Currículo dev” ao PDF de desenvolvimento. Manter gestão como alternativa. Explicitar “Baixar currículo de desenvolvimento em PDF” no nome acessível.
3. Abrir cada estudo de caso com endereço compartilhável. Voltar e Escape devem retornar ao projeto de origem sem perder a posição.
4. Priorizar e-mail e LinkedIn no rodapé. A proposta simplifica o contato. Preservar o formulário existente como opção expansível, com estados de envio, sucesso e falha.

## 4. Validar antes de substituir o site

- Comparar com o site atual em 320, 390, 768, 1366 e 1440 px. Em 390 × 844, a referência anterior de “Ver projetos” era cerca de 1009 px do topo. Na proposta, o botão começa a 596 px.
- Testar teclado, leitor de tela e zoom a 200%. Manter foco visível e conferir contraste de 4,5 para 1 em texto comum e 3 para 1 em texto grande. Ocultar adesivos decorativos da árvore de acessibilidade.
- Pedir a três pessoas que identifiquem a vaga após cinco segundos, baixem o PDF correto e expliquem uma decisão do BROTOLAB. Registrar dificuldades por tarefa e repetir após os ajustes.
- Verificar os dois PDFs, destinos externos, envio do formulário em ambiente de teste e retorno aos projetos. Publicar só depois da validação de conteúdo e da revisão das telas.
