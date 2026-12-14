/* =====================================================================
   CONTEÚDO DO SITE — ESTE É O ÚNICO ARQUIVO QUE A EQUIPE PRECISA EDITAR
   =====================================================================

   Como funciona:
   - Cada página do site lê os textos e as fotos daqui.
   - Troque tudo o que estiver entre [TEXTO DA EQUIPE: ...] pelo texto
     escrito por vocês. Apague os colchetes e a instrução.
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
    nome: "Vaquejada em Lagarto-SE",
    subtitulo: "a Sergipanidade no nosso dia a dia",
    disciplina: "Gerência de Projetos",
    instituicao: "IFS — Instituto Federal de Sergipe",
    curso: "[TEXTO DA EQUIPE: nome do curso e turma]",
    professora: "[TEXTO DA EQUIPE: nome completo da professora orientadora]",
    semestre: "2026.2",
    emailContato: "[TEXTO DA EQUIPE: e-mail de contato da equipe]"
  },

  /* ------------------------------------------------------------------
     EQUIPE (página Quem somos + rodapé)
     - "foto" é opcional. Enquanto não houver foto (ou autorizada: false),
       o site mostra as iniciais do nome no lugar.
     ------------------------------------------------------------------ */
  equipe: [
    {
      nome: "Pedro Henrique dos Santos Lino",
      funcao: "[TEXTO DA EQUIPE: função de Pedro no projeto, ex.: gerente do projeto, fotografia, textos]",
      foto: { arquivo: "img/equipe-01.jpg", alt: "Foto de Pedro Henrique dos Santos Lino", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    },
    {
      nome: "[TEXTO DA EQUIPE: nome completo do integrante 2]",
      funcao: "[TEXTO DA EQUIPE: função no projeto]",
      foto: { arquivo: "img/equipe-02.jpg", alt: "Foto do integrante 2", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    },
    {
      nome: "[TEXTO DA EQUIPE: nome completo do integrante 3]",
      funcao: "[TEXTO DA EQUIPE: função no projeto]",
      foto: { arquivo: "img/equipe-03.jpg", alt: "Foto do integrante 3", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    },
    {
      nome: "[TEXTO DA EQUIPE: nome completo do integrante 4]",
      funcao: "[TEXTO DA EQUIPE: função no projeto]",
      foto: { arquivo: "img/equipe-04.jpg", alt: "Foto do integrante 4", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    },
    {
      nome: "[TEXTO DA EQUIPE: nome completo do integrante 5 — apague este bloco { ... } se a equipe tiver 4 pessoas]",
      funcao: "[TEXTO DA EQUIPE: função no projeto]",
      foto: { arquivo: "img/equipe-05.jpg", alt: "Foto do integrante 5", legenda: "", credito: "[TEXTO DA EQUIPE: quem tirou a foto]", autorizada: false }
    }
  ],

  /* ==================================================================
     PÁGINA: INÍCIO (index.html)
     ================================================================== */
  inicio: {
    hero: {
      titulo: "Vaquejada em Lagarto-SE",
      subtitulo: "a Sergipanidade no nosso dia a dia",
      chamada: "[TEXTO DA EQUIPE: uma ou duas frases de chamada convidando o visitante a conhecer o site]",
      foto: {
        arquivo: "img/home-hero.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: foto horizontal de destaque, de preferência vaqueiros e boi na pista do parque em Lagarto, de preferência no fim da tarde]",
        alt: "[TEXTO DA EQUIPE: descreva a foto de destaque para quem usa leitor de tela]",
        legenda: "",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    resumo: {
      texto: [
        "[TEXTO DA EQUIPE: resumo do projeto — o que é o site, qual o tema e o que o visitante vai encontrar. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/home-resumo.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: a equipe reunida em um evento de vaquejada ou trabalhando no projeto]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta da foto]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    // Frase curta que aparece em cada card de navegação (opcional trocar)
    cards: {
      "quem-somos": "Conheça a equipe e a origem do projeto.",
      "vaquejada": "Origem, regras da disputa e Lagarto, Capital da Vaquejada.",
      "dia-a-dia": "Vaqueiros, famílias, música, comida e a galeria de fotos.",
      "visitante": "Onde fica, como chegar e dicas para a primeira visita.",
      "lgpd": "Como tratamos dados pessoais e uso de imagem."
    }
  },

  /* ==================================================================
     PÁGINA: QUEM SOMOS (quem-somos.html)
     ================================================================== */
  quemSomos: {
    introducao: "[TEXTO DA EQUIPE: uma frase apresentando a equipe]",
    origem: {
      sergipanidade: [
        "[TEXTO DA EQUIPE: o que é Sergipanidade, com as palavras da equipe e citando as referências usadas. Sugestão: 2 a 3 parágrafos]"
      ],
      porQueVaquejada: [
        "[TEXTO DA EQUIPE: por que a equipe escolheu a vaquejada e Lagarto como tema; qual a relação de vocês com o assunto. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/origem-projeto.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: a equipe em uma reunião de planejamento ou visita de campo]",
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
      texto: "BRASIL. Senado Federal. Projeto de Lei nº 3.324, de 2019. Confere o título de Capital Nacional da Vaquejada ao Município de Lagarto, no Estado de Sergipe. Brasília, DF, 2019.",
      url: "https://www25.senado.leg.br/web/atividade/materias/-/materia/163451"
    },
    {
      texto: "CASTELLS, M. O poder da identidade: a era da informação. v. 2. Trad. Klauss B. Gerhardt. 11. ed. Rio de Janeiro: Paz & Terra, 2025."
    },
    {
      texto: "CONHEÇA as maiores vaquejadas: esporte que movimenta R$ 800 milhões por ano. Compre Rural, 2025. Acesso em: 14 dez. 2026.",
      url: "https://www.comprerural.com/conheca-as-maiores-vaquejadas-esporte-que-movimenta-r-800-milhoes-por-ano/"
    },
    {
      texto: "LAGARTO, a nova capital da vaquejada: resgate histórico e reconhecimento desportivo. Migalhas, 14 ago. 2024. Acesso em: 14 dez. 2026.",
      url: "https://www.migalhas.com.br/depeso/413167/lagarto-a-nova-capital-da-vaquejada"
    },
    {
      texto: "MEMÓRIA, história e identidade: as construções da lagartinidade ontem e hoje. Lagarto: Instituto Federal de Sergipe, [s.d.]. Acesso em: 14 dez. 2026.",
      url: "https://repositorio.ifs.edu.br/biblioteca/bitstream/123456789/784/1/Memoria%20historia%20e%20identidade%20as%20construcoes%20da%20lagartinidade%20ontem%20e%20hoje.pdf"
    },
    {
      texto: "MENEZES, S. S. M.; ALMEIDA, M. G. Vaquejada: a pega de boi na caatinga resiste no sertão sergipano. Vivência, Natal, n. 34, p. 181-193, 2008.",
      url: "https://repositorio.bc.ufg.br/items/f22fbae0-e363-4a78-b3a6-f4d293c10443"
    },
    {
      texto: "PROJECT MANAGEMENT INSTITUTE. Guia do Conhecimento em Gerenciamento de Projetos (Guia PMBOK). 6. ed. Newtown Square, PA: PMI, 2017."
    },
    {
      texto: "RANCHO das Estrelas deixa sua marca dentro do Quarto de Milha após leilão histórico. Compre Rural, 2025. Acesso em: 14 dez. 2026.",
      url: "https://comprerural.com/rancho-das-estrelas-deixa-sua-marca-dentro-do-quarto-de-milha-apos-leilao-historico/"
    },
    {
      texto: "SAFADÃO e Henrique & Juliano negociam sociedade no maior complexo de vaquejada do mundo. Compre Rural, 2025. Acesso em: 14 dez. 2026.",
      url: "https://comprerural.com/safadao-e-henrique-juliano-negociam-sociedade-no-maior-complexo-de-vaquejada-do-mundo/"
    },
    {
      texto: "SERGIPE. Lei nº 8.601, de 8 de novembro de 2019. Institui o dia 24 de outubro como \"Dia da Sergipanidade\". Aracaju, 2019."
    }
  ],

  /* ==================================================================
     PÁGINA: A VAQUEJADA (vaquejada.html)
     ================================================================== */
  vaquejada: {
    introducao: "[TEXTO DA EQUIPE: uma ou duas frases apresentando esta página]",
    historia: {
      texto: [
        "[TEXTO DA EQUIPE: origem e história da vaquejada, do trabalho no campo até virar esporte e festa. Sugestão: 3 a 4 parágrafos, citando as fontes]"
      ],
      foto: {
        arquivo: "img/vaquejada-historia.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: objetos tradicionais do vaqueiro (gibão, chapéu de couro, sela) ou um vaqueiro mais antigo]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    disputa: {
      texto: [
        "[TEXTO DA EQUIPE: como funciona uma disputa — dupla de vaqueiros (puxador e esteireiro), faixa, pontuação, categorias. Sugestão: 2 a 3 parágrafos]"
      ],
      // Passos da disputa, um por item (aparecem numerados)
      passos: [
        "[TEXTO DA EQUIPE: passo 1 da disputa]",
        "[TEXTO DA EQUIPE: passo 2 da disputa]",
        "[TEXTO DA EQUIPE: passo 3 da disputa]",
        "[TEXTO DA EQUIPE: passo 4 da disputa]"
      ],
      foto: {
        arquivo: "img/vaquejada-disputa.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: dupla de vaqueiros durante a corrida, com a faixa visível]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    lagarto: {
      texto: [
        "[TEXTO DA EQUIPE: por que Lagarto é chamada de Capital da Vaquejada — parques, eventos, economia, tradição. Sugestão: 2 a 4 parágrafos]"
      ],
      foto: {
        arquivo: "img/vaquejada-lagarto.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: o parque de vaquejada de Lagarto ou um ponto conhecido da cidade]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    cultura: {
      texto: [
        "[TEXTO DA EQUIPE: a vaquejada como patrimônio cultural, o que diz a legislação (cite as leis pesquisadas pela equipe) e as regras de bem-estar animal. Sugestão: 3 a 4 parágrafos]"
      ],
      foto: {
        arquivo: "img/vaquejada-cultura.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: cuidados com os animais — protetor de cauda, colchão de areia na pista ou veterinário]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    }
  },

  /* ==================================================================
     PÁGINA: VAQUEJADA NO DIA A DIA (dia-a-dia.html)
     ================================================================== */
  diaADia: {
    introducao: "[TEXTO DA EQUIPE: uma ou duas frases apresentando esta página]",
    vaqueiros: {
      texto: [
        "[TEXTO DA EQUIPE: como a vaquejada está na rotina de vaqueiros e famílias de Lagarto. Sugestão: 2 parágrafos]"
      ],
      // Relatos/entrevistas feitos pela equipe.
      // IMPORTANTE (LGPD): só publique com a autorização de uso de imagem e voz assinada.
      // Mude "autorizada" da foto para true quando a autorização estiver assinada.
      relatos: [
        {
          nome: "[TEXTO DA EQUIPE: nome do entrevistado (ou só o primeiro nome, se ele preferir)]",
          descricao: "[TEXTO DA EQUIPE: quem é, ex.: vaqueiro há 20 anos]",
          relato: "[TEXTO DA EQUIPE: trecho da entrevista, com as palavras do entrevistado]",
          foto: {
            arquivo: "img/relato-01.jpg",
            autorizada: false,   // true só depois da autorização de imagem e voz assinada
            descricao: "[FOTO DA EQUIPE: retrato do entrevistado 1, com autorização de uso de imagem]",
            alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
            legenda: "",
            credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
          }
        },
        {
          nome: "[TEXTO DA EQUIPE: nome do entrevistado 2]",
          descricao: "[TEXTO DA EQUIPE: quem é, ex.: esposa de vaqueiro, dona de barraca]",
          relato: "[TEXTO DA EQUIPE: trecho da entrevista, com as palavras do entrevistado]",
          foto: {
            arquivo: "img/relato-02.jpg",
            autorizada: false,   // true só depois da autorização de imagem e voz assinada
            descricao: "[FOTO DA EQUIPE: retrato do entrevistado 2, com autorização de uso de imagem]",
            alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
            legenda: "",
            credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
          }
        }
      ]
    },
    musica: {
      texto: [
        "[TEXTO DA EQUIPE: o aboio, o forró e as músicas ligadas à vaquejada; se possível, um trecho de aboio ou verso registrado pela equipe. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/musica-aboio.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: aboiador, sanfoneiro ou trio de forró em um evento]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    comidas: {
      texto: [
        "[TEXTO DA EQUIPE: comidas típicas e o clima de festa nos dias de vaquejada. Sugestão: 2 a 3 parágrafos]"
      ],
      foto: {
        arquivo: "img/comidas-festa.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: barraca de comidas típicas ou prato servido no parque]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    galeriaIntro: "[TEXTO DA EQUIPE: uma frase apresentando a galeria]",
    // Galeria: adicione ou remova itens à vontade (img/galeria-10.jpg etc.)
    galeria: [
      { arquivo: "img/galeria-01.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: vaqueiros se preparando antes da corrida]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-02.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: detalhe do gibão ou do chapéu de couro]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-03.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: cavalos no curral ou sendo selados]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-04.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: público na arquibancada]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-05.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: a corrida vista de perto]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-06.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: família acompanhando o evento]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-07.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: forró ou show à noite]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-08.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: premiação ou troféus]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" },
      { arquivo: "img/galeria-09.jpg", autorizada: false, descricao: "[FOTO DA EQUIPE: a equipe no parque de vaquejada]", alt: "[TEXTO DA EQUIPE: descrição da foto]", legenda: "[TEXTO DA EQUIPE: legenda]", credito: "[TEXTO DA EQUIPE: autor da foto]" }
    ]
  },

  /* ==================================================================
     PÁGINA: AJUDA AO VISITANTE (visitante.html)
     ================================================================== */
  visitante: {
    introducao: "[TEXTO DA EQUIPE: uma ou duas frases apresentando esta página]",
    ondeFica: {
      texto: [
        "[TEXTO DA EQUIPE: onde fica o parque de vaquejada em Lagarto e uma breve descrição do local]"
      ],
      // Endereço mostrado na página
      endereco: "[TEXTO DA EQUIPE: nome do parque e endereço completo]",
      // O que é pesquisado no mapa do Google. Troque pelo nome do parque + "Lagarto - SE"
      // ou pelo endereço completo (ex.: "Nome do Parque, Lagarto - SE").
      buscaMapa: "Lagarto - SE",
      comoChegar: [
        "[TEXTO DA EQUIPE: como chegar de carro, ônibus ou mototáxi, saindo de Aracaju e do centro de Lagarto]"
      ],
      epoca: [
        "[TEXTO DA EQUIPE: época em que acontecem os principais eventos e onde acompanhar a programação]"
      ],
      foto: {
        arquivo: "img/visitante-parque.jpg",
        autorizada: false,   // true = foto pronta e autorizada; false = mostra o quadro "Foto da equipe"
        descricao: "[FOTO DA EQUIPE: entrada ou fachada do parque de vaquejada]",
        alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
        legenda: "[TEXTO DA EQUIPE: legenda curta]",
        credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
      }
    },
    // Uma dica por item
    dicas: [
      "[TEXTO DA EQUIPE: dica 1 para quem vai pela primeira vez]",
      "[TEXTO DA EQUIPE: dica 2]",
      "[TEXTO DA EQUIPE: dica 3]",
      "[TEXTO DA EQUIPE: dica 4]",
      "[TEXTO DA EQUIPE: dica 5]"
    ],
    contatoIntro: "[TEXTO DA EQUIPE: uma frase convidando o visitante a mandar dúvidas ou sugestões]"
  },

  /* ==================================================================
     PÁGINA: LEI DE PROTEÇÃO DE DADOS (lgpd.html)
     Texto-base escrito como modelo. A equipe deve conferir e adaptar
     tudo o que estiver marcado com [REVISAR PELA EQUIPE].
     Os "id" são usados pelo menu: não mude.
     ================================================================== */
  lgpd: {
    atualizacao: "[REVISAR PELA EQUIPE: data da última atualização, ex.: 14 de dezembro de 2026]",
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
        titulo: "Autorização de uso de imagem e voz",
        texto: [
          "Todas as fotos, relatos e gravações de pessoas publicados neste site foram feitos pela equipe, com a autorização de uso de imagem e voz assinada por cada pessoa entrevistada ou fotografada (ou por seu responsável legal, no caso de menores de 18 anos).",
          "A autorização informa a finalidade (trabalho acadêmico e divulgação cultural neste site), é gratuita e pode ser revogada a qualquer momento. Se você aparece em alguma foto ou relato e deseja que o conteúdo seja retirado, fale com a equipe e ele será removido.",
          "Pessoas que aparecem ao fundo de fotos em locais públicos e que não autorizaram o uso terão o rosto desfocado ou a foto não será publicada. [REVISAR PELA EQUIPE: confirme se todas as autorizações foram assinadas e onde estão guardadas.]",
          "[TEXTO DA EQUIPE: explique como as imagens de terceiros foram autorizadas — como o termo de autorização foi apresentado às pessoas (papel ou formulário on-line), o que ele dizia, quem assinou (e os responsáveis, no caso de menores), quantas autorizações foram colhidas e onde ficam guardadas. Sugestão: 1 a 2 parágrafos]"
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
