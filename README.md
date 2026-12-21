# Feira do Jenipapo: a Sergipanidade no nosso dia a dia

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
├── sabores.html         → Sabores da feira (comidas, roça, mandioca, peixes, carnes)
├── gente-da-feira.html  → Gente da feira (galeria de fotos)
├── visitante.html       → Onde encontrar / ajuda ao visitante (horários, mapa, dicas)
├── lgpd.html            → Lei de Proteção de Dados
├── conteudo/
│   └── conteudo.js      → ★ TODOS OS TEXTOS DO SITE (é aqui que a equipe edita)
├── img/                 → ★ TODAS AS IMAGENS DO SITE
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
Em `feira > setores > lista`, cada bloco `{ nome, texto, foto }` vira um card (o `texto` é opcional). Mude, apague ou copie blocos à vontade. O mesmo modelo de card é usado em `sabores > peixes > cards`.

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
- No rodapé de todas as páginas há o link "Referências".

### Página da LGPD
O texto da LGPD está em `conteudo.js`, na parte `lgpd:`. Ele já reflete a situação atual: site no GitHub Pages, formulário de contato que não envia dados, mapa do Google só com consentimento, fotos tiradas por Pedro Henrique dos Santos Lino e nenhuma entrevista feita. Se algo disso mudar (ex.: o formulário for ligado ao Formspree ou forem feitas entrevistas), atualize o texto.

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
- `credito`: autor da foto (aparece como "Foto: ..."). Hoje todas usam a variável `CREDITO_FOTOS`.

### Lista de imagens usadas

| Arquivo | Onde aparece |
|---|---|
| `img/home-hero.jpg` | Início — imagem grande do topo |
| `img/home-corredor-hortifruti.jpg` | Início — Sobre o projeto |
| `img/feira-entrada-mercado-frango.jpg` | A Feira — História da feira |
| `img/feira-corredor-camarao-graos.jpg` | A Feira — Os dias de feira |
| `img/feira-mercado-carnes.jpg` | A Feira — card Mercado de carnes |
| `img/feira-carnes-penduradas.jpg` | A Feira — card Carnes ao ar livre |
| `img/feira-chapeus-e-artigos.jpg` | A Feira — card Artigos do campo |
| `img/sabores-pastel.jpg` | Sabores — Comidas típicas |
| `img/sabores-inhame-batata-doce.jpg` | Sabores — Produtos da roça |
| `img/sabores-massa-tapioca.jpg` | Sabores — Farinha, beiju e derivados da mandioca |
| `img/sabores-tratando-tilapia.jpg` | Sabores — Peixes e frutos do mar |
| `img/sabores-peixeiro-cortando.jpg`, `img/sabores-camarao-peixe-seco.jpg`, `img/sabores-caranguejo.jpg`, `img/sabores-bacalhau.jpg` | Sabores — cards abaixo de Peixes e frutos do mar |
| `img/sabores-carnes-banca.jpg` | Sabores — Carnes |
| `img/gente-caldo-de-cana.jpg`, `img/gente-banca-de-peixe.jpg`, `img/gente-cortando-carne.jpg` | Gente da feira — Galeria |

O crédito (autor) de todas as fotos fica num lugar só: a variável `CREDITO_FOTOS`, no começo do `conteudo.js`
(aparece como "Foto: ..."). O e-mail de contato também: variável `EMAIL_CONTATO`.

**Atenção:** o nome do arquivo precisa ser igual, inclusive letras minúsculas e a extensão (`.jpg`, não `.JPG` nem `.jpeg`). Se quiser usar outro nome ou formato (ex.: `.png`), mude também o campo `arquivo` em `conteudo.js`.

### Mais fotos na galeria
Copie uma linha da lista `galeria:` em `conteudo.js`, cole logo abaixo e troque o nome do arquivo. Não esqueça da vírgula entre as linhas.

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

