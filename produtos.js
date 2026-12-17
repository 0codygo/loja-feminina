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
// Achadinhos: precoReferencia + precoAntigo (referencia de exemplo,
// gera o desconto -X% como na loja propria) + url de exemplo da Shopee; preço, frete,
//   cupom e troca são da Shopee/vendedor, nunca da loja própria.

// Configuração da loja (trocar aqui quando houver dados reais).
// WhatsApp: número FICTÍCIO por enquanto, salvo só nesta configuração
// para trocar depois. Não exibir o número em texto na página e manter
// o site com noindex (meta robots no index.html) nesta etapa de teste.
const CONFIG_LOJA = {
  whatsappNumero: "5500000000000", // fictício: substituir pelo real
  whatsappExibirNumero: false,
  indexacao: "noindex"
};

const BANNERS_HERO = [
  {
    imagem: "assets/novo/hero-1.webp",
    posicao: "center 25%",
    titulo: "Seu estilo, sua essência",
    subtitulo: "Lingerie, moda feminina e muito mais para você se sentir ainda mais incrível!",
    categoria: "Lingerie",
    botao: "Explorar coleção"
  },
  {
    imagem: "assets/novo/hero-2.webp",
    posicao: "center 25%",
    titulo: "Leveza para dormir",
    subtitulo: "Pijamas acetinados e camisolas fresquinhas, do seu jeitinho.",
    categoria: "Pijamas",
    botao: "Ver pijamas"
  },
  {
    imagem: "assets/novo/hero-3.webp",
    posicao: "center 25%",
    titulo: "Renda que valoriza",
    subtitulo: "Bodies versáteis, sozinhos ou com o seu jeans favorito.",
    categoria: "Bodies",
    botao: "Ver bodies"
  }
];

