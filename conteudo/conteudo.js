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

   - Trechos como [CONFIRMAR ...] ou [E-MAIL DA EQUIPE] aparecem no site
     com fundo amarelo claro até a equipe trocar pelo texto definitivo.

   Dica: depois de salvar, atualize a página no navegador (F5).
   Se a página ficar em branco, provavelmente falta uma vírgula ou aspas.
   ===================================================================== */

// Crédito usado em todas as fotos da feira (aparece como "Foto: ...").
// Autor das fotos: troque aqui uma vez só.
var CREDITO_FOTOS = "Pedro Henrique dos Santos Lino";

// E-mail de contato: aparece no rodapé, na LGPD e onde mais for citado.
// Troque aqui uma vez só.
var EMAIL_CONTATO = "COLOQUE_O_EMAIL_AQUI";

var CONTEUDO = {

  /* ------------------------------------------------------------------
     DADOS GERAIS (aparecem no rodapé e no topo de todas as páginas)
     ------------------------------------------------------------------ */
  site: {
    nome: "Feira de Lagarto",
    subtitulo: "a Sergipanidade no nosso dia a dia",
    disciplina: "Gerência de Projetos",
    instituicao: "IFS — Instituto Federal de Sergipe",
    curso: "Sistemas de Informação — Gestão de Projetos",
    professora: "[TEXTO DA EQUIPE: nome completo da professora orientadora]",
    semestre: "2026.2",
    emailContato: EMAIL_CONTATO,
    // Aviso no fim do rodapé de todas as páginas
    avisoRodape: "Textos produzidos pela equipe. Fotos de Pedro Henrique dos Santos Lino, usadas com fins exclusivamente educativos."
  },

  /* ------------------------------------------------------------------
     EQUIPE (página Quem somos + rodapé)
     - "foto" é opcional. Enquanto não houver foto (ou autorizada: false),
       o site mostra as iniciais do nome no lugar.
     ------------------------------------------------------------------ */
  equipe: [
    {
      nome: "Pedro Henrique dos Santos Lino",
      funcao: "Estudante do Instituto Federal de Sergipe e responsável pelo projeto: planejamento, pesquisa, organização dos conteúdos e publicação do site."
    }
  ],

  /* ==================================================================
     PÁGINA: INÍCIO (index.html)
     ================================================================== */
  inicio: {
    hero: {
      titulo: "Feira de Lagarto",
      subtitulo: "a Sergipanidade no nosso dia a dia",
      chamada: "Entre toldos coloridos, cheiro de fruta madura e o vaivém de feirantes e fregueses, Lagarto se encontra toda semana. Venha conhecer a feira que mostra o jeito sergipano de viver no dia a dia.",
      foto: {
        arquivo: "img/home-hero.jpg",
        autorizada: true,
        alt: "Corredor da feira de Lagarto coberto por lonas, com bancas de verduras e frutas e fregueses circulando",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    resumo: {
      texto: [
        "Toda semana, Lagarto se encontra na feira. Entre toldos coloridos, caixotes empilhados e plaquinhas de preço escritas à mão, feirantes e fregueses repetem um ritual que atravessa gerações: escolher a fruta no tato, pedir um pedaço para provar, pechinchar e sair com as sacolas cheias e a conversa em dia.",
        "A Feira de Lagarto é muito mais do que um lugar de compra e venda. É ali que a cidade mostra o que produz no campo, o que leva para a mesa e o jeito sergipano de se relacionar: falando alto, chamando o freguês pelo nome e tratando o peixe e a carne na frente de quem compra.",
        "Este site nasceu da pergunta proposta pela disciplina: o que é autenticamente regional no nosso cotidiano? Para nós, a resposta estava nos corredores da feira. Convidamos você a percorrê-los com a gente."
      ],
      foto: {
        arquivo: "img/home-corredor-hortifruti.jpg",
        autorizada: true,
        alt: "Bancas de hortifrúti cobertas de lona azul, com cenouras, plaquinha de preço escrita à mão e pessoas passando pelo corredor",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    // Frase curta que aparece em cada card de navegação (opcional trocar)
    cards: {
      "quem-somos": "A equipe, a origem do projeto e as referências.",
      "feira": "História, dias de feira, mercados e setores, e a feira como identidade lagartense.",
      "sabores": "Comidas feitas na hora, produtos da roça, derivados da mandioca, peixes e carnes.",
      "gente-da-feira": "Quem faz a feira acontecer e a galeria de fotos.",
      "visitante": "Dias e horários, como chegar, mapa e dicas para a visita.",
      "lgpd": "Como tratamos dados pessoais e o uso de imagem e voz."
    }
  },

  /* ==================================================================
     PÁGINA: QUEM SOMOS (quem-somos.html)
     ================================================================== */
  quemSomos: {
    introducao: "Este site foi criado por Pedro, estudante do Instituto Federal de Sergipe, como projeto da disciplina de Gerência de Projetos. O objetivo é mostrar, a partir da Feira de Lagarto, como a Sergipanidade está presente no nosso dia a dia.",
    origem: {
      sergipanidade: [
        "A Sergipanidade pode ser entendida como o conjunto de características culturais, históricas, gastronômicas e linguísticas que fazem o povo sergipano se sentir parte do seu território. Ela foi reconhecida oficialmente pela Lei estadual nº 8.601/2019, que instituiu o 24 de outubro como o Dia da Sergipanidade."
      ],
      porQueFeira: [
        "Segundo Manuel Castells, identidade é um processo de construção de significado a partir de atributos culturais que se destacam sobre outras fontes de sentido. Pensando nisso, buscamos um espaço em que esses atributos aparecem de forma espontânea, sem palco nem roteiro, e chegamos à feira livre.",
        "Escolhemos a Feira de Lagarto porque ela faz parte da rotina de praticamente toda família lagartense e da região. Ela reúne o agricultor, o pescador, o comerciante e o freguês, e guarda sabores, palavras e costumes que dificilmente se encontram em um supermercado."
      ]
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
      texto: "FEIRA livre povoado Jenipapo Lagarto Sergipe. [S. l.: s. n.], 2 mar. 2025. 1 vídeo (13 min 36 s). Publicado pelo canal Vida no Campo com Jailson. Acesso em: 21 dez. 2026.",
      url: "https://www.youtube.com/watch?v=XKUEQAGR1ng"
    },
    {
      texto: "FEIRA livre comprando peixes Jenipapo Lagarto Sergipe. [S. l.: s. n.], 6 abr. 2025. 1 vídeo (8 min 26 s). Publicado pelo canal Vida no Campo com Jailson. Acesso em: 21 dez. 2026.",
      url: "https://www.youtube.com/watch?v=iqHW5elBaKs"
    }
  ],

  /* ==================================================================
     PÁGINA: A FEIRA (feira.html)
     ================================================================== */
  feira: {
    introducao: "A feira livre de Lagarto é um dos lugares onde a cidade mais se reconhece. Nesta página você conhece sua história, seus dias, como ela se organiza e por que ela é parte da identidade lagartense.",
    historia: {
      texto: [
        "A feira livre acompanha a história de Lagarto, uma das vilas mais antigas de Sergipe. Desde cedo, a cidade se firmou como ponto de encontro do Centro-Sul do estado, recebendo produtores dos povoados e de municípios vizinhos que vinham vender sua colheita e abastecer a casa.",
        "Com o crescimento da cidade, a feira ganhou mercados cobertos, como o Mercado das Verduras, o Mercado da Banana e o mercado de carnes, mas manteve as bancas ao ar livre sob lonas e toldos. Essa mistura de estrutura nova e tradição antiga é uma das marcas da feira até hoje. O Mercado Municipal Rosendo Ribeiro, construído em 1964, tornou-se um dos símbolos dessa história, e em 2017 a feira ganhou o Mercado José Corrêa Sobrinho, ampliando a estrutura coberta para feirantes e fregueses."
      ],
      foto: {
        arquivo: "img/feira-entrada-mercado-frango.jpg",
        autorizada: true,
        alt: "Entrada do mercado do frango, com bancas de frutas e toldos coloridos ao lado",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    dias: {
      texto: [
        "A feira de Lagarto acontece em mais de um dia da semana, com movimento aos domingos, segundas, quintas e sábados. Cada dia tem seu ritmo: há dias de feira grande, com corredores lotados e gente vinda dos povoados, e dias mais tranquilos, bons para comprar com calma.",
        "O movimento começa cedo. Quem quer o melhor peixe, a carne mais fresca e as verduras recém-chegadas da roça costuma chegar nas primeiras horas da manhã."
      ],
      foto: {
        arquivo: "img/feira-corredor-camarao-graos.jpg",
        autorizada: true,
        alt: "Corredor coberto e movimentado, com bancas de camarão seco, queijo e grãos embalados",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    setores: {
      texto: [
        "A feira se organiza em setores. No hortifrúti, bancas cobertas de lona azul exibem cenoura, chuchu, pepino, abobrinha, folhas, frutas e raízes, quase sempre em caixotes e com o preço escrito em papelão.",
        "Nos corredores de secos ficam o camarão seco, o peixe salgado, os queijos, as castanhas e os grãos vendidos a granel. O setor de carnes reúne o mercado coberto, com suas paredes de cobogó, e as bancas ao ar livre, onde os cortes e os miúdos ficam pendurados à vista do freguês.",
        "Há ainda espaço para utensílios e artigos do campo, como chapéus de couro, cordas, cabrestos, bolsas e espelhos. São produtos que lembram que Lagarto continua ligada à vida rural, mesmo sendo a maior cidade do interior sergipano."
      ],
      // Um card por mercado/setor (foto + nome). "texto" é opcional:
      // pode mudar o "nome", apagar um bloco { ... } ou copiar um para criar outro.
      lista: [
        {
          nome: "Mercado de carnes",
          texto: "",
          foto: { arquivo: "img/feira-mercado-carnes.jpg", autorizada: true, alt: "Açougueiros atendendo um freguês no mercado de carnes coberto, com paredes de cobogó", legenda: "", credito: CREDITO_FOTOS }
        },
        {
          nome: "Carnes ao ar livre",
          texto: "",
          foto: { arquivo: "img/feira-carnes-penduradas.jpg", autorizada: true, alt: "Banca de carnes ao ar livre, com cortes pendurados e miúdos sobre a mesa", legenda: "", credito: CREDITO_FOTOS }
        },
        {
          nome: "Artigos do campo",
          texto: "",
          foto: { arquivo: "img/feira-chapeus-e-artigos.jpg", autorizada: true, alt: "Banca com chapéus de couro, espelhos, bolsas, cordas e cabrestos pendurados", legenda: "", credito: CREDITO_FOTOS }
        }
      ]
    },
    identidade: {
      texto: [
        "Em Lagarto, existe até uma palavra para o orgulho local: lagartinidade. A feira é uma das expressões mais fortes desse sentimento, porque nela a identidade não é encenada, é vivida no dia a dia.",
        "É na feira que se ouve o sotaque, as expressões e as brincadeiras típicas da região, que se aprende com os mais velhos a escolher um inhame ou uma tilápia e que se mantém viva a confiança entre quem vende e quem compra. Por isso, entendemos a feira como um retrato da Sergipanidade no cotidiano."
      ]
    }
  },

  /* ==================================================================
     PÁGINA: SABORES DA FEIRA (sabores.html)
     ================================================================== */
  sabores: {
    introducao: "Da roça para a banca, a feira reúne os sabores que estão na mesa do sergipano: raízes, frutas, derivados da mandioca, peixes, carnes e os lanches feitos na hora. Aqui você conhece um pouco de cada um.",
    comidas: {
      texto: [
        "Ninguém passa pela feira sem parar para um lanche. O pastel frito na hora, servido em saquinho de papel, é um clássico, e combina com o caldo de cana moído na frente do cliente.",
        "Esses pequenos negócios fazem parte da paisagem da feira e alimentam tanto quem compra quanto quem trabalha desde a madrugada."
      ],
      foto: {
        arquivo: "img/sabores-pastel.jpg",
        autorizada: true,
        alt: "Pastéis fritos na hora sobre a grelha de uma barraca, um deles sendo colocado em saquinho de papel",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    roca: {
      texto: [
        "Boa parte do que se vende na feira vem da agricultura familiar de Lagarto e da região. Inhame, batata-doce, macaxeira, limão, laranja e verduras chegam dos povoados e são vendidos direto pelo produtor ou por feirantes que compram na roça.",
        "Esses produtos estão na base da alimentação sergipana: o inhame e a batata-doce do café da manhã, o limão do tempero, as folhas e legumes do almoço de todo dia."
      ],
      foto: {
        arquivo: "img/sabores-inhame-batata-doce.jpg",
        autorizada: true,
        alt: "Banca com inhames, batatas-doces roxas e brancas e limões",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    mandioca: {
      texto: [
        "A mandioca é uma das culturas mais importantes da região, e seus derivados têm lugar garantido na feira. A massa de tapioca, vendida fresca e embalada, vira beiju, tapioca e bolo nas cozinhas lagartenses.",
        "Farinha, goma e massa puba completam essa tradição, que liga a feira às casas de farinha do interior e a um saber passado de geração em geração."
      ],
      foto: {
        arquivo: "img/sabores-massa-tapioca.jpg",
        autorizada: true,
        alt: "Massa de tapioca fresca embalada em saquinhos plásticos e empilhada na banca",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    },
    peixes: {
      texto: [
        "O setor de peixes é um dos mais movimentados. Tilápias e outros peixes são escamados e cortados na hora, sobre tábuas de madeira, enquanto o freguês espera e escolhe o corte.",
        "Ao lado, o camarão seco e o peixe seco são vendidos a granel, ingredientes indispensáveis em pratos como a moqueca, o pirão e os quitutes de fim de semana. Os caranguejos, amarrados em cordas, e o bacalhau salgado mostram que a feira também é ponto de encontro entre o sertão e o litoral sergipano."
      ],
      foto: {
        arquivo: "img/sabores-tratando-tilapia.jpg",
        autorizada: true,
        alt: "Peixeiro escamando uma tilápia sobre a tábua de madeira",
        legenda: "",
        credito: CREDITO_FOTOS
      },
      // Cards com foto abaixo do texto (mesmo modelo dos "Mercados e setores")
      cards: [
        { nome: "Peixe cortado na hora", foto: { arquivo: "img/sabores-peixeiro-cortando.jpg", autorizada: true, alt: "Peixeiro cortando peixe na banca, com tilápias e outros peixes expostos", legenda: "", credito: CREDITO_FOTOS } },
        { nome: "Camarão e peixe seco", foto: { arquivo: "img/sabores-camarao-peixe-seco.jpg", autorizada: true, alt: "Camarão seco e peixe seco vendidos a granel, em montes e sacos sobre a banca", legenda: "", credito: CREDITO_FOTOS } },
        { nome: "Caranguejos", foto: { arquivo: "img/sabores-caranguejo.jpg", autorizada: true, alt: "Caranguejos amarrados em cordas, à venda ao lado da banca", legenda: "", credito: CREDITO_FOTOS } },
        { nome: "Bacalhau", foto: { arquivo: "img/sabores-bacalhau.jpg", autorizada: true, alt: "Bacalhau salgado em uma caixa de papelão", legenda: "", credito: CREDITO_FOTOS } }
      ]
    },
    carnes: {
      texto: [
        "As carnes têm destaque na feira, tanto no mercado coberto quanto nas bancas ao ar livre. Os cortes ficam expostos e são preparados na hora, do jeito que o freguês pede.",
        "Miúdos como fato, bucho e mocotó também fazem sucesso, porque são a base de pratos tradicionais da culinária nordestina, como a buchada, o sarapatel e o caldo de mocotó."
      ],
      foto: {
        arquivo: "img/sabores-carnes-banca.jpg",
        autorizada: true,
        alt: "Cortes de carne bovina expostos na mesa de uma banca, com o açougueiro ao lado",
        legenda: "",
        credito: CREDITO_FOTOS
      }
    }
  },

  /* ==================================================================
     PÁGINA: GENTE DA FEIRA (gente-da-feira.html)
     ================================================================== */
  genteDaFeira: {
    introducao: "A feira só existe por causa das pessoas que a fazem acontecer. Muitos feirantes trabalham ali há décadas, herdaram a banca dos pais e conhecem os fregueses pelo nome.",
    galeriaIntro: [
      "O dia começa antes do sol: montar a lona, arrumar os caixotes, tratar o peixe e cortar a carne. Durante a manhã, o trabalho se mistura com a conversa, o cafezinho, a pechincha e, às vezes, o fiado anotado no caderno.",
      "Nesta seção apresentamos alguns desses trabalhadores, como o vendedor de caldo de cana, o peixeiro e o açougueiro, que mantêm viva uma das tradições mais antigas de Lagarto."
    ],
    // Galeria: adicione ou remova itens à vontade
    galeria: [
      { arquivo: "img/gente-caldo-de-cana.jpg", autorizada: true, alt: "Vendedor de caldo de cana colocando uma cana na moenda", legenda: "O vendedor de caldo de cana", credito: CREDITO_FOTOS },
      { arquivo: "img/gente-banca-de-peixe.jpg", autorizada: true, alt: "Peixeiro limpando peixe na banca enquanto uma freguesa espera", legenda: "O peixeiro", credito: CREDITO_FOTOS },
      { arquivo: "img/gente-cortando-carne.jpg", autorizada: true, alt: "Açougueiro cortando carne na banca, com facas e cortes sobre a mesa", legenda: "O açougueiro", credito: CREDITO_FOTOS }
    ]
  },

  /* ==================================================================
     PÁGINA: AJUDA AO VISITANTE / ONDE ENCONTRAR (visitante.html)
     ================================================================== */
  visitante: {
    introducao: "Quer conhecer a Feira de Lagarto de perto? Aqui você encontra onde ela fica, os dias de funcionamento e algumas dicas para aproveitar a visita como um verdadeiro lagartense.",
    ondeFica: {
      texto: [
        "A feira acontece no centro de Lagarto, em torno dos mercados municipais, como o Mercado Municipal Rosendo Ribeiro e o Mercado José Corrêa Sobrinho, e se espalha pelas ruas vizinhas com bancas cobertas por lonas e toldos."
      ],
      // Endereço mostrado na página
      endereco: "Mercado Municipal Rosendo Ribeiro e entorno – Centro, Lagarto – SE, 49400-000",
      comoChegar: [
        "Quem mora em Lagarto chega facilmente a pé, de moto ou de carro, já que a feira fica no centro da cidade. Para quem vem de fora, Lagarto fica a cerca de 78 km de Aracaju e recebe linhas de ônibus intermunicipais e vans da região. Nos dias de feira o trânsito no entorno fica intenso, então o ideal é estacionar nas ruas próximas e seguir a pé. Na dúvida, é só perguntar por “a feira” ou “o mercado”: qualquer lagartense sabe indicar."
      ]
    },
    // O que é pesquisado no mapa do Google (nome do lugar + "Lagarto - SE"
    // ou o endereço completo). Enquanto tiver o marcador, o mapa mostra só "Lagarto - SE".
    buscaMapa: "Mercado Municipal Rosendo Ribeiro, Lagarto, SE",
    // Dias e horários da feira: uma linha por item da tabela.
    // Copie ou apague blocos { ... } à vontade. "observacao" pode ficar vazia ("").
    diasHorarios: [
      { dia: "Domingo", horario: "Pela manhã, a partir das primeiras horas", observacao: "Feira tradicional de fim de semana" },
      { dia: "Segunda-feira", horario: "Pela manhã, a partir das primeiras horas", observacao: "Início da semana, bom para abastecer a casa" },
      { dia: "Quinta-feira", horario: "Pela manhã, a partir das primeiras horas", observacao: "Feira do meio da semana" },
      { dia: "Sábado", horario: "Pela manhã, a partir das primeiras horas", observacao: "Movimento de fim de semana" }
    ],
    horariosObservacao: "A feira funciona aos domingos, segundas, quintas e sábados, principalmente pela manhã. Para encontrar peixe, carne e verduras mais frescos, chegue cedo: no fim da manhã muitas bancas já começam a desmontar.",
    // Uma dica por item: { titulo: "...", texto: "..." }
    dicas: [
      { titulo: "Leve dinheiro trocado", texto: "Nem toda banca aceita cartão ou Pix." },
      { titulo: "Chegue cedo", texto: "Chegue cedo para peixe, carne e verduras mais frescas." },
      { titulo: "Leve sua sacola", texto: "Leve sacolas reutilizáveis e vá de roupas leves." },
      { titulo: "Use calçado confortável", texto: "Use calçado fechado ou confortável, porque o chão pode ficar molhado no setor de peixes e carnes." },
      { titulo: "Pergunte e pechinche", texto: "Não tenha vergonha de perguntar e pechinchar: faz parte da feira." }
    ],
    contatoIntro: "Tem alguma dúvida, sugestão ou história sobre a feira de Lagarto para compartilhar? Envie sua mensagem pelo formulário abaixo."
  },

  /* ==================================================================
     PÁGINA: LEI DE PROTEÇÃO DE DADOS (lgpd.html)
     Os "id" são usados pelo menu: não mude.
     ================================================================== */
  lgpd: {
    atualizacao: "21 de dezembro de 2026",
    introducao: "Esta página explica, de forma simples, como este site trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).",
    secoes: [
      {
        id: "privacidade",
        titulo: "Quem somos e a quem se aplica esta política",
        texto: [
          "Este site respeita a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018). Ele é um projeto acadêmico, sem fins comerciais, e não coleta dados pessoais dos visitantes além dos estritamente necessários ao seu funcionamento.",
          "Cookies: utilizamos apenas o armazenamento local do navegador para lembrar se você aceitou ou recusou o aviso de cookies. Não usamos cookies de rastreamento nem de publicidade.",
          "Formulário de contato: se você nos enviar uma mensagem, seu nome e e-mail serão usados apenas para responder ao contato e não serão compartilhados com terceiros.",
          "Direitos do titular: você pode solicitar a qualquer momento a confirmação, a correção ou a exclusão dos seus dados, entrando em contato com a equipe pelo e-mail " + EMAIL_CONTATO + "."
        ]
      },
      {
        id: "dados",
        titulo: "Quais dados são coletados",
        texto: [
          "O site não pede cadastro e não coleta dados pessoais automaticamente para a equipe.",
          "Sua escolha sobre cookies (aceitar ou recusar) fica salva apenas no seu próprio navegador (armazenamento local), e não é enviada para a equipe.",
          "Este site está hospedado no GitHub Pages, que pode registrar o endereço IP dos visitantes por motivos de segurança, conforme a política de privacidade do GitHub.",
          "O formulário de contato, por padrão, não envia mensagens para lugar nenhum. Se a equipe ativar o envio, serão tratados apenas os dados que você digitar (nome, e-mail e mensagem)."
        ]
      },
      {
        id: "finalidade",
        titulo: "Para que usamos os dados",
        texto: [
          "Os dados enviados pelo formulário de contato, quando ativado, serão usados somente para responder à sua mensagem e não serão compartilhados, vendidos ou usados para outros fins.",
          "Os dados de pessoas entrevistadas (nome, imagem e voz) são usados apenas para fins educativos e culturais, dentro deste projeto, com a autorização de cada pessoa.",
          "Os dados recebidos pelo contato serão guardados apenas até o fim do semestre letivo (janeiro de 2027) e depois apagados."
        ]
      },
      {
        id: "cookies",
        titulo: "Cookies e conteúdo de terceiros",
        texto: [
          "Este site não usa cookies próprios de publicidade ou de rastreamento.",
          "A página Ajuda ao visitante pode exibir um mapa do Google Maps. O Google pode usar cookies e coletar dados de navegação quando o mapa é carregado, conforme a política de privacidade do Google. Enquanto você não aceitar os cookies, o mapa só é carregado se você clicar no botão para exibi-lo.",
          "As fontes de texto do site são carregadas do Google Fonts, o que envolve o envio do seu endereço IP ao Google.",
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
          "As fotos deste site foram tiradas por Pedro Henrique dos Santos Lino na Feira de Lagarto e são usadas com fins exclusivamente educativos. Nesta versão do site não foram realizadas entrevistas: não publicamos nomes, relatos nem gravações de voz de feirantes ou frequentadores.",
          "Se você aparece em alguma imagem e deseja que ela seja retirada, basta enviar um e-mail para " + EMAIL_CONTATO + ". A imagem será removida o mais rápido possível, sem nenhum custo."
        ]
      },
      {
        id: "feirantes",
        titulo: "Autorização de imagem e voz dos feirantes",
        texto: [
          "Caso novas entrevistas sejam feitas, cada feirante assinará um termo de autorização de uso de imagem e voz antes de qualquer publicação.",
          "Enquanto a autorização de um feirante não estiver assinada, o site não mostra a foto nem o nome dessa pessoa: o perfil aparece apenas como “Feirante”.",
          "O feirante escolhe como quer ser identificado (nome completo, primeiro nome ou apelido) e pode pedir, a qualquer momento e sem nenhum custo, que seu perfil, sua foto ou seu relato sejam corrigidos ou retirados do site, falando com qualquer integrante da equipe ou pelo e-mail indicado na seção Contato."
        ]
      },
      {
        id: "contato-lgpd",
        titulo: "Contato",
        texto: [
          "Dúvidas, pedidos ou reclamações sobre dados pessoais podem ser enviados para o e-mail da equipe informado abaixo. O responsável por responder aos pedidos é Pedro Henrique dos Santos Lino."
        ]
      }
    ]
  }
};

// Permite usar este arquivo também em ferramentas que usam "module.exports".
if (typeof module !== "undefined" && module.exports) { module.exports = CONTEUDO; }
