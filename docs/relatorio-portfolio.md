# Eduarda Souza · Revisão do portfólio

**Objetivo adotado** — conseguir entrevistas para estágio em desenvolvimento, conforme informado nas seções Sobre e Contato. A avaliação considera a leitura de quem recruta e de quem conduz a entrevista técnica.

## Diagnóstico

A foto no CESAR, o nome em duas linhas e o laranja do crachá retomado no botão de currículo dão identidade à página. O ponto mais forte do conteúdo é a combinação de liderança em um hackathon premiado com trabalho em um produto real. Hoje o visitante precisa reunir essas informações em blocos diferentes para entender qual vaga você procura e o que sabe entregar.

| Ordem | Mudança | Impacto esperado | Esforço relativo |
|---|---|---|---|
| 1 | Levar objetivo e ações para a abertura | Facilitar a triagem e o acesso ao currículo | Baixo a médio |
| 2 | Mostrar uma entrega individual no MedBooker | Dar evidência para a entrevista técnica | Médio |
| 3 | Simplificar a exploração dos cinco projetos | Facilitar a comparação, especialmente no celular | Médio |
| 4 | Separar experiência, conquistas e biografia | Reduzir repetição e esclarecer datas | Baixo |
| 5 | Refinar contraste e validar navegação por teclado | Preservar legibilidade e autonomia | Variável conforme os testes |

## 1 · Primeira tela e direção visual

Em 1366 × 768, o nome ocupa o centro da composição e o resumo começa perto de 714 px do topo. Parte do texto fica abaixo da tela. O botão laranja do cabeçalho destaca o currículo. Em telas de até 900 px, esse botão desaparece e a opção de download fica depois do resumo e dos três destaques.

**Mudança proposta.** Manter o retrato, a tipografia arredondada e o fundo escuro. No desktop, reduzir o espaço vertical entre nome e resumo e posicionar as ações logo depois do resumo, dentro do painel. No celular, usar um recorte mais curto da foto, preservar o rosto e colocar objetivo e ações antes das conquistas. Manter o atalho Projetos no menu, que já oferece um caminho curto.

### Texto pronto para a abertura

> **Eduarda Souza**  
> Desenvolvedora full stack no MedBooker e pesquisadora em computação de alto desempenho no CESAR. Busco estágio em desenvolvimento de software.
>
> **Ver projetos** · **Baixar currículo de desenvolvimento (PDF)**
>
> Liderei a equipe do BROTOLAB, 1º lugar no Desafio 1 do HACKA/TS 2026.

Colocar a versão de gestão em um link secundário, “Currículo de gestão de projetos (PDF)”. Se mantiver o seletor, usar “Escolher currículo” e trocar “Dev” por “Desenvolvimento”. Hoje “Baixar currículo” abre uma escolha. Reservar o verbo baixar para o link que inicia o download.

**Critério de aceite.** Em 390 × 844 e 1366 × 768, verificar se objetivo e acesso ao currículo aparecem sem rolagem em zoom padrão. Se faltar espaço, encurtar a foto antes de diminuir o corpo do texto.

## 2 · Leitura de recrutamento e entrevista técnica

**BROTOLAB.** Manter em primeiro lugar. A premiação atrai atenção e a regra de exibir apenas o que a API retorna mostra uma decisão técnica. Usar o resultado preciso em toda a página. Separar a vitória da equipe do reconhecimento individual. Uma abertura possível para o estudo de caso seria —

> Em 24 horas, liderei a equipe e implementei no Kodiak as telas desenhadas no Figma. Deixamos as regras no servidor para incluir novos serviços por configuração. A equipe venceu o Desafio 1 e obteve a maior nota geral do HACKA/TS 2026.

Acrescentar uma captura do fluxo de agendamento com uma legenda sobre a decisão de interface. As fotos da equipe e da premiação podem vir depois do fluxo.

**MedBooker.** O detalhe dedica várias listas a recursos do produto, incluindo pagamentos e IA. A seção “Minha parte” chega ao fim com PHP e MySQL, sem identificar uma entrega. Isso dificulta distinguir o escopo da plataforma da sua contribuição. Mover essa seção para o começo, resumir o produto em duas linhas e selecionar uma tarefa que você realizou. Usar este roteiro antes de publicar —

> Qual dificuldade existia? Que trecho da interface, da API ou do banco ficou sob sua responsabilidade? Que alternativa considerou? Como verificou que a mudança funcionou?

Uma captura com dados fictícios, um teste ou um diagrama simples pode demonstrar a entrega. Evitar atribuir a si todas as funcionalidades, divulgar dados de pacientes ou afirmar “LGPD completa” sem evidência. Se pertinente, descrever objetivamente as opções de exportação e exclusão de conta.

| Projeto complementar | Evidência a acrescentar |
|---|---|
| Jornal do Commercio | Comparar o caminho até uma notícia antes e depois. Separar a meta de engajamento de resultados efetivamente medidos. |
| MesoShell | Mostrar um comando com redirecionamento e a saída esperada. Explicar como os processos se comunicam. |
| Produto Tensorial | Mostrar o trecho do relatório do Valgrind e a entrada testada. Se houver comparação com OpenMP, informar tamanho das matrizes e ambiente. |