const CATEGORIAS = [
  {
    nome: "Lingerie",
    icone: "👙",
    imagem: "assets/novo/cat-lingerie.webp",
    posicao: "center 25%",
    descricao: "Renda delicada e caimento que valoriza."
  },
  {
    nome: "Calcinhas",
    icone: "🩲",
    imagem: "assets/novo/cat-calcinhas.webp",
    posicao: "center 25%",
    descricao: "Conforto macio para o dia a dia."
  },
  {
    nome: "Pijamas",
    icone: "🌙",
    imagem: "assets/novo/cat-pijamas.webp",
    posicao: "center 25%",
    descricao: "Leveza e frescor para dormir bem."
  },
  {
    nome: "Roupas",
    icone: "👗",
    imagem: "assets/novo/cat-roupas.webp",
    posicao: "center 25%",
    descricao: "Peças fluidas e elegantes."
  },
  {
    nome: "Bodies",
    icone: "✨",
    imagem: "assets/novo/cat-bodies.webp",
    posicao: "center 25%",
    descricao: "Versáteis, do íntimo ao look."
  },
  {
    nome: "Acessórios",
    icone: "🎀",
    imagem: "assets/novo/cat-acessorios.webp",
    posicao: "center 25%",
    descricao: "O toque final da produção."
  },
  {
    nome: "Ofertas",
    icone: "🏷️",
    imagem: "assets/novo/cat-ofertas.webp",
    posicao: "center 25%",
    descricao: "Preços especiais e achadinhos.",
    virtual: true
  },
  {
    nome: "Novidades",
    icone: "🌸",
    imagem: "assets/novo/hero-3.webp",
    posicao: "center 25%",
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
    imagem: "assets/novo/prod-lingerie-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Aurora de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Aurora de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Aurora de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Aurora de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Serena de Microfibra (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Serena de Microfibra (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Serena de Microfibra (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Serena de Microfibra (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Pérola com Bojo Removível (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Pérola com Bojo Removível (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Pérola com Bojo Removível (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Pérola com Bojo Removível (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Violeta de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Violeta de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Violeta de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Violeta de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Brisa de Algodão (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Brisa de Algodão (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Brisa de Algodão (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Brisa de Algodão (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Lótus de Tule Bordado (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Lótus de Tule Bordado (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Lótus de Tule Bordado (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Lótus de Tule Bordado (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Âmbar de Sustentação (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Âmbar de Sustentação (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Âmbar de Sustentação (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Sutiã Âmbar de Sustentação (4 de 4)"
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
    imagem: "assets/novo/prod-lingerie-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Jardim de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Jardim de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Jardim de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Jardim de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Serena Biquíni (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Serena Biquíni (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Serena Biquíni (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Serena Biquíni (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Aurora Fio de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Aurora Fio de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Aurora Fio de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Aurora Fio de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 3 Calcinhas Brisa de Algodão (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 3 Calcinhas Brisa de Algodão (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 3 Calcinhas Brisa de Algodão (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 3 Calcinhas Brisa de Algodão (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Pérola Cintura Alta (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Pérola Cintura Alta (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Pérola Cintura Alta (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Pérola Cintura Alta (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Jardim de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Jardim de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Jardim de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Jardim de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Violeta Fio de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Violeta Fio de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Violeta Fio de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Violeta Fio de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 5 Calcinhas Essencial Sem Costura (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 5 Calcinhas Essencial Sem Costura (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 5 Calcinhas Essencial Sem Costura (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 5 Calcinhas Essencial Sem Costura (4 de 4)"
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
    imagem: "assets/novo/prod-calcinhas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Lótus Caleçon (1 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Lótus Caleçon (2 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Lótus Caleçon (3 de 4)"
      },
      {
        src: "assets/novo/prod-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Calcinha Lótus Caleçon (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Cetim Aurora (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Cetim Aurora (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Cetim Aurora (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Cetim Aurora (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Serena de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Serena de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Serena de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Serena de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Brisa de Algodão (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Brisa de Algodão (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Brisa de Algodão (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Brisa de Algodão (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Violeta de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Violeta de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Violeta de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Violeta de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Doll Lótus de Viscose (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Doll Lótus de Viscose (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Doll Lótus de Viscose (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Doll Lótus de Viscose (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Longo Pérola (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Longo Pérola (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Longo Pérola (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Longo Pérola (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Âmbar de Tule e Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Âmbar de Tule e Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Âmbar de Tule e Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Âmbar de Tule e Renda (4 de 4)"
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
    imagem: "assets/novo/prod-pijamas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Jardim Estampado (1 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Jardim Estampado (2 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Jardim Estampado (3 de 4)"
      },
      {
        src: "assets/novo/prod-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Jardim Estampado (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Aurora de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Aurora de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Aurora de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Aurora de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Serena de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Serena de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Serena de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Robe Serena de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Slip Violeta de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Slip Violeta de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Slip Violeta de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Slip Violeta de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Pérola de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Pérola de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Pérola de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Pérola de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saia Midi Brisa de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saia Midi Brisa de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saia Midi Brisa de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saia Midi Brisa de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Jardim de Viscose (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Jardim de Viscose (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Jardim de Viscose (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Jardim de Viscose (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Cropped Lótus de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Cropped Lótus de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Cropped Lótus de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Cropped Lótus de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-roupas-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Âmbar de Alfaiataria (1 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Âmbar de Alfaiataria (2 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Âmbar de Alfaiataria (3 de 4)"
      },
      {
        src: "assets/novo/prod-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Short Âmbar de Alfaiataria (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Aurora de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Aurora de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Aurora de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Aurora de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Serena de Microfibra (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Serena de Microfibra (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Serena de Microfibra (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Serena de Microfibra (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Pérola de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Pérola de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Pérola de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Pérola de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Violeta Plus de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Violeta Plus de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Violeta Plus de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Violeta Plus de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Brisa de Algodão (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Brisa de Algodão (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Brisa de Algodão (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Brisa de Algodão (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Lótus de Tule Bordado (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Lótus de Tule Bordado (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Lótus de Tule Bordado (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Lótus de Tule Bordado (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Âmbar Modelador Leve (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Âmbar Modelador Leve (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Âmbar Modelador Leve (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Âmbar Modelador Leve (4 de 4)"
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
    imagem: "assets/novo/prod-bodies-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Jardim de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Jardim de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Jardim de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Jardim de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Aurora de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Aurora de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Aurora de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Aurora de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia 7/8 Pérola de Renda (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia 7/8 Pérola de Renda (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia 7/8 Pérola de Renda (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia 7/8 Pérola de Renda (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia-Calça Serena Fio 20 (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia-Calça Serena Fio 20 (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia-Calça Serena Fio 20 (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Meia-Calça Serena Fio 20 (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 2 Meias Brisa de Algodão (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 2 Meias Brisa de Algodão (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 2 Meias Brisa de Algodão (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit 2 Meias Brisa de Algodão (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-1.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara de Dormir Lótus de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara de Dormir Lótus de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara de Dormir Lótus de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara de Dormir Lótus de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-2.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saquinho Organizador Jardim (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saquinho Organizador Jardim (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saquinho Organizador Jardim (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Saquinho Organizador Jardim (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-3.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Laço Violeta de Cetim (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Laço Violeta de Cetim (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Laço Violeta de Cetim (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Laço Violeta de Cetim (4 de 4)"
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
    imagem: "assets/novo/prod-acessorios-4.webp",
    imagens: [
      {
        src: "assets/novo/prod-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Âmbar com Meia 7/8 (1 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Âmbar com Meia 7/8 (2 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Âmbar com Meia 7/8 (3 de 4)"
      },
      {
        src: "assets/novo/prod-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Cinta-Liga Âmbar com Meia 7/8 (4 de 4)"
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
    nome: "Conjunto Marinho Renda Francesa",
    precoReferencia: 3990,
    precoAntigo: 5990,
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
    imagem: "assets/novo/shopee-lingerie-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Marinho Renda Francesa (1 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Marinho Renda Francesa (2 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Marinho Renda Francesa (3 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Marinho Renda Francesa (4 de 4)"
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
    nome: "Conjunto Esmeralda Cetim e Renda",
    precoReferencia: 2790,
    precoAntigo: 3990,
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
    imagem: "assets/novo/shopee-lingerie-2.webp",
    imagens: [
      {
        src: "assets/novo/shopee-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Esmeralda Cetim e Renda (1 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Esmeralda Cetim e Renda (2 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Esmeralda Cetim e Renda (3 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Conjunto Esmeralda Cetim e Renda (4 de 4)"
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
    nome: "Top Lilás Renda Delicada",
    precoReferencia: 2490,
    precoAntigo: 4090,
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
    imagem: "assets/novo/shopee-lingerie-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-lingerie-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Lilás Renda Delicada (1 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Lilás Renda Delicada (2 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Lilás Renda Delicada (3 de 4)"
      },
      {
        src: "assets/novo/shopee-lingerie-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Top Lilás Renda Delicada (4 de 4)"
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
    nome: "Kit Calcinhas Azul Céu Conforto",
    precoReferencia: 2990,
    precoAntigo: 3990,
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
    imagem: "assets/novo/shopee-calcinhas-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Calcinhas Azul Céu Conforto (1 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Calcinhas Azul Céu Conforto (2 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Calcinhas Azul Céu Conforto (3 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Calcinhas Azul Céu Conforto (4 de 4)"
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
    nome: "Kit Cintura Alta Verde Petróleo",
    precoReferencia: 3490,
    precoAntigo: 5490,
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
    imagem: "assets/novo/shopee-calcinhas-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Cintura Alta Verde Petróleo (1 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Cintura Alta Verde Petróleo (2 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Cintura Alta Verde Petróleo (3 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Cintura Alta Verde Petróleo (4 de 4)"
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
    nome: "Kit Fio Renda Vinho e Mostarda",
    precoReferencia: 2790,
    precoAntigo: 3890,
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
    imagem: "assets/novo/shopee-calcinhas-4.webp",
    imagens: [
      {
        src: "assets/novo/shopee-calcinhas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Fio Renda Vinho e Mostarda (1 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Fio Renda Vinho e Mostarda (2 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Fio Renda Vinho e Mostarda (3 de 4)"
      },
      {
        src: "assets/novo/shopee-calcinhas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Fio Renda Vinho e Mostarda (4 de 4)"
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
    nome: "Pijama Menta Cetim Short Doll",
    precoReferencia: 3490,
    precoAntigo: 5890,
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
    imagem: "assets/novo/shopee-pijamas-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Menta Cetim Short Doll (1 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Menta Cetim Short Doll (2 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Menta Cetim Short Doll (3 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Menta Cetim Short Doll (4 de 4)"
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
    nome: "Camisola Pêssego Renda Suave",
    precoReferencia: 3290,
    precoAntigo: 4790,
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
    imagem: "assets/novo/shopee-pijamas-2.webp",
    imagens: [
      {
        src: "assets/novo/shopee-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Pêssego Renda Suave (1 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Pêssego Renda Suave (2 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Pêssego Renda Suave (3 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Camisola Pêssego Renda Suave (4 de 4)"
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
    nome: "Pijama Azul Estrelas Algodão",
    precoReferencia: 4490,
    precoAntigo: 6990,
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
    imagem: "assets/novo/shopee-pijamas-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-pijamas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Azul Estrelas Algodão (1 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Azul Estrelas Algodão (2 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Azul Estrelas Algodão (3 de 4)"
      },
      {
        src: "assets/novo/shopee-pijamas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Pijama Azul Estrelas Algodão (4 de 4)"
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
    nome: "Vestido Transpassado Verde Cetim",
    precoReferencia: 3990,
    precoAntigo: 5690,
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
    imagem: "assets/novo/shopee-roupas-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Transpassado Verde Cetim (1 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Transpassado Verde Cetim (2 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Transpassado Verde Cetim (3 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Transpassado Verde Cetim (4 de 4)"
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
    nome: "Vestido Floral Azul de Alças",
    precoReferencia: 4990,
    precoAntigo: 7990,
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
    imagem: "assets/novo/shopee-roupas-2.webp",
    imagens: [
      {
        src: "assets/novo/shopee-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Floral Azul de Alças (1 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Floral Azul de Alças (2 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Floral Azul de Alças (3 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Vestido Floral Azul de Alças (4 de 4)"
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
    nome: "Blusa Preta Fluida Amarração",
    precoReferencia: 3790,
    precoAntigo: 5190,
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
    imagem: "assets/novo/shopee-roupas-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-roupas-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Preta Fluida Amarração (1 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Preta Fluida Amarração (2 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Preta Fluida Amarração (3 de 4)"
      },
      {
        src: "assets/novo/shopee-roupas-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Blusa Preta Fluida Amarração (4 de 4)"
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
    nome: "Body Preto Renda Transparente",
    precoReferencia: 4290,
    precoAntigo: 6590,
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
    imagem: "assets/novo/shopee-bodies-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Preto Renda Transparente (1 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Preto Renda Transparente (2 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Preto Renda Transparente (3 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Preto Renda Transparente (4 de 4)"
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
    nome: "Body Azul Marinho Canelado",
    precoReferencia: 3590,
    precoAntigo: 5290,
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
    imagem: "assets/novo/shopee-bodies-2.webp",
    imagens: [
      {
        src: "assets/novo/shopee-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Azul Marinho Canelado (1 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Azul Marinho Canelado (2 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Azul Marinho Canelado (3 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Azul Marinho Canelado (4 de 4)"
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
    nome: "Body Branco Alças Finas",
    precoReferencia: 4590,
    precoAntigo: 7590,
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
    imagem: "assets/novo/shopee-bodies-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-bodies-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Branco Alças Finas (1 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Branco Alças Finas (2 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Branco Alças Finas (3 de 4)"
      },
      {
        src: "assets/novo/shopee-bodies-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Body Branco Alças Finas (4 de 4)"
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
    nome: "Kit Scrunchies Cetim Coloridos",
    precoReferencia: 1990,
    precoAntigo: 2690,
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
    imagem: "assets/novo/shopee-acessorios-4.webp",
    imagens: [
      {
        src: "assets/novo/shopee-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Scrunchies Cetim Coloridos (1 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Scrunchies Cetim Coloridos (2 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Scrunchies Cetim Coloridos (3 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Kit Scrunchies Cetim Coloridos (4 de 4)"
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
    nome: "Máscara Cetim Verde com Scrunchie",
    precoReferencia: 1490,
    precoAntigo: 2590,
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
    imagem: "assets/novo/shopee-acessorios-1.webp",
    imagens: [
      {
        src: "assets/novo/shopee-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara Cetim Verde com Scrunchie (1 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara Cetim Verde com Scrunchie (2 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara Cetim Verde com Scrunchie (3 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Máscara Cetim Verde com Scrunchie (4 de 4)"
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
    nome: "Bolsa Transversal Verde Corrente",
    precoReferencia: 1890,
    precoAntigo: 2690,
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
    imagem: "assets/novo/shopee-acessorios-3.webp",
    imagens: [
      {
        src: "assets/novo/shopee-acessorios-3.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Bolsa Transversal Verde Corrente (1 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-1.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Bolsa Transversal Verde Corrente (2 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-2.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Bolsa Transversal Verde Corrente (3 de 4)"
      },
      {
        src: "assets/novo/shopee-acessorios-4.webp",
        posicao: "center 25%",
        alt: "Foto de exemplo de Bolsa Transversal Verde Corrente (4 de 4)"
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

// VIDEOS: cada produto tem uma lista de sequencias curtas (5 a 10s).
// Ao tocar num video, abre um molde sobre a pagina so com as
// sequencias daquele produto; arrastar passa para a proxima.
// Para ligar depois: preencher "video" de cada sequencia com a URL do
// arquivo guardado no armazenamento (ex.: Cloudflare R2). Vazio =
// placeholder elegante "Video em breve". Nada toca sozinho: so toca
// quando a pessoa apertar o play.
const VIDEOS = [
  {
    id: "video-pijamas",
    produtoId: "pijama-cetim-aurora",
    tipo: "proprio",
    titulo: "Pijama Cetim Aurora",
    poster: "assets/novo/prod-pijamas-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/pijama-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/pijama-teste.mp4", poster: "assets/novo/prod-pijamas-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-pijamas-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-pijamas-1.webp" }
    ]
  },
  {
    id: "video-roupas",
    produtoId: "robe-aurora-de-cetim",
    tipo: "proprio",
    titulo: "Robe Aurora de Cetim",
    poster: "assets/novo/prod-roupas-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/vestido-manequim-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/vestido-manequim-teste.mp4", poster: "assets/novo/prod-roupas-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-roupas-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-roupas-1.webp" }
    ]
  },
  {
    id: "video-acessorios",
    produtoId: "cinta-liga-aurora-de-renda",
    tipo: "proprio",
    titulo: "Cinta-Liga Aurora de Renda",
    poster: "assets/novo/prod-acessorios-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/acessorios-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/acessorios-teste.mp4", poster: "assets/novo/prod-acessorios-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-acessorios-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-acessorios-1.webp" }
    ]
  },
  {
    id: "video-lingerie",
    produtoId: "conjunto-aurora-de-renda",
    tipo: "proprio",
    titulo: "Conjunto Aurora de Renda",
    poster: "assets/novo/prod-lingerie-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/lingerie-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/lingerie-teste.mp4", poster: "assets/novo/prod-lingerie-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-lingerie-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-lingerie-1.webp" }
    ]
  },
  {
    id: "video-calcinhas",
    produtoId: "calcinha-serena-biquini",
    tipo: "proprio",
    titulo: "Calcinha Serena Biquíni",
    poster: "assets/novo/prod-calcinhas-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/calcinha-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/calcinha-teste.mp4", poster: "assets/novo/prod-calcinhas-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-calcinhas-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-calcinhas-1.webp" }
    ]
  },
  {
    id: "video-bodies",
    produtoId: "body-aurora-de-renda",
    tipo: "proprio",
    titulo: "Body Aurora de Renda",
    poster: "assets/novo/prod-bodies-1.webp",
    video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/body-teste.mp4",
    sequencias: [
      { titulo: "A peca de pertinho", video: "https://pub-20e48ee50dda46c0b1925a6ec7b1444a.r2.dev/body-teste.mp4", poster: "assets/novo/prod-bodies-1.webp" },
      { titulo: "Detalhes do tecido", video: "", poster: "assets/novo/prod-bodies-1.webp" },
      { titulo: "Como fica no corpo", video: "", poster: "assets/novo/prod-bodies-1.webp" }
    ]
  },];
