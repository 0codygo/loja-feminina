// Catálogo fictício da loja — preços em centavos (ex.: 7990 = R$ 79,90).
//
// Estrutura pronta para o painel administrador:
//   imagens: lista de fotos do produto (galeria deslizável na tela do
//     produto). Cada item pode ser só o caminho ("assets/foto.jpg") ou um
//     objeto { src, alt, posicao, zoom } para enquadrar a foto. A primeira
//     imagem é a capa do card. Nos produtos de teste com uma foto só, a
//     galeria mostra a foto inteira + dois detalhes dela mesma; no painel,
//     basta trocar pelos arquivos reais, quantos quiser.
//   avaliacoes: lista de avaliações reais [{ nome, nota (1-5), comentario,
//     variacao, data }]. Vazia = a tela mostra "Ainda sem avaliações".
//   BANNERS_HERO: banners da primeira imagem (carrossel de 6s em loop infinito). Cada item:
//     { imagem, posicao, titulo, subtitulo, categoria, botao } — a categoria
//     é o destino do clique. No painel, trocar foto/textos e reordenar.
//   CATEGORIAS: { nome, icone, imagem, posicao, descricao, virtual }.
//     imagem é a foto do cartão no menu; virtual = página montada por regra
//     (Novidades = todos ordenados por novidade; Ofertas = desconto real ou
//     achadinhos), sem precisar marcar produto a produto.
//   Produto (ordenar/filtrar): cores[] e tamanhos[] alimentam os filtros;
//     campos opcionais do painel: criadoEm ("2026-12-01", novidades),
//     vendas (número real, mais vendidos), destaque (true/false) e
//     precoAntigo (centavos, gera selo de desconto e entra em Ofertas).
//     Sem esses campos, a ordenação usa a ordem do catálogo — nenhum número
//     de venda ou avaliação é inventado.

const BANNERS_HERO = [
  {
    imagem: "assets/hero.jpg", posicao: "72% 18%",
    titulo: "Seu estilo, sua essência",
    subtitulo: "Lingerie, moda feminina e muito mais para você se sentir ainda mais incrível!",
    categoria: "Lingerie", botao: "Explorar coleção",
  },
  {
    imagem: "assets/produto-pijama.jpg", posicao: "center 22%",
    titulo: "Leveza para dormir",
    subtitulo: "Pijamas acetinados e camisolas fresquinhas, do seu jeitinho.",
    categoria: "Pijamas", botao: "Ver pijamas",
  },
  {
    imagem: "assets/produto-robe.jpg", posicao: "center 22%",
    titulo: "Toque de elegância",
    subtitulo: "Robes e peças fluidas para compor o seu momento.",
    categoria: "Roupas", botao: "Ver roupas",
  },
  {
    imagem: "assets/produto-body.jpg", posicao: "center 22%",
    titulo: "Renda que valoriza",
    subtitulo: "Bodies versáteis, sozinhos ou com o seu jeans favorito.",
    categoria: "Bodies", botao: "Ver bodies",
  },
  {
    imagem: "assets/ofertas.jpg", posicao: "78% 30%",
    titulo: "Ofertas especiais",
    subtitulo: "Achadinhos e preços que valem a pena, selecionados com carinho.",
    categoria: "Ofertas", botao: "Ver ofertas",
  },
];

const CATEGORIAS = [
  { nome: "Lingerie", icone: "👙", imagem: "assets/produto-conjunto.jpg", posicao: "center 22%", descricao: "Renda delicada e caimento que valoriza." },
  { nome: "Calcinhas", icone: "🩲", imagem: "assets/loja-propria.jpg", posicao: "center 35%", descricao: "Conforto macio para o dia a dia." },
  { nome: "Pijamas", icone: "🌙", imagem: "assets/produto-pijama.jpg", posicao: "center 22%", descricao: "Leveza e frescor para dormir bem." },
  { nome: "Roupas", icone: "👗", imagem: "assets/produto-robe.jpg", posicao: "center 22%", descricao: "Peças fluidas e elegantes." },
  { nome: "Bodies", icone: "✨", imagem: "assets/produto-body.jpg", posicao: "center 22%", descricao: "Versáteis, do íntimo ao look." },
  { nome: "Acessórios", icone: "🎀", imagem: "assets/hero.jpg", posicao: "78% 25%", descricao: "O toque final da produção." },
  { nome: "Ofertas", icone: "🏷️", imagem: "assets/ofertas.jpg", posicao: "center 30%", descricao: "Preços especiais e achadinhos.", virtual: true },
  { nome: "Novidades", icone: "🌸", imagem: "assets/produto-camisola.jpg", posicao: "center 22%", descricao: "O que chegou por último na loja.", virtual: true },
];

