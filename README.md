# Feira de Lagarto: a Sergipanidade no nosso dia a dia

Site do trabalho da disciplina **Gerência de Projetos — IFS (2026.2)**.

> **Regra do trabalho:** todo o conteúdo (textos e fotos) precisa ser feito pela equipe.
> Nada de textos copiados nem de imagens da internet, geradas por IA ou tiradas de vídeos.
> O código e o layout já estão prontos. A equipe só precisa **escrever os textos** e **colocar as fotos**.

---

## 1. Como os arquivos estão organizados

```
pasta-do-projeto/
├── index.html           → Início
├── quem-somos.html      → Quem somos e origem do projeto (com as referências)
├── feira.html           → A Feira (história, dias de feira, mercados e setores, identidade)
├── sabores.html         → Sabores da feira (comidas, roça, mandioca, frutas)
├── gente-da-feira.html  → Gente da feira (perfis de feirantes e galeria)
├── visitante.html       → Onde encontrar / ajuda ao visitante (horários, mapa, dicas)
├── lgpd.html            → Lei de Proteção de Dados
├── conteudo/
│   └── conteudo.js      → ★ TODOS OS TEXTOS DO SITE (é aqui que a equipe edita)
├── img/                 → ★ TODAS AS FOTOS DA EQUIPE
├── css/style.css        → cores, fontes e layout (não precisa mexer)
├── js/main.js           → funcionamento do site (não precisa mexer)
└── README.md            → este guia
```

**Resumo:** a equipe mexe em só dois lugares: o arquivo `conteudo/conteudo.js` e a pasta `img/`.

---

## 2. Como ver o site no computador

1. Abra a pasta do projeto.
2. Dê dois cliques em `index.html`. O site abre no navegador.
3. Depois de mudar algum texto ou foto, salve e aperte **F5** no navegador.

Dica: o editor **VS Code** (gratuito) deixa a edição bem mais fácil e mostra os erros de digitação em vermelho.

---

## 3. Como trocar os textos

1. Abra o arquivo `conteudo/conteudo.js` em um editor de texto (VS Code, Bloco de Notas etc.).
2. Procure (Ctrl+F) por `[TEXTO DA EQUIPE`. Cada um desses é um lugar onde falta texto.
   Procure também por `[FOTO DA EQUIPE`, `[REFERÊNCIA DA EQUIPE` e `[REVISAR PELA EQUIPE`.
3. Apague todo o trecho entre colchetes (incluindo os `[` `]`) e escreva o texto da equipe **dentro das aspas**.

**Antes:**
```js
texto: [
  "[TEXTO DA EQUIPE: história da feira de Lagarto... Sugestão: 3 a 4 parágrafos]"
],
```

**Depois (cada item entre aspas vira um parágrafo):**
```js
texto: [
  "Primeiro parágrafo escrito pela equipe.",
  "Segundo parágrafo escrito pela equipe.",
  "Terceiro parágrafo escrito pela equipe."
],
```

### Cuidados importantes
- Todo texto começa e termina com **aspas duplas** `"`.
- Entre um parágrafo e outro vai uma **vírgula**. Depois do último, **não** vai vírgula.
- Se precisar de aspas dentro do texto, use “aspas curvas” ou escreva `\"`.
- **Não** mude as palavras antes dos dois-pontos (`titulo:`, `texto:`, `arquivo:` etc.).
- Se a página ficar sem texto e aparecer uma faixa vermelha de erro, quase sempre é uma vírgula ou aspas faltando. Desfaça a última mudança (Ctrl+Z) e tente de novo.

Enquanto um texto não for preenchido, o site mostra o marcador numa **caixa amarela tracejada**, para ninguém esquecer.

### Integrantes da equipe
Em `conteudo.js`, na parte `equipe:`, preencha o nome completo e a função de cada integrante. Para acrescentar alguém, copie o bloco `{ ... }` do integrante, cole logo abaixo (com uma vírgula entre os blocos) e troque os dados e o nome da foto (`img/equipe-02.jpg`). Os nomes aparecem também no rodapé de todas as páginas.

### Mercados e setores (página A Feira)
Em `feira > setores > lista`, cada bloco `{ nome, texto, foto }` vira um card. Os nomes que vêm prontos (Mercado das Verduras, Mercado da Banana, Carnes, Roupas, Utensílios) são exemplos: **confiram com a pesquisa da equipe**, mudem, apaguem ou copiem blocos à vontade.

