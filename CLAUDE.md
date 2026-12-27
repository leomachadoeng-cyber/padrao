# Livros de colorir dos Ursinhos do Morro do Trevo

Projeto de livros infantis para publicar no Amazon KDP. Responda em português.

## Pastas
- `livro-ursinhos/`: "Um dia de abraços". 14 páginas de história em quadrinhos, 4 a 7 anos,
  letra bastão, palavra pontilhada por página. 8,5 x 8,5 pol, miolo colorido padrão,
  28 páginas (verso em branco), lombada 0,063 pol, capa 17,313 x 8,75 pol.
- `festival-das-cores/`: "O festival das cores". 24 desenhos, 4 a 8 anos, estilo aconchegante,
  página da história no início, 8 atividades de desenhar, certificado.
  8,5 x 11 pol, tinta preta, 48 páginas, lombada 0,108 pol, capa 17,358 x 11,25 pol.
- Cada livro tem um único `index.html` (desenhos em SVG feitos por código, textos em PT/EN/ES,
  capa KDP) e a pasta `pdf/` com os arquivos prontos.
- `ferramentas/gerar-pdfs.js`: gera os PDFs. `npm install`, `npm run preparar` (uma vez),
  depois `npm run gerar` (ou `npm run gerar -- festival-das-cores`). Precisa de internet (fontes).

## Personagens (originais)
Mel (amarela, laço vermelho), Bento (marrom, boné laranja), Lua (azul, óculos),
Pipo (rosa, cachecol). Cenário: Morro do Trevo.

## Regras do projeto
- Só personagens e arte originais. Não usar Ursinhos Carinhosos, Bobbie Goods ou outra marca:
  apenas o gênero/estilo geral.
- Sem sangria no miolo. Todo conteúdo a pelo menos 0,375 pol das bordas (KDP já recusou
  numeração muito perto da borda).
- Sem texto na lombada (menos de 79 páginas). Deixar livre a área do código de barras.
- Mudou número de páginas ou papel: recalcular a lombada (páginas x 0,002252 pol em papel branco).
- Depois de alterar um `index.html`, gerar os PDFs de novo e conferir as páginas visualmente.

## No código
- Desenhos: funções como `bear()`, `sky()`, `table()`; cada área pintável tem classe `r`
  e a cor sugerida em `data-c`.
- Páginas: vetor `P` (livro 1) e `PG` (livro 2). Capa: função `kdpCover()`.

## Situação atual
- PDFs prontos. O envio ao KDP é feito pela pessoa (conta e login próprios).
- Distribuição estendida: o KDP avisou que o livro 1 não se qualifica no formato atual.
  Para o livro 2, a aceitação ainda não foi confirmada.
