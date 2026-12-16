// Catálogo fictício da loja (vitrine de teste) — preços em centavos
// (ex.: 8990 = R$ 89,90). Gerado por ../gerar-catalogo.py; para mudar
// produtos ou imagens, edite o gerador e rode de novo, ou edite aqui e
// replique lá. Marca, produtos, preços e links são de exemplo: nenhuma
// avaliação, venda ou "mais vendido" é inventado (destaque = curadoria).
//
// BANNERS_HERO: banners da primeira imagem (loop infinito, SEM autoplay).
// CATEGORIAS: { nome, icone, imagem, posicao, descricao, virtual } —
//   virtual = página montada por regra (Novidades/Ofertas).
// Produto: preco é o MENOR preço ("a partir de"); precosPorTamanho e
//   precosPorCor (quando existem) trazem os valores das variações.
//   precoAntigo gera selo de desconto e entra em Ofertas. criadoEm
//   alimenta Novidades. tamanhos[] = tamanhos que a peça tem;
//   tamanhosIndisponiveis[] = subconjunto esgotado (filtro "Indisponível"
//   e botão "Avise-me"). imagens[] = galeria (capa + detalhes com
//   posicao/zoom); as artes são ilustrações próprias em assets/catalogo/.
// Campos de lingerie: tipoPeca, tecido, bojo, aro, sustentacao,
//   modeloCalcinha, plusSize, ocasioes[], ficha { composicao, forro,
//   alca, fecho, alturaCintura, conteudoKit, cuidados }, medidasTipo
//   (qual tabela de medidas usar), conjuntoPar (id da peça que completa
//   o conjunto, ou null), kit { quantidade, precoPorPeca } ou null e
//   coresDetalhe [{ nome, hex }] alinhado com cores[].
// Achadinhos: precoReferencia + url de exemplo da Shopee; preço, frete,
//   cupom e troca são da Shopee/vendedor, nunca da loja própria.

const BANNERS_HERO = [
  {
    imagem: "assets/hero.jpg",
    posicao: "72% 18%",
    titulo: "Seu estilo, sua essência",
    subtitulo: "Lingerie, moda feminina e muito mais para você se sentir ainda mais incrível!",
    categoria: "Lingerie",
    botao: "Explorar coleção"
  },
  {
    imagem: "assets/produto-pijama.jpg",
    posicao: "center 22%",
    titulo: "Leveza para dormir",
    subtitulo: "Pijamas acetinados e camisolas fresquinhas, do seu jeitinho.",
    categoria: "Pijamas",
    botao: "Ver pijamas"
  },
  {
    imagem: "assets/produto-robe.jpg",
    posicao: "center 22%",
    titulo: "Toque de elegância",
    subtitulo: "Robes e peças fluidas para compor o seu momento.",
    categoria: "Roupas",
    botao: "Ver roupas"
  },
  {
    imagem: "assets/produto-body.jpg",
    posicao: "center 22%",
    titulo: "Renda que valoriza",
    subtitulo: "Bodies versáteis, sozinhos ou com o seu jeans favorito.",
    categoria: "Bodies",
    botao: "Ver bodies"
  },
  {
    imagem: "assets/ofertas.jpg",
    posicao: "78% 30%",
    titulo: "Ofertas especiais",
    subtitulo: "Achadinhos e preços que valem a pena, selecionados com carinho.",
    categoria: "Ofertas",
    botao: "Ver ofertas"
  }
];

const CATEGORIAS = [
  {
    nome: "Lingerie",
    icone: "👙",
    imagem: "assets/catalogo/conjunto-aurora-de-renda.svg",
    posicao: "center 42%",
    descricao: "Renda delicada e caimento que valoriza."
  },
  {
    nome: "Calcinhas",
    icone: "🩲",
    imagem: "assets/catalogo/kit-3-calcinhas-brisa-de-algodao.svg",
    posicao: "center 42%",
    descricao: "Conforto macio para o dia a dia."
  },
  {
    nome: "Pijamas",
    icone: "🌙",
    imagem: "assets/catalogo/pijama-cetim-aurora.svg",
    posicao: "center 42%",
    descricao: "Leveza e frescor para dormir bem."
  },
  {
    nome: "Roupas",
    icone: "👗",
    imagem: "assets/catalogo/vestido-slip-violeta-de-cetim.svg",
    posicao: "center 42%",
    descricao: "Peças fluidas e elegantes."
  },
  {
    nome: "Bodies",
    icone: "✨",
    imagem: "assets/catalogo/body-aurora-de-renda.svg",
    posicao: "center 42%",
    descricao: "Versáteis, do íntimo ao look."
  },
  {
    nome: "Acessórios",
    icone: "🎀",
    imagem: "assets/catalogo/cinta-liga-aurora-de-renda.svg",
    posicao: "center 42%",
    descricao: "O toque final da produção."
  },
  {
    nome: "Ofertas",
    icone: "🏷️",
    imagem: "assets/ofertas.jpg",
    posicao: "center 30%",
    descricao: "Preços especiais e achadinhos.",
    virtual: true
  },
  {
    nome: "Novidades",
    icone: "🌸",
    imagem: "assets/catalogo/pijama-jardim-estampado.svg",
    posicao: "center 42%",
    descricao: "O que chegou por último na loja.",
    virtual: true
  }
];