## 3 · Arquitetura da informação

Manter a página única e os quatro itens de navegação. Hoje há dois destaques, um carrossel de três projetos e uma lista com os cinco nomes. A lista já oferece uma alternativa útil a quem não desliza o carrossel. Simplificar sem perder esse acesso.

| Destino atual | Conteúdo recomendado | Próxima ação |
|---|---|---|
| #inicio | Nome, atuação, vaga buscada, currículo e uma conquista | Ver projetos |
| #projetos | BROTOLAB e MedBooker com papel e decisão | Abrir estudo de caso |
| #todos-projetos | Índice compacto dos cinco projetos com área e tecnologia | Abrir qualquer projeto diretamente |
| #experiencia | Trabalho, pesquisa e monitoria com períodos | Consultar conquistas e projetos relacionados |
| #sobre | Formação, Recife, interesses e modo de trabalhar | Entrar em contato |
| #contato | E-mail e LinkedIn primeiro, formulário em seguida | Escrever ou copiar o endereço |

Substituir o carrossel pelo índice já existente, acrescentando uma frase por projeto. Preservar os cinco diálogos. Usar “Ver estudo de caso” nos destaques e reservar a seta diagonal para sites externos. Hoje a mesma seta aparece ao abrir um diálogo e ao sair para o site do MedBooker.

Como evolução, permitir compartilhar um projeto por endereço, por exemplo `#projeto-medbooker`. Ao abrir esse endereço, mostrar o diálogo correspondente. Testar Voltar, Escape e retorno do foco. Hoje o JavaScript abre os detalhes por botão, sem atualizar a URL.

## 4 · Trajetória e texto

Os cinco primeiros itens da linha do tempo exibem 2026. Os meses aparecem dentro dos parágrafos. Levar mês e ano para a coluna de datas, confirmar quais vínculos continuam ativos e separar eventos pontuais de funções profissionais. Agrupar HACKA/TS e Aries em “Conquistas”. Associar PHP e MySQL ao MedBooker e C e Linux ao MesoShell para dar contexto às habilidades.

**Versão curta para Sobre**

> Sou de Recife e estudo Ciência da Computação na CESAR School. Gosto de transformar problemas de clientes em decisões de interface e de explicar como o software funciona por dentro. Na monitoria de Infraestrutura de Software, ajudo a turma a entender processos, threads, OpenMP e MPI.

Essa versão deixa os vínculos e as datas na trajetória. Revisar o período do curso a cada semestre caso decida mantê-lo em destaque.

## 5 · Acessibilidade e verificação

O código já inclui atalho para pular ao conteúdo, rótulos nos campos, textos alternativos, foco visível, tratamento de movimento reduzido e diálogos nativos com restauração de foco. Preservar esses recursos.

| Verificação | Resultado ou ação |
|---|---|
| Contraste em cores sólidas | Branco quente #FFFBFB sobre preto ≈ 20,4 para 1. Preto sobre laranja #E98E12 ≈ 8,34 para 1. Ambos superam 4,5 para 1. |
| Nome sobre a foto | No desktop, parte do E cruza uma janela clara. Conferir o contraste local de 3 para 1 para texto grande. Se necessário, escurecer apenas a faixa atrás do nome ou deslocar a palavra. |
| Teclado | Percorrer os menus de currículo e os cinco projetos com Tab e Enter. Fechar com Escape e verificar se o foco volta ao acionador. |
| Formulário | Testar campos vazios, e-mail inválido e falha de conexão. Conferir se o leitor de tela anuncia cada erro e se a mensagem digitada permanece disponível. |
| Ampliação | Conferir a 200% se menu, nome e botões continuam legíveis e se o cabeçalho não cobre o foco. |

## Método e limites

Revisão local de index.html, style.css e script.js, com inspeção visual no Edge e medição em quadros de 844 px de altura. Posições aproximadas do início do botão “Ver projetos” a partir do topo da página —

| Largura em px | 320 | 360 | 390 | 430 | 768 | 1366 |
|---|---:|---:|---:|---:|---:|---:|
| Posição vertical em px | 1032 | 994 | 1009 | 1032 | 1106 | 1106 |

Não houve transbordamento horizontal da página nessas medições. Não encontrei IDs duplicados nem destinos ausentes nos atributos locais href e src verificados. Não testei aparelho físico, leitor de tela, envio real do formulário, conteúdo dos PDFs ou disponibilidade de sites externos. As perspectivas de recrutamento e UX são avaliações heurísticas. Não houve pesquisa com recrutadores nem certificação de conformidade.

**Como validar a revisão.** Mostrar a primeira tela por cinco segundos a três pessoas e perguntar qual vaga Eduarda procura. Depois, pedir que encontrem o currículo de desenvolvimento e descrevam uma contribuição dela no MedBooker. Registrar onde hesitam e comparar as respostas antes e depois das mudanças.

