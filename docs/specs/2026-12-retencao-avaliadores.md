# Spec: estrutura do site para reter avaliadores

Status: rascunho para a Duda aprovar (06/12/2026)
Base: site do PR 4 (perfil atualizado + nova versão do Figma)

## Problema

Quem avalia um portfólio (recrutador, banca de estágio ou seleção, professor) decide em 10 a 30 segundos se continua lendo. Hoje a primeira tela diz quem a Duda é, mas não mostra provas: o 1º lugar no HACKA/TS 2026 e o trabalho no CESAR só aparecem depois de rolar. No carrossel, 4 dos 5 projetos ficam escondidos para quem não rola para o lado.

## Objetivo

Em 10 segundos, sem rolar, o avaliador sabe:
1. quem ela é e o que procura;
2. por que confiar (provas concretas);
3. como ver o trabalho e como falar com ela.

## Nova ordem da página

1. **Abertura (1ª tela)**
   - Título atual + uma frase de valor: "Desenvolvedora full stack em formação, pesquisadora no CESAR. Construo produtos digitais do problema à entrega."
   - Faixa de provas logo abaixo, 3 itens curtos: "1º lugar · HACKA/TS 2026", "Pesquisadora · CESAR", "Full stack · Medbooker".
   - Botões: "Ver projetos" (principal), "Baixar currículo (PDF)", ícones de GitHub e LinkedIn.
   - Linha de disponibilidade: "Aberta a estágio em desenvolvimento" (texto a confirmar).
2. **Projetos em destaque**: BROTOLAB e Medbooker lado a lado, cada um com: problema em 1 linha, **papel dela**, resultado e tecnologias. Botão "Detalhes".
3. **Outros projetos**: JC, MesoShell e Produto Tensorial em lista compacta (mantém o carrossel do Figma para quem quer rolar, mas nada fica escondido).
4. **Experiência**: trajetória em ordem do mais recente para o mais antigo (CESAR primeiro), cortada em 5 itens com "ver tudo".
5. **Habilidades**: só o que ela usa de verdade, agrupado (Linguagens, Web, Ferramentas).
6. **Sobre**: bio curta + foto (como no Figma).
7. **Contato**: mantém formulário e canais.

## Navegação e escaneabilidade

- Menu: Projetos · Experiência · Sobre · Contato, e botão "Currículo" sempre visível no topo.
- Cada seção abre com uma frase-resumo em negrito; parágrafos com no máximo 3 linhas.
- Números e resultados em destaque (1º lugar, 24h, 4 pessoas destaque).

## Desempenho e confiança

- Imagens abaixo da dobra com `loading="lazy"` (já feito); foto da abertura com prioridade.
- Meta tags de compartilhamento (Open Graph) com foto e frase de valor, para o link ficar bonito no LinkedIn e WhatsApp.
- Manter: acessibilidade AA, sem rolagem lateral em 320 px.

## Fora do escopo

- Mudar cores, fontes ou grafismos da identidade visual.
- Blog, idioma inglês, contador de visitas.

## Perguntas para a Duda

1. Você tem um currículo em PDF para colocar no site? Se não, posso montar um a partir do conteúdo do site.
2. O que você procura agora (estágio, bolsa, freelas)? Isso vira a linha de disponibilidade.
3. Para cada projeto: qual foi o seu papel exato e um resultado com número, se houver.

## Como saber que funcionou

- Na 1ª tela (1440 e 390 px) aparecem frase de valor, 3 provas, "Ver projetos" e "Currículo".
- BROTOLAB e Medbooker visíveis sem interação lateral.
- axe sem violações; sem rolagem horizontal de 320 a 1440 px.