O site é estático (só HTML, CSS, JS e imagens): não precisa de instalação nem de servidor.
Já está pronto para o GitHub Pages: o `index.html` fica na raiz, todos os caminhos são relativos
(nada de `C:\`, `/` no início ou `file:///`) e existe o arquivo vazio `.nojekyll` na raiz.

### 7.1. Criar o repositório
1. Entre em **github.com** (crie uma conta se ainda não tiver).
2. Clique em **New repository** (botão verde "New").
3. Dê um nome (ex.: `FeiraLagarto`), deixe como **Public** e clique em **Create repository**.
   *Não marque* "Add a README file": o projeto já tem um.

### 7.2. Enviar os arquivos
**Opção A — pelo navegador (mais fácil):**
1. Na página do repositório, clique em **uploading an existing file** (ou **Add file → Upload files**).
2. Arraste **o conteúdo** da pasta do projeto (não a pasta de fora): os arquivos `.html`, o `README.md`,
   o `.nojekyll` e as pastas `css`, `js`, `conteudo` e `img`.
   - O `.nojekyll` começa com ponto e pode ficar oculto no Windows. Se não aparecer, depois do envio
     clique em **Add file → Create new file**, digite `.nojekyll` como nome, deixe vazio e clique em **Commit changes**.
   - *Não envie os PDFs do trabalho nem arquivos pessoais.*
3. Clique em **Commit changes**.

**Opção B — pelo Git (terminal ou VS Code):**
```bash
git init
git add .
git commit -m "Site Feira de Lagarto"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/FeiraLagarto.git
git push -u origin main
```
(O `.gitignore` do projeto já deixa os PDFs de fora.)

### 7.3. Ligar o GitHub Pages
1. No repositório, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha **`main`** e a pasta **`/ (root)`**. Clique em **Save**.
4. Espere 1 a 2 minutos e atualize a página. O link do site aparece no topo, no formato:
   `https://SEU-USUARIO.github.io/FeiraLagarto/`

### 7.4. Conferir depois de publicar
- Abra todas as páginas pelo link do GitHub Pages e veja se as imagens aparecem.
  O GitHub Pages **diferencia maiúsculas de minúsculas**: `home-hero.jpg` e `Home-Hero.JPG` são arquivos diferentes.
  O nome no campo `arquivo` do `conteudo.js` precisa ser idêntico ao nome do arquivo na pasta `img/`.
- Se uma página parecer desatualizada, aperte **Ctrl+F5**. Quando mudar CSS ou JS, aumente a versão
  `?v=...` nos links das páginas `.html` para o navegador baixar os arquivos novos.

### Para atualizar o site depois
Pelo navegador: abra o arquivo no repositório e clique no lápis (editar), ou use **Add file → Upload files**
(o arquivo com o mesmo nome é substituído) e clique em **Commit changes**. Pelo Git: `git add .`,
`git commit -m "mensagem"` e `git push`. Em 1 a 2 minutos o site atualiza.

### Alternativa: Vercel
Em **vercel.com**, entre com a conta do GitHub, clique em **Add New → Project**, escolha o repositório e clique em **Deploy**. Não precisa configurar nada (é um site estático).

---

## 8. Checklist antes da entrega

- [ ] Nenhuma caixa amarela "[TEXTO DA EQUIPE ...]" sobrando em nenhuma página.
- [ ] Nenhum quadro "Foto da equipe: ..." sobrando (ou só os que a equipe decidiu não usar).
- [ ] Todas as fotos com `alt`, `legenda` e `credito` preenchidos.
- [ ] Nomes dos mercados e setores conferidos.
- [ ] Dias e horários da feira, endereço e `buscaMapa` conferidos.
- [x] `COLOQUE_O_EMAIL_AQUI` trocado pelo e-mail real em `EMAIL_CONTATO` (`conteudo.js`).
- [x] Nome da professora preenchido (`site > professora`, em `conteudo.js`).
- [x] Site publicado no GitHub Pages e todas as páginas conferidas pelo link público.
- [ ] Site testado no celular.

Dica: abra o site, aperte **F12** e veja a aba **Console**: ele avisa quantos marcadores ainda faltam em cada página.
