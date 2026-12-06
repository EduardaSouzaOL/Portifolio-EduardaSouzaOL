# Spec: atualização do perfil (dezembro de 2026)

**Status:** aprovada e implementada
**Pedido:** "estou no quinto período, sou pesquisadora na cesar.org, trabalho com Luciana Bazante e Medbooker"

## Objetivo

Deixar o site com a fase atual da Duda: 5º período de Ciência da Computação na CESAR School e pesquisadora no CESAR (cesar.org), atuando com a Luciana Bazante e no Medbooker.

## Mudanças

| # | Onde | Hoje | Depois |
|---|------|------|--------|
| 1 | Abertura, linha abaixo do nome | Estudante de Ciência da Computação | Estudante de Ciência da Computação e pesquisadora no CESAR |
| 2 | Sobre, frase de abertura | Sou Maria Eduarda…, estudante de Ciência da Computação na CESAR School. | Sou Maria Eduarda…, estudante do 5º período de Ciência da Computação na CESAR School e pesquisadora no CESAR. |
| 3 | Sobre, bio (parágrafo novo, o 2º) | (não existe) | Hoje sou pesquisadora no CESAR, onde trabalho com a Luciana Bazante [papel, ver P2] no Medbooker, [o que é, ver P1]. |
| 4 | Sobre, ficha (Cidade, Faculdade…) | Período: 3º período | Período: 5º período · novo item **Atuação:** Pesquisadora no CESAR, com link para cesar.org |
| 5 | Terminal `$ whoami` | computer_science_student | computer_science_student<br>researcher @ cesar.org |
| 6 | Trajetória | último item: HACKA/TS 2026 | novo item: [ano, ver P3] · **Pesquisadora no CESAR** · Pesquisa com a Luciana Bazante no Medbooker. |
| 7 | Projetos | 4 cards | 5 cards: Medbooker entra em 02, com pop-up "Saiba mais"; os outros são renumerados |
| 8 | README | "3° Período" no rodapé | "5º Período" |

## Fora do escopo

- Mudanças de visual: continua a identidade do Figma com a estrutura editorial.
- O e-mail do contato só muda depois que a grafia for confirmada.

## Respostas (06/12/2026)

- **P1.** Medbooker é um produto digital na área de saúde; a Duda é desenvolvedora full stack lá. Sem link público.
- **P2.** A Luciana Bazante é a chefe dela; a Duda cuida da prospecção comercial e dos produtos digitais do time.
- **P3.** Desde outubro de 2026.
- **P4.** Sim: card do Medbooker em Projetos (posição 02, depois do BROTOLAB), com pop-up.

## Perguntas (já respondidas)

- **P1.** O que é o Medbooker, em uma frase? Tem link público?
- **P2.** Como apresento a Luciana Bazante: orientadora, coordenadora do projeto ou pesquisadora do time?
- **P3.** Desde quando você está no CESAR (mês e ano)?
- **P4.** O Medbooker vira um card em Projetos? Se sim, o que você faz nele e o que pode ser divulgado?

## Critérios de aceite

- "3º período" não aparece mais em nenhum lugar do site nem no README.
- O CESAR aparece na abertura, no Sobre, no terminal e na trajetória.
- O teste de acessibilidade (axe) continua sem erros e a página não rola de lado em 320, 390 e 1440 px.