const PRODUTOS_PROPRIOS = [
  {
    id: "conjunto-aurora-de-renda",
    nome: "Conjunto Aurora de Renda",
    preco: 8990,
    precoAntigo: 11990,
    categoria: "Lingerie",
    tipoPeca: "Conjunto",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vinho",
      "Nude"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      }
    ],
    imagem: "assets/catalogo/conjunto-aurora-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/conjunto-aurora-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Conjunto Aurora de Renda"
      },
      {
        src: "assets/catalogo/conjunto-aurora-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Conjunto Aurora de Renda"
      },
      {
        src: "assets/catalogo/conjunto-aurora-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Conjunto Aurora de Renda"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Conjunto de renda delicada com bojo confortável e calcinha biquíni combinando.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Para presentear"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: "Cintura média",
      conteudoKit: "1 sutiã + 1 calcinha",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "conjunto",
    conjuntoPar: "calcinha-aurora-fio-de-renda",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-14",
    avaliacoes: []
  },
  {
    id: "sutia-serena-de-microfibra",
    nome: "Sutiã Serena de Microfibra",
    preco: 5490,
    categoria: "Lingerie",
    tipoPeca: "Sutiã",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/sutia-serena-de-microfibra.svg",
    imagens: [
      {
        src: "assets/catalogo/sutia-serena-de-microfibra.svg",
        posicao: "center 42%",
        alt: "Ilustração de Sutiã Serena de Microfibra"
      },
      {
        src: "assets/catalogo/sutia-serena-de-microfibra.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Sutiã Serena de Microfibra"
      },
      {
        src: "assets/catalogo/sutia-serena-de-microfibra.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Sutiã Serena de Microfibra"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Sutiã sem bojo e sem aro, de microfibra macia que não marca na roupa.",
    tecido: "Microfibra",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: null,
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: "calcinha-serena-biquini",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-10",
    avaliacoes: []
  },
  {
    id: "sutia-perola-com-bojo-removivel",
    nome: "Sutiã Pérola com Bojo Removível",
    preco: 6490,
    categoria: "Lingerie",
    tipoPeca: "Sutiã",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "P"
    ],
    cores: [
      "Branco",
      "Rosa",
      "Champagne"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      }
    ],
    imagem: "assets/catalogo/sutia-perola-com-bojo-removivel.svg",
    imagens: [
      {
        src: "assets/catalogo/sutia-perola-com-bojo-removivel.svg",
        posicao: "center 42%",
        alt: "Ilustração de Sutiã Pérola com Bojo Removível"
      },
      {
        src: "assets/catalogo/sutia-perola-com-bojo-removivel.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Sutiã Pérola com Bojo Removível"
      },
      {
        src: "assets/catalogo/sutia-perola-com-bojo-removivel.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Sutiã Pérola com Bojo Removível"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Bojo removível para você escolher o volume, com renda suave nas laterais.",
    tecido: "Renda",
    bojo: "Bojo removível",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Para presentear"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-05",
    avaliacoes: []
  },
  {
    id: "conjunto-violeta-de-renda",
    nome: "Conjunto Violeta de Renda",
    preco: 9490,
    precoAntigo: 12990,
    precosPorTamanho: {
      GG: 10490
    },
    categoria: "Lingerie",
    tipoPeca: "Conjunto",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/conjunto-violeta-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/conjunto-violeta-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Conjunto Violeta de Renda"
      },
      {
        src: "assets/catalogo/conjunto-violeta-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Conjunto Violeta de Renda"
      },
      {
        src: "assets/catalogo/conjunto-violeta-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Conjunto Violeta de Renda"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Conjunto em renda vinho com sustentação reforçada e calcinha fio combinando.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: "Fio",
    plusSize: true,
    ocasioes: [
      "Renda para ocasião especial",
      "Plus size"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: "Cintura média",
      conteudoKit: "1 sutiã + 1 calcinha",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "conjunto",
    conjuntoPar: "calcinha-violeta-fio-de-renda",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-13",
    avaliacoes: []
  },
  {
    id: "sutia-brisa-de-algodao",
    nome: "Sutiã Brisa de Algodão",
    preco: 4490,
    categoria: "Lingerie",
    tipoPeca: "Sutiã",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Cinza",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/sutia-brisa-de-algodao.svg",
    imagens: [
      {
        src: "assets/catalogo/sutia-brisa-de-algodao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Sutiã Brisa de Algodão"
      },
      {
        src: "assets/catalogo/sutia-brisa-de-algodao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Sutiã Brisa de Algodão"
      },
      {
        src: "assets/catalogo/sutia-brisa-de-algodao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Sutiã Brisa de Algodão"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Algodão respirável, sem aro e sem bojo, para o conforto de todo dia.",
    tecido: "Algodão",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: null,
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-11-28",
    avaliacoes: []
  },
  {
    id: "conjunto-lotus-de-tule-bordado",
    nome: "Conjunto Lótus de Tule Bordado",
    preco: 8490,
    categoria: "Lingerie",
    tipoPeca: "Conjunto",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "M"
    ],
    cores: [
      "Lilás",
      "Branco",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/conjunto-lotus-de-tule-bordado.svg",
    imagens: [
      {
        src: "assets/catalogo/conjunto-lotus-de-tule-bordado.svg",
        posicao: "center 42%",
        alt: "Ilustração de Conjunto Lótus de Tule Bordado"
      },
      {
        src: "assets/catalogo/conjunto-lotus-de-tule-bordado.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Conjunto Lótus de Tule Bordado"
      },
      {
        src: "assets/catalogo/conjunto-lotus-de-tule-bordado.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Conjunto Lótus de Tule Bordado"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Tule bordado leve com aro de sustentação e calcinha biquíni de renda.",
    tecido: "Tule bordado",
    bojo: "Sem bojo",
    aro: "Com aro",
    sustentacao: "Média",
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Tule de poliamida bordado com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: "Cintura média",
      conteudoKit: "1 sutiã + 1 calcinha",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "conjunto",
    conjuntoPar: "calcinha-lotus-calecon",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-08",
    avaliacoes: []
  },
  {
    id: "sutia-ambar-de-sustentacao",
    nome: "Sutiã Âmbar de Sustentação",
    preco: 6990,
    precoAntigo: 8990,
    precosPorTamanho: {
      GG: 7490
    },
    categoria: "Lingerie",
    tipoPeca: "Sutiã",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Nude",
      "Marrom"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Marrom",
        hex: "#7a4a35"
      }
    ],
    imagem: "assets/catalogo/sutia-ambar-de-sustentacao.svg",
    imagens: [
      {
        src: "assets/catalogo/sutia-ambar-de-sustentacao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Sutiã Âmbar de Sustentação"
      },
      {
        src: "assets/catalogo/sutia-ambar-de-sustentacao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Sutiã Âmbar de Sustentação"
      },
      {
        src: "assets/catalogo/sutia-ambar-de-sustentacao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Sutiã Âmbar de Sustentação"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Laterais mais largas e alças reforçadas para sustentação alta com conforto.",
    tecido: "Microfibra",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: null,
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-02",
    avaliacoes: []
  },
  {
    id: "top-jardim-de-renda",
    nome: "Top Jardim de Renda",
    preco: 4990,
    categoria: "Lingerie",
    tipoPeca: "Top",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Vermelho",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/top-jardim-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/top-jardim-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Top Jardim de Renda"
      },
      {
        src: "assets/catalogo/top-jardim-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Top Jardim de Renda"
      },
      {
        src: "assets/catalogo/top-jardim-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Top Jardim de Renda"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Top de renda sem aro, para usar por baixo ou compondo o look.",
    tecido: "Renda",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: "Fixa",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: "calcinha-jardim-de-renda",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-11",
    avaliacoes: []
  },
  {
    id: "calcinha-serena-biquini",
    nome: "Calcinha Serena Biquíni",
    preco: 2990,
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/calcinha-serena-biquini.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-serena-biquini.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Serena Biquíni"
      },
      {
        src: "assets/catalogo/calcinha-serena-biquini.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Serena Biquíni"
      },
      {
        src: "assets/catalogo/calcinha-serena-biquini.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Serena Biquíni"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Microfibra macia de corte biquíni, feita para não marcar na roupa.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: "sutia-serena-de-microfibra",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-10",
    avaliacoes: []
  },
  {
    id: "calcinha-aurora-fio-de-renda",
    nome: "Calcinha Aurora Fio de Renda",
    preco: 3490,
    precoAntigo: 4490,
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vinho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      }
    ],
    imagem: "assets/catalogo/calcinha-aurora-fio-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-aurora-fio-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Aurora Fio de Renda"
      },
      {
        src: "assets/catalogo/calcinha-aurora-fio-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Aurora Fio de Renda"
      },
      {
        src: "assets/catalogo/calcinha-aurora-fio-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Aurora Fio de Renda"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Fio de renda macia com laterais fininhas e forro de algodão.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Fio",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Não marca na roupa"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: "conjunto-aurora-de-renda",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-06",
    avaliacoes: []
  },
  {
    id: "kit-3-calcinhas-brisa-de-algodao",
    nome: "Kit 3 Calcinhas Brisa de Algodão",
    preco: 5990,
    categoria: "Calcinhas",
    tipoPeca: "Kit",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Rosa",
      "Cinza"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      }
    ],
    imagem: "assets/catalogo/kit-3-calcinhas-brisa-de-algodao.svg",
    imagens: [
      {
        src: "assets/catalogo/kit-3-calcinhas-brisa-de-algodao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 3 Calcinhas Brisa de Algodão"
      },
      {
        src: "assets/catalogo/kit-3-calcinhas-brisa-de-algodao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 3 Calcinhas Brisa de Algodão"
      },
      {
        src: "assets/catalogo/kit-3-calcinhas-brisa-de-algodao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 3 Calcinhas Brisa de Algodão"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Três calcinhas de algodão respirável para a semana toda, sem apertar.",
    tecido: "Algodão",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Para presentear"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "3 peças (cores conforme a foto)",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: {
      quantidade: 3,
      precoPorPeca: 1997
    },
    destaque: true,
    criadoEm: "2026-12-12",
    avaliacoes: []
  },
  {
    id: "calcinha-perola-cintura-alta",
    nome: "Calcinha Pérola Cintura Alta",
    preco: 3990,
    precoAntigo: 4990,
    precosPorTamanho: {
      GG: 4290
    },
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/calcinha-perola-cintura-alta.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-perola-cintura-alta.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Pérola Cintura Alta"
      },
      {
        src: "assets/catalogo/calcinha-perola-cintura-alta.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Pérola Cintura Alta"
      },
      {
        src: "assets/catalogo/calcinha-perola-cintura-alta.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Pérola Cintura Alta"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Cintura alta que abraça a barriga com conforto, sem enrolar.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Cintura alta",
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura alta",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-03",
    avaliacoes: []
  },
  {
    id: "calcinha-jardim-de-renda",
    nome: "Calcinha Jardim de Renda",
    preco: 3290,
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "P"
    ],
    cores: [
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/calcinha-jardim-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-jardim-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Jardim de Renda"
      },
      {
        src: "assets/catalogo/calcinha-jardim-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Jardim de Renda"
      },
      {
        src: "assets/catalogo/calcinha-jardim-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Jardim de Renda"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Renda floral delicada com lacinho na frente e forro de algodão.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: "top-jardim-de-renda",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-11",
    avaliacoes: []
  },
  {
    id: "calcinha-violeta-fio-de-renda",
    nome: "Calcinha Violeta Fio de Renda",
    preco: 3190,
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/calcinha-violeta-fio-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-violeta-fio-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Violeta Fio de Renda"
      },
      {
        src: "assets/catalogo/calcinha-violeta-fio-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Violeta Fio de Renda"
      },
      {
        src: "assets/catalogo/calcinha-violeta-fio-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Violeta Fio de Renda"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Fio rendado da mesma linha do conjunto Violeta, com elástico suave.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Fio",
    plusSize: true,
    ocasioes: [
      "Renda para ocasião especial",
      "Plus size"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: "conjunto-violeta-de-renda",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-13",
    avaliacoes: []
  },
  {
    id: "kit-5-calcinhas-essencial-sem-costura",
    nome: "Kit 5 Calcinhas Essencial Sem Costura",
    preco: 7990,
    precoAntigo: 9990,
    categoria: "Calcinhas",
    tipoPeca: "Kit",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/kit-5-calcinhas-essencial-sem-costura.svg",
    imagens: [
      {
        src: "assets/catalogo/kit-5-calcinhas-essencial-sem-costura.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 5 Calcinhas Essencial Sem Costura"
      },
      {
        src: "assets/catalogo/kit-5-calcinhas-essencial-sem-costura.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 5 Calcinhas Essencial Sem Costura"
      },
      {
        src: "assets/catalogo/kit-5-calcinhas-essencial-sem-costura.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 5 Calcinhas Essencial Sem Costura"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Cinco calcinhas sem costura que somem embaixo da roupa justa.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "5 peças (cores conforme a foto)",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: {
      quantidade: 5,
      precoPorPeca: 1598
    },
    destaque: false,
    criadoEm: "2026-11-30",
    avaliacoes: []
  },
  {
    id: "calcinha-lotus-calecon",
    nome: "Calcinha Lótus Caleçon",
    preco: 3790,
    categoria: "Calcinhas",
    tipoPeca: "Calcinha",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [
      "GG"
    ],
    cores: [
      "Lilás",
      "Branco",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/calcinha-lotus-calecon.svg",
    imagens: [
      {
        src: "assets/catalogo/calcinha-lotus-calecon.svg",
        posicao: "center 42%",
        alt: "Ilustração de Calcinha Lótus Caleçon"
      },
      {
        src: "assets/catalogo/calcinha-lotus-calecon.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Calcinha Lótus Caleçon"
      },
      {
        src: "assets/catalogo/calcinha-lotus-calecon.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Calcinha Lótus Caleçon"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Caleçon de renda com cobertura maior e caimento soltinho.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Caleçon",
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: "conjunto-lotus-de-tule-bordado",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-08",
    avaliacoes: []
  },
  {
    id: "pijama-cetim-aurora",
    nome: "Pijama Cetim Aurora",
    preco: 10990,
    precoAntigo: 13990,
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Champagne",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/pijama-cetim-aurora.svg",
    imagens: [
      {
        src: "assets/catalogo/pijama-cetim-aurora.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama Cetim Aurora"
      },
      {
        src: "assets/catalogo/pijama-cetim-aurora.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama Cetim Aurora"
      },
      {
        src: "assets/catalogo/pijama-cetim-aurora.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama Cetim Aurora"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Camisa de cetim com botões e short soltinho, brilho suave e toque fresco.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear",
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: "Botões na frente",
      alturaCintura: null,
      conteudoKit: "1 camisa + 1 short",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "pijama",
    conjuntoPar: "robe-aurora-de-cetim",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-14",
    avaliacoes: []
  },
  {
    id: "camisola-serena-de-cetim",
    nome: "Camisola Serena de Cetim",
    preco: 6990,
    categoria: "Pijamas",
    tipoPeca: "Camisola",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Champagne",
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/camisola-serena-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/camisola-serena-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Camisola Serena de Cetim"
      },
      {
        src: "assets/catalogo/camisola-serena-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Camisola Serena de Cetim"
      },
      {
        src: "assets/catalogo/camisola-serena-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Camisola Serena de Cetim"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Camisola fluida de cetim com renda no decote e alças reguláveis.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "pijama",
    conjuntoPar: "robe-serena-de-renda",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-09",
    avaliacoes: []
  },
  {
    id: "pijama-brisa-de-algodao",
    nome: "Pijama Brisa de Algodão",
    preco: 8990,
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Lilás",
      "Cinza",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/pijama-brisa-de-algodao.svg",
    imagens: [
      {
        src: "assets/catalogo/pijama-brisa-de-algodao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama Brisa de Algodão"
      },
      {
        src: "assets/catalogo/pijama-brisa-de-algodao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama Brisa de Algodão"
      },
      {
        src: "assets/catalogo/pijama-brisa-de-algodao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama Brisa de Algodão"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Algodão macio de manga curta e calça comprida, para dormir sem calor.",
    tecido: "Algodão",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: null,
      alca: null,
      fecho: "Botões na frente",
      alturaCintura: null,
      conteudoKit: "1 camisa + 1 calça",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-01",
    avaliacoes: []
  },
  {
    id: "camisola-violeta-de-renda",
    nome: "Camisola Violeta de Renda",
    preco: 7490,
    precoAntigo: 9490,
    precosPorTamanho: {
      GG: 7990
    },
    categoria: "Pijamas",
    tipoPeca: "Camisola",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/camisola-violeta-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/camisola-violeta-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Camisola Violeta de Renda"
      },
      {
        src: "assets/catalogo/camisola-violeta-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Camisola Violeta de Renda"
      },
      {
        src: "assets/catalogo/camisola-violeta-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Camisola Violeta de Renda"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Camisola vinho com renda no busto e caimento que acompanha o corpo.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Renda para ocasião especial",
      "Plus size"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-07",
    avaliacoes: []
  },
  {
    id: "short-doll-lotus-de-viscose",
    nome: "Short Doll Lótus de Viscose",
    preco: 6490,
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "M"
    ],
    cores: [
      "Rosa claro",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa claro",
        hex: "#f6cdd8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/short-doll-lotus-de-viscose.svg",
    imagens: [
      {
        src: "assets/catalogo/short-doll-lotus-de-viscose.svg",
        posicao: "center 42%",
        alt: "Ilustração de Short Doll Lótus de Viscose"
      },
      {
        src: "assets/catalogo/short-doll-lotus-de-viscose.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Short Doll Lótus de Viscose"
      },
      {
        src: "assets/catalogo/short-doll-lotus-de-viscose.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Short Doll Lótus de Viscose"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Blusinha e short de viscose fresquinha, com renda delicada nas barras.",
    tecido: "Viscose",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Viscose leve e respirável",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 blusa + 1 short",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-04",
    avaliacoes: []
  },
  {
    id: "pijama-longo-perola",
    nome: "Pijama Longo Pérola",
    preco: 11990,
    precosPorTamanho: {
      GG: 12490
    },
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Cinza",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/pijama-longo-perola.svg",
    imagens: [
      {
        src: "assets/catalogo/pijama-longo-perola.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama Longo Pérola"
      },
      {
        src: "assets/catalogo/pijama-longo-perola.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama Longo Pérola"
      },
      {
        src: "assets/catalogo/pijama-longo-perola.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama Longo Pérola"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Pijama longo de malha quentinha com punhos, para as noites mais frias.",
    tecido: "Malha",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Malha de algodão com poliéster",
      forro: null,
      alca: null,
      fecho: "Botões na frente",
      alturaCintura: null,
      conteudoKit: "1 camisa + 1 calça",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-11-27",
    avaliacoes: []
  },
  {
    id: "camisola-ambar-de-tule-e-renda",
    nome: "Camisola Âmbar de Tule e Renda",
    preco: 7990,
    precoAntigo: 9990,
    categoria: "Pijamas",
    tipoPeca: "Camisola",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vermelho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      }
    ],
    imagem: "assets/catalogo/camisola-ambar-de-tule-e-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/camisola-ambar-de-tule-e-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Camisola Âmbar de Tule e Renda"
      },
      {
        src: "assets/catalogo/camisola-ambar-de-tule-e-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Camisola Âmbar de Tule e Renda"
      },
      {
        src: "assets/catalogo/camisola-ambar-de-tule-e-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Camisola Âmbar de Tule e Renda"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Tule leve com renda bordada e fenda lateral discreta.",
    tecido: "Tule bordado",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Para presentear"
    ],
    ficha: {
      composicao: "Tule de poliamida bordado com elastano",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-05",
    avaliacoes: []
  },
  {
    id: "pijama-jardim-estampado",
    nome: "Pijama Jardim Estampado",
    preco: 8490,
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/pijama-jardim-estampado.svg",
    imagens: [
      {
        src: "assets/catalogo/pijama-jardim-estampado.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama Jardim Estampado"
      },
      {
        src: "assets/catalogo/pijama-jardim-estampado.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama Jardim Estampado"
      },
      {
        src: "assets/catalogo/pijama-jardim-estampado.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama Jardim Estampado"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Estampa floral suave em algodão, camisa soltinha e short combinando.",
    tecido: "Algodão",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Para presentear"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: null,
      alca: null,
      fecho: "Botões na frente",
      alturaCintura: null,
      conteudoKit: "1 camisa + 1 short",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-15",
    avaliacoes: []
  },
  {
    id: "robe-aurora-de-cetim",
    nome: "Robe Aurora de Cetim",
    preco: 8990,
    categoria: "Roupas",
    tipoPeca: "Robe",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Champagne",
      "Preto",
      "Vinho"
    ],
    coresDetalhe: [
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      }
    ],
    imagem: "assets/catalogo/robe-aurora-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/robe-aurora-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Robe Aurora de Cetim"
      },
      {
        src: "assets/catalogo/robe-aurora-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Robe Aurora de Cetim"
      },
      {
        src: "assets/catalogo/robe-aurora-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Robe Aurora de Cetim"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Robe de cetim com amarração na cintura, para compor pijama e camisola.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: "pijama-cetim-aurora",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-14",
    avaliacoes: []
  },
  {
    id: "robe-serena-de-renda",
    nome: "Robe Serena de Renda",
    preco: 8490,
    categoria: "Roupas",
    tipoPeca: "Robe",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/robe-serena-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/robe-serena-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Robe Serena de Renda"
      },
      {
        src: "assets/catalogo/robe-serena-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Robe Serena de Renda"
      },
      {
        src: "assets/catalogo/robe-serena-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Robe Serena de Renda"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Robe curto com mangas de renda, leve e elegante para o pós-banho.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: "camisola-serena-de-cetim",
    kit: null,
    destaque: false,
    criadoEm: "2026-12-09",
    avaliacoes: []
  },
  {
    id: "vestido-slip-violeta-de-cetim",
    nome: "Vestido Slip Violeta de Cetim",
    preco: 12990,
    precoAntigo: 15990,
    precosPorTamanho: {
      GG: 13990
    },
    categoria: "Roupas",
    tipoPeca: "Vestido",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/vestido-slip-violeta-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/vestido-slip-violeta-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Vestido Slip Violeta de Cetim"
      },
      {
        src: "assets/catalogo/vestido-slip-violeta-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Vestido Slip Violeta de Cetim"
      },
      {
        src: "assets/catalogo/vestido-slip-violeta-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Vestido Slip Violeta de Cetim"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Vestido slip de cetim com alças finas e caimento fluido no corpo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Para presentear",
      "Plus size"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: true,
    criadoEm: "2026-12-12",
    avaliacoes: []
  },
  {
    id: "blusa-perola-de-cetim",
    nome: "Blusa Pérola de Cetim",
    preco: 7990,
    categoria: "Roupas",
    tipoPeca: "Blusa",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Champagne",
      "Branco",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/blusa-perola-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/blusa-perola-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Blusa Pérola de Cetim"
      },
      {
        src: "assets/catalogo/blusa-perola-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Blusa Pérola de Cetim"
      },
      {
        src: "assets/catalogo/blusa-perola-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Blusa Pérola de Cetim"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Blusa de cetim com decote suave, do trabalho ao jantar.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-02",
    avaliacoes: []
  },
  {
    id: "saia-midi-brisa-de-cetim",
    nome: "Saia Midi Brisa de Cetim",
    preco: 8990,
    categoria: "Roupas",
    tipoPeca: "Saia",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "G"
    ],
    cores: [
      "Rosa",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/saia-midi-brisa-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/saia-midi-brisa-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Saia Midi Brisa de Cetim"
      },
      {
        src: "assets/catalogo/saia-midi-brisa-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Saia Midi Brisa de Cetim"
      },
      {
        src: "assets/catalogo/saia-midi-brisa-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Saia Midi Brisa de Cetim"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Saia midi fluida com elástico na cintura e brilho discreto.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: "Cintura alta",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-06",
    avaliacoes: []
  },
  {
    id: "vestido-jardim-de-viscose",
    nome: "Vestido Jardim de Viscose",
    preco: 11990,
    precoAntigo: 14990,
    categoria: "Roupas",
    tipoPeca: "Vestido",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/vestido-jardim-de-viscose.svg",
    imagens: [
      {
        src: "assets/catalogo/vestido-jardim-de-viscose.svg",
        posicao: "center 42%",
        alt: "Ilustração de Vestido Jardim de Viscose"
      },
      {
        src: "assets/catalogo/vestido-jardim-de-viscose.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Vestido Jardim de Viscose"
      },
      {
        src: "assets/catalogo/vestido-jardim-de-viscose.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Vestido Jardim de Viscose"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Vestido soltinho de viscose com estampa floral e bolsos laterais.",
    tecido: "Viscose",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Viscose leve e respirável",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-10",
    avaliacoes: []
  },
  {
    id: "top-cropped-lotus-de-renda",
    nome: "Top Cropped Lótus de Renda",
    preco: 5990,
    categoria: "Roupas",
    tipoPeca: "Top",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Branco",
      "Lilás"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      }
    ],
    imagem: "assets/catalogo/top-cropped-lotus-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/top-cropped-lotus-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Top Cropped Lótus de Renda"
      },
      {
        src: "assets/catalogo/top-cropped-lotus-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Top Cropped Lótus de Renda"
      },
      {
        src: "assets/catalogo/top-cropped-lotus-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Top Cropped Lótus de Renda"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Cropped de renda para compor com jeans, saia ou alfaiataria.",
    tecido: "Renda",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: "Fixa",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-03",
    avaliacoes: []
  },
  {
    id: "short-ambar-de-alfaiataria",
    nome: "Short Âmbar de Alfaiataria",
    preco: 8490,
    precosPorTamanho: {
      GG: 8990
    },
    categoria: "Roupas",
    tipoPeca: "Short",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [
      "M"
    ],
    cores: [
      "Marrom",
      "Preto",
      "Nude"
    ],
    coresDetalhe: [
      {
        nome: "Marrom",
        hex: "#7a4a35"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      }
    ],
    imagem: "assets/catalogo/short-ambar-de-alfaiataria.svg",
    imagens: [
      {
        src: "assets/catalogo/short-ambar-de-alfaiataria.svg",
        posicao: "center 42%",
        alt: "Ilustração de Short Âmbar de Alfaiataria"
      },
      {
        src: "assets/catalogo/short-ambar-de-alfaiataria.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Short Âmbar de Alfaiataria"
      },
      {
        src: "assets/catalogo/short-ambar-de-alfaiataria.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Short Âmbar de Alfaiataria"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Short de alfaiataria com cintura alta e caimento estruturado.",
    tecido: "Alfaiataria",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Tecido de alfaiataria com elastano",
      forro: null,
      alca: null,
      fecho: "Zíper e botão",
      alturaCintura: "Cintura alta",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-11-29",
    avaliacoes: []
  },
  {
    id: "body-aurora-de-renda",
    nome: "Body Aurora de Renda",
    preco: 7990,
    precoAntigo: 9990,
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vinho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      }
    ],
    imagem: "assets/catalogo/body-aurora-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/body-aurora-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Aurora de Renda"
      },
      {
        src: "assets/catalogo/body-aurora-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Aurora de Renda"
      },
      {
        src: "assets/catalogo/body-aurora-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Aurora de Renda"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Body de renda com bojo, para usar sozinho ou com o jeans favorito.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: "cinta-liga-aurora-de-renda",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-13",
    avaliacoes: []
  },
  {
    id: "body-serena-de-microfibra",
    nome: "Body Serena de Microfibra",
    preco: 6990,
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/body-serena-de-microfibra.svg",
    imagens: [
      {
        src: "assets/catalogo/body-serena-de-microfibra.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Serena de Microfibra"
      },
      {
        src: "assets/catalogo/body-serena-de-microfibra.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Serena de Microfibra"
      },
      {
        src: "assets/catalogo/body-serena-de-microfibra.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Serena de Microfibra"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Body básico sem bojo, de microfibra que não marca e abraça sem apertar.",
    tecido: "Microfibra",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-08",
    avaliacoes: []
  },
  {
    id: "body-perola-de-cetim",
    nome: "Body Pérola de Cetim",
    preco: 8490,
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "P"
    ],
    cores: [
      "Champagne",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/body-perola-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/body-perola-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Pérola de Cetim"
      },
      {
        src: "assets/catalogo/body-perola-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Pérola de Cetim"
      },
      {
        src: "assets/catalogo/body-perola-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Pérola de Cetim"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Cetim com brilho suave e decote drapeado, fechamento prático embaixo.",
    tecido: "Cetim",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-04",
    avaliacoes: []
  },
  {
    id: "body-violeta-plus-de-renda",
    nome: "Body Violeta Plus de Renda",
    preco: 8990,
    precoAntigo: 10990,
    precosPorTamanho: {
      GG: 9490
    },
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/body-violeta-plus-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/body-violeta-plus-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Violeta Plus de Renda"
      },
      {
        src: "assets/catalogo/body-violeta-plus-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Violeta Plus de Renda"
      },
      {
        src: "assets/catalogo/body-violeta-plus-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Violeta Plus de Renda"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Renda com sustentação reforçada, pensado para corpos plus size.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Renda para ocasião especial",
      "Plus size"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: true,
    criadoEm: "2026-12-11",
    avaliacoes: []
  },
  {
    id: "body-brisa-de-algodao",
    nome: "Body Brisa de Algodão",
    preco: 7490,
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Cinza",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/body-brisa-de-algodao.svg",
    imagens: [
      {
        src: "assets/catalogo/body-brisa-de-algodao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Brisa de Algodão"
      },
      {
        src: "assets/catalogo/body-brisa-de-algodao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Brisa de Algodão"
      },
      {
        src: "assets/catalogo/body-brisa-de-algodao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Brisa de Algodão"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Manga longa de algodão macio, básico que combina com tudo.",
    tecido: "Algodão",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-11-26",
    avaliacoes: []
  },
  {
    id: "body-lotus-de-tule-bordado",
    nome: "Body Lótus de Tule Bordado",
    preco: 8290,
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Lilás",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/body-lotus-de-tule-bordado.svg",
    imagens: [
      {
        src: "assets/catalogo/body-lotus-de-tule-bordado.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Lótus de Tule Bordado"
      },
      {
        src: "assets/catalogo/body-lotus-de-tule-bordado.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Lótus de Tule Bordado"
      },
      {
        src: "assets/catalogo/body-lotus-de-tule-bordado.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Lótus de Tule Bordado"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Tule bordado com aro de sustentação e transparência na medida certa.",
    tecido: "Tule bordado",
    bojo: "Sem bojo",
    aro: "Com aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Tule de poliamida bordado com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-07",
    avaliacoes: []
  },
  {
    id: "body-ambar-modelador-leve",
    nome: "Body Âmbar Modelador Leve",
    preco: 9490,
    precoAntigo: 11990,
    precosPorTamanho: {
      GG: 9990
    },
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/body-ambar-modelador-leve.svg",
    imagens: [
      {
        src: "assets/catalogo/body-ambar-modelador-leve.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Âmbar Modelador Leve"
      },
      {
        src: "assets/catalogo/body-ambar-modelador-leve.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Âmbar Modelador Leve"
      },
      {
        src: "assets/catalogo/body-ambar-modelador-leve.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Âmbar Modelador Leve"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Compressão leve que alisa a silhueta sem tirar o conforto.",
    tecido: "Microfibra",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Alta",
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Não marca na roupa",
      "Plus size",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-01",
    avaliacoes: []
  },
  {
    id: "body-jardim-de-renda",
    nome: "Body Jardim de Renda",
    preco: 7690,
    precosPorCor: {
      Vermelho: 7990
    },
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [
      "GG"
    ],
    cores: [
      "Rosa",
      "Vermelho",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/body-jardim-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/body-jardim-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Jardim de Renda"
      },
      {
        src: "assets/catalogo/body-jardim-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Jardim de Renda"
      },
      {
        src: "assets/catalogo/body-jardim-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Jardim de Renda"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Renda floral com bojo removível e alças reguláveis.",
    tecido: "Renda",
    bojo: "Bojo removível",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Para presentear"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-15",
    avaliacoes: []
  },
  {
    id: "cinta-liga-aurora-de-renda",
    nome: "Cinta-Liga Aurora de Renda",
    preco: 4490,
    categoria: "Acessórios",
    tipoPeca: "Cinta-liga",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vinho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      }
    ],
    imagem: "assets/catalogo/cinta-liga-aurora-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/cinta-liga-aurora-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Cinta-Liga Aurora de Renda"
      },
      {
        src: "assets/catalogo/cinta-liga-aurora-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Cinta-Liga Aurora de Renda"
      },
      {
        src: "assets/catalogo/cinta-liga-aurora-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Cinta-Liga Aurora de Renda"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Cinta-liga de renda com presilhas reguláveis, o toque final da produção.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Para presentear"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: null,
      fecho: "Colchetes e presilhas reguláveis",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: "body-aurora-de-renda",
    kit: null,
    destaque: true,
    criadoEm: "2026-12-13",
    avaliacoes: []
  },
  {
    id: "meia-7-8-perola-de-renda",
    nome: "Meia 7/8 Pérola de Renda",
    preco: 3990,
    precoAntigo: 4990,
    categoria: "Acessórios",
    tipoPeca: "Meia",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Branco",
      "Nude"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      }
    ],
    imagem: "assets/catalogo/meia-7-8-perola-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/meia-7-8-perola-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Meia 7/8 Pérola de Renda"
      },
      {
        src: "assets/catalogo/meia-7-8-perola-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Meia 7/8 Pérola de Renda"
      },
      {
        src: "assets/catalogo/meia-7-8-perola-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Meia 7/8 Pérola de Renda"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Meia 7/8 com faixa de renda que segura sem apertar a coxa.",
    tecido: "Poliamida",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Poliamida com elastano",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-05",
    avaliacoes: []
  },
  {
    id: "meia-calca-serena-fio-20",
    nome: "Meia-Calça Serena Fio 20",
    preco: 3490,
    categoria: "Acessórios",
    tipoPeca: "Meia",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/meia-calca-serena-fio-20.svg",
    imagens: [
      {
        src: "assets/catalogo/meia-calca-serena-fio-20.svg",
        posicao: "center 42%",
        alt: "Ilustração de Meia-Calça Serena Fio 20"
      },
      {
        src: "assets/catalogo/meia-calca-serena-fio-20.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Meia-Calça Serena Fio 20"
      },
      {
        src: "assets/catalogo/meia-calca-serena-fio-20.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Meia-Calça Serena Fio 20"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Fio 20 com transparência natural e cós confortável que não enrola.",
    tecido: "Poliamida",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Poliamida com elastano",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: "Cós médio",
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-02",
    avaliacoes: []
  },
  {
    id: "kit-2-meias-brisa-de-algodao",
    nome: "Kit 2 Meias Brisa de Algodão",
    preco: 2990,
    categoria: "Acessórios",
    tipoPeca: "Kit",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Rosa",
      "Cinza"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      }
    ],
    imagem: "assets/catalogo/kit-2-meias-brisa-de-algodao.svg",
    imagens: [
      {
        src: "assets/catalogo/kit-2-meias-brisa-de-algodao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 2 Meias Brisa de Algodão"
      },
      {
        src: "assets/catalogo/kit-2-meias-brisa-de-algodao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 2 Meias Brisa de Algodão"
      },
      {
        src: "assets/catalogo/kit-2-meias-brisa-de-algodao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 2 Meias Brisa de Algodão"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Duas meias de algodão macio para o dia a dia, sem apertar o tornozelo.",
    tecido: "Algodão",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "2 peças (cores conforme a foto)",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: {
      quantidade: 2,
      precoPorPeca: 1495
    },
    destaque: false,
    criadoEm: "2026-11-28",
    avaliacoes: []
  },
  {
    id: "mascara-de-dormir-lotus-de-cetim",
    nome: "Máscara de Dormir Lótus de Cetim",
    preco: 2990,
    categoria: "Acessórios",
    tipoPeca: "Máscara de dormir",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Lilás",
      "Rosa",
      "Preto"
    ],
    coresDetalhe: [
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      }
    ],
    imagem: "assets/catalogo/mascara-de-dormir-lotus-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/mascara-de-dormir-lotus-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Máscara de Dormir Lótus de Cetim"
      },
      {
        src: "assets/catalogo/mascara-de-dormir-lotus-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Máscara de Dormir Lótus de Cetim"
      },
      {
        src: "assets/catalogo/mascara-de-dormir-lotus-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Máscara de Dormir Lótus de Cetim"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Cetim macio que bloqueia a luz sem marcar a pele, com elástico suave.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear",
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: true,
    criadoEm: "2026-12-12",
    avaliacoes: []
  },
  {
    id: "saquinho-organizador-jardim",
    nome: "Saquinho Organizador Jardim",
    preco: 2490,
    precoAntigo: 3290,
    categoria: "Acessórios",
    tipoPeca: "Saquinho",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/saquinho-organizador-jardim.svg",
    imagens: [
      {
        src: "assets/catalogo/saquinho-organizador-jardim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Saquinho Organizador Jardim"
      },
      {
        src: "assets/catalogo/saquinho-organizador-jardim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Saquinho Organizador Jardim"
      },
      {
        src: "assets/catalogo/saquinho-organizador-jardim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Saquinho Organizador Jardim"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Saquinho de tecido com renda para guardar e lavar peças delicadas.",
    tecido: "Tule",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear",
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Tule de poliamida",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-06",
    avaliacoes: []
  },
  {
    id: "laco-violeta-de-cetim",
    nome: "Laço Violeta de Cetim",
    preco: 1990,
    categoria: "Acessórios",
    tipoPeca: "Laço",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vinho",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/laco-violeta-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/laco-violeta-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Laço Violeta de Cetim"
      },
      {
        src: "assets/catalogo/laco-violeta-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Laço Violeta de Cetim"
      },
      {
        src: "assets/catalogo/laco-violeta-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Laço Violeta de Cetim"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Laço de cetim com presilha firme, para cabelo ou para fechar o presente.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-09",
    avaliacoes: []
  },
  {
    id: "cinta-liga-ambar-com-meia-7-8",
    nome: "Cinta-Liga Âmbar com Meia 7/8",
    preco: 6490,
    precoAntigo: 7990,
    categoria: "Acessórios",
    tipoPeca: "Cinta-liga",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [
      "G"
    ],
    cores: [
      "Preto",
      "Vermelho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      }
    ],
    imagem: "assets/catalogo/cinta-liga-ambar-com-meia-7-8.svg",
    imagens: [
      {
        src: "assets/catalogo/cinta-liga-ambar-com-meia-7-8.svg",
        posicao: "center 42%",
        alt: "Ilustração de Cinta-Liga Âmbar com Meia 7/8"
      },
      {
        src: "assets/catalogo/cinta-liga-ambar-com-meia-7-8.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Cinta-Liga Âmbar com Meia 7/8"
      },
      {
        src: "assets/catalogo/cinta-liga-ambar-com-meia-7-8.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Cinta-Liga Âmbar com Meia 7/8"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Cinta-liga rendada acompanhada de meia 7/8 combinando.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial",
      "Para presentear"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: null,
      fecho: "Colchetes e presilhas reguláveis",
      alturaCintura: null,
      conteudoKit: "1 cinta-liga + 1 par de meias 7/8",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: {
      quantidade: 2,
      precoPorPeca: 3245
    },
    destaque: false,
    criadoEm: "2026-12-10",
    avaliacoes: []
  }
];

const ACHADINHOS = [
  {
    id: "achadinho-conjunto-de-renda-floral",
    nome: "Conjunto de Renda Floral",
    precoReferencia: 3990,
    url: "https://shopee.com.br",
    categoria: "Lingerie",
    tipoPeca: "Conjunto",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vermelho",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/achadinho-conjunto-de-renda-floral.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-conjunto-de-renda-floral.svg",
        posicao: "center 42%",
        alt: "Ilustração de Conjunto de Renda Floral"
      },
      {
        src: "assets/catalogo/achadinho-conjunto-de-renda-floral.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Conjunto de Renda Floral"
      },
      {
        src: "assets/catalogo/achadinho-conjunto-de-renda-floral.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Conjunto de Renda Floral"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Conjunto rendado com bojo, em várias cores no anúncio. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: "Cintura média",
      conteudoKit: "1 sutiã + 1 calcinha",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "conjunto",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-12",
    avaliacoes: []
  },
  {
    id: "achadinho-sutia-sem-aro-de-conforto",
    nome: "Sutiã Sem Aro de Conforto",
    precoReferencia: 2790,
    url: "https://shopee.com.br",
    categoria: "Lingerie",
    tipoPeca: "Sutiã",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/achadinho-sutia-sem-aro-de-conforto.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-sutia-sem-aro-de-conforto.svg",
        posicao: "center 42%",
        alt: "Ilustração de Sutiã Sem Aro de Conforto"
      },
      {
        src: "assets/catalogo/achadinho-sutia-sem-aro-de-conforto.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Sutiã Sem Aro de Conforto"
      },
      {
        src: "assets/catalogo/achadinho-sutia-sem-aro-de-conforto.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Sutiã Sem Aro de Conforto"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Modelo sem aro pensado para o dia a dia. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Microfibra",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: null,
      alca: "Regulável",
      fecho: "Colchetes nas costas",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-08",
    avaliacoes: []
  },
  {
    id: "achadinho-top-de-renda-com-bojo-removivel",
    nome: "Top de Renda com Bojo Removível",
    precoReferencia: 2490,
    url: "https://shopee.com.br",
    categoria: "Lingerie",
    tipoPeca: "Top",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Branco",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/achadinho-top-de-renda-com-bojo-removivel.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-top-de-renda-com-bojo-removivel.svg",
        posicao: "center 42%",
        alt: "Ilustração de Top de Renda com Bojo Removível"
      },
      {
        src: "assets/catalogo/achadinho-top-de-renda-com-bojo-removivel.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Top de Renda com Bojo Removível"
      },
      {
        src: "assets/catalogo/achadinho-top-de-renda-com-bojo-removivel.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Top de Renda com Bojo Removível"
      }
    ],
    emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #9f1239)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Top rendado com bojo que sai para lavar. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Renda",
    bojo: "Bojo removível",
    aro: "Sem aro",
    sustentacao: "Leve",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: null,
      alca: "Fixa",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "sutia",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-04",
    avaliacoes: []
  },
  {
    id: "achadinho-kit-5-calcinhas-sem-costura",
    nome: "Kit 5 Calcinhas Sem Costura",
    precoReferencia: 2990,
    url: "https://shopee.com.br",
    categoria: "Calcinhas",
    tipoPeca: "Kit",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/achadinho-kit-5-calcinhas-sem-costura.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-kit-5-calcinhas-sem-costura.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 5 Calcinhas Sem Costura"
      },
      {
        src: "assets/catalogo/achadinho-kit-5-calcinhas-sem-costura.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 5 Calcinhas Sem Costura"
      },
      {
        src: "assets/catalogo/achadinho-kit-5-calcinhas-sem-costura.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 5 Calcinhas Sem Costura"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Kit com cinco peças que não marcam na roupa. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Biquíni",
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "5 peças (cores conforme a foto)",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: {
      quantidade: 5,
      precoPorPeca: 598
    },
    destaque: false,
    criadoEm: "2026-12-13",
    avaliacoes: []
  },
  {
    id: "achadinho-kit-3-calcinhas-cintura-alta",
    nome: "Kit 3 Calcinhas Cintura Alta",
    precoReferencia: 3490,
    url: "https://shopee.com.br",
    categoria: "Calcinhas",
    tipoPeca: "Kit",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Nude"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      }
    ],
    imagem: "assets/catalogo/achadinho-kit-3-calcinhas-cintura-alta.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-kit-3-calcinhas-cintura-alta.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 3 Calcinhas Cintura Alta"
      },
      {
        src: "assets/catalogo/achadinho-kit-3-calcinhas-cintura-alta.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 3 Calcinhas Cintura Alta"
      },
      {
        src: "assets/catalogo/achadinho-kit-3-calcinhas-cintura-alta.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 3 Calcinhas Cintura Alta"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Três calcinhas de cintura alta em microfibra. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Microfibra",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Cintura alta",
    plusSize: true,
    ocasioes: [
      "Conforto todo dia",
      "Plus size"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura alta",
      conteudoKit: "3 peças (cores conforme a foto)",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: {
      quantidade: 3,
      precoPorPeca: 1163
    },
    destaque: false,
    criadoEm: "2026-12-06",
    avaliacoes: []
  },
  {
    id: "achadinho-kit-4-calcinhas-fio-de-renda",
    nome: "Kit 4 Calcinhas Fio de Renda",
    precoReferencia: 2790,
    url: "https://shopee.com.br",
    categoria: "Calcinhas",
    tipoPeca: "Kit",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vermelho",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/achadinho-kit-4-calcinhas-fio-de-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-kit-4-calcinhas-fio-de-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit 4 Calcinhas Fio de Renda"
      },
      {
        src: "assets/catalogo/achadinho-kit-4-calcinhas-fio-de-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit 4 Calcinhas Fio de Renda"
      },
      {
        src: "assets/catalogo/achadinho-kit-4-calcinhas-fio-de-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit 4 Calcinhas Fio de Renda"
      }
    ],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Quatro fios de renda em cores variadas no anúncio. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Renda",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: "Fio",
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: null,
      fecho: null,
      alturaCintura: "Cintura média",
      conteudoKit: "4 peças (cores conforme a foto)",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "calcinha",
    conjuntoPar: null,
    kit: {
      quantidade: 4,
      precoPorPeca: 698
    },
    destaque: false,
    criadoEm: "2026-12-02",
    avaliacoes: []
  },
  {
    id: "achadinho-pijama-de-cetim-short-doll",
    nome: "Pijama de Cetim Short Doll",
    precoReferencia: 3490,
    url: "https://shopee.com.br",
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Preto",
      "Champagne"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      }
    ],
    imagem: "assets/catalogo/achadinho-pijama-de-cetim-short-doll.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-pijama-de-cetim-short-doll.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama de Cetim Short Doll"
      },
      {
        src: "assets/catalogo/achadinho-pijama-de-cetim-short-doll.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama de Cetim Short Doll"
      },
      {
        src: "assets/catalogo/achadinho-pijama-de-cetim-short-doll.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama de Cetim Short Doll"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Short doll de cetim com renda nas barras. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 blusa + 1 short",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-11",
    avaliacoes: []
  },
  {
    id: "achadinho-camisola-de-cetim-com-renda",
    nome: "Camisola de Cetim com Renda",
    precoReferencia: 3290,
    url: "https://shopee.com.br",
    categoria: "Pijamas",
    tipoPeca: "Camisola",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Vermelho",
      "Preto",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/achadinho-camisola-de-cetim-com-renda.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-camisola-de-cetim-com-renda.svg",
        posicao: "center 42%",
        alt: "Ilustração de Camisola de Cetim com Renda"
      },
      {
        src: "assets/catalogo/achadinho-camisola-de-cetim-com-renda.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Camisola de Cetim com Renda"
      },
      {
        src: "assets/catalogo/achadinho-camisola-de-cetim-com-renda.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Camisola de Cetim com Renda"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Camisola curtinha com detalhes em renda. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-07",
    avaliacoes: []
  },
  {
    id: "achadinho-pijama-de-algodao-estampado",
    nome: "Pijama de Algodão Estampado",
    precoReferencia: 4490,
    url: "https://shopee.com.br",
    categoria: "Pijamas",
    tipoPeca: "Pijama",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa claro",
      "Lilás",
      "Cinza"
    ],
    coresDetalhe: [
      {
        nome: "Rosa claro",
        hex: "#f6cdd8"
      },
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      },
      {
        nome: "Cinza",
        hex: "#9aa0a6"
      }
    ],
    imagem: "assets/catalogo/achadinho-pijama-de-algodao-estampado.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-pijama-de-algodao-estampado.svg",
        posicao: "center 42%",
        alt: "Ilustração de Pijama de Algodão Estampado"
      },
      {
        src: "assets/catalogo/achadinho-pijama-de-algodao-estampado.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Pijama de Algodão Estampado"
      },
      {
        src: "assets/catalogo/achadinho-pijama-de-algodao-estampado.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Pijama de Algodão Estampado"
      }
    ],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #a855f7)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Pijama de algodão com estampas variadas no anúncio. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Algodão",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Algodão com elastano",
      forro: null,
      alca: null,
      fecho: "Botões na frente",
      alturaCintura: null,
      conteudoKit: "1 camisa + 1 short",
      cuidados: "Lavar com cores semelhantes"
    },
    medidasTipo: "pijama",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-03",
    avaliacoes: []
  },
  {
    id: "achadinho-robe-de-cetim-com-amarracao",
    nome: "Robe de Cetim com Amarração",
    precoReferencia: 3990,
    url: "https://shopee.com.br",
    categoria: "Roupas",
    tipoPeca: "Robe",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Branco",
      "Vinho"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      }
    ],
    imagem: "assets/catalogo/achadinho-robe-de-cetim-com-amarracao.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-robe-de-cetim-com-amarracao.svg",
        posicao: "center 42%",
        alt: "Ilustração de Robe de Cetim com Amarração"
      },
      {
        src: "assets/catalogo/achadinho-robe-de-cetim-com-amarracao.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Robe de Cetim com Amarração"
      },
      {
        src: "assets/catalogo/achadinho-robe-de-cetim-com-amarracao.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Robe de Cetim com Amarração"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Robe de cetim para compor camisola e pijama. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-10",
    avaliacoes: []
  },
  {
    id: "achadinho-vestido-slip-de-cetim",
    nome: "Vestido Slip de Cetim",
    precoReferencia: 4990,
    url: "https://shopee.com.br",
    categoria: "Roupas",
    tipoPeca: "Vestido",
    tamanhos: [
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vinho",
      "Champagne"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vinho",
        hex: "#7a1f3d"
      },
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      }
    ],
    imagem: "assets/catalogo/achadinho-vestido-slip-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-vestido-slip-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Vestido Slip de Cetim"
      },
      {
        src: "assets/catalogo/achadinho-vestido-slip-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Vestido Slip de Cetim"
      },
      {
        src: "assets/catalogo/achadinho-vestido-slip-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Vestido Slip de Cetim"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Vestido slip fluido com alças reguláveis. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: true,
    ocasioes: [
      "Para presentear",
      "Plus size"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: "Regulável",
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-05",
    avaliacoes: []
  },
  {
    id: "achadinho-blusa-de-cetim-manga-curta",
    nome: "Blusa de Cetim Manga Curta",
    precoReferencia: 3790,
    url: "https://shopee.com.br",
    categoria: "Roupas",
    tipoPeca: "Blusa",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Champagne",
      "Branco",
      "Rosa"
    ],
    coresDetalhe: [
      {
        nome: "Champagne",
        hex: "#e8cfa8"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      },
      {
        nome: "Rosa",
        hex: "#efa8bc"
      }
    ],
    imagem: "assets/catalogo/achadinho-blusa-de-cetim-manga-curta.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-blusa-de-cetim-manga-curta.svg",
        posicao: "center 42%",
        alt: "Ilustração de Blusa de Cetim Manga Curta"
      },
      {
        src: "assets/catalogo/achadinho-blusa-de-cetim-manga-curta.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Blusa de Cetim Manga Curta"
      },
      {
        src: "assets/catalogo/achadinho-blusa-de-cetim-manga-curta.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Blusa de Cetim Manga Curta"
      }
    ],
    emoji: "👗",
    gradiente: "linear-gradient(135deg, #fecdd3, #7a1f3d)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Blusa de cetim com brilho suave para compor looks. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "roupa",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-01",
    avaliacoes: []
  },
  {
    id: "achadinho-body-rendado-com-bojo",
    nome: "Body Rendado com Bojo",
    precoReferencia: 4290,
    url: "https://shopee.com.br",
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Vermelho",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Vermelho",
        hex: "#b91c3c"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/achadinho-body-rendado-com-bojo.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-body-rendado-com-bojo.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Rendado com Bojo"
      },
      {
        src: "assets/catalogo/achadinho-body-rendado-com-bojo.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Rendado com Bojo"
      },
      {
        src: "assets/catalogo/achadinho-body-rendado-com-bojo.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Rendado com Bojo"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Body de renda com bojo e fechamento embaixo. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Renda",
    bojo: "Com bojo",
    aro: "Com aro",
    sustentacao: "Alta",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Renda de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-12",
    avaliacoes: []
  },
  {
    id: "achadinho-body-basico-de-microfibra",
    nome: "Body Básico de Microfibra",
    precoReferencia: 3590,
    url: "https://shopee.com.br",
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G",
      "GG"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Nude",
      "Preto",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Nude",
        hex: "#d9b08c"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/achadinho-body-basico-de-microfibra.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-body-basico-de-microfibra.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body Básico de Microfibra"
      },
      {
        src: "assets/catalogo/achadinho-body-basico-de-microfibra.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body Básico de Microfibra"
      },
      {
        src: "assets/catalogo/achadinho-body-basico-de-microfibra.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body Básico de Microfibra"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Body básico sem bojo para usar com tudo. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Microfibra",
    bojo: "Sem bojo",
    aro: "Sem aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Não marca na roupa",
      "Sem aro/sem bojo"
    ],
    ficha: {
      composicao: "Microfibra de poliamida com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-08",
    avaliacoes: []
  },
  {
    id: "achadinho-body-de-tule-bordado",
    nome: "Body de Tule Bordado",
    precoReferencia: 4590,
    url: "https://shopee.com.br",
    categoria: "Bodies",
    tipoPeca: "Body",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Lilás"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      }
    ],
    imagem: "assets/catalogo/achadinho-body-de-tule-bordado.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-body-de-tule-bordado.svg",
        posicao: "center 42%",
        alt: "Ilustração de Body de Tule Bordado"
      },
      {
        src: "assets/catalogo/achadinho-body-de-tule-bordado.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Body de Tule Bordado"
      },
      {
        src: "assets/catalogo/achadinho-body-de-tule-bordado.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Body de Tule Bordado"
      }
    ],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Tule bordado com transparência delicada. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Tule bordado",
    bojo: "Sem bojo",
    aro: "Com aro",
    sustentacao: "Média",
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Tule de poliamida bordado com elastano",
      forro: "Forro de algodão",
      alca: "Regulável",
      fecho: "Botões de pressão embaixo",
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "body",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-04",
    avaliacoes: []
  },
  {
    id: "achadinho-meia-arrastao-classica",
    nome: "Meia Arrastão Clássica",
    precoReferencia: 1990,
    url: "https://shopee.com.br",
    categoria: "Acessórios",
    tipoPeca: "Meia",
    tamanhos: [
      "P",
      "M",
      "G"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Preto",
      "Nude"
    ],
    coresDetalhe: [
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Nude",
        hex: "#d9b08c"
      }
    ],
    imagem: "assets/catalogo/achadinho-meia-arrastao-classica.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-meia-arrastao-classica.svg",
        posicao: "center 42%",
        alt: "Ilustração de Meia Arrastão Clássica"
      },
      {
        src: "assets/catalogo/achadinho-meia-arrastao-classica.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Meia Arrastão Clássica"
      },
      {
        src: "assets/catalogo/achadinho-meia-arrastao-classica.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Meia Arrastão Clássica"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Meia arrastão clássica em trama média. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Poliamida",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Renda para ocasião especial"
    ],
    ficha: {
      composicao: "Poliamida com elastano",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-09",
    avaliacoes: []
  },
  {
    id: "achadinho-mascara-de-dormir-de-cetim",
    nome: "Máscara de Dormir de Cetim",
    precoReferencia: 1490,
    url: "https://shopee.com.br",
    categoria: "Acessórios",
    tipoPeca: "Máscara de dormir",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Preto",
      "Lilás"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Preto",
        hex: "#2b2430"
      },
      {
        nome: "Lilás",
        hex: "#c4a7d8"
      }
    ],
    imagem: "assets/catalogo/achadinho-mascara-de-dormir-de-cetim.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-mascara-de-dormir-de-cetim.svg",
        posicao: "center 42%",
        alt: "Ilustração de Máscara de Dormir de Cetim"
      },
      {
        src: "assets/catalogo/achadinho-mascara-de-dormir-de-cetim.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Máscara de Dormir de Cetim"
      },
      {
        src: "assets/catalogo/achadinho-mascara-de-dormir-de-cetim.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Máscara de Dormir de Cetim"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Máscara de cetim com elástico suave. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Cetim",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Para presentear"
    ],
    ficha: {
      composicao: "Cetim de poliéster com toque de seda",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "1 peça",
      cuidados: "Lavar à mão com sabão neutro"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: null,
    destaque: false,
    criadoEm: "2026-12-06",
    avaliacoes: []
  },
  {
    id: "achadinho-kit-saquinhos-organizadores",
    nome: "Kit Saquinhos Organizadores",
    precoReferencia: 1890,
    url: "https://shopee.com.br",
    categoria: "Acessórios",
    tipoPeca: "Kit",
    tamanhos: [
      "Único"
    ],
    tamanhosIndisponiveis: [],
    cores: [
      "Rosa",
      "Branco"
    ],
    coresDetalhe: [
      {
        nome: "Rosa",
        hex: "#efa8bc"
      },
      {
        nome: "Branco",
        hex: "#faf5ef"
      }
    ],
    imagem: "assets/catalogo/achadinho-kit-saquinhos-organizadores.svg",
    imagens: [
      {
        src: "assets/catalogo/achadinho-kit-saquinhos-organizadores.svg",
        posicao: "center 42%",
        alt: "Ilustração de Kit Saquinhos Organizadores"
      },
      {
        src: "assets/catalogo/achadinho-kit-saquinhos-organizadores.svg",
        posicao: "center 30%",
        zoom: 1.5,
        alt: "Detalhe da parte de cima de Kit Saquinhos Organizadores"
      },
      {
        src: "assets/catalogo/achadinho-kit-saquinhos-organizadores.svg",
        posicao: "center 72%",
        zoom: 1.4,
        alt: "Detalhe da barra de Kit Saquinhos Organizadores"
      }
    ],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Achadinho selecionado na Shopee (exemplo). Saquinhos para organizar e lavar peças delicadas. Confira preço, tamanhos, cores, frete e avaliações no anúncio antes de comprar — quem vende e entrega é a Shopee/vendedor. Imagem ilustrativa de exemplo.",
    tecido: "Tule",
    bojo: null,
    aro: null,
    sustentacao: null,
    modeloCalcinha: null,
    plusSize: false,
    ocasioes: [
      "Conforto todo dia",
      "Para presentear"
    ],
    ficha: {
      composicao: "Tule de poliamida",
      forro: null,
      alca: null,
      fecho: null,
      alturaCintura: null,
      conteudoKit: "3 peças (cores conforme a foto)",
      cuidados: "Lavar à mão e secar à sombra"
    },
    medidasTipo: "acessorio",
    conjuntoPar: null,
    kit: {
      quantidade: 3,
      precoPorPeca: 630
    },
    destaque: false,
    criadoEm: "2026-12-02",
    avaliacoes: []
  }
];
