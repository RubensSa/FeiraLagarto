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
    emailContato: "[TEXTO DA EQUIPE: e-mail de contato da equipe]",
    // Aviso no fim do rodapé de todas as páginas
    avisoRodape: "Textos produzidos pela equipe. Fotografias de terceiros publicadas sob licenças livres (Creative Commons ou domínio público), com autor e licença indicados em cada imagem."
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
      titulo: "Vaquejada em Lagarto-SE",
      subtitulo: "a Sergipanidade no nosso dia a dia",
      chamada: "Descubra a história, a cultura e as tradições que fazem de Lagarto-SE a Capital Nacional da Vaquejada. Uma manifestação que atravessa gerações e representa a identidade do povo sergipano.",
      foto: {
        arquivo: "img/home-hero.jpg",
        autorizada: true,
        alt: "Vaqueiros a cavalo correndo na pista de areia de um parque de vaquejada, com árvores da caatinga ao fundo",
        legenda: "Imagem ilustrativa: vaquejada em Bonfim do Piauí (PI), 2022.",
        credito: "Bunker2023",
        fonte: "https://commons.wikimedia.org/wiki/File:Vaquejada_no_interior_do_Piau%C3%AD.jpg",
        licenca: "CC BY-SA 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    resumo: {
      texto: [
        "A vaquejada faz parte da história e da identidade cultural de Lagarto, em Sergipe. Muito mais que uma competição, ela representa uma tradição nordestina construída ao longo de gerações, reunindo vaqueiros, criadores, famílias e admiradores da cultura sertaneja.",
        "Este projeto tem como objetivo apresentar a importância da vaquejada para a cidade, contando sua origem, sua evolução e sua influência na vida da população. Aqui, você encontrará informações sobre as competições, os parques, os costumes, a música e as manifestações culturais que fazem parte desse universo."
      ],
      foto: {
        arquivo: "img/home-resumo.jpg",
        autorizada: true,
        alt: "Multidão de vaqueiros a cavalo, com chapéus e roupas coloridas, reunidos na abertura de uma vaquejada",
        legenda: "Imagem ilustrativa: abertura da Vaquejada de Serrinha (BA), 2009.",
        credito: "Secom Bahia",
        fonte: "https://commons.wikimedia.org/wiki/File:Vaquejada_de_Serrinha_2009.jpg",
        licenca: "CC BY 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by/2.0/"
      }
    },
    // Frase curta que aparece em cada card de navegação (opcional trocar)
    cards: {
      "quem-somos": "Conheça a equipe e a origem do projeto.",
      "vaquejada": "Origem, regras da disputa e Lagarto, Capital Nacional da Vaquejada.",
      "dia-a-dia": "Vaqueiros, famílias, música, comida e a galeria de fotos.",
      "visitante": "Onde fica, como chegar e dicas para a primeira visita.",
      "lgpd": "Como tratamos dados pessoais e uso de imagem."
    }
  },

  /* ==================================================================
     PÁGINA: QUEM SOMOS (quem-somos.html)
     ================================================================== */
  quemSomos: {
    introducao: "Somos uma equipe de estudantes do Instituto Federal de Sergipe que desenvolveu este projeto para valorizar e apresentar a importância da vaquejada na identidade cultural de Lagarto.",
    origem: {
      sergipanidade: [
        "A Sergipanidade representa o conjunto de costumes, tradições, manifestações culturais e características que formam a identidade do povo sergipano. Está presente na música, na culinária, nas festas populares, no modo de falar e nas atividades tradicionais que passam de geração em geração.",
        "Em Lagarto, a vaquejada é uma das manifestações que ajudam a representar essa identidade. Sua presença na história do município demonstra como as tradições do interior continuam influenciando a cultura, a economia e a vida das comunidades."
      ],
      porQueVaquejada: [
        "Escolhemos a vaquejada porque ela possui uma ligação histórica muito forte com Lagarto e representa uma parte importante da cultura nordestina. A cidade possui uma tradição reconhecida nacionalmente, sendo palco de competições e eventos que atraem visitantes de diferentes regiões.",
        "Nosso objetivo é mostrar que a vaquejada não está presente apenas nas pistas de competição, mas também nas relações sociais, nas festas, no comércio e na memória de muitas famílias. Por meio deste projeto, queremos valorizar essa história e compartilhar um pouco da identidade cultural lagartense."
      ],
      foto: {
        arquivo: "img/origem-projeto.jpg",
        autorizada: true,
        alt: "Integrantes do Grupo Folclórico Parafusos, vestidos com saias brancas rodadas e gorros pontudos, dançando à noite",
        legenda: "Grupo Folclórico Parafusos, de Lagarto, no Encontro Cultural de Laranjeiras (SE), 2004.",
        credito: "Maria Eugenia Tita",
        fonte: "https://commons.wikimedia.org/wiki/File:Grupo_Folcl%C3%B3rico_Parafusos_-_6461_008.jpg",
        licenca: "CC BY 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by/4.0/"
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
    introducao: "Conheça a origem da vaquejada, entenda como funcionam as competições e descubra por que Lagarto se tornou uma referência nacional nessa tradição nordestina.",
    historia: {
      texto: [
        "A vaquejada possui suas raízes nas atividades rurais do Nordeste brasileiro, quando os vaqueiros precisavam reunir e conduzir o gado pelas propriedades. Com o passar do tempo, essas atividades passaram a fazer parte de encontros e disputas entre trabalhadores do campo, dando origem às competições que conhecemos atualmente.",
        "Em Lagarto, a história da vaquejada ganhou destaque na década de 1960. Em fevereiro de 1963, Landulfo José de Almeida e seus companheiros organizaram a primeira vaquejada da região. O sucesso do evento levou à realização de uma segunda edição no mesmo ano, durante as festividades de Nossa Senhora da Piedade e a exposição agropecuária.",
        "Desde então, a tradição cresceu e passou a reunir competidores, criadores de cavalos, comerciantes e visitantes. A vaquejada deixou de ser apenas uma atividade ligada ao trabalho rural e se consolidou como uma manifestação esportiva, cultural e econômica de grande importância para o Nordeste.",
        "Atualmente, Lagarto mantém viva essa tradição por meio de seus parques, competições e eventos, preservando uma história que atravessa gerações."
      ],
      foto: {
        arquivo: "img/vaquejada-historia.jpg",
        autorizada: true,
        alt: "Peças de couro do vaqueiro penduradas numa parede: chapéu, gibão, bolsas, arreios e outros equipamentos de montaria",
        legenda: "Imagem ilustrativa: equipamentos de couro usados por vaqueiros do Nordeste.",
        credito: "Wilfredo Rodríguez (Wilfredor)",
        fonte: "https://commons.wikimedia.org/wiki/File:Tools_used_by_Brazil%27s_Nordest_Cowboys_and_Vaquejada.jpg",
        licenca: "CC0 (domínio público)",
        licencaUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    disputa: {
      texto: [
        "A vaquejada tradicional é realizada por uma dupla de vaqueiros montados a cavalo, que trabalha em conjunto para conduzir o boi até uma área demarcada na pista. Cada integrante possui uma função específica: o esteireiro auxilia no direcionamento do animal, enquanto o puxador realiza a manobra prevista no regulamento da competição.",
        "As disputas seguem regras próprias, com áreas delimitadas e critérios de pontuação. O desempenho da dupla depende de habilidade, treinamento, comunicação e sintonia entre os vaqueiros e seus cavalos."
      ],
      // Passos da disputa, um por item (aparecem numerados)
      passos: [
        "O boi é liberado na pista e a dupla inicia o acompanhamento durante a corrida.",
        "O esteireiro auxilia a manter o animal na direção adequada dentro da faixa de competição.",
        "O puxador realiza a manobra de derrubada na área demarcada, conforme as regras da prova.",
        "A arbitragem avalia o resultado e registra a pontuação da dupla."
      ],
      foto: {
        arquivo: "img/vaquejada-disputa.jpg",
        autorizada: true,
        alt: "Dupla de vaqueiros a cavalo na pista de areia no momento em que o boi é derrubado dentro da faixa",
        legenda: "Imagem ilustrativa: derrubada do boi na faixa durante uma vaquejada, 2025.",
        credito: "Negrosoousa",
        fonte: "https://commons.wikimedia.org/wiki/File:Pratica_de_vaquejada_-_derrubada_do_boi_na_faixa_-_Negrosoousa.jpg",
        licenca: "CC BY-SA 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    lagarto: {
      texto: [
        "Lagarto possui uma relação histórica com a vaquejada, especialmente desde as primeiras competições organizadas na década de 1960. Ao longo dos anos, a cidade se tornou referência para o esporte, recebendo competidores, criadores e visitantes de diversas partes do Brasil.",
        "Entre os principais espaços ligados a essa tradição estão o Parque Zezé Rocha e o Parque das Palmeiras, que recebem competições e grandes eventos. Esses locais contribuem para manter viva a cultura da vaquejada e fortalecer a presença de Lagarto no cenário nacional.",
        "Em julho de 2024, foi sancionada a Lei Federal nº 14.930, que concedeu oficialmente ao município o título de Capital Nacional da Vaquejada. Esse reconhecimento representa a importância histórica, cultural e esportiva da atividade para a cidade."
      ],
      foto: {
        arquivo: "img/vaquejada-lagarto.jpg",
        autorizada: true,
        alt: "Paisagem rural com cerca de madeira, campo verde, casas e árvores sob céu azul",
        legenda: "Povoado Crioulo de Cima, zona rural de Lagarto (SE), 2025.",
        credito: "Jeremy Jacinto",
        fonte: "https://commons.wikimedia.org/wiki/File:Crioulo_de_cima.jpg",
        licenca: "CC0 (domínio público)",
        licencaUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    cultura: {
      texto: [
        "A vaquejada representa uma manifestação cultural importante para diversas comunidades nordestinas. Em Lagarto, ela está relacionada à história rural, às festas populares, à criação de cavalos e às tradições transmitidas entre diferentes gerações.",
        "Além do aspecto cultural e esportivo, a prática exige atenção às normas de proteção e bem-estar animal. As competições devem respeitar a legislação vigente, com fiscalização, acompanhamento adequado e utilização dos equipamentos de proteção exigidos.",
        "Valorizar a tradição também significa reconhecer a responsabilidade de preservar os animais envolvidos nas atividades. O respeito às normas de segurança e ao bem-estar animal é fundamental para que as práticas culturais sejam realizadas de maneira responsável."
      ],
      foto: {
        arquivo: "img/vaquejada-cultura.jpg",
        autorizada: true,
        alt: "Vaqueiros com gibões e chapéus de couro, montados a cavalo entre galhos secos da caatinga",
        legenda: "Imagem ilustrativa: vaqueiros na caatinga, 2007.",
        credito: "João Monteiro Neto",
        fonte: "https://commons.wikimedia.org/wiki/File:Vaqueiros_em_posi%C3%A7%C3%A3o_de_guarda_na_Caatinga-Foto_Joao_Monteiro_Neto.jpeg",
        licenca: "CC BY-SA 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    }
  },

  /* ==================================================================
     PÁGINA: VAQUEJADA NO DIA A DIA (dia-a-dia.html)
     ================================================================== */
  diaADia: {
    introducao: "A vaquejada vai muito além das competições. Ela está presente na rotina de vaqueiros, nas famílias, nas músicas, na culinária e nos encontros que movimentam Lagarto.",
    vaqueiros: {
      texto: [
        "Os vaqueiros são personagens fundamentais para a história da vaquejada. Sua relação com os cavalos, o conhecimento do campo e a dedicação ao esporte representam uma tradição que continua presente na vida de muitas famílias lagartenses.",
        "Durante o ano, competidores e criadores dedicam tempo aos treinamentos, aos cuidados com os animais e à preparação para os eventos. Para muitos, a vaquejada representa uma paixão que atravessa gerações, fortalecendo amizades e mantendo viva a cultura sertaneja."
      ],
      // Relatos/entrevistas feitos pela equipe.
      // IMPORTANTE (LGPD): só publique com a autorização de uso de imagem e voz assinada.
      // Mude "autorizada" da foto para true quando a autorização estiver assinada.
      // Para preencher uma entrevista, troque só os textos entre aspas de cada campo:
      //   relato    → trecho da entrevista, com as palavras da própria pessoa
      //   nome      → nome do entrevistado (ou só o primeiro nome, se ele preferir)
      //   descricao → breve apresentação da pessoa
      //   foto      → retrato; credito = integrante que tirou a foto
      relatos: [
        // ---------- ENTREVISTADO 1 ----------
        {
          nome: "[TEXTO DA EQUIPE: nome do entrevistado 1 (ou só o primeiro nome, se ele preferir)]",
          descricao: "[TEXTO DA EQUIPE: breve apresentação, ex.: vaqueiro há 20 anos, competidor ou criador de cavalos]",
          relato: "[TEXTO DA EQUIPE: trecho da entrevista 1, com as palavras do entrevistado]",
          foto: {
            arquivo: "img/relato-01.jpg",
            autorizada: false,   // true só depois da autorização de imagem e voz assinada
            descricao: "[FOTO DA EQUIPE: retrato do entrevistado 1, com autorização de uso de imagem]",
            alt: "[TEXTO DA EQUIPE: descrição da foto para leitores de tela]",
            legenda: "",
            credito: "[TEXTO DA EQUIPE: nome do integrante que tirou a foto]"
          }
        },
        // ---------- ENTREVISTADO 2 ----------
        {
          nome: "[TEXTO DA EQUIPE: nome do entrevistado 2 (ou só o primeiro nome, se ele preferir)]",
          descricao: "[TEXTO DA EQUIPE: breve apresentação, ex.: esposa de vaqueiro, comerciante, organizador de eventos ou morador de Lagarto]",
          relato: "[TEXTO DA EQUIPE: trecho da entrevista 2, com as palavras do entrevistado]",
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
        "A música é uma parte importante do ambiente da vaquejada. O aboio, tradicional canto utilizado pelos vaqueiros para conduzir o gado, representa uma das expressões mais antigas da cultura sertaneja.",
        "Nos eventos de vaquejada, o forró e outros ritmos nordestinos também marcam presença, criando um ambiente de confraternização e alegria. A música aproxima as pessoas e transforma os encontros em momentos de celebração da cultura regional."
      ],
      foto: {
        arquivo: "img/musica-aboio.jpg",
        autorizada: true,
        alt: "Sanfoneiros com camisas amarelas e chapéus de couro reunidos dentro de uma igreja",
        legenda: "Imagem ilustrativa: Procissão das Sanfonas, em homenagem a Luiz Gonzaga, em Teresina (PI), 2019.",
        credito: "Kerllenandressa",
        fonte: "https://commons.wikimedia.org/wiki/File:Prociss%C3%A3o_das_Sanfonas.jpg",
        licenca: "CC BY-SA 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    comidas: {
      texto: [
        "A experiência de participar de uma vaquejada também envolve conhecer a culinária e os costumes da região. Durante os eventos, barracas e estabelecimentos oferecem comidas e bebidas que fazem parte das tradições nordestinas.",
        "Além das competições, as festas reúnem famílias, amigos e visitantes em momentos de lazer e confraternização. Essa movimentação também contribui para o comércio local, a geração de oportunidades e o fortalecimento do turismo em Lagarto."
      ],
      foto: {
        arquivo: "img/comidas-festa.jpg",
        autorizada: true,
        alt: "Pratos de arrumadinho com feijão, charque desfiada, farofa e vinagrete sobre uma mesa",
        legenda: "Imagem ilustrativa: arrumadinho, prato típico nordestino, em Arcoverde (PE), 2025.",
        credito: "Raquel de Sousa dos Santos",
        fonte: "https://commons.wikimedia.org/wiki/File:Arrumadinho_-_comida_t%C3%ADpica_-_Arcoverde_Pernambuco_junho_de_2025.jpg",
        licenca: "CC BY-SA 4.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    galeriaIntro: "Registros que mostram a força da vaquejada em Lagarto: seus competidores, cavalos, parques, tradições e momentos de confraternização.",
    // Galeria: adicione ou remova itens à vontade (img/galeria-10.jpg etc.)
    galeria: [
      { arquivo: "img/galeria-01.jpg", autorizada: true, alt: "Parque de vaquejada com pista de areia cercada por grades azuis e arquibancada ao fundo", legenda: "Imagem ilustrativa: Parque de Vaquejada João Lima Feitosa, em Pedra Mole (SE), 2023.", credito: "Rangel", fonte: "https://commons.wikimedia.org/wiki/File:Pedra_Mole_Sergipe_-_Parque_de_Vaquejada_Jo%C3%A3o_Lima_Feitosa_(53006016948).jpg", licenca: "CC BY 2.0", licencaUrl: "https://creativecommons.org/licenses/by/2.0/" },
      { arquivo: "img/galeria-02.jpg", autorizada: true, alt: "Construção do parque de vaquejada em meio ao mato, com cercas de madeira e céu azul", legenda: "Imagem ilustrativa: Parque de Vaquejada Benjamin Souza Filho, em Paratinga (BA), 2017.", credito: "Fronteira", fonte: "https://commons.wikimedia.org/wiki/File:Parque_de_Vaquejada_Benjamin_Souza_Filho_(1),_Paratinga,_janeiro_de_2017.jpg", licenca: "CC BY-SA 4.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      { arquivo: "img/galeria-03.jpg", autorizada: true, alt: "Pista de areia de um parque de vaquejada vista de frente, com cercas verdes e brancas", legenda: "Imagem ilustrativa: Parque Tomaz Barreto de Oliveira, 2015.", credito: "Therfcll", fonte: "https://commons.wikimedia.org/wiki/File:Vaqueiro.jpg", licenca: "CC BY-SA 4.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      { arquivo: "img/galeria-04.jpg", autorizada: true, alt: "Vaqueiro vestido com gibão e chapéu de couro em meio a outras pessoas num evento ao ar livre", legenda: "Imagem ilustrativa: Missa do Vaqueiro em Serrita (PE), 2014.", credito: "Fábio Geber", fonte: "https://commons.wikimedia.org/wiki/File:Vaqueiro_homem_forte.jpg", licenca: "CC BY-SA 4.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      { arquivo: "img/galeria-05.jpg", autorizada: true, alt: "Gibão de vaqueiro em couro marrom exposto num manequim", legenda: "Imagem ilustrativa: gibão de vaqueiro na Casa da Dona Carlotinha, no Piauí, 2021.", credito: "Moacir Ximenes", fonte: "https://commons.wikimedia.org/wiki/File:Casa_da_Dona_Carlotinha_(Gib%C3%A3o_de_vaqueiro_no_Piau%C3%AD).jpg", licenca: "CC BY-SA 4.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      { arquivo: "img/galeria-06.jpg", autorizada: true, alt: "Painel de azulejos com um vaqueiro a cavalo diante de uma praça com casarão histórico", legenda: "Imagem ilustrativa: monumento ao vaqueiro na Praça Bona Primo, em Campo Maior (PI), 2014.", credito: "Almanaque Lusofonista", fonte: "https://commons.wikimedia.org/wiki/File:Vaqueiro_da_Bona_Primo.JPG", licenca: "CC BY-SA 3.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
      { arquivo: "img/galeria-07.jpg", autorizada: true, alt: "Dançarinos do Grupo Folclórico Parafusos girando com saias brancas rodadas", legenda: "Grupo Folclórico Parafusos, de Lagarto, no Encontro Cultural de Laranjeiras (SE), 2004.", credito: "Maria Eugenia Tita", fonte: "https://commons.wikimedia.org/wiki/File:Grupo_Folcl%C3%B3rico_Parafusos_-_6461_010.jpg", licenca: "CC BY 4.0", licencaUrl: "https://creativecommons.org/licenses/by/4.0/" },
      { arquivo: "img/galeria-08.jpg", autorizada: true, alt: "Estrada de terra ao lado de cercas brancas, com a serra ao fundo", legenda: "Serra da Picada, em Lagarto (SE), 2008.", credito: "Ozéas Péricles", fonte: "https://commons.wikimedia.org/wiki/File:Serra_da_Picada_-_Lagarto-SE_-_panoramio.jpg", licenca: "CC BY-SA 3.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
      { arquivo: "img/galeria-09.jpg", autorizada: true, alt: "Panela com baião de dois feito com arroz, feijão, queijo coalho e coentro", legenda: "Imagem ilustrativa: baião de dois, prato típico do Nordeste, 2025.", credito: "Receitasdazaza", fonte: "https://commons.wikimedia.org/wiki/File:Bai%C3%A3o_de_dois_-_Receitas_da_Zaz%C3%A1.jpg", licenca: "CC BY-SA 4.0", licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }
    ]
  },

  /* ==================================================================
     PÁGINA: AJUDA AO VISITANTE (visitante.html)
     ================================================================== */
  visitante: {
    introducao: "Está planejando conhecer a vaquejada em Lagarto? Confira algumas informações sobre os principais parques, localização e dicas para aproveitar os eventos.",
    ondeFica: {
      texto: [
        "Lagarto, localizada no interior de Sergipe, possui importantes espaços dedicados à vaquejada. Entre eles estão o Parque de Eventos Zezé Rocha, localizado na região urbana da cidade, e o Parque das Palmeiras, situado no Povoado Brejo. Ambos estão ligados à tradição e à realização de eventos do universo equestre."
      ],
      // Endereço mostrado na página
      endereco: "Parque de Eventos Zezé Rocha — Rua São José, 45, Cidade Nova, Lagarto-SE.",
      // O que é pesquisado no mapa do Google. Troque pelo nome do parque + "Lagarto - SE"
      // ou pelo endereço completo (ex.: "Nome do Parque, Lagarto - SE").
      buscaMapa: "Parque de Eventos Zezé Rocha, Lagarto - SE",
      comoChegar: [
        "Para quem sai de Aracaju, o acesso a Lagarto pode ser feito pelas rodovias estaduais que ligam a capital ao município. Ao chegar à cidade, utilize o endereço do parque escolhido no GPS para encontrar a entrada correta. Também é possível utilizar transporte coletivo, táxis ou mototáxis, conforme a disponibilidade."
      ],
      epoca: [
        "As vaquejadas em Lagarto acontecem em diferentes períodos do ano, de acordo com o calendário dos parques e dos organizadores. A programação pode incluir competições, apresentações musicais, exposições e outras atividades relacionadas à cultura nordestina.",
        "Para acompanhar os principais eventos, datas, horários, atrações e inscrições, é importante consultar as redes sociais oficiais dos parques e dos organizadores. Dessa forma, visitantes e competidores podem se planejar e acompanhar as novidades da programação."
      ],
      foto: {
        arquivo: "img/visitante-parque.jpg",
        autorizada: true,
        alt: "Rodovia asfaltada entre cercas e pastos, com morros verdes ao fundo",
        legenda: "Rodovia SE-216, na Serra da Picada, caminho entre Simão Dias e Lagarto (SE), 2008.",
        credito: "Ozéas Péricles",
        fonte: "https://commons.wikimedia.org/wiki/File:Serra_da_Picada_Rodovia_SE-216_(Sim%C3%A3o_Dias_Lagarto)_-_panoramio.jpg",
        licenca: "CC BY-SA 3.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    // Uma dica por item: { titulo: "...", texto: "..." }
    dicas: [
      {
        titulo: "Confira a programação",
        texto: "Antes de sair de casa, consulte a programação oficial do evento. Verifique os horários das competições, atrações musicais, abertura dos portões e possíveis alterações na programação."
      },
      {
        titulo: "Use roupas confortáveis",
        texto: "Prefira roupas leves e confortáveis, além de calçados adequados para caminhar pelo parque. Como os eventos podem durar várias horas, é importante estar preparado para aproveitar o dia ou a noite."
      },
      {
        titulo: "Leve dinheiro e meios de pagamento",
        texto: "Verifique antecipadamente quais formas de pagamento são aceitas no evento. Levar dinheiro em espécie e ter um cartão ou Pix disponível pode facilitar a compra de alimentos, bebidas e outros produtos."
      },
      {
        titulo: "Respeite as áreas de competição",
        texto: "Durante as disputas, respeite os espaços destinados aos competidores, vaqueiros e animais. Evite entrar na pista ou ultrapassar áreas de segurança e siga sempre as orientações da organização."
      },
      {
        titulo: "Aproveite a cultura local",
        texto: "Aproveite a oportunidade para conhecer melhor a cultura nordestina. Além das competições, prestigie as apresentações musicais, experimente a culinária regional e conheça as tradições que fazem parte da identidade de Lagarto."
      }
    ],
    contatoIntro: "Tem alguma dúvida, sugestão ou história sobre a vaquejada em Lagarto para compartilhar? Envie sua mensagem pelo formulário abaixo."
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
          "Os relatos, as gravações e as fotos produzidos pela equipe só são publicados com a autorização de uso de imagem e voz assinada por cada pessoa entrevistada ou fotografada (ou por seu responsável legal, no caso de menores de 18 anos).",
          "As demais fotografias do site foram obtidas no Wikimedia Commons, publicadas por seus autores sob licenças livres (Creative Commons ou domínio público). Elas são usadas conforme essas licenças, com o nome do autor, a licença e o link da fonte indicados em cada imagem e na lista de créditos da página Quem somos. Fotos que não foram feitas em Lagarto estão identificadas como imagens ilustrativas. [REVISAR PELA EQUIPE]",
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
