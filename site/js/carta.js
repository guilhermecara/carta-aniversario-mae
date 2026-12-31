// ============================================================================
// CONTEÚDO DA CARTA — Edite livremente os textos, legendas, data e assinatura!
// ============================================================================

const CARTA = {
  capa: {
    eyebrow: "Para a minha mãe",
    titulo: "Uma carta para você, Mãe",
    subtitulo:
      "Pega um cafezinho e lê com calma — fiz esse caderno de memórias só para te lembrar do quanto você é especial.",
  },

  cabecalho: {
    data: "Com carinho, de sempre",
    saudacao: "Mãe,",
  },

  // Cada item pode ser:
  // - { tipo: "texto", capitulo?: "...", paragrafos: ["...", "..."] }
  // - { tipo: "citacao", texto: "..." }
  // - { tipo: "foto", src, alt, tag, legenda, alinhamento?: "center"|"left"|"right", inclinacao?: "-1.6deg", fita?: "kraft"|"olive"|"terracotta" }
  // - { tipo: "par-fotos", fotos: [ { ... }, { ... } ] }
  blocos: [
    {
      tipo: "texto",
      capitulo: "Onde tudo começou",
      paragrafos: [
        "Às vezes a rotina passa tão rápido que a gente esquece de parar um minutinho para dizer o que realmente importa. E como eu nunca fui muito bom em fazer cartão à mão, resolvi escrever para você do meu jeito — criando um cantinho só nosso para guardar um pouco do que eu sinto.",
        "Quando olho para trás, percebo que você sempre esteve ali: no banco da frente me levando para cima e para baixo, cuidando de cada detalhe, torcendo por mim em silêncio e sorrindo mesmo nos dias cansativos.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-infancia.png",
      alt: "Eu pequeno de kimono ao lado da minha mãe sorrindo dentro do carro",
      tag: "Desde pequeno",
      legenda: "Você sempre foi o meu porto seguro — desde o comecinho.",
      alinhamento: "center",
      inclinacao: "-1.6deg",
      fita: "kraft",
    },
    {
      tipo: "texto",
      capitulo: "Crescer ao seu lado",
      paragrafos: [
        "A gente cresce, o tempo voa, mas tem coisas que não mudam nunca: o jeito como você transforma qualquer dia simples em festa, o carinho que você coloca em cada bolo, cada brigadeiro e cada abraço.",
        "Olhar para essa foto do meu aniversário de 18 anos me dá um nó bom na garganta. Tudo o que eu estou me tornando tem um pedacinho da sua força, da sua paciência e do amor imenso que você sempre me deu.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-18-anos.png",
      alt: "Nós dois sorrindo um para o outro na minha festa de 18 anos com bolo e docinhos",
      tag: "18 anos",
      legenda: "Esse olhar seu diz tudo — obrigado por celebrar cada fase comigo.",
      alinhamento: "right",
      inclinacao: "1.4deg",
      fita: "terracotta",
    },
    {
      tipo: "citacao",
      texto:
        "Não importa o frio lá fora nem a distância de onde a gente veio: onde você está, sempre tem cheiro de casa.",
    },
    {
      tipo: "texto",
      capitulo: "O coração da nossa família",
      paragrafos: [
        "Se tem uma coisa que eu admiro muito em você é essa capacidade de manter a gente unido. No meio do inverno congelante ou debaixo de um céu aberto nas viagens, você sempre dá um jeito de deixar tudo mais leve e mais bonito.",
        "Você construiu uma família cheia de risada, parceria e amor — e eu tenho muita sorte de fazer parte dela.",
      ],
    },
    {
      tipo: "par-fotos",
      fotos: [
        {
          src: "./img/foto-inverno.png",
          alt: "Minha mãe no meio, abraçada comigo e com minha irmã na neve",
          tag: "No frio",
          legenda: "Juntos até na neve — e você sempre esquentando tudo.",
          inclinacao: "-2deg",
          fita: "olive",
        },
        {
          src: "./img/foto-familia.png",
          alt: "Nossa família reunida sorrindo em um mirante cercado de verde",
          tag: "Família",
          legenda: "O time completo — a minha maior riqueza.",
          inclinacao: "1.8deg",
          fita: "kraft",
        },
      ],
    },
    {
      tipo: "texto",
      capitulo: "O seu brilho",
      paragrafos: [
        "Além de ser a melhor mãe do mundo, eu quero que você nunca se esqueça da mulher incrível que você é. Adoro te ver assim: leve, sorrindo no sol, feliz, cheia de vida e com essa luz brasileira que ninguém consegue imitar.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-praia-igreja.png",
      alt: "Minha mãe sorrindo radiante em um barco em frente à igrejinha na praia",
      tag: "Luz própria",
      legenda: "Esse sorriso no sol é uma das minhas coisas favoritas no mundo.",
      alinhamento: "left",
      inclinacao: "-1.5deg",
      fita: "terracotta",
    },
    {
      tipo: "texto",
      capitulo: "O amor que fica",
      paragrafos: [
        "Ver o cuidado que você tem com a gente — andando de mãos dadas, guiando sem nunca soltar — me ensina todos os dias o que significa amar de verdade. Espero sempre conseguir retribuir pelo menos um pouquinho de tudo o que você faz por nós.",
      ],
    },
    {
      tipo: "foto",
      src: "./img/foto-praia-maos-dadas.png",
      alt: "De mãos dadas na areia branca caminhando entre coqueiros em direção ao mar",
      tag: "De mãos dadas",
      legenda: "Que a vida continue te trazendo paz, mar calmo e dias de sol.",
      alinhamento: "center",
      inclinacao: "1.1deg",
      fita: "olive",
    },
  ],

  bilhetinhos: {
    eyebrow: "Pequenos lembretes na mesa",
    titulo: "Três coisas que eu talvez não diga o suficiente",
    itens: [
      {
        numero: "01",
        titulo: "Obrigado pela sua força",
        mensagem:
          "Você enfrenta tudo de cabeça erguida e ainda encontra energia para cuidar de todo mundo. Eu me inspiro muito em você.",
        inclinacao: "-1.4deg",
      },
      {
        numero: "02",
        titulo: "Obrigado por acreditar em mim",
        mensagem:
          "Mesmo quando eu duvido de mim mesmo, saber que você confia no meu caminho me dá coragem para ir além.",
        inclinacao: "0.8deg",
      },
      {
        numero: "03",
        titulo: "Obrigado por ser o nosso lar",
        mensagem:
          "Seu colo, sua voz e a sua presença fazem qualquer lugar do mundo parecer seguro. Eu te amo demais, Mãe.",
        inclinacao: "1.5deg",
      },
    ],
  },

  encerramento: {
    paragrafos: [
      "Obrigado por cada conselho, cada preocupação, cada ligação, cada abraço apertado e por nunca medir esforços pela nossa felicidade.",
      "Sempre que você quiser lembrar do quanto é amada e admirada, abre esse link de novo — ele vai ficar guardado aqui só para você.",
    ],
    despedida: "Com todo o meu amor,",
    assinatura: "Guilherme",
    ps: "P.S.: Pode tocar em qualquer foto para ver ela maior — e se quiser, lá embaixo tem um botão para imprimir ou salvar essa carta.",
  },
};
