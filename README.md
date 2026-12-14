# Vaquejada em Lagarto-SE: a Sergipanidade no nosso dia a dia

Site do trabalho da disciplina **Gerência de Projetos — IFS (2026.2)**.

> **Regra do trabalho:** todo o conteúdo (textos e fotos) precisa ser feito pela equipe.
> O código e o layout já estão prontos. A equipe só precisa **escrever os textos** e **colocar as fotos**.

---

## 1. Como os arquivos estão organizados

```
VaquejadaLagarto/
├── index.html          → Início
├── quem-somos.html     → Quem somos e origem do projeto
├── vaquejada.html      → A Vaquejada
├── dia-a-dia.html      → Vaquejada no dia a dia (com a galeria)
├── visitante.html      → Ajuda ao visitante / onde encontrar
├── lgpd.html           → Lei de Proteção de Dados
├── conteudo/
│   └── conteudo.js     → ★ TODOS OS TEXTOS DO SITE (é aqui que a equipe edita)
├── img/                → ★ TODAS AS FOTOS DA EQUIPE
├── css/style.css       → cores, fontes e layout (não precisa mexer)
├── js/main.js          → funcionamento do site (não precisa mexer)
└── README.md           → este guia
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
3. Apague todo o trecho entre colchetes (incluindo os `[` `]`) e escreva o texto da equipe **dentro das aspas**.

**Antes:**
```js
texto: [
  "[TEXTO DA EQUIPE: origem e história da vaquejada... Sugestão: 3 a 4 parágrafos]"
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
Em `conteudo.js`, na parte `equipe:`, preencha o nome completo e a função de cada integrante. Para 4 integrantes, apague o bloco `{ ... }` do integrante 5 (e a vírgula antes dele). Os nomes aparecem também no rodapé de todas as páginas.

### Relatos e entrevistas
Na parte `diaADia > vaqueiros > relatos`, a foto de cada relato tem `autorizada: false`.
**Só troque para `autorizada: true` depois que a pessoa assinar a autorização de uso de imagem e voz.** Enquanto estiver `false`, a foto da pessoa não aparece no site e aparece o aviso "Aguardando autorização".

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
O texto da LGPD já vem com um modelo. Procure por `[REVISAR PELA EQUIPE` em `conteudo.js`, confira cada trecho com a equipe e apague os marcadores depois de revisar.

---

## 4. Como colocar as fotos

1. Escolha a foto da equipe (de preferência deitada/horizontal, em JPG).
2. Diminua o tamanho antes de usar (ideal: até **1600 px de largura** e menos de **500 KB**). Sites gratuitos como o Squoosh ajudam.
3. Renomeie o arquivo **exatamente** com o nome indicado em `conteudo.js` (campo `arquivo`). Exemplo: `home-hero.jpg`.
4. Coloque o arquivo dentro da pasta `img/`.
5. Em `conteudo.js`, no bloco dessa foto, troque `autorizada: false` para `autorizada: true` (sem aspas).
   Faça isso só quando a foto for da equipe e todas as pessoas que aparecem nela tiverem assinado a autorização de uso de imagem.
6. Atualize a página (F5). A foto aparece no lugar do quadro "Foto da equipe".

Com `autorizada: false` a foto **nunca** aparece, mesmo que o arquivo esteja na pasta. Isso é proposital (LGPD).

No mesmo bloco da foto, em `conteudo.js`, preencha:
- `alt`: descrição da foto para pessoas cegas que usam leitor de tela (ex.: "Dois vaqueiros a cavalo derrubando o boi na faixa").
- `legenda`: frase curta que aparece abaixo da foto.
- `credito`: nome do integrante que tirou a foto (aparece como "Foto: Nome").

### Fotos de terceiros (Wikimedia Commons)
O site já vem com 19 fotos de licença livre, baixadas do Wikimedia Commons. Nelas, além de `alt`, `legenda` e `credito`, há três campos a mais:
- `fonte`: link da página da foto no Wikimedia Commons;
- `licenca` e `licencaUrl`: nome e link da licença (ex.: CC BY-SA 4.0).

Com esses campos, o site mostra "Foto: Autor — Licença, via Wikimedia Commons" com links e monta sozinho a lista **Créditos das imagens** na página Quem somos. Fotos que não foram feitas em Lagarto têm "Imagem ilustrativa:" na legenda. Para trocar uma delas por uma foto da equipe, coloque o arquivo novo com o mesmo nome e apague as linhas `fonte`, `licenca` e `licencaUrl` daquela foto.

### Lista de arquivos de foto esperados

| Arquivo | Onde aparece |
|---|---|
| `img/home-hero.jpg` | Início — foto grande do topo |
| `img/home-resumo.jpg` | Início — Sobre o projeto |
| `img/equipe-01.jpg` a `img/equipe-05.jpg` | Quem somos — integrantes (opcional; sem foto aparecem as iniciais) |
| `img/origem-projeto.jpg` | Quem somos — Origem do projeto |
| `img/vaquejada-historia.jpg` | A Vaquejada — Origem e história |
| `img/vaquejada-disputa.jpg` | A Vaquejada — Como funciona uma disputa |
| `img/vaquejada-lagarto.jpg` | A Vaquejada — Lagarto, Capital da Vaquejada |
| `img/vaquejada-cultura.jpg` | A Vaquejada — Cultura e bem-estar animal |
| `img/relato-01.jpg`, `img/relato-02.jpg` | Dia a dia — relatos (só com autorização) |
| `img/musica-aboio.jpg` | Dia a dia — Aboio, forró e música |
| `img/comidas-festa.jpg` | Dia a dia — Comidas e festa |
| `img/galeria-01.jpg` a `img/galeria-09.jpg` | Dia a dia — Galeria |
| `img/visitante-parque.jpg` | Ajuda ao visitante — Onde fica |

**Atenção:** o nome do arquivo precisa ser igual, inclusive letras minúsculas e a extensão (`.jpg`, não `.JPG` nem `.jpeg`). Se quiser usar outro nome ou formato (ex.: `.png`), mude também o campo `arquivo` em `conteudo.js`.

### Mais fotos na galeria
Copie uma linha da lista `galeria:` em `conteudo.js`, cole logo abaixo, e mude o número (ex.: `img/galeria-10.jpg`). Não esqueça da vírgula entre as linhas.

---

## 5. Mapa do Google

Em `conteudo.js`, na parte `visitante > ondeFica`:
- `endereco`: o endereço que aparece escrito na página.
- `buscaMapa`: o que o mapa vai procurar. Coloque o nome do parque seguido de "Lagarto - SE" ou o endereço completo. Confira no próprio Google Maps se a busca encontra o lugar certo.

O mapa só carrega automaticamente se o visitante aceitar os cookies; se recusar, aparece um botão "Mostrar mapa do Google" (isso respeita a LGPD).

---

## 6. Formulário de contato

O formulário da página "Ajuda ao visitante" **não envia nada** por padrão (é demonstração) e já tem a caixa obrigatória de consentimento da LGPD. Para fazer ele enviar de verdade (opcional), siga as instruções que estão nos comentários do `visitante.html` e da função `montarFormulario` em `js/main.js` (usando o Formspree, que é gratuito).

---

## 7. Como publicar no GitHub Pages (gratuito)

1. Crie uma conta em **github.com** (se ainda não tiver).
2. Clique em **New repository** (botão verde "New").
3. Dê um nome, por exemplo `vaquejada-lagarto`, deixe como **Public** e clique em **Create repository**.
4. Na página do repositório, clique em **uploading an existing file** (ou "Add file → Upload files").
5. Arraste **todo o conteúdo da pasta do projeto** (os arquivos `.html`, e as pastas `css`, `js`, `conteudo`, `img`) para a janela. Não arraste a pasta de fora, e sim o que está dentro dela.
   *Não envie os PDFs do trabalho nem arquivos pessoais.*
6. Clique em **Commit changes**.
7. Vá em **Settings → Pages**.
8. Em **Build and deployment → Source**, escolha **Deploy from a branch**. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
9. Espere 1 a 2 minutos e atualize a página. Vai aparecer o link do site, parecido com:
   `https://seu-usuario.github.io/vaquejada-lagarto/`

### Para atualizar o site depois
Entre no repositório, abra a pasta/arquivo, clique no lápis (editar) ou em **Add file → Upload files** para mandar a versão nova (o arquivo com o mesmo nome é substituído). Clique em **Commit changes**. Em 1 a 2 minutos o site atualiza.

### Alternativa: Vercel
Em **vercel.com**, entre com a conta do GitHub, clique em **Add New → Project**, escolha o repositório e clique em **Deploy**. Não precisa configurar nada (é um site estático).

---

## 8. Checklist antes da entrega

- [ ] Nenhuma caixa amarela "[TEXTO DA EQUIPE ...]" sobrando em nenhuma página.
- [ ] Nenhum quadro "Foto da equipe: ..." sobrando (ou só os que a equipe decidiu não usar).
- [ ] Todas as fotos com `alt`, `legenda` e `credito` preenchidos.
- [ ] Todos os `[REVISAR PELA EQUIPE]` da LGPD conferidos e apagados.
- [ ] Autorizações de uso de imagem e voz assinadas e guardadas; fotos publicadas com `autorizada: true`.
- [ ] Parágrafo sobre como as imagens de terceiros foram autorizadas escrito na página da LGPD.
- [ ] Endereço do parque e `buscaMapa` conferidos no mapa.
- [ ] Nome da professora, curso/turma e e-mail da equipe preenchidos.
- [ ] Site testado no celular.

Dica: abra o site, aperte **F12** e veja a aba **Console**: ele avisa quantos marcadores ainda faltam em cada página.