### Perfis de feirantes (página Gente da feira) — LGPD
Em `genteDaFeira > perfis`, cada feirante tem os campos `nome` (nome ou apelido), `tempoNaFeira`, `banca`, `relato` e `foto`, e o campo **`autorizado`**:
- `autorizado: false` → o site **não mostra a foto nem o nome** (o perfil aparece só como "Feirante", com o aviso "Aguardando autorização").
- `autorizado: true` → mostra o nome. A foto aparece se a própria foto também estiver com `autorizada: true`.

**Só troque para `true` depois que o feirante assinar a autorização de uso de imagem e voz.**

### Dias e horários (página Onde encontrar)
Em `visitante > diasHorarios`, cada linha `{ dia, horario, observacao }` vira uma linha da tabela. Copie ou apague linhas à vontade. `observacao` pode ficar vazia (`""`).

### Referências
Ficam em `conteudo.js`, na lista `referencias:`. Cada uma é assim:
```js
{ texto: "SOBRENOME, N. Título. Cidade: Editora, ano.", url: "https://..." },
```
- `url` é opcional (apague a linha se a obra não tiver link).
- O site escreve "Disponível em: <link>." sozinho, no lugar certo da ABNT, e o link abre em nova aba.
- A lista é colocada em **ordem alfabética automaticamente**: pode acrescentar em qualquer posição.
- Os dois vídeos do YouTube estão com `[REFERÊNCIA DA EQUIPE: ...]`: preencham título do vídeo, canal e data no formato ABNT.
- No rodapé de todas as páginas há o link "Referências".

### Página da LGPD
O texto da LGPD já vem com um modelo, incluindo a seção **Autorização de imagem e voz dos feirantes entrevistados**. Procure por `[REVISAR PELA EQUIPE` em `conteudo.js`, confira cada trecho com a equipe e apague os marcadores depois de revisar.

---

## 4. Como colocar as fotos

1. Escolha a foto **tirada pela equipe** (de preferência deitada/horizontal, em JPG).
2. Diminua o tamanho antes de usar (ideal: até **1600 px de largura** e menos de **500 KB**). Sites gratuitos como o Squoosh ajudam.
3. Renomeie o arquivo **exatamente** com o nome indicado em `conteudo.js` (campo `arquivo`). Exemplo: `home-hero.jpg`.
4. Coloque o arquivo dentro da pasta `img/`.
5. Em `conteudo.js`, no bloco dessa foto, troque `autorizada: false` para `autorizada: true` (sem aspas).
   Faça isso só quando todas as pessoas que aparecem na foto tiverem assinado a autorização de uso de imagem.
6. Atualize a página (F5). A foto aparece no lugar do quadro "Foto da equipe".

Com `autorizada: false` a foto **nunca** aparece, mesmo que o arquivo esteja na pasta. Isso é proposital (LGPD).

No mesmo bloco da foto, em `conteudo.js`, preencha:
- `alt`: descrição da foto para pessoas cegas que usam leitor de tela (ex.: "Bancas de verduras sob toldos azuis, com feirantes arrumando os produtos").
- `legenda`: frase curta que aparece abaixo da foto.
- `credito`: nome do integrante que tirou a foto (aparece como "Foto: Nome").

### Lista de arquivos de foto esperados

| Arquivo | Onde aparece |
|---|---|
| `img/home-hero.jpg` | Início — foto grande do topo |
| `img/home-resumo.jpg` | Início — Sobre o projeto |
| `img/equipe-01.jpg` | Quem somos — integrante (opcional; sem foto aparecem as iniciais) |
| `img/origem-projeto.jpg` | Quem somos — Origem do projeto |
| `img/feira-historia.jpg` | A Feira — História da feira |
| `img/feira-dias.jpg` | A Feira — Os dias de feira |
| `img/feira-mercado-verduras.jpg` | A Feira — card Mercado das Verduras |
| `img/feira-mercado-banana.jpg` | A Feira — card Mercado da Banana |
| `img/feira-carnes.jpg` | A Feira — card Carnes |
| `img/feira-roupas.jpg` | A Feira — card Roupas |
| `img/feira-utensilios.jpg` | A Feira — card Utensílios |
| `img/feira-identidade.jpg` | A Feira — Feira como identidade lagartense |
| `img/sabores-comidas.jpg` | Sabores — Comidas típicas |
| `img/sabores-roca.jpg` | Sabores — Produtos da roça |
| `img/sabores-farinha.jpg` | Sabores — Farinha, beiju e derivados da mandioca |
| `img/sabores-frutas.jpg` | Sabores — Frutas da região |
| `img/feirante-01.jpg` a `img/feirante-04.jpg` | Gente da feira — perfis (só com autorização) |
| `img/galeria-feira-01.jpg` a `img/galeria-feira-09.jpg` | Gente da feira — Galeria |
| `img/visitante-feira.jpg` | Onde encontrar — Onde fica e como chegar |