const PRODUTOS_PROPRIOS = [
  {
    id: "proprio-01",
    destaque: true,
    nome: "Conjunto de Renda",
    preco: 7990,
    categoria: "Lingerie",
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Preto", "Vermelho", "Nude"],
    imagem: "assets/produto-conjunto.jpg",
    imagens: [
      { src: "assets/produto-conjunto.jpg", posicao: "center 22%" },
      { src: "assets/produto-conjunto.jpg", posicao: "center 18%", zoom: 1.45, alt: "Detalhe do produto" },
      { src: "assets/produto-conjunto.jpg", posicao: "center 68%", zoom: 1.35, alt: "Detalhe do produto" },
    ], emoji: "👙",
    gradiente: "linear-gradient(135deg, #f9a8d4, #e11d48)",
    descricao: "Conjunto em renda delicada com toque macio, bojo confortável e caimento que valoriza o corpo.",
    avaliacoes: [],
  },
  {
    id: "proprio-02",
    destaque: true,
    nome: "Pijama Acetinado",
    preco: 8990,
    categoria: "Pijamas",
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Rosa", "Preto", "Champagne"],
    imagem: "assets/produto-pijama.jpg",
    imagens: [
      { src: "assets/produto-pijama.jpg", posicao: "center 22%" },
      { src: "assets/produto-pijama.jpg", posicao: "center 18%", zoom: 1.45, alt: "Detalhe do produto" },
      { src: "assets/produto-pijama.jpg", posicao: "center 68%", zoom: 1.35, alt: "Detalhe do produto" },
    ], emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #c084fc)",
    descricao: "Pijama acetinado leve e fresquinho, com brilho suave e modelagem soltinha para dormir com conforto.",
    avaliacoes: [],
  },
  {
    id: "proprio-03",
    destaque: true,
    nome: "Robe Deluxe",
    preco: 6990,
    categoria: "Roupas",
    tamanhos: ["P", "M", "G"],
    cores: ["Preto", "Branco", "Vinho"],
    imagem: "assets/produto-robe.jpg",
    imagens: [
      { src: "assets/produto-robe.jpg", posicao: "center 22%" },
      { src: "assets/produto-robe.jpg", posicao: "center 18%", zoom: 1.45, alt: "Detalhe do produto" },
      { src: "assets/produto-robe.jpg", posicao: "center 68%", zoom: 1.35, alt: "Detalhe do produto" },
    ], emoji: "👘",
    gradiente: "linear-gradient(135deg, #fecdd3, #9f1239)",
    descricao: "Robe elegante com amarração na cintura e tecido fluido, perfeito para compor o look íntimo.",
    avaliacoes: [],
  },
  {
    id: "proprio-04",
    destaque: true,
    nome: "Body Renda",
    preco: 5990,
    categoria: "Bodies",
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Preto", "Vermelho", "Branco"],
    imagem: "assets/produto-body.jpg",
    imagens: [
      { src: "assets/produto-body.jpg", posicao: "center 22%" },
      { src: "assets/produto-body.jpg", posicao: "center 18%", zoom: 1.45, alt: "Detalhe do produto" },
      { src: "assets/produto-body.jpg", posicao: "center 68%", zoom: 1.35, alt: "Detalhe do produto" },
    ], emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #7c3aed)",
    descricao: "Body de renda com transparência na medida certa e fechamento prático, versátil para usar sozinho ou com jeans.",
    avaliacoes: [],
  },
  {
    id: "proprio-05",
    destaque: true,
    nome: "Camisola Sexy",
    preco: 4990,
    categoria: "Pijamas",
    tamanhos: ["P", "M", "G"],
    cores: ["Vermelho", "Preto", "Rosa"],
    imagem: "assets/produto-camisola.jpg",
    imagens: [
      { src: "assets/produto-camisola.jpg", posicao: "center 22%" },
      { src: "assets/produto-camisola.jpg", posicao: "center 18%", zoom: 1.45, alt: "Detalhe do produto" },
      { src: "assets/produto-camisola.jpg", posicao: "center 68%", zoom: 1.35, alt: "Detalhe do produto" },
    ], emoji: "💋",
    gradiente: "linear-gradient(135deg, #fda4af, #dc2626)",
    descricao: "Camisola curtinha com detalhes em renda e alças reguláveis, leve e cheia de charme.",
    avaliacoes: [],
  },
  {
    id: "proprio-06",
    nome: "Kit 3 Calcinhas de Renda",
    preco: 4490,
    categoria: "Calcinhas",
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Sortidas", "Preto", "Nude"],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fde68a, #f472b6)",
    descricao: "Kit com três calcinhas de renda macia que não marca na roupa e abraça sem apertar.",
    avaliacoes: [],
  },
  {
    id: "proprio-07",
    nome: "Sutiã Push Up Floral",
    preco: 5490,
    categoria: "Lingerie",
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Rosa", "Preto", "Branco"],
    emoji: "🌸",
    gradiente: "linear-gradient(135deg, #fce7f3, #ec4899)",
    descricao: "Sutiã push up com estampa floral delicada, bojo estruturado e alças ajustáveis para sustentação o dia todo.",
    avaliacoes: [],
  },
  {
    id: "proprio-08",
    nome: "Cinta-Liga com Meia 7/8",
    preco: 6490,
    categoria: "Acessórios",
    tamanhos: ["Único"],
    cores: ["Preto", "Vermelho"],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #e9d5ff, #6d28d9)",
    descricao: "Cinta-liga rendada acompanhada de meia 7/8, o toque final para produções especiais.",
    avaliacoes: [],
  },
];

