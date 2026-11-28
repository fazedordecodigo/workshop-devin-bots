# De objetivos a resultados com Devin Bots

Guia estático do participante para o workshop da manhã de 28/11/2026, no Devin Meetup Rio.

O site é HTML, CSS e JavaScript. Não tem servidor nem backend. Os caminhos são relativos à raiz do repositório, com `.nojekyll`, para funcionar no GitHub Pages a partir da branch `gh-pages`. O endereço publicado é https://fazedordecodigo.github.io/workshop-devin-bots/

## Rodar localmente

Na raiz deste repositório:

```bash
python3 -m http.server 43123
```

Abra `http://127.0.0.1:43123`.

O tema claro ou escuro fica salvo neste navegador. Na primeira visita, o site segue o tema do sistema. Cada bloco de comando e de prompt tem o botão Copiar. O checklist também fica salvo neste navegador.

## GitHub Pages

O site fica em https://fazedordecodigo.github.io/workshop-devin-bots/

A publicação é pela branch `gh-pages`, a partir da raiz do repositório (deploy from branch). Não há workflow do Actions. O arquivo `.nojekyll` fica na raiz para o Pages servir pastas e arquivos como estão. CSS, JavaScript, imagens e o zip usam caminhos relativos, sem barra no começo.

## O que esta página afirma

O texto do participante segue `site-content.md`. Três decisões do organizador já estão no texto:

- Os cupons do evento liberam Devin Bots.
- A agenda é oficial. O café é das 10:15 às 10:45.
- O repositório de exemplo é https://github.com/fazedordecodigo/pedidos-arpoador. O zip também está em `assets/downloads/pedidos-arpoador.zip`.

Também ficam visíveis como a confirmar: o nome dos botões na interface em português, e o tempo de cada etapa da demo junto com a dúvida de o Guardião reagir sozinho à mensagem do Vigia.

Cada um dos 10 pedidos da Prática 1 tem um "Ver sugestões" fechado, com a reescrita da seção Gabarito de `folha-exercicios.md`. A sugestão só aparece depois que a pessoa abre o bloco.

## Marca e mascote

Cores, tipo e uso do logo seguem `brand.md`. A fonte de tela é Geist, com Geist Mono no eyebrow, nas datas e no código. Os SVG oficiais tiveram o retângulo de fundo removido. No lockup, o recorte é `20 20 333 88`. No tema escuro, o mascote fica sobre um cartão `#f7f6f5`, com o drop-shadow indicado na marca, para o contorno preto não sumir.

As PNG do mascote têm fundo transparente. O site serve WebP e, se o navegador não aceitar, a PNG.
