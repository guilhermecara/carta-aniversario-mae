// ============================================================================
// CONTEÚDO DA CARTA: Edite livremente os textos, legendas, data e assinatura!
// ============================================================================

const CARTA = {
  capa: {
    eyebrow: "Para a Dona Gabriela",
    titulo: "Uma carta para você, Mãe",
    subtitulo:
      "Pega um café e lê com calma. Não é nada demais, mas fiz esse cantinho aqui só para você.",
  },

  cabecalho: {
    data: "Com carinho (e um pouco de implicância)",
    saudacao: "Oi, Mãe,",
  },

  // Cada item pode ser:
  // - { tipo: "texto", capitulo?: "...", paragrafos: ["...", "..."] }
  // - { tipo: "citacao", texto: "..." }
  // - { tipo: "foto", src, alt, tag, legenda, alinhamento?: "center"|"left"|"right", inclinacao?: "-1.6deg", fita?: "kraft"|"olive"|"terracotta" }
  // - { tipo: "par-fotos", fotos: [ { ... }, { ... } ] }
  blocos: [
    {
      tipo: "texto",
      capitulo: "Desde lá atrás",
      paragrafos: [
        "Eu sei que no dia a dia eu nem sempre falo muito essas coisas, e também não sei fazer cartão desenhado à mão. Então resolvi fazer do meu jeito, montando essa página aqui só para você.",
        "Olhando essas fotos antigas, dá até para ver o quanto o tempo passou. Você já está ficando velha mesmo, né, Dona Gabriela? Brincadeira (mais ou menos). Mas falando sério, desde pequeno você sempre esteve ali do meu lado, me levando para todo canto, aguentando minhas fases e cuidando de mim.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-infancia.png",
      alt: "Eu pequeno de kimono ao lado da minha mãe sorrindo dentro do carro",
      tag: "Lá atrás",
      legenda: "Eu pequenininho de kimono e você bem novinha ainda (antes de ficar velha).",
      alinhamento: "center",
      inclinacao: "-1.6deg",
      fita: "kraft",
    },
    {
      tipo: "texto",
      capitulo: "Aturando você esse tempo todo",
      paragrafos: [
        "Eu vivo te zoando falando que você é chata. E às vezes você é mesmo, fica no meu pé, faz mil perguntas, quer saber de tudo e se preocupa até com o que não precisa.",
        "Só que a verdade é que eu sei muito bem por que você faz isso. É porque você se importa demais. Olha essa foto dos meus 18 anos: você sempre dá um jeito de deixar tudo especial, com bolo, brigadeiro, beijinho e esse seu jeito que cuida de todo mundo.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-18-anos.png",
      alt: "Nós dois sorrindo um para o outro na minha festa de 18 anos com bolo e docinhos",
      tag: "18 anos",
      legenda: "Você toda orgulhosa olhando pra mim, como se não reclamasse de mim todo dia.",
      alinhamento: "right",
      inclinacao: "1.4deg",
      fita: "terracotta",
    },
    {
      tipo: "citacao",
      texto:
        "Você pode até ser meio chata às vezes, mas não existe ninguém nesse mundo que cuida da gente igual a você.",
    },
    {
      tipo: "texto",
      capitulo: "A nossa família",
      paragrafos: [
        "Não importa se a gente está passando frio na neve ou curtindo uma viagem no calor, você sempre consegue juntar todo mundo e transformar qualquer lugar em casa.",
        "A gente implica um com o outro, brinca, dá risada, e no fim das contas é você quem segura tudo junto. Tenho muita sorte de ter você como mãe e de fazer parte dessa família.",
      ],
    },
    {
      tipo: "par-fotos",
      fotos: [
        {
          src: "./img/foto-inverno.png",
          alt: "Minha mãe no meio, abraçada comigo e com minha irmã na neve",
          tag: "No frio",
          legenda: "Congelando na neve, mas pelo menos todo mundo junto.",
          inclinacao: "-2deg",
          fita: "olive",
        },
        {
          src: "./img/foto-familia.png",
          alt: "Nossa família reunida sorrindo em um mirante cercado de verde",
          tag: "Família",
          legenda: "A família toda reunida (e você mandando na foto, claro).",
          inclinacao: "1.8deg",
          fita: "kraft",
        },
      ],
    },
    {
      tipo: "texto",
      capitulo: "Elogio rapidinho",
      paragrafos: [
        "Já que eu te chamei de velha e chata até aqui, deixa eu compensar um pouco. Mesmo reclamando de tudo e ficando mais velha a cada ano, você continua linda, alegre e cheia de energia. Adoro te ver feliz assim, curtindo o sol e sorrindo.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-praia-igreja.png",
      alt: "Minha mãe sorrindo em um barco em frente à igrejinha na praia",
      tag: "No sol",
      legenda: "Tá bom, vai: até que você não está tão velha assim nessa foto.",
      alinhamento: "left",
      inclinacao: "-1.5deg",
      fita: "terracotta",
    },
    {
      tipo: "texto",
      capitulo: "Para continuar assim",
      paragrafos: [
        "Obrigado por ser exatamente do jeito que você é, com toda a sua chatice boa, seus conselhos, sua força e seu carinho. Você faz muito mais por nós do que a gente consegue agradecer.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-praia-maos-dadas.png",
      alt: "De mãos dadas na areia branca caminhando entre coqueiros em direção ao mar",
      tag: "De mãos dadas",
      legenda: "Que você tenha sempre muita saúde, paz e vários dias bons pela frente.",
      alinhamento: "center",
      inclinacao: "1.1deg",
      fita: "olive",
    },
  ],

  encerramento: {
    paragrafos: [
      "Pode continuar pegando no meu pé e sendo a mãe chata que você é, porque no fundo eu não trocaria você por nada.",
      "Sempre que quiser lembrar que eu te amo (mesmo quando eu não falo), é só abrir esse link de novo.",
    ],
    despedida: "Te amo muito, Mãe.",
    assinatura: "Guilherme",
    ps: "P.S.: Não precisa ficar brava porque eu te chamei de velha. É tudo carinho.",
  },
};