const ACHADINHOS = [
  {
    id: "achadinho-01",
    nome: "Conjunto Lingerie Renda Floral Shopee",
    precoReferencia: 3990,
    categoria: "Lingerie",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "🛍️",
    gradiente: "linear-gradient(135deg, #fed7aa, #ea580c)",
  },
  {
    id: "achadinho-02",
    nome: "Pijama Feminino Cetim Short Doll",
    precoReferencia: 3490,
    categoria: "Pijamas",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "🌙",
    gradiente: "linear-gradient(135deg, #fbcfe8, #f97316)",
  },
  {
    id: "achadinho-03",
    nome: "Kit 5 Calcinhas Sem Costura",
    precoReferencia: 2990,
    categoria: "Calcinhas",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "🩲",
    gradiente: "linear-gradient(135deg, #fef3c7, #fb923c)",
  },
  {
    id: "achadinho-04",
    nome: "Body Feminino Rendado com Bojo",
    precoReferencia: 4290,
    categoria: "Bodies",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "✨",
    gradiente: "linear-gradient(135deg, #fda4af, #ea580c)",
  },
  {
    id: "achadinho-05",
    nome: "Camisola de Cetim com Renda",
    precoReferencia: 3290,
    categoria: "Pijamas",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "💤",
    gradiente: "linear-gradient(135deg, #e9d5ff, #fb7185)",
  },
  {
    id: "achadinho-06",
    nome: "Meia Arrastão Feminina Clássica",
    precoReferencia: 1990,
    categoria: "Acessórios",
    url: "https://shopee.com.br",
    descricao: "Achadinho selecionado na Shopee. Confira fotos, tamanhos, cores e avaliações no anúncio antes de comprar.",
    imagens: [],
    avaliacoes: [],
    emoji: "🎀",
    gradiente: "linear-gradient(135deg, #fde68a, #e11d48)",
  },
];
