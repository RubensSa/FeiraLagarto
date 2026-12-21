/* =====================================================================
   main.js — monta menu, rodapé, conteúdo, galeria, banner de cookies.
   A equipe NÃO precisa mexer aqui: os textos ficam em conteudo/conteudo.js
   ===================================================================== */
(function () {
  "use strict";

  var C = window.CONTEUDO;
  var CHAVE_COOKIES = "feira-lagarto-cookies"; // valor: "aceito" ou "recusado"

  /* ---------- Menu (rótulos de interface e âncoras de cada página) ---------- */
  var MENU = [
    { pagina: "inicio", href: "index.html", rotulo: "Início", secoes: [
      ["destaque", "Destaque"], ["resumo", "Sobre o projeto"], ["explore", "Explore o site"] ] },
    { pagina: "quem-somos", href: "quem-somos.html", rotulo: "Quem somos", secoes: [
      ["integrantes", "Integrantes"], ["origem", "Origem do projeto"], ["referencias", "Referências"] ] },
    { pagina: "feira", href: "feira.html", rotulo: "A Feira", secoes: [
      ["historia", "História da feira"], ["dias", "Os dias de feira"],
      ["setores", "Mercados e setores"], ["identidade", "Feira como identidade lagartense"] ] },
    { pagina: "sabores", href: "sabores.html", rotulo: "Sabores da feira", secoes: [
      ["comidas", "Comidas típicas"], ["roca", "Produtos da roça"],
      ["mandioca", "Farinha, beiju e derivados da mandioca"], ["peixes", "Peixes e frutos do mar"],
      ["carnes", "Carnes"] ] },
    { pagina: "gente-da-feira", href: "gente-da-feira.html", rotulo: "Gente da feira", secoes: [
      ["galeria", "Galeria de fotos"] ] },
    { pagina: "visitante", href: "visitante.html", rotulo: "Onde encontrar", secoes: [
      ["onde-fica", "Onde fica e como chegar"], ["horarios", "Dias e horários"],
      ["mapa", "Mapa"], ["dicas", "Dicas para a visita"], ["contato", "Fale com a equipe"] ] },
    { pagina: "lgpd", href: "lgpd.html", rotulo: "LGPD", secoes: [
      ["privacidade", "Quem somos"], ["dados", "Dados coletados"], ["finalidade", "Finalidade"],
      ["cookies", "Cookies"], ["direitos", "Seus direitos"], ["imagem-voz", "Uso de imagem e voz"],
      ["feirantes", "Autorização dos feirantes"], ["contato-lgpd", "Contato"] ] }
  ];

  var paginaAtual = document.body.getAttribute("data-pagina") || "inicio";

  /* ---------- Utilidades ---------- */
  function el(tag, attrs, filhos) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") e.className = attrs[k];
        else if (k === "html") e.innerHTML = attrs[k];
        else if (k === "text") e.textContent = attrs[k];
        else e.setAttribute(k, attrs[k]);
      });
    }
    (filhos || []).forEach(function (f) {
      if (f == null) return;
      e.appendChild(typeof f === "string" ? document.createTextNode(f) : f);
    });
    return e;
  }

  function escapar(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var RE_MARCADOR = /\[(TEXTO DA EQUIPE|FOTO DA EQUIPE|REFERÊNCIA DA EQUIPE|REVISAR PELA EQUIPE)[^\]]*\]/g;

  function ehMarcador(s) {
    return /^\s*\[(TEXTO DA EQUIPE|FOTO DA EQUIPE|REFERÊNCIA DA EQUIPE)/.test(String(s || ""));
  }

  // Texto seguro + destaque visual dos marcadores ainda não preenchidos.
  // Outros trechos entre [colchetes] que começam com duas maiúsculas
  // (ex.: [CONFIRMAR ...], [NOME DO CANAL]) ganham a classe .pendente.
  // "[s.d.]" e "[S. l.: s. n.]" das referências ABNT não são destacados.
  function textoComMarcadores(s) {
    return escapar(s).replace(/\[[^\[\]]+\]/g, function (m) {
      RE_MARCADOR.lastIndex = 0;
      if (RE_MARCADOR.test(m)) return '<mark class="marcador-inline">' + m + "</mark>";
      if (/^\[[A-ZÀ-Ú]{2}/.test(m)) return '<mark class="pendente">' + m + "</mark>";
      return m;
    });
  }

  function pegar(caminho) {
    return caminho.split(".").reduce(function (obj, chave) {
      return obj == null ? undefined : obj[chave];
    }, C);
  }

  function semColchetes(s) {
    return String(s || "").replace(/^\s*\[(FOTO DA EQUIPE|TEXTO DA EQUIPE):\s*/, "").replace(/\]\s*$/, "");
  }

  function paragrafo(s) {
    var p = el("p", { html: textoComMarcadores(s) });
    if (ehMarcador(s)) p.className = "marcador";
    return p;
  }

  function preencherTextos(alvo, valor) {
    alvo.innerHTML = "";
    if (Array.isArray(valor)) valor.forEach(function (t) { alvo.appendChild(paragrafo(t)); });
    else if (valor != null) {
      if (alvo.tagName === "P" || /^H\d$/.test(alvo.tagName) || alvo.tagName === "SPAN") {
        alvo.innerHTML = textoComMarcadores(valor);
        if (ehMarcador(valor)) alvo.classList.add("marcador");
      } else alvo.appendChild(paragrafo(valor));
    }
  }

  /* ---------- Fotos com placeholder automático ---------- */
  var ICONE_FOTO =
    '<svg class="icone-foto" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<rect x="4" y="12" width="40" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="3"/>' +
    '<path d="M16 12l3-5h10l3 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="24" cy="26" r="7.5" fill="none" stroke="currentColor" stroke-width="3"/></svg>';

  function fotoAutorizada(foto) { return !!foto && foto.autorizada === true; }

  function placeholderFoto(foto) {
    var desc = semColchetes(foto.descricao || foto.alt || "");
    return el("div", { class: "foto-placeholder", role: "img",
      "aria-label": "Espaço reservado para foto da equipe: " + desc }, [
      el("span", { html: ICONE_FOTO }),
      el("span", { class: "foto-placeholder-texto", text: "Foto da equipe: " + desc }),
      el("span", { class: "foto-placeholder-arquivo",
        text: fotoAutorizada(foto) ? "Arquivo esperado: " + foto.arquivo : "Aguardando autorização (" + foto.arquivo + ")" })
    ]);
  }

  // Cria <img> só se a foto estiver autorizada (autorizada: true).
  // Se não estiver, ou se o arquivo não existir (onerror), mostra o placeholder.
  function imagem(foto, opcoes) {
    opcoes = opcoes || {};
    var caixa = el("div", { class: "foto-caixa" + (opcoes.classe ? " " + opcoes.classe : "") });
    if (opcoes.semCarregar || !fotoAutorizada(foto)) {
      caixa.appendChild(placeholderFoto(foto)); caixa.classList.add("sem-foto");
      if (opcoes.aoFalhar) opcoes.aoFalhar();
      return caixa;
    }
    var img = new Image();
    img.alt = ehMarcador(foto.alt) ? semColchetes(foto.descricao) : (foto.alt || "");
    img.loading = opcoes.eager ? "eager" : "lazy";
    img.decoding = "async";
    img.onerror = function () {
      img.onerror = null;
      caixa.classList.add("sem-foto");
      caixa.replaceChild(placeholderFoto(foto), img);
      if (opcoes.aoFalhar) opcoes.aoFalhar();
    };
    caixa.appendChild(img);
    img.src = foto.arquivo;
    return caixa;
  }

  // Legenda numa linha e, abaixo dela, "Foto: <credito>"
  function creditoTexto(foto) {
    var partes = [];
    if (foto.legenda) partes.push('<span class="legenda">' + textoComMarcadores(foto.legenda) + "</span>");
    if (foto.credito) partes.push('<span class="credito">Foto: ' + textoComMarcadores(foto.credito) + "</span>");
    return partes.join("");
  }

  function figura(foto, opcoes) {
    var fig = el("figure", { class: "figura" });
    fig.appendChild(imagem(foto, opcoes));
    var cap = creditoTexto(foto);
    if (cap) fig.appendChild(el("figcaption", { html: cap }));
    return fig;
  }

  /* ---------- Cabeçalho e menu ---------- */
  function montarCabecalho() {
    var alvo = document.getElementById("cabecalho");
    if (!alvo) return;

    var lista = el("ul", { class: "menu-lista", id: "menu-principal" });
    MENU.forEach(function (item, i) {
      var atual = item.pagina === paginaAtual;
      var link = el("a", { href: item.href, class: "menu-link", text: item.rotulo });
      if (atual) link.setAttribute("aria-current", "page");
      var idSub = "submenu-" + i;
      var botao = el("button", { type: "button", class: "submenu-botao", "aria-expanded": "false",
        "aria-controls": idSub, "aria-label": "Mostrar seções de " + item.rotulo,
        html: '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>' });
      var sub = el("ul", { class: "submenu", id: idSub });
      item.secoes.forEach(function (s) {
        sub.appendChild(el("li", null, [el("a", { href: item.href + "#" + s[0], text: s[1] })]));
      });
      botao.addEventListener("click", function () {
        var aberto = botao.getAttribute("aria-expanded") === "true";
        fecharSubmenus();
        botao.setAttribute("aria-expanded", String(!aberto));
        li.classList.toggle("sub-aberto", !aberto);
      });
      var li = el("li", { class: "menu-item" + (atual ? " atual" : "") }, [
        el("div", { class: "menu-linha" }, [link, botao]), sub ]);
      lista.appendChild(li);
    });

    var hamburguer = el("button", { type: "button", class: "hamburguer", "aria-expanded": "false",
      "aria-controls": "menu-principal", html: '<span class="hamburguer-barras" aria-hidden="true"></span><span class="sr-only">Abrir menu</span>' });

    var nav = el("nav", { class: "menu", "aria-label": "Menu principal" }, [hamburguer, lista]);
    var marca = el("a", { href: "index.html", class: "marca" }, [
      el("span", { class: "marca-selo", "aria-hidden": "true", html: SELO_SVG }),
      el("span", { class: "marca-texto" }, [
        el("span", { class: "marca-nome", text: C.site.nome }),
        el("span", { class: "marca-sub", text: C.site.subtitulo }) ]) ]);

    alvo.appendChild(el("div", { class: "cabecalho-interno" }, [marca, nav]));

    function fecharSubmenus() {
      lista.querySelectorAll(".submenu-botao").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      lista.querySelectorAll(".sub-aberto").forEach(function (li) { li.classList.remove("sub-aberto"); });
    }
    function fecharMenu() {
      hamburguer.setAttribute("aria-expanded", "false");
      hamburguer.querySelector(".sr-only").textContent = "Abrir menu";
      document.body.classList.remove("menu-aberto");
    }
    hamburguer.addEventListener("click", function () {
      var aberto = hamburguer.getAttribute("aria-expanded") === "true";
      if (aberto) fecharMenu();
      else {
        hamburguer.setAttribute("aria-expanded", "true");
        hamburguer.querySelector(".sr-only").textContent = "Fechar menu";
        document.body.classList.add("menu-aberto");
      }
    });
    // Fecha ao clicar em um link (útil para âncoras na mesma página)
    lista.addEventListener("click", function (e) {
      if (e.target.closest("a")) { fecharMenu(); fecharSubmenus(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var abertoSub = lista.querySelector('.submenu-botao[aria-expanded="true"]');
        if (abertoSub) { fecharSubmenus(); abertoSub.focus(); }
        else if (document.body.classList.contains("menu-aberto")) { fecharMenu(); hamburguer.focus(); }
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".menu-item")) fecharSubmenus();
    });
  }

  // Selo decorativo: banca de feira (toldo listrado + caixote com frutas)
  var SELO_SVG =
    '<svg viewBox="0 0 64 64" focusable="false">' +
    '<circle cx="32" cy="32" r="30" fill="var(--amarelo-fruta)" stroke="var(--azul-noite)" stroke-width="2.5"/>' +
    '<path d="M13 22v30M51 22v30" stroke="var(--azul-noite)" stroke-width="2.5"/>' +
    '<rect x="10" y="12" width="44" height="11" fill="var(--creme)"/>' +
    '<g fill="var(--vermelho-queimado)"><rect x="10" y="12" width="7.33" height="11"/><rect x="24.67" y="12" width="7.33" height="11"/><rect x="39.33" y="12" width="7.33" height="11"/>' +
    '<circle cx="13.67" cy="23" r="3.67"/><circle cx="28.33" cy="23" r="3.67"/><circle cx="43" cy="23" r="3.67"/></g>' +
    '<g fill="var(--creme)"><circle cx="21" cy="23" r="3.67"/><circle cx="35.67" cy="23" r="3.67"/><circle cx="50.33" cy="23" r="3.67"/></g>' +
    '<path d="M8 12h48" stroke="var(--azul-noite)" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="23" cy="37" r="4.5" fill="var(--verde-folha)"/><circle cx="32" cy="36" r="5" fill="var(--laranja)"/><circle cx="41" cy="37" r="4.5" fill="var(--vermelho-queimado)"/>' +
    '<rect x="15" y="39" width="34" height="14" rx="1" fill="var(--madeira)" stroke="var(--madeira-escura)" stroke-width="2"/>' +
    '<path d="M15 44h34M15 48.5h34" stroke="var(--madeira-escura)" stroke-width="1.5"/>' +
    '</svg>';

  /* ---------- Navegação "Nesta página" ---------- */
  function montarSubnav() {
    var alvo = document.getElementById("nesta-pagina");
    var item = MENU.filter(function (m) { return m.pagina === paginaAtual; })[0];
    if (!alvo || !item) return;
    var ul = el("ul");
    item.secoes.forEach(function (s) { ul.appendChild(el("li", null, [el("a", { href: "#" + s[0], text: s[1] })])); });
    alvo.appendChild(el("span", { class: "nesta-pagina-rotulo", text: "Nesta página:" }));
    alvo.appendChild(ul);
  }

  /* ---------- Rodapé ---------- */
  function montarRodape() {
    var alvo = document.getElementById("rodape");
    if (!alvo) return;
    var s = C.site;
    var equipe = el("ul", { class: "rodape-equipe" });
    (C.equipe || []).forEach(function (p) { equipe.appendChild(el("li", { html: textoComMarcadores(p.nome) })); });

    var links = el("ul", { class: "rodape-links" });
    MENU.forEach(function (m) { links.appendChild(el("li", null, [el("a", { href: m.href, text: m.rotulo })])); });

    alvo.appendChild(el("div", { class: "rodape-interno" }, [
      el("div", { class: "rodape-col" }, [
        el("p", { class: "rodape-nome", text: s.nome }),
        el("p", { text: s.subtitulo }),
        el("p", { html: "Disciplina: " + textoComMarcadores(s.disciplina) + " — " + textoComMarcadores(s.semestre) }),
        el("p", { html: textoComMarcadores(s.instituicao) }),
        el("p", { html: "Curso/turma: " + textoComMarcadores(s.curso) }),
        el("p", { html: "Orientação: " + textoComMarcadores(s.professora) })
      ]),
      el("div", { class: "rodape-col" }, [ el("h2", { class: "rodape-titulo", text: "Equipe" }), equipe ]),
      el("div", { class: "rodape-col" }, [
        el("h2", { class: "rodape-titulo", text: "Navegação" }), links,
        el("p", null, [el("a", { href: "quem-somos.html#referencias", class: "rodape-lgpd", text: "Referências" })]),
        el("p", null, [el("a", { href: "lgpd.html", class: "rodape-lgpd", text: "Política de privacidade (LGPD)" })])
      ])
    ]));
    alvo.appendChild(el("p", { class: "rodape-aviso", html: textoComMarcadores(s.avisoRodape || "") }));
  }

  /* ---------- Preenchimento genérico: data-texto / data-foto / data-lista ---------- */
  function preencherGenerico() {
    document.querySelectorAll("[data-texto]").forEach(function (alvo) {
      preencherTextos(alvo, pegar(alvo.getAttribute("data-texto")));
    });
    document.querySelectorAll("[data-foto]").forEach(function (alvo) {
      var foto = pegar(alvo.getAttribute("data-foto"));
      if (foto) alvo.appendChild(figura(foto, { eager: alvo.hasAttribute("data-eager") }));
    });
    document.querySelectorAll("[data-lista]").forEach(function (alvo) {
      var itens = pegar(alvo.getAttribute("data-lista")) || [];
      itens.forEach(function (t) {
        if (t && typeof t === "object") { // item com título: { titulo, texto }
          alvo.appendChild(el("li", { class: "item-com-titulo", html:
            '<strong class="item-titulo">' + textoComMarcadores(t.titulo) + "</strong> " + textoComMarcadores(t.texto) }));
          return;
        }
        alvo.appendChild(el("li", { html: textoComMarcadores(t), class: ehMarcador(t) ? "marcador-item" : "" }));
      });
    });
  }

  /* ---------- Página Início ---------- */
  function montarHero() {
    var alvo = document.getElementById("hero-foto");
    if (!alvo) return;
    var foto = C.inicio.hero.foto;
    alvo.appendChild(imagem(foto, { classe: "hero-imagem", eager: true }));
    var cred = document.getElementById("hero-credito");
    if (cred) cred.innerHTML = creditoTexto(foto);
  }

  function montarCards() {
    var alvo = document.getElementById("cards");
    if (!alvo) return;
    var textos = C.inicio.cards || {};
    MENU.forEach(function (m, i) {
      if (m.pagina === "inicio") return;
      alvo.appendChild(el("li", { class: "card card-" + (i % 4) }, [
        el("span", { class: "card-padrao", "aria-hidden": "true" }),
        el("h3", null, [el("a", { href: m.href, class: "card-link", text: m.rotulo })]),
        el("p", { html: textoComMarcadores(textos[m.pagina] || "") }),
        el("span", { class: "card-seta", "aria-hidden": "true", text: "Leia mais →" })
      ]));
    });
  }

  /* ---------- Página Quem somos ---------- */
  function iniciais(nome) {
    if (ehMarcador(nome)) return "?";
    return String(nome).split(/\s+/).filter(function (p) { return p.length > 2 || /^[A-ZÀ-Ú]/.test(p); })
      .map(function (p) { return p[0]; }).filter(function (_, i, a) { return i === 0 || i === a.length - 1; })
      .join("").toUpperCase();
  }

  function montarEquipe() {
    var alvo = document.getElementById("lista-equipe");
    if (!alvo) return;
    (C.equipe || []).forEach(function (p) {
      var avatar = el("div", { class: "avatar" });
      var ini = el("span", { class: "avatar-iniciais", "aria-hidden": "true", text: iniciais(p.nome) });
      avatar.appendChild(ini);
      var credito = null;
      if (p.foto && p.foto.arquivo && fotoAutorizada(p.foto)) {
        credito = el("p", { class: "integrante-credito", hidden: "", html: "Foto: " + textoComMarcadores(p.foto.credito || "") });
        var img = new Image();
        img.alt = p.foto.alt || "";
        img.loading = "lazy";
        img.onload = function () { avatar.classList.add("com-foto"); if (p.foto.credito) credito.hidden = false; };
        img.onerror = function () { img.remove(); };
        avatar.appendChild(img);
        img.src = p.foto.arquivo;
      }
      alvo.appendChild(el("li", { class: "integrante" }, [
        avatar,
        credito,
        el("h3", { class: "integrante-nome", html: textoComMarcadores(p.nome) }),
        el("p", { class: "integrante-funcao", html: textoComMarcadores(p.funcao) })
      ]));
    });
  }

  /* ---------- Referências (ABNT, ordem alfabética) ---------- */
  function chaveOrdem(texto) {
    // ignora acentos e maiúsculas/minúsculas ao ordenar
    return String(texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function montarReferencias() {
    var alvo = document.getElementById("lista-referencias");
    if (!alvo) return;
    var lista = (C.referencias || []).slice().sort(function (a, b) {
      return chaveOrdem(a.texto).localeCompare(chaveOrdem(b.texto), "pt-BR");
    });
    lista.forEach(function (ref) {
      var li = el("li", { class: ehMarcador(ref.texto) ? "marcador-item" : "" });
      var texto = String(ref.texto || "");
      if (ref.url) {
        // ABNT: "Disponível em: <link>." vem antes de "Acesso em:"
        var link = el("a", { href: ref.url, target: "_blank", rel: "noopener noreferrer" }, [
          ref.url, el("span", { class: "sr-only", text: " (abre em nova aba)" }) ]);
        var pos = texto.search(/\s*Acesso em:/);
        var antes = pos > -1 ? texto.slice(0, pos) : texto;
        var depois = pos > -1 ? texto.slice(pos) : "";
        li.innerHTML = textoComMarcadores(antes) + " Disponível em: ";
        li.appendChild(link);
        li.appendChild(document.createTextNode("." + depois));
      } else {
        li.innerHTML = textoComMarcadores(texto);
      }
      alvo.appendChild(li);
    });
  }

  /* ---------- Cards com foto: mercados e setores (A Feira) e data-cards ---------- */
  function preencherCards(alvo, lista) {
    (lista || []).forEach(function (s, i) {
      alvo.appendChild(el("li", { class: "setor setor-" + (i % 4) }, [
        figura(s.foto),
        el("h3", { class: "setor-nome" }, [el("span", { class: "etiqueta", html: textoComMarcadores(s.nome) })]),
        s.texto ? el("p", { html: textoComMarcadores(s.texto), class: ehMarcador(s.texto) ? "marcador" : "" }) : null
      ]));
    });
  }

  function montarSetores() {
    var alvo = document.getElementById("lista-setores");
    if (alvo) preencherCards(alvo, (C.feira.setores || {}).lista);
    document.querySelectorAll("[data-cards]").forEach(function (a) {
      preencherCards(a, pegar(a.getAttribute("data-cards")));
    });
  }

  /* ---------- Página Gente da feira: perfis de feirantes ---------- */
  var ICONE_PESSOA =
    '<svg class="icone-pessoa" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<circle cx="24" cy="17" r="8" fill="currentColor"/>' +
    '<path d="M8 42c1-9 8-14 16-14s15 5 16 14z" fill="currentColor"/></svg>';

  function montarPerfis() {
    var alvo = document.getElementById("lista-perfis");
    if (!alvo) return;
    (C.genteDaFeira.perfis || []).forEach(function (p) {
      // LGPD: sem autorização (autorizado: false) não mostra foto nem nome.
      var autorizado = p.autorizado === true;
      var art = el("article", { class: "perfil" + (autorizado ? "" : " perfil-anonimo") });
      if (autorizado) {
        art.appendChild(figura(p.foto));
      } else {
        art.appendChild(el("div", { class: "perfil-oculto", role: "img",
          "aria-label": "Foto não divulgada: o feirante ainda não autorizou o uso de imagem" }, [
          el("span", { html: ICONE_PESSOA }),
          el("span", { class: "perfil-oculto-texto", text: "Foto não divulgada" }) ]));
      }
      var dados = el("dl", { class: "perfil-dados" });
      if (p.tempoNaFeira) {
        dados.appendChild(el("dt", { text: "Na feira há" }));
        dados.appendChild(el("dd", { html: textoComMarcadores(p.tempoNaFeira) }));
      }
      if (p.banca) {
        dados.appendChild(el("dt", { text: "Banca" }));
        dados.appendChild(el("dd", { html: textoComMarcadores(p.banca) }));
      }
      var corpo = el("div", { class: "perfil-corpo" }, [
        el("h3", { class: "perfil-nome", html: autorizado ? textoComMarcadores(p.nome) : "Feirante" }),
        dados,
        el("blockquote", null, [el("p", { html: textoComMarcadores(p.relato) })])
      ]);
      if (!autorizado) {
        corpo.appendChild(el("p", { class: "aviso-autorizacao",
          text: "Aguardando autorização de uso de imagem e voz — o nome e a foto só aparecem depois que a autorização for assinada." }));
      }
      art.appendChild(corpo);
      alvo.appendChild(art);
    });
  }

  /* ---------- Página Onde encontrar: dias e horários ---------- */
  function montarHorarios() {
    var alvo = document.getElementById("tabela-horarios");
    if (!alvo) return;
    var corpo = alvo.querySelector("tbody");
    (C.visitante.diasHorarios || []).forEach(function (h) {
      corpo.appendChild(el("tr", null, [
        el("th", { scope: "row", html: textoComMarcadores(h.dia) }),
        el("td", { html: textoComMarcadores(h.horario) }),
        el("td", { html: textoComMarcadores(h.observacao || "—") })
      ]));
    });
  }

  /* ---------- Galeria + lightbox ---------- */
  function montarGaleria() {
    var alvo = document.getElementById("lista-galeria");
    if (!alvo) return;
    var fotos = C.genteDaFeira.galeria || [];
    var faltando = {};

    fotos.forEach(function (f, i) {
      var botao = el("button", { type: "button", class: "galeria-botao",
        "aria-label": "Ampliar foto " + (i + 1) + " de " + fotos.length + ": " + (ehMarcador(f.alt) ? semColchetes(f.descricao) : f.alt) });
      botao.appendChild(imagem(f, { aoFalhar: function () { faltando[i] = true; } }));
      botao.addEventListener("click", function () { abrir(i, botao); });
      alvo.appendChild(el("li", { class: "galeria-item" }, [botao]));
    });

    // Estrutura do lightbox
    var lb = el("div", { class: "lightbox", role: "dialog", "aria-modal": "true", "aria-labelledby": "lightbox-legenda", hidden: "" });
    var palco = el("div", { class: "lightbox-palco" });
    var legenda = el("p", { class: "lightbox-legenda", id: "lightbox-legenda" });
    var contador = el("p", { class: "lightbox-contador", "aria-live": "polite" });
    var bFechar = el("button", { type: "button", class: "lightbox-fechar", "aria-label": "Fechar galeria", html: "&times;" });
    var bAnt = el("button", { type: "button", class: "lightbox-nav lightbox-anterior", "aria-label": "Foto anterior", html: "&#8249;" });
    var bProx = el("button", { type: "button", class: "lightbox-nav lightbox-proxima", "aria-label": "Próxima foto", html: "&#8250;" });
    lb.appendChild(el("div", { class: "lightbox-conteudo" }, [bFechar, palco, el("div", { class: "lightbox-rodape" }, [legenda, contador]), bAnt, bProx]));
    document.body.appendChild(lb);

    var indice = 0, focoAnterior = null;

    function mostrar(i) {
      indice = (i + fotos.length) % fotos.length;
      var f = fotos[indice];
      palco.innerHTML = "";
      palco.appendChild(imagem(f, { eager: true, semCarregar: !!faltando[indice] }));
      legenda.innerHTML = creditoTexto(f) || escapar(semColchetes(f.descricao));
      contador.textContent = "Foto " + (indice + 1) + " de " + fotos.length;
    }
    function abrir(i, origem) {
      focoAnterior = origem || document.activeElement;
      mostrar(i);
      lb.hidden = false;
      document.body.classList.add("sem-rolagem");
      bFechar.focus();
    }
    function fechar() {
      lb.hidden = true;
      document.body.classList.remove("sem-rolagem");
      if (focoAnterior) focoAnterior.focus();
    }
    bFechar.addEventListener("click", fechar);
    bAnt.addEventListener("click", function () { mostrar(indice - 1); });
    bProx.addEventListener("click", function () { mostrar(indice + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.stopPropagation(); fechar(); }
      else if (e.key === "ArrowLeft") mostrar(indice - 1);
      else if (e.key === "ArrowRight") mostrar(indice + 1);
      else if (e.key === "Tab") { // mantém o foco dentro do lightbox
        var foco = [bFechar, bAnt, bProx];
        var pos = foco.indexOf(document.activeElement);
        e.preventDefault();
        foco[(pos + (e.shiftKey ? -1 : 1) + foco.length) % foco.length].focus();
      }
    });
    // Para testes automáticos
    window.__galeria = { abrir: abrir, fechar: fechar, lightbox: lb };
  }

  /* ---------- Página Visitante: mapa ---------- */
  function montarMapa() {
    var alvo = document.getElementById("mapa-caixa");
    if (!alvo) return;
    // Enquanto a equipe não preencher buscaMapa, o mapa mostra a cidade.
    var busca = C.visitante.buscaMapa && !ehMarcador(C.visitante.buscaMapa) ? C.visitante.buscaMapa : "Lagarto - SE";
    var url = "https://www.google.com/maps?q=" + encodeURIComponent(busca) + "&output=embed";
    var linkExterno = document.getElementById("mapa-link");
    if (linkExterno) linkExterno.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(busca);

    function carregar() {
      alvo.innerHTML = "";
      alvo.appendChild(el("iframe", { src: url, title: "Mapa do Google: " + busca, loading: "lazy",
        referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: "" }));
    }
    if (lerEscolhaCookies() === "aceito") { carregar(); return; }
    var botao = el("button", { type: "button", class: "botao", text: "Mostrar mapa do Google" });
    botao.addEventListener("click", carregar);
    alvo.appendChild(el("div", { class: "mapa-aviso" }, [
      el("p", { text: "O mapa é carregado pelo Google, que pode usar cookies. Como você ainda não aceitou os cookies, ele só aparece se você clicar no botão." }),
      botao ]));
    document.addEventListener("cookies:aceito", carregar, { once: true });
  }

  /* ---------- Fale com a equipe: projeto, autoria e e-mail ---------- */
  function linkEmail() {
    var e = C.site.emailContato;
    return '<a href="mailto:' + escapar(e) + '">' + escapar(e) + "</a>";
  }

  function montarContatoProjeto() {
    var alvo = document.getElementById("contato-projeto");
    if (!alvo) return;
    var s = C.site, autores = (C.equipe || []).map(function (p) { return p.nome; }).join(", ");
    alvo.innerHTML =
      "<p>Este site é um projeto acadêmico da disciplina de " + escapar(s.disciplina) +
      ", do curso de " + escapar(s.curso) + ", do " + escapar(s.instituicao) +
      " (" + escapar(s.semestre) + "), com orientação da professora " + textoComMarcadores(s.professora) + ".</p>" +
      "<p><strong>Autoria:</strong> " + escapar(autores) + ".</p>" +
      "<p><strong>E-mail para contato:</strong> " + linkEmail() + "</p>";
  }

  /* ---------- Formulário de contato (não envia por padrão) ---------- */
  function montarFormulario() {
    var form = document.getElementById("form-contato");
    if (!form) return;
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      /*
        COMO LIGAR O FORMULÁRIO A UM SERVIÇO (ex.: Formspree):
        1. Crie uma conta gratuita em https://formspree.io e crie um formulário.
        2. Copie o endereço que ele gerar (ex.: https://formspree.io/f/abcdwxyz).
        3. No arquivo visitante.html, no <form id="form-contato">, coloque:
             action="https://formspree.io/f/abcdwxyz" method="POST"
        4. Aqui embaixo, troque ENVIO_ATIVO para true.
        5. Atualize a página da LGPD (conteudo.js > lgpd > "dados") dizendo
           que as mensagens passam pelo Formspree.
      */
      var ENVIO_ATIVO = false;

      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
        return;
      }
      if (!ENVIO_ATIVO) {
        e.preventDefault();
        status.innerHTML = "Formulário de demonstração: nenhuma mensagem foi enviada e nenhum dado foi guardado. Para falar com a equipe, envie um e-mail para " + linkEmail() + ".";
        status.className = "form-status visivel";
        form.reset();
      }
    });
  }

  /* ---------- LGPD: seções ---------- */
  function montarLgpd() {
    var alvo = document.getElementById("lgpd-secoes");
    if (!alvo) return;
    C.lgpd.secoes.forEach(function (s) {
      var sec = el("section", { id: s.id, class: "secao-lgpd", "aria-labelledby": "titulo-" + s.id }, [
        el("h2", { id: "titulo-" + s.id, text: s.titulo }) ]);
      s.texto.forEach(function (t) { sec.appendChild(paragrafo(t)); });
      if (s.id === "cookies") {
        var b = el("button", { type: "button", class: "botao botao-secundario", text: "Alterar minha escolha de cookies" });
        b.addEventListener("click", function () { apagarEscolhaCookies(); mostrarBanner(true); });
        var st = el("p", { class: "cookies-estado", id: "cookies-estado" });
        sec.appendChild(st);
        sec.appendChild(b);
      }
      if (s.id === "contato-lgpd") {
        sec.appendChild(el("p", { html: "E-mail da equipe: <strong>" + textoComMarcadores(C.site.emailContato) + "</strong>" }));
      }
      alvo.appendChild(sec);
    });
    atualizarEstadoCookies();
  }

  function atualizarEstadoCookies() {
    var st = document.getElementById("cookies-estado");
    if (!st) return;
    var v = lerEscolhaCookies();
    st.textContent = "Sua escolha atual: " + (v === "aceito" ? "cookies aceitos." : v === "recusado" ? "cookies recusados." : "nenhuma escolha feita ainda.");
  }

  /* ---------- Banner de cookies ---------- */
  function lerEscolhaCookies() {
    try { return window.localStorage.getItem(CHAVE_COOKIES); } catch (e) { return null; }
  }
  function salvarEscolhaCookies(v) {
    try { window.localStorage.setItem(CHAVE_COOKIES, v); } catch (e) { /* navegador bloqueou: segue sem salvar */ }
  }
  function apagarEscolhaCookies() {
    try { window.localStorage.removeItem(CHAVE_COOKIES); } catch (e) { /* ignora */ }
  }

  function mostrarBanner(forcar) {
    if (!forcar && lerEscolhaCookies()) return;
    var antigo = document.getElementById("banner-cookies");
    if (antigo) antigo.remove();
    var bAceitar = el("button", { type: "button", class: "botao", text: "Aceitar" });
    var bRecusar = el("button", { type: "button", class: "botao botao-secundario", text: "Recusar" });
    var banner = el("section", { class: "banner-cookies", id: "banner-cookies", "aria-labelledby": "banner-cookies-titulo" }, [
      el("div", { class: "banner-cookies-texto" }, [
        el("h2", { id: "banner-cookies-titulo", text: "Privacidade e cookies" }),
        el("p", null, [
          "Este site não usa cookies de rastreamento próprios, mas o mapa do Google e as fontes podem usar. Você escolhe. ",
          el("a", { href: "lgpd.html#cookies", text: "Saiba mais na página da LGPD" }), "." ])
      ]),
      el("div", { class: "banner-cookies-botoes" }, [bRecusar, bAceitar])
    ]);
    function escolher(v) {
      salvarEscolhaCookies(v);
      banner.remove();
      atualizarEstadoCookies();
      if (v === "aceito") document.dispatchEvent(new CustomEvent("cookies:aceito"));
    }
    bAceitar.addEventListener("click", function () { escolher("aceito"); });
    bRecusar.addEventListener("click", function () { escolher("recusado"); });
    document.body.appendChild(banner);
    if (forcar) bAceitar.focus();
  }

  /* ---------- Botão voltar ao topo ---------- */
  function montarVoltarTopo() {
    var b = el("button", { type: "button", class: "voltar-topo", "aria-label": "Voltar ao topo da página",
      html: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
    b.addEventListener("click", function () {
      var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
      var pular = document.getElementById("conteudo");
      if (pular) pular.focus({ preventScroll: true });
    });
    document.body.appendChild(b);
    function verificar() { b.classList.toggle("visivel", window.scrollY > 500); }
    window.addEventListener("scroll", verificar, { passive: true });
    verificar();
  }

  /* ---------- Contador de marcadores (ajuda a equipe a revisar) ---------- */
  function avisarMarcadores() {
    var n = document.querySelectorAll(".marcador, .marcador-inline, .pendente, .foto-placeholder").length;
    if (n && window.console) console.info("[Feira do Jenipapo] Ainda há " + n + " marcadores/placeholders para a equipe preencher nesta página.");
  }

  /* ---------- Início ---------- */
  function iniciar() {
    if (!C) {
      document.body.insertAdjacentHTML("afterbegin",
        '<p class="erro-conteudo" role="alert">Não foi possível ler o arquivo conteudo/conteudo.js. ' +
        "Confira se não falta uma vírgula ou aspas no arquivo.</p>");
      return;
    }
    montarCabecalho();
    montarSubnav();
    preencherGenerico();
    montarHero();
    montarCards();
    montarEquipe();
    montarReferencias();
    montarSetores();
    montarPerfis();
    montarHorarios();
    montarGaleria();
    montarMapa();
    montarContatoProjeto();
    montarFormulario();
    montarLgpd();
    montarRodape();
    montarVoltarTopo();
    mostrarBanner(false);
    avisarMarcadores();

    // Se a página abriu com #ancora, rola até ela depois de montar o conteúdo
    if (location.hash) {
      var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (alvo) alvo.scrollIntoView();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
