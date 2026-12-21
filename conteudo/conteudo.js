/* =====================================================================
   CONTEÚDO DO SITE — ESTE É O ÚNICO ARQUIVO QUE A EQUIPE PRECISA EDITAR
   =====================================================================

   Como funciona:
   - Cada página do site lê os textos e as fotos daqui.
   - Troque tudo o que estiver entre [TEXTO DA EQUIPE: ...] pelo texto
     escrito por vocês. Apague os colchetes e a instrução.
     O mesmo vale para [REFERÊNCIA DA EQUIPE: ...] e [REVISAR PELA EQUIPE].
   - Onde houver uma lista de parágrafos (texto: [ "...", "..." ]),
     cada item entre aspas vira um parágrafo no site.
   - Fotos: cada foto tem os campos
       arquivo    → nome do arquivo dentro da pasta /img/ (EXATAMENTE igual)
       alt        → descrição da foto para leitores de tela
       legenda    → frase curta mostrada abaixo da foto
       credito    → quem tirou a foto (aparece como "Foto: <credito>")
       autorizada → true ou false (sem aspas)
     A foto SÓ aparece quando autorizada: true. Com false (ou se o
     arquivo não existir), o site mostra um quadro "Foto da equipe: ..."
     no lugar. Só mude para true quando a foto for da equipe e todas as
     pessoas que aparecem nela tiverem assinado a autorização de imagem.
     O campo "descricao" é só a instrução que aparece no quadro.
   - Cuidado com as aspas e vírgulas: cada texto começa e termina com
     aspas duplas ("), e os itens são separados por vírgula.
     Se precisar usar aspas dentro do texto, use “aspas curvas” ou \".
   - NÃO mude os nomes à esquerda dos dois-pontos (ex.: titulo:, texto:).

   Dica: depois de salvar, atualize a página no navegador (F5).
   Se a página ficar em branco, provavelmente falta uma vírgula ou aspas.
   ===================================================================== */

