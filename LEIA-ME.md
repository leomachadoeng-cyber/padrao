# Como usar este pacote

## No Claude do computador
1. Extraia o .zip numa pasta.
2. Claude Code (terminal ou app de desktop): abra essa pasta. Ele lê o `CLAUDE.md`
   e já sabe o contexto do projeto.
3. No chat comum do Claude (claude.ai ou app): anexe `CLAUDE.md`, `LEIA-ME.md` e o
   `index.html` do livro que quer mudar. O chat não lê uma pasta inteira sozinho.

Pedido de exemplo: "Leia o CLAUDE.md e adicione uma página de piquenique ao Festival das Cores."

## Ver os livros
Dê dois cliques em `index.html` de cada pasta (abre no navegador).

## Gerar os PDFs de novo (precisa do Node.js, nodejs.org)
    npm install
    npm run preparar
    npm run gerar

## Publicar no KDP (kdp.amazon.com)
Crie um livro de capa comum para cada título e idioma. ISBN gratuito do KDP,
papel branco, sem sangria, capa: enviar PDF pronto. Depois abra a pré-visualização
e peça uma cópia de prova. O KDP pergunta se houve uso de IA: o texto e as
ilustrações foram criados com IA.

| Livro | Formato | Impressão | Miolo | Capa |
|---|---|---|---|---|
| Um dia de abraços | 8,5 x 8,5 pol | colorida padrão | livro-ursinhos/pdf/miolo-colorir-XX.pdf | capa-kdp-XX.pdf |
| O festival das cores | 8,5 x 11 pol | preto e branco | festival-das-cores/pdf/miolo-colorir-XX.pdf | capa-kdp-XX.pdf |

XX = pt, en ou es. As amostras coloridas servem só para divulgação.

## Textos para colar no KDP

### Um dia de abraços
**PT** Mel, Bento, Lua e Pipo moram no Morro do Trevo. Hoje é dia de bola, esconde-esconde,
piquenique e até de pular na poça! Uma história em quadrinhos para ler e colorir, com letra
bastão e uma palavra para cobrir em cada cena. Para crianças de 4 a 7 anos.
Palavras-chave: livro de colorir infantil; alfabetização 4 a 7 anos; quadrinhos para crianças;
ursinhos; letra bastão; cobrir pontilhados; história sobre amizade

**EN (A Day of Hugs)** Join Mel, Bento, Lua and Pipo on Clover Hill for a day of games, a picnic
and puddle jumping! A comic story to read and color, with big capital letters and one word to
trace in every scene. Ages 4-7.
Keywords: coloring book for kids; early readers ages 4-7; kids comic book; little bears;
word tracing; friendship story; preschool activity

**ES (Un día de abrazos)** Mel, Bento, Lua y Pipo viven en la Colina del Trébol. Un cómic para
leer y colorear, con letras mayúsculas y una palabra para repasar en cada escena. De 4 a 7 años.
Palabras clave: libro para colorear niños; aprender a leer; cómic infantil; ositos;
repasar palabras; cuento de amistad; actividades preescolar

### O festival das cores
**PT** As cores do Morro do Trevo saíram de férias! Ajude Mel, Bento, Lua e Pipo a fazer um
festival para trazê-las de volta. Desenhos grandes de traço grosso, um por página, e 8
atividades para desenhar, decorar e inventar. Para crianças de 4 a 8 anos.
Palavras-chave: livro de colorir fofo; colorir e desenhar; ursinhos fofos; traço grosso;
atividades criativas infantis; presente para criança; livro para colorir 4 a 8 anos

**EN (The Color Festival)** The colors of Clover Hill have gone on vacation! Help four little
bears throw a festival to bring them back. Big, bold, single-sided drawings and 8 creative
activities. Ages 4-8.
Keywords: cozy coloring book for kids; bold and easy; cute bears; creative activity book;
draw and color; gift for kids; ages 4-8

**ES (El festival de los colores)** ¡Los colores de la Colina del Trébol se fueron de
vacaciones! Ayuda a cuatro ositos a hacer un festival para traerlos de vuelta. Dibujos grandes
de trazo grueso y 8 actividades creativas. De 4 a 8 años.
Palabras clave: libro para colorear niños; dibujos fáciles; ositos tiernos; actividades
creativas; dibujar y colorear; regalo infantil; 4 a 8 años