**Atenção:** o nome do arquivo precisa ser igual, inclusive letras minúsculas e a extensão (`.jpg`, não `.JPG` nem `.jpeg`). Se quiser usar outro nome ou formato (ex.: `.png`), mude também o campo `arquivo` em `conteudo.js`.

### Mais fotos na galeria
Copie uma linha da lista `galeria:` em `conteudo.js`, cole logo abaixo, e mude o número (ex.: `img/galeria-feira-10.jpg`). Não esqueça da vírgula entre as linhas.

---

## 5. Mapa do Google

Em `conteudo.js`, na parte `visitante`:
- `ondeFica > endereco`: o endereço que aparece escrito na página.
- `buscaMapa`: o que o mapa vai procurar. Coloque o nome do mercado seguido de "Lagarto - SE" ou o endereço completo. Confira no próprio Google Maps se a busca encontra o lugar certo. Enquanto estiver com o marcador, o mapa mostra só a cidade de Lagarto.

O mapa só carrega automaticamente se o visitante aceitar os cookies; se recusar, aparece um botão "Mostrar mapa do Google" (isso respeita a LGPD).

---

## 6. Formulário de contato

O formulário da página "Onde encontrar" **não envia nada** por padrão (é demonstração) e já tem a caixa obrigatória de consentimento da LGPD. Para fazer ele enviar de verdade (opcional), siga as instruções que estão nos comentários do `visitante.html` e da função `montarFormulario` em `js/main.js` (usando o Formspree, que é gratuito).

---

## 7. Como publicar no GitHub Pages (gratuito)

1. Crie uma conta em **github.com** (se ainda não tiver).
2. Clique em **New repository** (botão verde "New").
3. Dê um nome, por exemplo `feira-lagarto`, deixe como **Public** e clique em **Create repository**.
4. Na página do repositório, clique em **uploading an existing file** (ou "Add file → Upload files").
5. Arraste **todo o conteúdo da pasta do projeto** (os arquivos `.html`, e as pastas `css`, `js`, `conteudo`, `img`) para a janela. Não arraste a pasta de fora, e sim o que está dentro dela.
   *Não envie os PDFs do trabalho nem arquivos pessoais.*
6. Clique em **Commit changes**.
7. Vá em **Settings → Pages**.
8. Em **Build and deployment → Source**, escolha **Deploy from a branch**. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
9. Espere 1 a 2 minutos e atualize a página. Vai aparecer o link do site, parecido com:
   `https://seu-usuario.github.io/feira-lagarto/`

### Para atualizar o site depois
Entre no repositório, abra a pasta/arquivo, clique no lápis (editar) ou em **Add file → Upload files** para mandar a versão nova (o arquivo com o mesmo nome é substituído). Clique em **Commit changes**. Em 1 a 2 minutos o site atualiza.

Se o site já estava publicado com a versão anterior, apague do repositório as páginas `.html` e as fotos da pasta `img/` que não existem mais na pasta do projeto.

### Alternativa: Vercel
Em **vercel.com**, entre com a conta do GitHub, clique em **Add New → Project**, escolha o repositório e clique em **Deploy**. Não precisa configurar nada (é um site estático).

---

## 8. Checklist antes da entrega

- [ ] Nenhuma caixa amarela "[TEXTO DA EQUIPE ...]" sobrando em nenhuma página.
- [ ] Nenhum quadro "Foto da equipe: ..." sobrando (ou só os que a equipe decidiu não usar).
- [ ] Todas as fotos com `alt`, `legenda` e `credito` preenchidos.
- [ ] Nomes dos mercados e setores conferidos.
- [ ] Dias e horários da feira, endereço e `buscaMapa` conferidos.
- [ ] As duas referências de vídeo `[REFERÊNCIA DA EQUIPE ...]` preenchidas no formato ABNT.
- [ ] Todos os `[REVISAR PELA EQUIPE]` da LGPD conferidos e apagados.
- [ ] Autorizações de uso de imagem e voz dos feirantes assinadas e guardadas; perfis publicados com `autorizado: true`.
- [ ] Parágrafo sobre como as autorizações foram colhidas escrito na página da LGPD.
- [ ] Nome da professora, curso/turma e e-mail da equipe preenchidos.
- [ ] Site testado no celular.

Dica: abra o site, aperte **F12** e veja a aba **Console**: ele avisa quantos marcadores ainda faltam em cada página.