var CONTEUDO = {

  /* ------------------------------------------------------------------
     DADOS GERAIS (aparecem no rodapé e no topo de todas as páginas)
     ------------------------------------------------------------------ */
  site: {
    nome: "Feira de Lagarto",
    subtitulo: "a Sergipanidade no nosso dia a dia",
    disciplina: "Gerência de Projetos",
    instituicao: "IFS — Instituto Federal de Sergipe",
    curso: "[TEXTO DA EQUIPE: nome do curso e turma]",
    professora: "[TEXTO DA EQUIPE: nome completo da professora orientadora]",
    semestre: "2026.2",
    emailContato: "[TEXTO DA EQUIPE: e-mail de contato da equipe]",
    // Aviso no fim do rodapé de todas as páginas
    avisoRodape: "Textos e fotografias produzidos pela equipe. Fotos e nomes de pessoas só são publicados com autorização de uso de imagem e voz."
  },

  /* ------------------------------------------------------------------
     EQUIPE (página Quem somos + rodapé)
     - "foto" é opcional. Enquanto não houver foto (ou autorizada: false),
       o site mostra as iniciais do nome no lugar.
     ------------------------------------------------------------------ */
  equipe: [
    {
      nome: "Pedro Henrique dos Santos Lino",
      funcao: "Estudante do Instituto Federal de Sergipe e responsável pelo projeto: planejamento, pesquisa, organização dos conteúdos e publicação do site.",
      foto: { arquivo: "img/equipe-01.jpg", alt: "Foto de Pedro Henrique dos Santos Lino", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    }
  ],

  /* ==================================================================
     PÁGINA: INÍCIO (index.html)
     ================================================================== */
  inicio: {
    hero: {
      titulo: "Feira de Lagarto",
      subtitulo: "a Sergipanidade no nosso dia a dia",
      chamada: "[TEXTO DA EQUIPE: frase de chamada convidando o visitante a conhecer a feira de Lagarto. Sugestão: 1 a 2 frases]",
      foto: {
        arquivo: "img/home-hero.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: vista geral da feira de Lagarto, com bancas, toldos e movimento, de preferência na horizontal]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    resumo: {
      texto: [
        "[TEXTO DA EQUIPE: apresentação do projeto — o que é, o que o visitante vai encontrar no site e por que a feira foi escolhida. Sugestão: 2 parágrafos]"
      ],
      foto: {
        arquivo: "img/home-resumo.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: detalhe de uma banca da feira (produtos arrumados, etiquetas de preço, balança)]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    // Frase curta que aparece em cada card de navegação (opcional trocar)
    cards: {
      "quem-somos": "A equipe, a origem do projeto e as referências.",
      "feira": "História, dias de feira, mercados e setores, e a feira como identidade lagartense.",
      "sabores": "Comidas típicas, produtos da roça, derivados da mandioca e frutas da região.",
      "gente-da-feira": "Perfis de feirantes e a galeria de fotos.",
      "visitante": "Dias e horários, como chegar, mapa e dicas para a visita.",
      "lgpd": "Como tratamos dados pessoais e o uso de imagem e voz."
    }
  },

  /* ==================================================================
     PÁGINA: QUEM SOMOS (quem-somos.html)
     ================================================================== */
  quemSomos: {
    introducao: "[TEXTO DA EQUIPE: apresentação curta da equipe e do objetivo do projeto. Sugestão: 1 a 2 frases]",
    origem: {
      sergipanidade: [
        "A Sergipanidade representa o conjunto de costumes, tradições, manifestações culturais e características que formam a identidade do povo sergipano. Está presente na música, na culinária, nas festas populares, no modo de falar e nas atividades tradicionais que passam de geração em geração.",
        "[TEXTO DA EQUIPE: como a Sergipanidade aparece em Lagarto. Sugestão: 1 parágrafo]"
      ],
      porQueFeira: [
        "[TEXTO DA EQUIPE: por que a feira de Lagarto é Sergipanidade no cotidiano e por que a equipe escolheu esse tema. Sugestão: 2 parágrafos]"
      ],
      foto: {
        arquivo: "img/origem-projeto.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: a equipe na feira durante a pesquisa ou uma cena do cotidiano da feira]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    }
  },

  /* ------------------------------------------------------------------
     REFERÊNCIAS (página Quem somos, seção #referencias)
     - Uma referência por item: { texto: "...", url: "..." }
     - "url" é opcional. Quando existe, o site acrescenta
       "Disponível em: <link>." no lugar certo da ABNT
       (antes do "Acesso em:", se houver).
     - O site coloca a lista em ordem alfabética sozinho:
       pode adicionar novas referências em qualquer posição.
     ------------------------------------------------------------------ */
  referencias: [
    {
      texto: "BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018.",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    },
    {
      texto: "CASTELLS, M. O poder da identidade: a era da informação. v. 2. Trad. Klauss B. Gerhardt. 11. ed. Rio de Janeiro: Paz & Terra, 2025."
    },
    {
      texto: "MEMÓRIA, história e identidade: as construções da lagartinidade ontem e hoje. Lagarto: Instituto Federal de Sergipe, [s.d.]. Acesso em: 14 dez. 2026.",
      url: "https://repositorio.ifs.edu.br/biblioteca/bitstream/123456789/784/1/Memoria%20historia%20e%20identidade%20as%20construcoes%20da%20lagartinidade%20ontem%20e%20hoje.pdf"
    },
    {
      texto: "PROJECT MANAGEMENT INSTITUTE. Guia do Conhecimento em Gerenciamento de Projetos (Guia PMBOK). 6. ed. Newtown Square, PA: PMI, 2017."
    },
    {
      texto: "SANTOS, Vanessa Modesto dos. Cores, cheiros, sons, saberes e fazeres: feira de Lagarto/SE. São Cristóvão: Universidade Federal de Sergipe, 2018.",
      url: "https://ri.ufs.br/bitstream/riufs/8647/2/VANESSA_MODESTO_SANTOS.pdf"
    },
    {
      texto: "SERGIPE. Lei nº 8.601, de 8 de novembro de 2019. Institui o dia 24 de outubro como \"Dia da Sergipanidade\". Aracaju, 2019."
    },
    {
      texto: "SIQUEIRA, Rosana Rocha. Processos de gentrification na região da feira livre de Lagarto/SE: contextos de pandemia do Covid 19. IFS Campus Lagarto.",
      url: "https://ri.ufs.br/bitstream/riufs/16961/2/GentrificationFeiraLagartoCovid19.pdf"
    },
    {
      texto: "[REFERÊNCIA DA EQUIPE: preencher título do vídeo, canal e data no formato ABNT]",
      url: "https://www.youtube.com/watch?v=XKUEQAGR1ng"
    },
    {
      texto: "[REFERÊNCIA DA EQUIPE: preencher título do vídeo, canal e data no formato ABNT]",
      url: "https://www.youtube.com/watch?v=iqHW5elBaKs"
    }
  ],

  /* ==================================================================
     PÁGINA: A FEIRA (feira.html)
     ================================================================== */
  feira: {
    introducao: "[TEXTO DA EQUIPE: introdução da página sobre a feira de Lagarto. Sugestão: 1 a 2 frases]",
    historia: {
      texto: [
        "[TEXTO DA EQUIPE: história da feira de Lagarto — origem, onde começou, como cresceu e mudou ao longo do tempo. Sugestão: 3 a 4 parágrafos]"
      ],
      foto: {
        arquivo: "img/feira-historia.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: prédio de um dos mercados da feira ou rua tradicional da feira]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    dias: {
      texto: [
        "[TEXTO DA EQUIPE: como são os dias de feira — quando acontece, como a cidade se movimenta, a montagem das bancas, quem vem da zona rural e de outras cidades. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/feira-dias.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: movimento de um dia de feira, de preferência cedo, na montagem das bancas]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    setores: {
      texto: [
        "[TEXTO DA EQUIPE: como a feira está organizada em mercados e setores. Sugestão: 1 parágrafo]"
      ],
      // Um card por mercado/setor. Confira os nomes com a pesquisa da equipe:
      // pode mudar o "nome", apagar um bloco { ... } ou copiar um para criar outro.
      lista: [
        {
          nome: "Mercado das Verduras",
          texto: "[TEXTO DA EQUIPE: o que se encontra no Mercado das Verduras. Sugestão: 2 a 3 frases]",
          foto: { arquivo: "img/feira-mercado-verduras.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: bancas do Mercado das Verduras]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
        },
        {
          nome: "Mercado da Banana",
          texto: "[TEXTO DA EQUIPE: o que se encontra no Mercado da Banana. Sugestão: 2 a 3 frases]",
          foto: { arquivo: "img/feira-mercado-banana.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: cachos de banana nas bancas do Mercado da Banana]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
        },
        {
          nome: "Carnes",
          texto: "[TEXTO DA EQUIPE: o setor de carnes. Sugestão: 2 a 3 frases]",
          foto: { arquivo: "img/feira-carnes.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: balcões do setor de carnes]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
        },
        {
          nome: "Roupas",
          texto: "[TEXTO DA EQUIPE: o setor de roupas, calçados e tecidos. Sugestão: 2 a 3 frases]",
          foto: { arquivo: "img/feira-roupas.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: bancas de roupas e calçados]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
        },
        {
          nome: "Utensílios",
          texto: "[TEXTO DA EQUIPE: o setor de utensílios (panelas, peças de barro, cestos, ferramentas). Sugestão: 2 a 3 frases]",
          foto: { arquivo: "img/feira-utensilios.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: bancas de utensílios domésticos e artesanato]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
        }
      ]
    },
    identidade: {
      texto: [
        "[TEXTO DA EQUIPE: por que a feira faz parte da identidade lagartense — encontros, modo de falar, negociação, tradição passada entre gerações, relação com a zona rural. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/feira-identidade.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: cena de conversa ou negociação entre feirante e freguês (com autorização das pessoas)]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    }
  },

  /* ==================================================================
     PÁGINA: SABORES DA FEIRA (sabores.html)
     ================================================================== */
  sabores: {
    introducao: "[TEXTO DA EQUIPE: introdução da página sobre os sabores da feira. Sugestão: 1 a 2 frases]",
    comidas: {
      texto: [
        "[TEXTO DA EQUIPE: comidas típicas vendidas ou preparadas na feira. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/sabores-comidas.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: prato ou lanche típico vendido na feira]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    roca: {
      texto: [
        "[TEXTO DA EQUIPE: produtos da roça — o que chega da zona rural (feijão, milho, queijo, ovos, galinha de capoeira etc.). Sugestão: 2 parágrafos]"
      ],
      foto: {
        arquivo: "img/sabores-roca.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: produtos da roça arrumados na banca]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    mandioca: {
      texto: [
        "[TEXTO DA EQUIPE: farinha, beiju e outros derivados da mandioca — de onde vêm, como são feitos e vendidos. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/sabores-farinha.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: sacos ou caixotes de farinha e beijus na banca]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    frutas: {
      texto: [
        "[TEXTO DA EQUIPE: frutas da região encontradas na feira e as épocas de cada uma. Sugestão: 2 parágrafos]"
      ],
      foto: {
        arquivo: "img/sabores-frutas.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: frutas da região em caixotes ou bacias]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    }
  },

  /* ==================================================================
     PÁGINA: GENTE DA FEIRA (gente-da-feira.html)
     ================================================================== */
  genteDaFeira: {
    introducao: "[TEXTO DA EQUIPE: introdução da página sobre as pessoas da feira. Sugestão: 1 a 2 frases]",
    perfisIntro: "[TEXTO DA EQUIPE: frase curta sobre as entrevistas feitas com os feirantes]",
    // Perfis de feirantes entrevistados pela equipe.
    // IMPORTANTE (LGPD): "autorizado" é a autorização de uso de imagem e voz
    // assinada pelo feirante.
    //   autorizado: false → o site NÃO mostra a foto nem o nome (aparece só "Feirante")
    //   autorizado: true  → mostra o nome; a foto aparece se também tiver autorizada: true
    // Para preencher, troque só os textos entre aspas de cada campo:
    //   nome         → nome ou apelido, como o feirante prefere ser chamado
    //   tempoNaFeira → há quanto tempo está na feira (ex.: "30 anos")
    //   banca        → o que vende e em qual setor
    //   relato       → trecho da entrevista, com as palavras do próprio feirante
    // Para mais perfis, copie um bloco { ... } inteiro (feirante-05.jpg etc.).
    perfis: [
      // ---------- FEIRANTE 1 ----------
      {
        autorizado: false,
        nome: "[TEXTO DA EQUIPE: nome ou apelido do feirante 1]",
        tempoNaFeira: "[TEXTO DA EQUIPE: há quanto tempo está na feira]",
        banca: "[TEXTO DA EQUIPE: o que vende e em qual setor]",
        relato: "[TEXTO DA EQUIPE: trecho do relato do feirante 1, com as palavras dele]",
        foto: { arquivo: "img/feirante-01.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: retrato do feirante 1 na sua banca]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
      },
      // ---------- FEIRANTE 2 ----------
      {
        autorizado: false,
        nome: "[TEXTO DA EQUIPE: nome ou apelido do feirante 2]",
        tempoNaFeira: "[TEXTO DA EQUIPE: há quanto tempo está na feira]",
        banca: "[TEXTO DA EQUIPE: o que vende e em qual setor]",
        relato: "[TEXTO DA EQUIPE: trecho do relato do feirante 2, com as palavras dele]",
        foto: { arquivo: "img/feirante-02.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: retrato do feirante 2 na sua banca]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
      },
      // ---------- FEIRANTE 3 ----------
      {
        autorizado: false,
        nome: "[TEXTO DA EQUIPE: nome ou apelido do feirante 3]",
        tempoNaFeira: "[TEXTO DA EQUIPE: há quanto tempo está na feira]",
        banca: "[TEXTO DA EQUIPE: o que vende e em qual setor]",
        relato: "[TEXTO DA EQUIPE: trecho do relato do feirante 3, com as palavras dele]",
        foto: { arquivo: "img/feirante-03.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: retrato do feirante 3 na sua banca]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
      },
      // ---------- FEIRANTE 4 ----------
      {
        autorizado: false,
        nome: "[TEXTO DA EQUIPE: nome ou apelido do feirante 4]",
        tempoNaFeira: "[TEXTO DA EQUIPE: há quanto tempo está na feira]",
        banca: "[TEXTO DA EQUIPE: o que vende e em qual setor]",
        relato: "[TEXTO DA EQUIPE: trecho do relato do feirante 4, com as palavras dele]",
        foto: { arquivo: "img/feirante-04.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: retrato do feirante 4 na sua banca]", alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]", legenda: "", credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]" }
      }
    ],
    galeriaIntro: "[TEXTO DA EQUIPE: frase curta apresentando a galeria de fotos da feira]",
    // Galeria: adicione ou remova itens à vontade (img/galeria-feira-10.jpg etc.)
    galeria: [
      { arquivo: "img/galeria-feira-01.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: vista de cima das bancas e toldos]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-02.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: verduras e temperos arrumados na banca]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-03.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: etiquetas de preço escritas à mão]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-04.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: feirante atendendo um freguês (com autorização)]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-05.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: farinha e beiju na banca]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-06.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: caixotes de frutas]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-07.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: carrinho de mão ou carroça levando mercadorias]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-08.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: utensílios, cestos ou peças de barro]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-feira-09.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: fim de feira, bancas sendo desmontadas]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "", credito: "[TEXTO DA EQUIPE: autor da foto]" }
    ]
  },

  /* ==================================================================
     PÁGINA: AJUDA AO VISITANTE / ONDE ENCONTRAR (visitante.html)
     ================================================================== */
  visitante: {
    introducao: "[TEXTO DA EQUIPE: introdução curta para quem quer visitar a feira. Sugestão: 1 a 2 frases]",
    ondeFica: {
      texto: [
        "[TEXTO DA EQUIPE: onde fica a feira na cidade e quais ruas e mercados ela ocupa. Sugestão: 1 parágrafo]"
      ],
      // Endereço mostrado na página
      endereco: "[TEXTO DA EQUIPE: endereço ou ponto de referência da feira, ex.: nome da rua ou do mercado, bairro, Lagarto-SE]",
      comoChegar: [
        "[TEXTO DA EQUIPE: como chegar à feira — de carro, ônibus ou a pé, onde estacionar. Sugestão: 1 parágrafo]"
      ],
      foto: {
        arquivo: "img/visitante-feira.jpg",
        autorizada: false,
        descricao: "[FOTO DA EQUIPE: entrada da feira ou rua de acesso, que ajude o visitante a reconhecer o lugar]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    // O que é pesquisado no mapa do Google (nome do lugar + "Lagarto - SE"
    // ou o endereço completo). Enquanto tiver o marcador, o mapa mostra só "Lagarto - SE".
    buscaMapa: "[TEXTO DA EQUIPE: nome do mercado ou endereço da feira + Lagarto - SE]",
    // Dias e horários da feira: uma linha por item da tabela.
    // Copie ou apague blocos { ... } à vontade. "observacao" pode ficar vazia ("").
    diasHorarios: [
      { dia: "[TEXTO DA EQUIPE: dia da semana]", horario: "[TEXTO DA EQUIPE: horário, ex.: das 5h às 13h]", observacao: "[TEXTO DA EQUIPE: observação, ex.: dia de maior movimento, ou deixe vazio]" },
      { dia: "[TEXTO DA EQUIPE: dia da semana]", horario: "[TEXTO DA EQUIPE: horário]", observacao: "[TEXTO DA EQUIPE: observação, ou deixe vazio]" }
    ],
    horariosObservacao: "[TEXTO DA EQUIPE: observação geral sobre horários, ex.: horários de cada mercado, feriados]",
    // Uma dica por item: { titulo: "...", texto: "..." }
    dicas: [
      { titulo: "Leve dinheiro trocado", texto: "[TEXTO DA EQUIPE: dica sobre dinheiro trocado e formas de pagamento aceitas]" },
      { titulo: "Chegue cedo", texto: "[TEXTO DA EQUIPE: dica sobre o melhor horário para chegar]" },
      { titulo: "Leve sua sacola", texto: "[TEXTO DA EQUIPE: dica sobre levar sacola, bolsa ou carrinho de feira]" },
      { titulo: "[TEXTO DA EQUIPE: título de outra dica (opcional — apague este bloco se não usar)]", texto: "[TEXTO DA EQUIPE: texto da dica]" }
    ],
    contatoIntro: "Tem alguma dúvida, sugestão ou história sobre a feira de Lagarto para compartilhar? Envie sua mensagem pelo formulário abaixo."
  },

  /* ==================================================================
     PÁGINA: LEI DE PROTEÇÃO DE DADOS (lgpd.html)
     Texto-base escrito como modelo. A equipe deve conferir e adaptar
     tudo o que estiver marcado com [REVISAR PELA EQUIPE].
     Os "id" são usados pelo menu: não mude.
     ================================================================== */
  lgpd: {
    atualizacao: "[REVISAR PELA EQUIPE: data da última atualização, ex.: 21 de dezembro de 2026]",
    introducao: "Esta página explica, de forma simples, como este site trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).",
    secoes: [
      {
        id: "privacidade",
        titulo: "Quem somos e a quem se aplica esta política",
        texto: [
          "Este site é um trabalho acadêmico, sem fins lucrativos, produzido por estudantes da disciplina de Gerência de Projetos do Instituto Federal de Sergipe (IFS). A equipe responsável pelo site é a controladora dos dados pessoais eventualmente tratados aqui.",
          "Esta política vale para todas as páginas deste site. [REVISAR PELA EQUIPE: confirme o nome da instituição, do curso e da equipe responsável.]"
        ]
      },
      {
        id: "dados",
        titulo: "Quais dados são coletados",
        texto: [
          "O site não pede cadastro e não coleta dados pessoais automaticamente para a equipe.",
          "Sua escolha sobre cookies (aceitar ou recusar) fica salva apenas no seu próprio navegador (armazenamento local), e não é enviada para a equipe.",
          "O serviço de hospedagem do site pode registrar dados técnicos de acesso, como endereço IP, data e hora, conforme a política de privacidade do próprio serviço. [REVISAR PELA EQUIPE: informe onde o site está hospedado, ex.: GitHub Pages ou Vercel.]",
          "O formulário de contato, por padrão, não envia mensagens para lugar nenhum. Se a equipe ativar o envio, serão tratados apenas os dados que você digitar (nome, e-mail e mensagem). [REVISAR PELA EQUIPE: atualize este trecho se o formulário for ligado a algum serviço.]"
        ]
      },
      {
        id: "finalidade",
        titulo: "Para que usamos os dados",
        texto: [
          "Os dados enviados pelo formulário de contato, quando ativado, serão usados somente para responder à sua mensagem e não serão compartilhados, vendidos ou usados para outros fins.",
          "Os dados de pessoas entrevistadas (nome, imagem e voz) são usados apenas para fins educativos e culturais, dentro deste projeto, com a autorização de cada pessoa.",
          "Os dados serão guardados apenas pelo tempo necessário para o trabalho acadêmico. [REVISAR PELA EQUIPE: defina por quanto tempo os dados ficam guardados e quando serão apagados.]"
        ]
      },
      {
        id: "cookies",
        titulo: "Cookies e conteúdo de terceiros",
        texto: [
          "Este site não usa cookies próprios de publicidade ou de rastreamento.",
          "A página Ajuda ao visitante pode exibir um mapa do Google Maps. O Google pode usar cookies e coletar dados de navegação quando o mapa é carregado, conforme a política de privacidade do Google. Se você recusar os cookies, o mapa só será carregado quando você clicar no botão para exibi-lo.",
          "As fontes de texto do site são carregadas do Google Fonts, o que envolve o envio do seu endereço IP ao Google. [REVISAR PELA EQUIPE: confirme se o site continua usando Google Fonts e Google Maps.]",
          "Você pode mudar sua escolha a qualquer momento pelo botão “Alterar minha escolha de cookies”, abaixo."
        ]
      },
      {
        id: "direitos",
        titulo: "Seus direitos como titular dos dados",
        texto: [
          "De acordo com o artigo 18 da LGPD, você pode pedir, a qualquer momento: a confirmação de que tratamos dados seus; o acesso aos seus dados; a correção de dados incompletos, inexatos ou desatualizados; a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desacordo com a lei; a portabilidade dos dados; a eliminação dos dados tratados com o seu consentimento; a informação sobre com quem os dados foram compartilhados; a informação sobre a possibilidade de não dar consentimento e suas consequências; e a revogação do consentimento.",
          "Para exercer esses direitos, entre em contato com a equipe pelo canal indicado abaixo. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD)."
        ]
      },
      {
        id: "imagem-voz",
        titulo: "Uso de imagem e voz",
        texto: [
          "As fotos, gravações e relatos publicados neste site foram produzidos pela equipe. Fotos em que pessoas aparecem só são publicadas com a autorização de uso de imagem e voz assinada por cada pessoa fotografada ou gravada (ou por seu responsável legal, no caso de menores de 18 anos). [REVISAR PELA EQUIPE]",
          "A autorização informa a finalidade (trabalho acadêmico e divulgação cultural neste site), é gratuita e pode ser revogada a qualquer momento. Se você aparece em alguma foto ou relato e deseja que o conteúdo seja retirado, fale com a equipe e ele será removido.",
          "Pessoas que aparecem ao fundo de fotos tiradas na feira e que não autorizaram o uso terão o rosto desfocado ou a foto não será publicada. [REVISAR PELA EQUIPE: confirme se todas as autorizações foram assinadas e onde estão guardadas.]"
        ]
      },
      {
        id: "feirantes",
        titulo: "Autorização de imagem e voz dos feirantes entrevistados",
        texto: [
          "Os feirantes entrevistados pela equipe assinam um termo de autorização de uso de imagem e voz antes da publicação do seu nome, da sua foto e do trecho do seu relato na página Gente da feira. [REVISAR PELA EQUIPE]",
          "Enquanto a autorização de um feirante não estiver assinada, o site não mostra a foto nem o nome dessa pessoa: o perfil aparece apenas como “Feirante”. [REVISAR PELA EQUIPE: decida se, nesse caso, o relato também deve ficar fora do site até a autorização.]",
          "O feirante escolhe como quer ser identificado (nome completo, primeiro nome ou apelido) e pode pedir, a qualquer momento e sem nenhum custo, que seu perfil, sua foto ou seu relato sejam corrigidos ou retirados do site, falando com qualquer integrante da equipe ou pelo e-mail indicado na seção Contato. [REVISAR PELA EQUIPE]",
          "As gravações de voz das entrevistas são usadas apenas para a equipe transcrever os relatos e não são publicadas no site. [REVISAR PELA EQUIPE: confirme se alguma gravação será publicada e, se sim, atualize este trecho.]",
          "[TEXTO DA EQUIPE: explique como o termo de autorização foi apresentado aos feirantes (papel ou formulário on-line), o que ele dizia, quantas autorizações foram colhidas e onde ficam guardadas. Sugestão: 1 a 2 parágrafos]"
        ]
      },
      {
        id: "contato-lgpd",
        titulo: "Contato",
        texto: [
          "Dúvidas, pedidos ou reclamações sobre dados pessoais podem ser enviados para o e-mail da equipe informado abaixo. [REVISAR PELA EQUIPE: indique o integrante responsável por responder aos pedidos.]"
        ]
      }
    ]
  }
};

// Permite usar este arquivo também em ferramentas que usam "module.exports".
if (typeof module !== "undefined" && module.exports) { module.exports = CONTEUDO; }
