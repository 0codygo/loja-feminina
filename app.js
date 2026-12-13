/*
 * 05-app.js — Loja Feminina: catálogo, busca, favoritos, carrinho e WhatsApp.
 *
 * DADOS ESPERADOS (globais definidos em 02-produtos.js, carregado ANTES deste arquivo):
 *   const CATEGORIAS        = [{ nome: "Lingerie", icone: "👙" }, ...]
 *   const PRODUTOS_PROPRIOS = [{ id, nome, preco, categoria, tamanhos: [], cores: [],
 *                                imagens: [], avaliacoes: [], descricao }, ...]
 *   const ACHADINHOS        = [{ id, nome, precoReferencia, categoria, url,
 *                                imagens: [], avaliacoes: [], descricao }, ...]
 *   imagens: galeria da tela do produto (strings ou {src,alt,posicao,zoom});
 *   avaliacoes: [{nome, nota, comentario, variacao, data}] (vazia = sem avaliações).
 *   Preços em CENTAVOS (7990 = R$ 79,90). Campos alternativos aceitos por
 *   tolerância: name/titulo, price/precoAtual, precoAntigo, imagem/img/foto,
 *   link/linkAfiliado/href, sizes/colors, description, selo/badge, esgotado.
 *
 * IDs ESPERADOS NO HTML (todos opcionais — há aliases e criação automática
 * de modal/drawer/overlay/toast quando ausentes; grades e filtros, se
 * ausentes, são criados ao fim do <main> ou do <body>):
 *   Catálogo ....... #grade-produtos        (aliases: #produtos-grid, #lista-produtos,
 *                                            #catalogo-produtos, [data-grade="proprios"])
 *                    #grade-achadinhos      (aliases: #achadinhos-grid, #lista-achadinhos,
 *                                            [data-grade="achadinhos"])
 *                    #filtros-categoria     (aliases: #lista-categorias, .filtros-categoria,
 *                                            [data-filtros-categoria])
 *                    #resultados-info       texto "N produtos encontrados" (opcional)
 *   Busca .......... #campo-busca           (aliases: #busca, #busca-input, #input-busca,
 *                                            [data-busca]; vários campos são sincronizados)
 *   Contadores ..... #contador-carrinho     (aliases: .contador-carrinho, [data-contador-carrinho])
 *                    #contador-favoritos    (aliases: .contador-favoritos, [data-contador-favoritos])
 *   Carrinho ....... #btn-carrinho          (aliases: .btn-carrinho, [data-abrir-carrinho])
 *                    #drawer-carrinho       (aliases: #carrinho-drawer, .drawer-carrinho)
 *                      dentro dele (criados se faltarem):
 *                      #btn-fechar-carrinho, #itens-carrinho, #carrinho-vazio,
 *                      #subtotal-carrinho, #btn-finalizar, #aviso-whatsapp
 *   Modal produto .. #modal-produto         (alias: .modal-produto; conteúdo é gerado aqui)
 *   Overlay ........ #overlay               (aliases: #fundo-escuro, .overlay)
 *   Favoritos ...... #btn-favoritos         (aliases: .btn-favoritos, [data-filtro-favoritos])
 *                    alterna o filtro "só favoritos" e rola até o catálogo
 *   Menu mobile .... #btn-menu              (aliases: #btn-menu-mobile, .btn-menu, [data-abrir-menu])
 *                    #menu-mobile           (aliases: #nav-mobile, .menu-mobile, #nav-principal)
 *                    #btn-fechar-menu       (aliases: .btn-fechar-menu, [data-fechar-menu])
 *   Newsletter ..... #form-newsletter       (aliases: .form-newsletter, [data-newsletter])
 *                      #newsletter-email    (alias: input[type="email"] dentro do form)
 *                      #newsletter-feedback (alias: .newsletter-feedback, [data-newsletter-feedback])
 *   Categorias ..... qualquer elemento com [data-categoria="Nome"] filtra o catálogo
 *                    ao ser clicado (cards de categoria, links do menu etc.).
 *
 * HOOKS DO HTML ATUAL (06-estrutura.html), também suportados e testados:
 *   grades #best-sellers-grid / #shopee-grid; drawer #cart-drawer com
 *   #cart-items, #cart-empty, #cart-footer, [data-cart-subtotal],
 *   [data-cart-total], [data-cart-count-label], barra de frete grátis
 *   (meta R$ 199); modal #product-modal preenchido campo a campo (grupo
 *   de cores injetado, pois o HTML só traz tamanhos); busca #search-modal
 *   + #search-input + #search-results + [data-search-term]; menu
 *   #mobile-menu; toast #toast/#toast-message; newsletter #newsletter-form;
 *   contadores [data-cart-count]/[data-favorites-count]; ações
 *   [data-action="open-cart|close-cart|checkout-whatsapp|open-favorites|
 *   open-mobile-menu|close-mobile-menu|open-search|close-search|
 *   close-overlays|close-toast|close-product-modal|toggle-favorite|
 *   add-to-cart|open-product|add-to-cart-from-modal|
 *   increase/decrease-modal-quantity|increase/decrease-quantity|
 *   remove-cart-item|load-more-shopee|open-account"];
 *   categorias [data-category-link="slug"]; WhatsApp genérico
 *   [data-whatsapp] (href montado aqui). Overlays alternam [hidden] e
 *   as classes .aberto/.is-open; body ganha .sem-rolagem/.sem-scroll.
 *
 * CLASSES GERADAS (para o CSS): .produto-card, .achadinho-card, .produto-visual,
 *   .produto-emoji, .produto-info, .produto-nome, .produto-categoria,
 *   .produto-preco, .produto-preco-antigo, .produto-selo, .btn-favorito
 *   (.ativo quando favoritado), .btn-adicionar, .btn-ver-oferta,
 *   .filtro-categoria (.ativo), .sem-resultados, .item-carrinho,
 *   .modal-produto-caixa, .opcao-tamanho/.opcao-cor (.selecionada),
 *   .seletor-quantidade, .toast-loja (.visivel, .erro).
 *   Estados: drawer/modal/menu ganham .aberto; body ganha .sem-rolagem.
 *
 * REGRAS:
 *   - Só produtos PRÓPRIOS entram no carrinho (com tamanho/cor/quantidade via modal).
 *   - Achadinhos abrem link externo (target="_blank",
 *     rel="sponsored noopener noreferrer") e NUNCA entram no carrinho.
 *   - Favoritos e carrinho persistem em localStorage.
 *   - Finalizar abre wa.me/5500000000000 (número fictício — trocar pelo real)
 *     com a mensagem codificada; abrir o WhatsApp NÃO confirma o pedido.
 */
(function () {
  "use strict";

  /* ------------------------------ Constantes ------------------------------ */

  var WHATSAPP_NUMERO = "5500000000000"; // fictício: substituir pelo número real da loja
  var CHAVE_CARRINHO = "lojaFeminina:carrinho:v1";
  var CHAVE_FAVORITOS = "lojaFeminina:favoritos:v1";
  var QUANTIDADE_MAXIMA = 99;

  /* --------------------------- Acesso aos dados --------------------------- */

  // const/let no topo de outro <script> não vira propriedade de window,
  // por isso a leitura é pelo nome global (typeof evita erro se ausente),
  // com fallback para window caso os dados venham como propriedade.
  function comoArray(valor, nome) {
    if (Array.isArray(valor)) return valor;
    return Array.isArray(window[nome]) ? window[nome] : [];
  }

  var categoriasBrutas = comoArray(
    typeof CATEGORIAS !== "undefined" ? CATEGORIAS : undefined, "CATEGORIAS");
  var propriosBrutos = comoArray(
    typeof PRODUTOS_PROPRIOS !== "undefined" ? PRODUTOS_PROPRIOS : undefined,
    "PRODUTOS_PROPRIOS");
  var achadinhosBrutos = comoArray(
    typeof ACHADINHOS !== "undefined" ? ACHADINHOS : undefined, "ACHADINHOS");
  var bannersBrutos = comoArray(
    typeof BANNERS_HERO !== "undefined" ? BANNERS_HERO : undefined, "BANNERS_HERO");

  /* ------------------------------ Utilidades ------------------------------ */

  function $(seletor, raiz) { return (raiz || document).querySelector(seletor); }
  function $$(seletor, raiz) {
    return Array.prototype.slice.call((raiz || document).querySelectorAll(seletor));
  }
  function primeiro(seletores) {
    for (var i = 0; i < seletores.length; i++) {
      var el = $(seletores[i]);
      if (el) return el;
    }
    return null;
  }

  function escaparHTML(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function normalizar(texto) {
    return String(texto == null ? "" : texto)
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  // Preços do catálogo vêm em centavos (7990). Valor com casas decimais
  // (79.9) é interpretado como reais, por tolerância.
  function paraCentavos(valor) {
    var n = Number(valor);
    if (!isFinite(n) || n < 0) return 0;
    return Number.isInteger(n) ? n : Math.round(n * 100);
  }

  function formatarPreco(centavos) {
    return (centavos / 100).toLocaleString("pt-BR", {
      style: "currency", currency: "BRL"
    });
  }

  function lerStorage(chave, padrao) {
    try {
      var bruto = window.localStorage.getItem(chave);
      if (!bruto) return padrao;
      var valor = JSON.parse(bruto);
      return valor == null ? padrao : valor;
    } catch (e) { return padrao; }
  }

  function salvarStorage(chave, valor) {
    try { window.localStorage.setItem(chave, JSON.stringify(valor)); }
    catch (e) { /* armazenamento indisponível: segue só em memória */ }
  }

  function listaDeOpcoes(valor) {
    if (!Array.isArray(valor)) return [];
    return valor.map(function (opcao) {
      if (opcao && typeof opcao === "object") {
        return {
          nome: String(opcao.nome || opcao.name || opcao.valor || ""),
          hex: opcao.hex || opcao.corHex || null,
          disponivel: opcao.disponivel !== false && opcao.esgotado !== true
        };
      }
      return { nome: String(opcao), hex: null, disponivel: true };
    }).filter(function (opcao) { return opcao.nome !== ""; });
  }

  /* ------------------------- Normalização dos itens ------------------------ */

  // Galeria: aceita imagens: ["foto.jpg", { src, alt, posicao, zoom }]
  // (painel administrador) e cai para a foto única imagem/img/foto.
  function listaDeImagens(bruto) {
    var lista = bruto.imagens || bruto.images || bruto.galeria || bruto.fotos;
    var imagens = [];
    if (Array.isArray(lista)) {
      lista.forEach(function (item) {
        if (!item) return;
        if (typeof item === "string") { imagens.push({ src: item }); return; }
        var src = item.src || item.url || item.imagem || item.img || item.foto;
        if (src) {
          imagens.push({
            src: String(src),
            alt: item.alt ? String(item.alt) : "",
            posicao: item.posicao || item.position || "",
            zoom: Number(item.zoom || item.escala) || 1
          });
        }
      });
    }
    if (!imagens.length) {
      var unica = bruto.imagem || bruto.img || bruto.foto || bruto.image;
      if (unica) imagens.push({ src: String(unica) });
    }
    return imagens;
  }

  // Avaliações reais vindas do painel: [{ nome, nota, comentario, variacao, data }]
  function listaDeAvaliacoes(bruto) {
    var lista = bruto.avaliacoes || bruto.reviews || bruto.comentarios;
    if (!Array.isArray(lista)) return [];
    return lista.filter(function (a) { return a && typeof a === "object"; })
      .map(function (a) {
        return {
          nome: String(a.nome || a.name || a.autor || "Cliente"),
          nota: Math.min(5, Math.max(1, Number(a.nota || a.rating || a.estrelas) || 5)),
          comentario: String(a.comentario || a.texto || a.comment || ""),
          variacao: String(a.variacao || a.variation || ""),
          data: String(a.data || a.date || "")
        };
      });
  }

  function normalizarProduto(bruto, tipo, indice) {
    bruto = bruto || {};
    var precoBruto = bruto.preco != null ? bruto.preco
      : bruto.precoAtual != null ? bruto.precoAtual
      : bruto.precoReferencia != null ? bruto.precoReferencia
      : bruto.price;
    var precoAntigoBruto = bruto.precoAntigo != null ? bruto.precoAntigo
      : bruto.precoDe != null ? bruto.precoDe : bruto.oldPrice;
    return {
      tipo: tipo, // "proprio" | "achadinho"
      id: String(bruto.id != null ? bruto.id : tipo + "-" + (indice + 1)),
      nome: String(bruto.nome || bruto.name || bruto.titulo || "Produto"),
      preco: paraCentavos(precoBruto),
      precoAntigo: precoAntigoBruto != null ? paraCentavos(precoAntigoBruto) : null,
      categoria: String(bruto.categoria || bruto.category || ""),
      descricao: String(bruto.descricao || bruto.description || ""),
      imagens: listaDeImagens(bruto),
      imagem: (listaDeImagens(bruto)[0] || {}).src || null,
      avaliacoes: listaDeAvaliacoes(bruto),
      emoji: bruto.emoji || "🛍️",
      gradiente: bruto.gradiente || bruto.gradient || null,
      selo: bruto.selo || bruto.badge || null,
      loja: bruto.loja || bruto.store || null,
      url: bruto.url || bruto.link || bruto.linkAfiliado || bruto.href || null,
      tamanhos: listaDeOpcoes(bruto.tamanhos || bruto.sizes),
      cores: listaDeOpcoes(bruto.cores || bruto.colors),
      criadoEm: bruto.criadoEm || bruto.dataCadastro || bruto.createdAt || null,
      vendas: Number(bruto.vendas != null ? bruto.vendas : bruto.sales) || 0,
      destaque: bruto.destaque === true,
      ordem: indice,
      esgotado: bruto.esgotado === true || bruto.estoque === 0
    };
  }

  var produtosProprios = propriosBrutos.map(function (p, i) {
    return normalizarProduto(p, "proprio", i);
  });
  var achadinhos = achadinhosBrutos.map(function (p, i) {
    return normalizarProduto(p, "achadinho", i);
  });

  var categorias = categoriasBrutas.map(function (c) {
    if (c && typeof c === "object") {
      return {
        nome: String(c.nome || c.name || ""), icone: c.icone || c.icon || "",
        imagem: c.imagem || c.foto || c.image || "", posicao: c.posicao || "center 25%",
        descricao: String(c.descricao || ""), virtual: c.virtual === true
      };
    }
    return { nome: String(c), icone: "", imagem: "", posicao: "center 25%", descricao: "", virtual: false };
  }).filter(function (c) { return c.nome !== ""; });

  var banners = bannersBrutos.filter(function (b) { return b && (b.imagem || b.src); })
    .map(function (b) {
      return {
        imagem: String(b.imagem || b.src), posicao: b.posicao || "center 25%",
        titulo: String(b.titulo || "Seu estilo, sua essência"),
        subtitulo: String(b.subtitulo || ""),
        categoria: String(b.categoria || "Lingerie"),
        botao: String(b.botao || "Explorar coleção")
      };
    });

  // Categorias presentes nos produtos mas ausentes da lista também viram filtro.
  produtosProprios.concat(achadinhos).forEach(function (p) {
    if (p.categoria && !categorias.some(function (c) {
      return normalizar(c.nome) === normalizar(p.categoria);
    })) categorias.push({ nome: p.categoria, icone: "" });
  });

  function buscarProduto(tipo, id) {
    var lista = tipo === "achadinho" ? achadinhos : produtosProprios;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === String(id)) return lista[i];
    }
    return null;
  }

  /* --------------------------------- Estado -------------------------------- */

  var estado = {
    categoria: "todas",
    paginaCategoria: null, // nome da categoria aberta como pagina propria
    paginaFavoritos: false, // pagina propria Minha lista de desejos aberta
    origemCategoria: "todas", // todas | proprio | achadinho
    ordenacao: "destaque",
    filtroCores: {},
    filtroTamanhos: {},
    precoMin: null,
    precoMax: null,
    busca: "",
    somenteFavoritos: false,
    favoritos: {},   // { "proprio:id": true, "achadinho:id": true }
    carrinho: [],    // [{ chave, id, nome, preco, emoji, gradiente, imagem, tamanho, cor, quantidade }]
    modalProduto: null,
    modalTipo: null,
    galeriaIndice: 0,
    modalTamanho: null,
    modalCor: null,
    modalQuantidade: 1
  };

  (function carregarEstado() {
    var favoritosSalvos = lerStorage(CHAVE_FAVORITOS, []);
    if (Array.isArray(favoritosSalvos)) {
      favoritosSalvos.forEach(function (chave) {
        // Descarta favorito de produto que saiu do catálogo.
        var partes = String(chave).split(":");
        var tipo = partes.shift();
        if (buscarProduto(tipo, partes.join(":"))) {
          estado.favoritos[String(chave)] = true;
        }
      });
    }
    var carrinhoSalvo = lerStorage(CHAVE_CARRINHO, []);
    if (Array.isArray(carrinhoSalvo)) {
      estado.carrinho = carrinhoSalvo.filter(function (item) {
        // Só produto próprio, ainda existente no catálogo, volta ao carrinho.
        return item && buscarProduto("proprio", item.id) &&
          Number(item.quantidade) > 0;
      }).map(function (item) {
        var produto = buscarProduto("proprio", item.id);
        return {
          chave: String(item.chave || chaveItem(item.id, item.tamanho, item.cor)),
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco, // preço sempre o atual do catálogo
          emoji: produto.emoji,
          gradiente: produto.gradiente,
          imagem: produto.imagem,
          tamanho: item.tamanho || null,
          cor: item.cor || null,
          quantidade: Math.min(QUANTIDADE_MAXIMA, Math.max(1, parseInt(item.quantidade, 10) || 1))
        };
      });
    }
  })();

  function chaveItem(id, tamanho, cor) {
    return [id, tamanho || "", cor || ""].join("|");
  }
  function chaveFavorito(tipo, id) { return tipo + ":" + id; }
  function ehFavorito(tipo, id) { return !!estado.favoritos[chaveFavorito(tipo, id)]; }

  function persistirFavoritos() {
    salvarStorage(CHAVE_FAVORITOS, Object.keys(estado.favoritos));
  }
  function persistirCarrinho() { salvarStorage(CHAVE_CARRINHO, estado.carrinho); }

  /* --------------------------- Elementos da página -------------------------- */

  var el = {};

  function criarElemento(tag, id, classe) {
    var elemento = document.createElement(tag);
    if (id) elemento.id = id;
    if (classe) elemento.className = classe;
    return elemento;
  }

  function garantirElementos() {
    var destino = $("main") || document.body;

    el.gradeProdutos = primeiro(["#grade-produtos", "#best-sellers-grid",
      '[data-products-grid="propria"]', "#produtos-grid", "#lista-produtos",
      "#catalogo-produtos", '[data-grade="proprios"]', ".grade-produtos"]);
    if (!el.gradeProdutos) {
      el.gradeProdutos = criarElemento("div", "grade-produtos", "grade-produtos");
      destino.appendChild(el.gradeProdutos);
    }

    el.gradeAchadinhos = primeiro(["#grade-achadinhos", "#shopee-grid",
      '[data-products-grid="shopee"]', "#achadinhos-grid",
      "#lista-achadinhos", '[data-grade="achadinhos"]', ".grade-achadinhos"]);
    if (!el.gradeAchadinhos) {
      el.gradeAchadinhos = criarElemento("div", "grade-achadinhos", "grade-achadinhos");
      destino.appendChild(el.gradeAchadinhos);
    }

    el.filtros = primeiro(["#filtros-categoria", "#lista-categorias",
      "[data-filtros-categoria]", ".filtros-categoria"]);
    if (!el.filtros) {
      el.filtros = criarElemento("div", "filtros-categoria", "filtros-categoria");
      var referencia = el.gradeProdutos.closest(".best-sellers__layout") ||
        el.gradeProdutos;
      referencia.parentNode.insertBefore(el.filtros, referencia);
    }

    el.resultadosInfo = primeiro(["#resultados-info", "[data-resultados-info]"]);
    el.camposBusca = $$("#campo-busca, #busca, #busca-input, #input-busca, " +
      "#search-input, [data-busca]");
    el.modalBusca = primeiro(["#search-modal", "#modal-busca", ".search-modal"]);
    el.modalContato = primeiro(["#contact-modal", ".contact-modal"]);
    el.resultadosBusca = primeiro(["#search-results", "#resultados-busca"]);
    el.buscaVazia = primeiro(["#search-empty", "#busca-vazia"]);

    el.overlay = primeiro(["#overlay", "#fundo-escuro", ".overlay"]);
    if (!el.overlay) {
      el.overlay = criarElemento("div", "overlay", "overlay");
      el.overlay.hidden = true;
      document.body.appendChild(el.overlay);
    }

    el.drawer = primeiro(["#drawer-carrinho", "#cart-drawer",
      "#carrinho-drawer", ".drawer-carrinho", ".cart-drawer"]);
    if (!el.drawer) {
      el.drawer = criarElemento("aside", "drawer-carrinho", "drawer-carrinho");
      document.body.appendChild(el.drawer);
    }
    el.drawerUsaHidden = el.drawer.hasAttribute("hidden");
    el.drawer.setAttribute("aria-hidden", "true");
    montarDrawer();

    el.modal = primeiro(["#modal-produto", "#product-modal",
      ".modal-produto", ".product-modal"]);
    if (!el.modal) {
      el.modal = criarElemento("div", "modal-produto", "modal-produto");
      document.body.appendChild(el.modal);
    }
    // Modal com estrutura própria no HTML (#product-modal) é preenchido
    // campo a campo; sem estrutura, o conteúdo é gerado aqui.
    el.modalEstruturado = !!$("#product-modal-title", el.modal);
    el.modalUsaHidden = el.modal.hasAttribute("hidden") || !el.modalEstruturado;
    el.modal.hidden = true;
    el.modal.setAttribute("role", "dialog");
    el.modal.setAttribute("aria-modal", "true");

    el.toast = primeiro(["#toast-loja", "#toast", ".toast-loja", ".toast"]);
    if (!el.toast) {
      el.toast = criarElemento("div", "toast-loja", "toast-loja toast");
      el.toast.setAttribute("role", "status");
      el.toast.setAttribute("aria-live", "polite");
      document.body.appendChild(el.toast);
    }
    el.toastMensagem = $("#toast-message", el.toast);

    el.menu = primeiro(["#menu-mobile", "#mobile-menu", "#nav-mobile",
      ".menu-mobile", ".mobile-menu", "#nav-principal"]);
    el.menuUsaHidden = !!(el.menu && el.menu.hasAttribute("hidden"));
    el.botoesMenu = $$("#btn-menu, #btn-menu-mobile, .btn-menu, " +
      '[data-abrir-menu], [data-action="open-mobile-menu"]');
  }

  function montarDrawer() {
    // Drawer com estrutura própria no HTML (#cart-drawer) é adotado como
    // está: só ligamos os campos internos, sem sobrescrever o markup.
    var itensExistentes = $("#cart-items", el.drawer) ||
      $("#itens-carrinho", el.drawer);
    if (itensExistentes && $("[data-cart-subtotal]", el.drawer)) {
      el.itensCarrinho = itensExistentes;
      el.carrinhoVazio = $("#cart-empty", el.drawer) ||
        $("#carrinho-vazio", el.drawer);
      el.rodapeCarrinho = $("#cart-footer", el.drawer);
      el.subtotal = $("[data-cart-subtotal]", el.drawer);
      el.totalCarrinho = $("[data-cart-total]", el.drawer);
      el.contagemDrawer = $("[data-cart-count-label]", el.drawer);
      el.msgFreteGratis = $("[data-free-shipping-message]", el.drawer);
      el.barraFreteGratis = $("[data-free-shipping-bar]", el.drawer);
      el.btnFinalizar = $('[data-action="checkout-whatsapp"]', el.drawer);
      el.avisoWhatsApp = $(".cart-drawer__note", el.drawer) ||
        $("#aviso-whatsapp", el.drawer);
      return;
    }
    el.drawer.setAttribute("aria-label", "Carrinho de compras");
    el.drawer.innerHTML =
      '<div class="drawer-cabecalho">' +
        "<h2>Seu carrinho</h2>" +
        '<button type="button" id="btn-fechar-carrinho" class="btn-fechar-carrinho botao-fechar" ' +
          'aria-label="Fechar carrinho">✕</button>' +
      "</div>" +
      '<div id="itens-carrinho" class="itens-carrinho drawer-itens"></div>' +
      '<p id="carrinho-vazio" class="carrinho-vazio">Seu carrinho está vazio. ' +
        "Escolha um produto da loja para começar. 💗</p>" +
      '<div class="drawer-rodape">' +
        '<div class="linha-subtotal"><span>Subtotal</span>' +
          '<strong id="subtotal-carrinho">R$ 0,00</strong></div>' +
        '<p class="aviso-frete">Frete e forma de pagamento são combinados no WhatsApp.</p>' +
        '<button type="button" id="btn-finalizar" class="btn-finalizar btn btn-rosa">' +
          "Finalizar pelo WhatsApp</button>" +
        '<p id="aviso-whatsapp" class="aviso-whatsapp drawer-nota">Ao finalizar, o WhatsApp abre ' +
          "com a mensagem do pedido pronta para enviar. Abrir o WhatsApp " +
          "<strong>não confirma o pedido</strong> — ele só é confirmado depois que " +
          "você enviar a mensagem e a loja responder.</p>" +
        '<button type="button" id="btn-continuar-comprando" class="btn-continuar btn btn-contorno">' +
          "Continuar comprando</button>" +
      "</div>";
    el.itensCarrinho = $("#itens-carrinho", el.drawer);
    el.carrinhoVazio = $("#carrinho-vazio", el.drawer);
    el.subtotal = $("#subtotal-carrinho", el.drawer);
    el.btnFinalizar = $("#btn-finalizar", el.drawer);
    el.avisoWhatsApp = $("#aviso-whatsapp", el.drawer);
  }

  /* ---------------------------------- Toast --------------------------------- */

  var toastTimer = null;
  function mostrarToast(mensagem, erro) {
    if (!el.toast) return;
    if (el.toastMensagem) el.toastMensagem.textContent = mensagem;
    else el.toast.textContent = mensagem;
    el.toast.hidden = false;
    el.toast.classList.toggle("erro", !!erro);
    el.toast.classList.toggle("toast--erro", !!erro);
    el.toast.classList.add("visivel", "aberto", "mostrar", "is-open");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(fecharToast, 2600);
  }

  function fecharToast() {
    if (!el.toast) return;
    el.toast.classList.remove("visivel", "aberto", "mostrar", "is-open");
    el.toast.hidden = true;
  }

  /* ------------------------------- Contadores ------------------------------- */

  function totalItensCarrinho() {
    return estado.carrinho.reduce(function (soma, item) {
      return soma + item.quantidade;
    }, 0);
  }
  function subtotalCarrinho() {
    return estado.carrinho.reduce(function (soma, item) {
      return soma + item.preco * item.quantidade;
    }, 0);
  }

  function atualizarContadores() {
    var itens = totalItensCarrinho();
    var favoritos = Object.keys(estado.favoritos).length;
    $$("#contador-carrinho, .contador-carrinho, [data-contador-carrinho], " +
       "[data-cart-count]").forEach(function (c) {
      c.textContent = String(itens);
      c.classList.toggle("oculto", itens === 0);
      if (c.hasAttribute("data-cart-count")) c.hidden = itens === 0;
      c.setAttribute("aria-label", itens + (itens === 1 ? " item" : " itens") + " no carrinho");
    });
    $$("#contador-favoritos, .contador-favoritos, [data-contador-favoritos], " +
       "[data-favorites-count]").forEach(function (c) {
      c.textContent = String(favoritos);
      c.classList.toggle("oculto", favoritos === 0);
      if (c.hasAttribute("data-favorites-count")) c.hidden = favoritos === 0;
      c.setAttribute("aria-label", favoritos +
        (favoritos === 1 ? " favorito" : " favoritos"));
    });
    $$("#btn-favoritos, .btn-favoritos, [data-filtro-favoritos], " +
       '[data-action="open-favorites"]').forEach(function (b) {
      b.classList.toggle("ativo", estado.paginaFavoritos);
      b.classList.toggle("is-active", estado.paginaFavoritos);
      if (estado.paginaFavoritos) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
  }

  /* ------------------------------ Render: cards ----------------------------- */

  function visualHTML(produto, classeExtra) {
    var ehModal = (classeExtra || "").indexOf("modal") !== -1;
    var estilo = produto.gradiente && !ehModal
      ? ' style="background:' + escaparHTML(produto.gradiente) + '"' : "";
    var conteudo = produto.imagem
      ? '<img src="' + escaparHTML(produto.imagem) + '" alt="' +
        escaparHTML(produto.nome) + '" loading="lazy">'
      : ehModal
        ? '<span class="produto-sem-foto" aria-hidden="true">' +
          '<svg class="icon" aria-hidden="true"><use href="#icon-flor"/></svg>' +
          "<span>Foto em breve</span></span>"
        : '<span class="produto-emoji" aria-hidden="true" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:72px">' +
          escaparHTML(produto.emoji) + "</span>";
    return '<div class="produto-visual produto-imagem ' + (classeExtra || "") + '"' + estilo + ">" +
      conteudo + "</div>";
  }

  function seloHTML(produto) {
    if (produto.esgotado) return '<span class="produto-selo esgotado">Esgotado</span>';
    if (produto.selo) {
      return '<span class="produto-selo">' + escaparHTML(produto.selo) + "</span>";
    }
    if (produto.precoAntigo && produto.precoAntigo > produto.preco) {
      var desconto = Math.round((1 - produto.preco / produto.precoAntigo) * 100);
      if (desconto > 0) {
        return '<span class="produto-selo">-' + desconto + "%</span>";
      }
    }
    return "";
  }

  function precoHTML(produto) {
    var antigo = produto.precoAntigo && produto.precoAntigo > produto.preco
      ? '<span class="produto-preco-antigo preco-antigo">' + formatarPreco(produto.precoAntigo) + "</span>"
      : "";
    var rotulo = produto.tipo === "achadinho"
      ? '<span class="produto-preco-rotulo">a partir de</span>' : "";
    return '<div class="produto-precos">' + antigo + rotulo +
      '<span class="produto-preco preco">' + formatarPreco(produto.preco) + "</span></div>";
  }

  function botaoFavoritoHTML(produto) {
    var ativo = ehFavorito(produto.tipo, produto.id);
    return '<button type="button" class="btn-favorito produto-favorito' + (ativo ? " ativo" : "") + '"' +
      ' data-acao="favoritar" data-action="toggle-favorite" data-tipo="' + produto.tipo + '"' +
      ' data-id="' + escaparHTML(produto.id) + '"' +
      ' aria-pressed="' + (ativo ? "true" : "false") + '"' +
      ' aria-label="' + (ativo ? "Remover dos favoritos: " : "Favoritar: ") +
      escaparHTML(produto.nome) + '"><span class="favorite-heart" aria-hidden="true">' +
      '<span class="favorite-heart__glyph">' + (ativo ? "♥" : "♡") + "</span>" +
      '<span class="favorite-burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
      "</span></button>";
  }

  function cardProprioHTML(produto, indisponivel) {
    return '<article class="produto-card product-card' + (indisponivel ? " is-indisponivel" : "") + '" data-product-card data-id="' + escaparHTML(produto.id) + '">' +
      (indisponivel ? '<span class="produto-selo produto-selo--indisponivel">Indisponível</span>' : seloHTML(produto)) + botaoFavoritoHTML(produto) +
      '<button type="button" class="produto-visual-button" data-acao="abrir-modal" data-tipo="proprio" data-id="' +
        escaparHTML(produto.id) + '" aria-label="Ver detalhes de ' + escaparHTML(produto.nome) + '">' +
        visualHTML(produto) + "</button>" +
      '<div class="produto-info">' +
        (produto.categoria
          ? '<span class="produto-categoria">' + escaparHTML(produto.categoria) + "</span>" : "") +
        '<h3 class="produto-nome">' + escaparHTML(produto.nome) + "</h3>" +
        precoHTML(produto) +
        '<div class="produto-acoes"><button type="button" class="btn-adicionar btn btn-comprar" data-acao="abrir-modal" data-action="add-to-cart"' +
          ' data-id="' + escaparHTML(produto.id) + '"' +
          (produto.esgotado || indisponivel ? " disabled" : "") + ">" +
          (indisponivel ? "Indisponível" : produto.esgotado ? "Esgotado" : "Adicionar ao pedido") + "</button></div>" +
      "</div></article>";
  }

  function cardAchadinhoHTML(produto, indisponivel) {
    var href = produto.url && /^https?:\/\//i.test(produto.url) ? produto.url : "#";
    return '<article class="produto-card product-card achadinho-card' + (indisponivel ? " is-indisponivel" : "") + '" data-product-card data-id="' +
      escaparHTML(produto.id) + '">' +
      (indisponivel ? '<span class="produto-selo produto-selo--indisponivel">Indisponível</span>' : seloHTML(produto)) + botaoFavoritoHTML(produto) +
      '<button type="button" class="produto-visual-button" data-acao="abrir-modal" data-tipo="achadinho" data-id="' +
        escaparHTML(produto.id) + '" aria-label="Ver detalhes de ' + escaparHTML(produto.nome) + '">' +
        visualHTML(produto) + "</button>" +
      '<div class="produto-info">' +
        '<span class="produto-categoria">' +
          escaparHTML(produto.loja || produto.categoria || "Achadinho") + "</span>" +
        '<h3 class="produto-nome">' + escaparHTML(produto.nome) + "</h3>" +
        precoHTML(produto) +
        '<div class="produto-acoes">' + (indisponivel
          ? '<span class="btn-ver-oferta btn btn-achadinho is-disabled" aria-disabled="true">Indisponível</span>'
          : '<a class="btn-ver-oferta btn btn-achadinho" href="' + escaparHTML(href) + '"' +
            ' target="_blank" rel="sponsored noopener noreferrer"' +
            ' data-acao="ver-oferta" data-id="' + escaparHTML(produto.id) + '">' +
            "Ver oferta ↗</a>") + "</div>" +
        '<p class="achadinho-aviso">Produto de loja parceira: a compra é feita ' +
          "no site dela, fora do carrinho daqui. Preço de referência, " +
          "confirme no anúncio.</p>" +
      "</div></article>";
  }

  /* --------------------------- Filtro, busca, grade -------------------------- */

  function corresponde(produto) {
    if (estado.somenteFavoritos && !ehFavorito(produto.tipo, produto.id)) return false;
    if (estado.categoria !== "todas" &&
        normalizar(produto.categoria) !== normalizar(estado.categoria)) return false;
    if (estado.busca) {
      var texto = normalizar([produto.nome, produto.categoria,
        produto.descricao, produto.loja || ""].join(" "));
      var termos = normalizar(estado.busca).split(/\s+/).filter(Boolean);
      for (var i = 0; i < termos.length; i++) {
        if (texto.indexOf(termos[i]) === -1) return false;
      }
    }
    return true;
  }

  function mensagemVazia(rotulo) {
    if (estado.somenteFavoritos) {
      return "Nenhum favorito por aqui ainda. Toque no coração de um produto para guardar. ♥";
    }
    if (estado.busca) {
      return 'Nada encontrado para "' + estado.busca + '" em ' + rotulo +
        ". Tente outra palavra ou limpe a busca.";
    }
    return "Nenhum item nesta categoria em " + rotulo + " no momento.";
  }

  function renderizarGrades() {
    var proprios = produtosProprios.filter(corresponde);
    var achados = achadinhos.filter(corresponde);

    el.gradeProdutos.innerHTML = proprios.length
      ? proprios.map(cardProprioHTML).join("")
      : '<p class="sem-resultados">' + escaparHTML(mensagemVazia("nossos produtos")) + "</p>";

    el.gradeAchadinhos.innerHTML = achados.length
      ? achados.map(cardAchadinhoHTML).join("")
      : '<p class="sem-resultados">' + escaparHTML(mensagemVazia("achadinhos")) + "</p>";

    if (el.resultadosInfo) {
      var total = proprios.length + achados.length;
      el.resultadosInfo.textContent = total === 1
        ? "1 produto encontrado"
        : total + " produtos encontrados";
    }
    renderizarResultadosBusca();
  }

  function renderizarFiltros() {
    var opcoes = [{ nome: "Todas", icone: "✨" }].concat(categorias);
    el.filtros.innerHTML = opcoes.map(function (categoria) {
      var valor = categoria.nome === "Todas" ? "todas" : categoria.nome;
      var ativo = normalizar(estado.categoria) === normalizar(valor);
      return '<button type="button" class="filtro-categoria categoria-pill pill' + (ativo ? " ativo" : "") + '"' +
        ' data-acao="filtrar-categoria" data-categoria="' + escaparHTML(valor) + '"' +
        ' aria-pressed="' + (ativo ? "true" : "false") + '">' +
        (categoria.icone
          ? '<span aria-hidden="true">' + escaparHTML(categoria.icone) + "</span> " : "") +
        escaparHTML(categoria.nome) + "</button>";
    }).join("");
  }

  function aplicarCategoria(nome, rolar) {
    estado.categoria = !nome || normalizar(nome) === "todas" ? "todas" : nome;
    // Categoria manda sozinha: limpa busca/favoritos para mostrar
    // literalmente só os itens marcados com aquela categoria.
    estado.busca = "";
    estado.somenteFavoritos = false;
    if (el.camposBusca) el.camposBusca.forEach(function (campo) { campo.value = ""; });
    atualizarContadores();
    renderizarFiltros();
    renderizarGrades();
    atualizarTituloCategoria();
    if (rolar) rolarParaCatalogo();
  }

  // Ao filtrar, o título da seção vira o nome da categoria e aparece o
  // botão "Ver todos"; sem filtro, volta ao título aprovado "Mais Vendidos".
  function atualizarTituloCategoria() {
    var filtrando = estado.categoria !== "todas";
    var titulo = $("#best-sellers-title");
    if (titulo) titulo.textContent = filtrando ? estado.categoria : "Mais Vendidos";
    ["#loja-propria", "#achadinhos"].forEach(function (seletor) {
      var secao = $(seletor);
      if (secao) secao.classList.toggle("categoria-filtrada", filtrando);
    });
    var aviso = $("#filtro-ativo");
    var texto = $("#filtro-ativo-texto");
    if (aviso) aviso.hidden = !filtrando;
    if (texto && filtrando) {
      texto.textContent = "Mostrando só itens de " + estado.categoria + ".";
    }
    $$(".category-card").forEach(function (cartao) {
      var slug = cartao.getAttribute("data-category-link") || "";
      var ativa = filtrando &&
        normalizar(categoriaPorSlug(slug)) === normalizar(estado.categoria);
      cartao.classList.toggle("is-active", ativa);
      if (ativa) cartao.setAttribute("aria-current", "true");
      else cartao.removeAttribute("aria-current");
    });
  }

  function rolarParaCatalogo() {
    var alvo = primeiro(["#loja-propria", "#catalogo", "#produtos",
      "#nossos-produtos"]) || el.gradeProdutos;
    if (alvo && alvo.scrollIntoView) {
      var semAnimacao = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      alvo.scrollIntoView({
        behavior: semAnimacao ? "auto" : "smooth", block: "start"
      });
    }
  }

  /* -------------------------------- Favoritos ------------------------------- */

  function pintarBotaoFavorito(botao, ativo, animar) {
    if (!botao) return;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    var glifo = $(".favorite-heart__glyph", botao);
    if (glifo) glifo.textContent = ativo ? "♥" : "♡";
    if (animar && ativo) {
      botao.classList.remove("estourar");
      void botao.offsetWidth; // reinicia a animação
      botao.classList.add("estourar");
      window.setTimeout(function () { botao.classList.remove("estourar"); }, 650);
    }
  }

  function alternarFavorito(tipo, id, botaoClicado) {
    var produto = buscarProduto(tipo, id);
    if (!produto) return;
    var chave = chaveFavorito(tipo, id);
    var ativo;
    if (estado.favoritos[chave]) {
      delete estado.favoritos[chave];
      ativo = false;
      mostrarToast("Removido dos favoritos: " + produto.nome);
    } else {
      estado.favoritos[chave] = true;
      ativo = true;
      mostrarToast("Favoritado ♥ " + produto.nome);
    }
    persistirFavoritos();
    atualizarContadores();
    // Atualiza todos os corações desse produto sem re-renderizar a página:
    // a animaçãozinha aparece e a galeria/rolagem do modal não se perdem.
    $$('[data-acao="favoritar"][data-tipo="' + tipo + '"][data-id="' + id + '"]')
      .forEach(function (botao) {
        pintarBotaoFavorito(botao, ativo, botao === botaoClicado);
      });
    if (botaoClicado && !botaoClicado.hasAttribute("data-acao")) {
      pintarBotaoFavorito(botaoClicado, ativo, true);
    }
    if (estado.somenteFavoritos && !ativo) renderizarGrades();
    if (estado.paginaFavoritos) renderizarPaginaFavoritos();
  }

  /* --------------------------- Modal do produto ----------------------------- */

  function opcoesHTML(opcoes, tipoOpcao, selecionada) {
    return opcoes.map(function (opcao) {
      var ativa = selecionada === opcao.nome;
      var amostra = opcao.hex
        ? '<span class="amostra-cor" style="background:' +
          escaparHTML(opcao.hex) + '" aria-hidden="true"></span>' : "";
      return '<button type="button" class="opcao-' + tipoOpcao +
        (ativa ? " selecionada" : "") + '"' +
        ' data-acao="selecionar-' + tipoOpcao + '"' +
        ' data-valor="' + escaparHTML(opcao.nome) + '"' +
        ' aria-pressed="' + (ativa ? "true" : "false") + '"' +
        (opcao.disponivel ? "" : " disabled") + ">" +
        amostra + escaparHTML(opcao.nome) + "</button>";
    }).join("");
  }


  /* --------------------- Galeria da tela do produto --------------------- */
  // Foto grande no topo, arrastar para o lado, pontinhos + contador e
  // passagem automática a cada 4 segundos (pausa ao tocar/arrastar e
  // retoma depois de 5 segundos parado; sem autoplay em reduced-motion).
  var GALERIA_AUTOPLAY_MS = 4000;
  var GALERIA_RETOMA_MS = 5000;
  var galeriaTimer = null;
  var galeriaRetomaTimer = null;
  var galeriaInteragindo = false;

  function semAnimacao() {
    return !!(window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function totalFotos() {
    return estado.modalProduto ? estado.modalProduto.imagens.length : 0;
  }
  function pararGaleria() {
    if (galeriaTimer) { window.clearInterval(galeriaTimer); galeriaTimer = null; }
    if (galeriaRetomaTimer) {
      window.clearTimeout(galeriaRetomaTimer); galeriaRetomaTimer = null;
    }
  }
  function iniciarGaleria() {
    pararGaleria();
    if (!estado.modalProduto || totalFotos() < 2 || semAnimacao() ||
        document.hidden || galeriaInteragindo) return;
    galeriaTimer = window.setInterval(function () {
      irParaFoto(estado.galeriaIndice + 1, true);
    }, GALERIA_AUTOPLAY_MS);
  }
  function pausarGaleriaEretomar() {
    pararGaleria();
    galeriaRetomaTimer = window.setTimeout(iniciarGaleria, GALERIA_RETOMA_MS);
  }
  function irParaFoto(indice, animar, deltaPx) {
    var total = totalFotos();
    if (!total) {
      var contadorVazio = $("#product-gallery-counter", el.modal);
      if (contadorVazio) contadorVazio.hidden = true;
      return;
    }
    estado.galeriaIndice = ((indice % total) + total) % total;
    var trilho = $("#product-gallery-track", el.modal);
    if (trilho) {
      trilho.style.transition = animar && !semAnimacao()
        ? "transform .45s cubic-bezier(.22,.8,.28,1)" : "none";
      trilho.style.transform = "translateX(calc(" +
        (-estado.galeriaIndice * 100) + "% + " + (deltaPx || 0) + "px))";
    }
    var contador = $("#product-gallery-counter", el.modal);
    if (contador) {
      contador.hidden = total < 2;
      contador.textContent = (estado.galeriaIndice + 1) + "/" + total;
    }
    $$("#product-gallery-dots .product-gallery__dot", el.modal)
      .forEach(function (ponto, i) {
        ponto.classList.toggle("is-active", i === estado.galeriaIndice);
        ponto.setAttribute("aria-current",
          i === estado.galeriaIndice ? "true" : "false");
      });
  }
  function montarGaleria(produto) {
    var trilho = $("#product-gallery-track", el.modal);
    var pontos = $("#product-gallery-dots", el.modal);
    if (!trilho) return;
    var chave = produto.tipo + ":" + produto.id;
    if (trilho.getAttribute("data-produto") === chave) {
      irParaFoto(estado.galeriaIndice, false);
      return; // mesma foto: não reconstrói (troca de tamanho/cor/qtd)
    }
    trilho.setAttribute("data-produto", chave);
    if (produto.imagens.length) {
      trilho.innerHTML = produto.imagens.map(function (foto, i) {
        var estilo = "";
        if (foto.posicao) estilo += "object-position:" + escaparHTML(foto.posicao) + ";";
        if (foto.zoom && foto.zoom !== 1) {
          estilo += "transform:scale(" + foto.zoom + ");";
        }
        return '<div class="product-gallery__slide">' +
          '<img src="' + escaparHTML(foto.src) + '" alt="' +
          escaparHTML(foto.alt || produto.nome) + '"' +
          (i === 0 ? "" : ' loading="lazy"') +
          (estilo ? ' style="' + estilo + '"' : "") + "></div>";
      }).join("");
    } else {
      // Sem foto cadastrada: área limpa, sem placeholder colorido/emoji.
      trilho.innerHTML = '<div class="product-gallery__slide product-gallery__slide--empty">' +
        '<span class="produto-sem-foto" aria-hidden="true">' +
        '<svg class="icon" aria-hidden="true"><use href="#icon-flor"/></svg>' +
        "<span>Foto em breve</span></span></div>";
    }
    if (pontos) {
      pontos.innerHTML = produto.imagens.length > 1
        ? produto.imagens.map(function (_, i) {
            return '<button type="button" class="product-gallery__dot" ' +
              'data-acao="galeria-foto" data-indice="' + i + '" ' +
              'aria-label="Ver foto ' + (i + 1) + ' de ' +
              produto.imagens.length + '"></button>';
          }).join("")
        : "";
    }
    estado.galeriaIndice = 0;
    irParaFoto(0, false);
  }
  // Arrastar a foto para o lado (dedo ou mouse); vertical rola a tela.
  function ligarGaleria() {
    var viewport = $("#product-gallery-viewport", el.modal);
    if (!viewport || viewport.getAttribute("data-ligado")) return;
    viewport.setAttribute("data-ligado", "1");
    var arrastando = false, moveu = false, ponteiroId = null;
    var inicioX = 0, inicioY = 0, deltaX = 0;
    viewport.addEventListener("pointerdown", function (ev) {
      if (totalFotos() < 2) return;
      arrastando = true; moveu = false; ponteiroId = ev.pointerId;
      inicioX = ev.clientX; inicioY = ev.clientY; deltaX = 0;
      galeriaInteragindo = true;
      pararGaleria();
    });
    viewport.addEventListener("pointermove", function (ev) {
      if (!arrastando || ev.pointerId !== ponteiroId) return;
      deltaX = ev.clientX - inicioX;
      if (!moveu && Math.abs(deltaX) > 8 &&
          Math.abs(deltaX) > Math.abs(ev.clientY - inicioY)) {
        moveu = true;
        if (viewport.setPointerCapture) {
          try { viewport.setPointerCapture(ponteiroId); } catch (e) {}
        }
      }
      if (moveu) irParaFoto(estado.galeriaIndice, false, deltaX);
    });
    function soltar(ev) {
      if (!arrastando || (ev && ev.pointerId !== ponteiroId)) return;
      arrastando = false; galeriaInteragindo = false;
      if (moveu) {
        var limite = Math.max(40, viewport.clientWidth * 0.18);
        if (deltaX <= -limite) irParaFoto(estado.galeriaIndice + 1, true);
        else if (deltaX >= limite) irParaFoto(estado.galeriaIndice - 1, true);
        else irParaFoto(estado.galeriaIndice, true);
      }
      pausarGaleriaEretomar();
    }
    viewport.addEventListener("pointerup", soltar);
    viewport.addEventListener("pointercancel", soltar);
    viewport.addEventListener("dragstart", function (ev) {
      ev.preventDefault();
    });
    /* No PC, passar o mouse por cima pausa; tirar retoma. */
    viewport.addEventListener("pointerenter", function (ev) {
      if (ev.pointerType === "mouse" && !arrastando) { galeriaInteragindo = true; pararGaleria(); }
    });
    viewport.addEventListener("pointerleave", function (ev) {
      if (ev.pointerType === "mouse" && !arrastando) { galeriaInteragindo = false; pausarGaleriaEretomar(); }
    });

  document.addEventListener("visibilitychange", function () {
      if (document.hidden) pararGaleria();
      else if (estado.modalProduto) iniciarGaleria();
    });
  }

  /* --------------------------- Avaliações --------------------------- */
  function estrelasHTML(nota) {
    var cheias = Math.round(nota);
    var html = '<span class="estrelas" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) {
      html += '<span class="estrela' + (i <= cheias ? " cheia" : "") + '">★</span>';
    }
    return html + "</span>";
  }
  function resumoAvaliacoes(produto) {
    var lista = produto.avaliacoes || [];
    if (!lista.length) return { total: 0, media: 0 };
    var soma = lista.reduce(function (acc, a) { return acc + a.nota; }, 0);
    return { total: lista.length, media: soma / lista.length };
  }
  function renderizarAvaliacoes(produto) {
    var resumo = resumoAvaliacoes(produto);
    var rotulo = $("#product-modal-rating", el.modal);
    if (rotulo) {
      rotulo.innerHTML = resumo.total
        ? estrelasHTML(resumo.media) +
          '<strong>' + resumo.media.toFixed(1).replace(".", ",") + "</strong>" +
          "<span>(" + resumo.total +
          (resumo.total === 1 ? " avaliação" : " avaliações") + ")</span>"
        : estrelasHTML(0) + "<span>Ainda sem avaliações</span>";
    }
    var contagem = $("#product-reviews-count", el.modal);
    if (contagem) {
      contagem.textContent = resumo.total
        ? "(" + resumo.total + ")" : "";
    }
    var caixaResumo = $("#product-reviews-summary", el.modal);
    if (caixaResumo) {
      caixaResumo.innerHTML = resumo.total
        ? '<p class="product-reviews__average"><strong>' +
          resumo.media.toFixed(1).replace(".", ",") + "</strong> " +
          estrelasHTML(resumo.media) + "</p>" +
          '<p class="product-reviews__hint">' + resumo.total +
          (resumo.total === 1 ? " avaliação de cliente" : " avaliações de clientes") +
          "</p>"
        : '<p class="product-reviews__empty-title">Ainda sem avaliações</p>' +
          '<p class="product-reviews__hint">Quando as primeiras clientes ' +
          "avaliarem este produto, os comentários aparecem aqui.</p>";
    }
    var listaEl = $("#product-reviews-list", el.modal);
    if (listaEl) {
      listaEl.innerHTML = (produto.avaliacoes || []).map(function (a) {
        return '<article class="product-review">' +
          '<p class="product-review__head"><strong>' + escaparHTML(a.nome) +
          "</strong>" + estrelasHTML(a.nota) +
          (a.data ? '<span class="product-review__date">' +
            escaparHTML(a.data) + "</span>" : "") + "</p>" +
          (a.variacao ? '<p class="product-review__variation">Variação: ' +
            escaparHTML(a.variacao) + "</p>" : "") +
          (a.comentario ? '<p class="product-review__text">' +
            escaparHTML(a.comentario) + "</p>" : "") +
          "</article>";
      }).join("");
    }
  }

  // Preenche a tela do produto (#product-modal) campo a campo.
  function renderizarModalEstruturado() {
    var produto = estado.modalProduto;
    var m = el.modal;
    function campo(seletor) { return $(seletor, m); }
    var ehAchadinho = produto.tipo === "achadinho";

    montarGaleria(produto);
    ligarGaleria();

    var selo = campo("#product-modal-badge");
    if (selo) {
      var textoSelo = produto.esgotado ? "Esgotado" : (produto.selo || "");
      selo.textContent = textoSelo;
      selo.hidden = !textoSelo;
    }
    var favorito = campo(".product-modal__favorite");
    if (favorito) {
      favorito.setAttribute("data-acao", "favoritar");
      favorito.setAttribute("data-tipo", produto.tipo);
      favorito.setAttribute("data-id", produto.id);
      pintarBotaoFavorito(favorito, ehFavorito(produto.tipo, produto.id), false);
    }
    var categoria = campo("#product-modal-category");
    if (categoria) {
      categoria.textContent = (ehAchadinho ? "Achadinhos da Shopee · " : "") +
        produto.categoria;
    }
    var titulo = campo("#product-modal-title");
    if (titulo) titulo.textContent = produto.nome;
    renderizarAvaliacoes(produto);

    var precoAntigo = campo("#product-modal-old-price");
    var temAntigo = produto.precoAntigo && produto.precoAntigo > produto.preco;
    if (precoAntigo) {
      precoAntigo.hidden = !temAntigo;
      if (temAntigo) precoAntigo.textContent = formatarPreco(produto.precoAntigo);
    }
    var desconto = campo("#product-modal-discount");
    if (desconto) {
      var pct = temAntigo
        ? Math.round((1 - produto.preco / produto.precoAntigo) * 100) : 0;
      desconto.hidden = pct <= 0;
      if (pct > 0) desconto.textContent = "-" + pct + "%";
    }
    var preco = campo("#product-modal-price");
    if (preco) {
      preco.textContent = (ehAchadinho ? "a partir de " : "") +
        formatarPreco(produto.preco);
    }
    var descricao = campo("#product-modal-description");
    if (descricao) descricao.textContent = produto.descricao;
    var frete = campo("#product-modal-shipping");
    if (frete) {
      frete.textContent = ehAchadinho
        ? "Frete e entrega definidos pela Shopee"
        : "Frete Grátis em compras acima de R$ 199";
    }

    var grupoCores = campo("#product-modal-colors");
    if (grupoCores) {
      grupoCores.hidden = !produto.cores.length;
      var opcoesCores = $("[data-color-options]", grupoCores);
      if (opcoesCores) {
        opcoesCores.innerHTML = opcoesHTML(produto.cores, "cor", estado.modalCor);
      }
    }
    var grupoTamanhos = campo("#product-modal-sizes");
    var opcoesTamanhos = campo("[data-size-options]");
    if (grupoTamanhos) grupoTamanhos.hidden = !produto.tamanhos.length;
    if (opcoesTamanhos) {
      opcoesTamanhos.innerHTML =
        opcoesHTML(produto.tamanhos, "tamanho", estado.modalTamanho);
    }
    var linhaQuantidade = campo("#product-modal-quantity-row");
    if (linhaQuantidade) linhaQuantidade.hidden = ehAchadinho;
    var variacoes = campo("#product-modal-variations");
    if (variacoes) {
      variacoes.hidden = ehAchadinho && !produto.cores.length &&
        !produto.tamanhos.length;
    }
    var notaVariacao = campo("#product-modal-variation-note");
    if (notaVariacao) {
      notaVariacao.hidden = !ehAchadinho;
      if (ehAchadinho) {
        notaVariacao.textContent =
          "Cor, tamanho e quantidade você escolhe direto no anúncio da Shopee.";
      }
    }
    var quantidade = campo("#product-modal-quantity");
    if (quantidade) quantidade.textContent = String(estado.modalQuantidade);
    var total = campo("#product-modal-total");
    if (total) total.textContent = formatarPreco(produto.preco * estado.modalQuantidade);

    var erro = $("[data-modal-erro]", m);
    if (erro) erro.hidden = true;

    // Próprio: adicionar ao pedido. Achadinho: ver na Shopee (nunca carrinho).
    var acoes = $(".product-modal__actions", m);
    if (acoes) acoes.hidden = ehAchadinho;
    var linkShopee = campo("#product-modal-shopee-link");
    if (linkShopee) {
      linkShopee.hidden = !ehAchadinho;
      if (ehAchadinho) {
        linkShopee.href = produto.url && /^https?:\/\//i.test(produto.url)
          ? produto.url : "https://shopee.com.br";
      }
    }
    var notaShopee = campo("#product-modal-shopee-note");
    if (notaShopee) notaShopee.hidden = !ehAchadinho;
  }

  function renderizarModal() {
    var produto = estado.modalProduto;
    if (!produto) return;
    if (el.modalEstruturado) { renderizarModalEstruturado(); return; }
    var total = produto.preco * estado.modalQuantidade;
    el.modal.innerHTML =
      '<div class="modal-produto-caixa modal-caixa">' +
        '<button type="button" class="btn-fechar-modal modal-fechar botao-fechar" data-acao="fechar-modal" data-action="close-product-modal" ' +
          'aria-label="Fechar">✕</button>' +
        visualHTML(produto, "modal-visual modal-imagem") +
        '<div class="modal-info modal-detalhes">' +
          (produto.categoria
            ? '<span class="produto-categoria">' + escaparHTML(produto.categoria) + "</span>" : "") +
          '<h3 class="produto-nome">' + escaparHTML(produto.nome) + "</h3>" +
          precoHTML(produto) +
          (produto.descricao
            ? '<p class="produto-descricao modal-descricao">' + escaparHTML(produto.descricao) + "</p>" : "") +
          (produto.tamanhos.length
            ? '<div class="grupo-opcoes opcao-grupo"><span class="grupo-rotulo opcao-rotulo">Tamanho</span>' +
              '<div class="opcoes opcoes-tamanho">' +
              opcoesHTML(produto.tamanhos, "tamanho", estado.modalTamanho) +
              "</div></div>" : "") +
          (produto.cores.length
            ? '<div class="grupo-opcoes opcao-grupo"><span class="grupo-rotulo opcao-rotulo">Cor</span>' +
              '<div class="opcoes opcoes-cor">' +
              opcoesHTML(produto.cores, "cor", estado.modalCor) +
              "</div></div>" : "") +
          '<div class="grupo-opcoes opcao-grupo"><span class="grupo-rotulo opcao-rotulo">Quantidade</span>' +
            '<div class="seletor-quantidade quantidade-controle">' +
              '<button type="button" data-acao="modal-diminuir" data-action="decrease-modal-quantity" ' +
                'aria-label="Diminuir quantidade">−</button>' +
              '<span class="quantidade-valor" aria-live="polite">' +
                estado.modalQuantidade + "</span>" +
              '<button type="button" data-acao="modal-aumentar" data-action="increase-modal-quantity" ' +
                'aria-label="Aumentar quantidade">+</button>' +
            "</div></div>" +
          '<p class="modal-erro" data-modal-erro role="alert" hidden></p>' +
          '<button type="button" class="btn-adicionar btn btn-comprar btn-confirmar-adicao" ' +
            'data-acao="confirmar-adicao" data-action="add-to-cart-from-modal">Adicionar ao pedido • ' +
            formatarPreco(total) + "</button>" +
        "</div></div>";
  }

  function abrirModal(tipo, id) {
    if (id == null) { id = tipo; tipo = "proprio"; } // chamada antiga abrirModal(id)
    var produto = buscarProduto(tipo, id);
    if (!produto || produto.esgotado) return;
    estado.modalProduto = produto;
    estado.modalTipo = produto.tipo;
    estado.galeriaIndice = 0;
    estado.modalTamanho = produto.tamanhos.length === 1
      ? produto.tamanhos[0].nome : null;
    estado.modalCor = produto.cores.length === 1 ? produto.cores[0].nome : null;
    estado.modalQuantidade = 1;
    renderizarModal();
    el.modal.hidden = false;
    el.modal.classList.add("aberto", "is-open");
    el.modal.setAttribute("aria-hidden", "false");
    mostrarOverlay(true);
    document.body.classList.add("sem-rolagem", "sem-scroll");
    var rolagem = $("#product-modal-scroll", el.modal);
    if (rolagem) rolagem.scrollTop = 0;
    var detalhes = $(".product-modal__details", el.modal);
    if (detalhes) detalhes.scrollTop = 0; // PC: coluna direita rola separada
    iniciarGaleria();
    var fechar = $(".product-modal__back", el.modal) ||
      $(".btn-fechar-modal", el.modal) ||
      $('[data-action="close-product-modal"]', el.modal);
    if (fechar) fechar.focus();
  }

  function fecharModal() {
    pararGaleria();
    estado.modalProduto = null;
    estado.modalTipo = null;
    el.modal.hidden = true;
    el.modal.classList.remove("aberto", "is-open");
    el.modal.setAttribute("aria-hidden", "true");
    if (!el.drawer.classList.contains("aberto")) {
      mostrarOverlay(false);
      document.body.classList.remove("sem-rolagem", "sem-scroll");
    }
  }

  function erroModal(mensagem) {
    var erro = $("[data-modal-erro]", el.modal);
    if (erro) { erro.textContent = mensagem; erro.hidden = false; }
    mostrarToast(mensagem, true);
  }

  /* --------------------------------- Carrinho ------------------------------- */

  function adicionarAoCarrinho(produto, tamanho, cor, quantidade) {
    var chave = chaveItem(produto.id, tamanho, cor);
    var existente = null;
    estado.carrinho.forEach(function (item) {
      if (item.chave === chave) existente = item;
    });
    if (existente) {
      existente.quantidade = Math.min(
        QUANTIDADE_MAXIMA, existente.quantidade + quantidade);
    } else {
      estado.carrinho.push({
        chave: chave,
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        emoji: produto.emoji,
        gradiente: produto.gradiente,
        imagem: produto.imagem,
        tamanho: tamanho || null,
        cor: cor || null,
        quantidade: Math.min(QUANTIDADE_MAXIMA, quantidade)
      });
    }
    persistirCarrinho();
    atualizarContadores();
    renderizarCarrinho();
  }

  function confirmarAdicao() {
    var produto = estado.modalProduto;
    if (!produto || produto.tipo !== "proprio") return; // achadinho nunca entra no carrinho
    if (produto.tamanhos.length && !estado.modalTamanho) {
      erroModal("Escolha um tamanho para continuar. 👙");
      return;
    }
    if (produto.cores.length && !estado.modalCor) {
      erroModal("Escolha uma cor para continuar. 🎨");
      return;
    }
    adicionarAoCarrinho(produto, estado.modalTamanho, estado.modalCor,
      estado.modalQuantidade);
    fecharModal();
    mostrarToast("Adicionado ao carrinho 🛍️ " + produto.nome);
    abrirCarrinho();
  }

  function alterarQuantidadeItem(chave, delta) {
    estado.carrinho.forEach(function (item) {
      if (item.chave === chave) {
        item.quantidade = Math.min(QUANTIDADE_MAXIMA,
          Math.max(1, item.quantidade + delta));
      }
    });
    persistirCarrinho();
    atualizarContadores();
    renderizarCarrinho();
  }

  function removerItem(chave) {
    estado.carrinho = estado.carrinho.filter(function (item) {
      return item.chave !== chave;
    });
    persistirCarrinho();
    atualizarContadores();
    renderizarCarrinho();
    mostrarToast("Item removido do carrinho.");
  }

  function renderizarCarrinho() {
    var vazio = estado.carrinho.length === 0;
    if (el.carrinhoVazio) el.carrinhoVazio.hidden = !vazio;
    if (el.msgFreteGratis) el.msgFreteGratis.hidden = vazio;
    if (el.barraFreteGratis && el.barraFreteGratis.parentElement) {
      el.barraFreteGratis.parentElement.hidden = vazio;
    }
    if (el.rodapeCarrinho) el.rodapeCarrinho.hidden = vazio;
    if (el.btnFinalizar) el.btnFinalizar.disabled = vazio;
    var subtotal = subtotalCarrinho();
    if (el.subtotal) el.subtotal.textContent = formatarPreco(subtotal);
    if (el.totalCarrinho) el.totalCarrinho.textContent = formatarPreco(subtotal);
    if (el.contagemDrawer) {
      var totalItens = totalItensCarrinho();
      el.contagemDrawer.textContent = "(" + totalItens +
        (totalItens === 1 ? " item)" : " itens)");
    }
    // Frete grátis acima de R$ 199 (anunciado na topbar/modal do HTML).
    var metaFreteGratis = 19900;
    if (el.msgFreteGratis) {
      el.msgFreteGratis.textContent = subtotal >= metaFreteGratis
        ? "Você ganhou frete grátis! 🎉"
        : "Faltam " + formatarPreco(metaFreteGratis - subtotal) +
          " para frete grátis (acima de R$ 199).";
    }
    if (el.barraFreteGratis) {
      el.barraFreteGratis.style.width =
        Math.min(100, Math.round(subtotal / metaFreteGratis * 100)) + "%";
    }

    el.itensCarrinho.innerHTML = estado.carrinho.map(function (item) {
      var detalhes = [];
      if (item.tamanho) detalhes.push("Tamanho: " + item.tamanho);
      if (item.cor) detalhes.push("Cor: " + item.cor);
      var estilo = item.gradiente
        ? ' style="background:' + escaparHTML(item.gradiente) + '"' : "";
      var visual = item.imagem
        ? '<img src="' + escaparHTML(item.imagem) + '" alt="">'
        : '<span aria-hidden="true">' + escaparHTML(item.emoji || "🛍️") + "</span>";
      return '<div class="item-carrinho cart-item" data-cart-item data-chave="' + escaparHTML(item.chave) + '">' +
        '<div class="item-visual"' + estilo + ">" + visual + "</div>" +
        '<div class="item-info">' +
          '<strong class="item-nome item-carrinho-nome">' + escaparHTML(item.nome) + "</strong>" +
          (detalhes.length
            ? '<span class="item-detalhes item-carrinho-detalhe">' + escaparHTML(detalhes.join(" • ")) + "</span>" : "") +
          '<span class="item-preco-unitario">' + formatarPreco(item.preco) + " cada</span>" +
          '<div class="seletor-quantidade quantidade-controle item-quantidade">' +
            '<button type="button" data-acao="item-diminuir" data-action="decrease-quantity" data-chave="' +
              escaparHTML(item.chave) + '" aria-label="Diminuir quantidade de ' +
              escaparHTML(item.nome) + '">−</button>' +
            '<span class="quantidade-valor">' + item.quantidade + "</span>" +
            '<button type="button" data-acao="item-aumentar" data-action="increase-quantity" data-chave="' +
              escaparHTML(item.chave) + '" aria-label="Aumentar quantidade de ' +
              escaparHTML(item.nome) + '">+</button>' +
          "</div>" +
        "</div>" +
        '<div class="item-lateral">' +
          '<strong class="item-total item-carrinho-preco">' +
            formatarPreco(item.preco * item.quantidade) + "</strong>" +
          '<button type="button" class="btn-remover-item item-remover" data-acao="item-remover" data-action="remove-cart-item" ' +
            'data-chave="' + escaparHTML(item.chave) + '">Remover</button>' +
        "</div></div>";
    }).join("");
  }

  function mostrarOverlay(mostrar) {
    el.overlay.hidden = !mostrar;
    el.overlay.classList.toggle("visivel", !!mostrar);
    el.overlay.classList.toggle("aberto", !!mostrar);
    el.overlay.classList.toggle("is-open", !!mostrar);
  }

  function abrirCarrinho() {
    renderizarCarrinho();
    if (el.drawerUsaHidden) el.drawer.hidden = false;
    el.drawer.classList.add("aberto", "is-open");
    el.drawer.setAttribute("aria-hidden", "false");
    mostrarOverlay(true);
    document.body.classList.add("sem-rolagem", "sem-scroll");
    var fechar = $("#btn-fechar-carrinho", el.drawer) ||
      $('[data-action="close-cart"]', el.drawer);
    if (fechar) fechar.focus();
  }

  function fecharCarrinho() {
    el.drawer.classList.remove("aberto", "is-open");
    if (el.drawerUsaHidden) el.drawer.hidden = true;
    el.drawer.setAttribute("aria-hidden", "true");
    if (el.modal.hidden) {
      mostrarOverlay(false);
      document.body.classList.remove("sem-rolagem", "sem-scroll");
    }
  }

  /* ------------------------- Finalizar pelo WhatsApp ------------------------ */

  function montarMensagemPedido() {
    var linhas = ["Olá! Quero fazer um pedido na loja 💗", ""];
    estado.carrinho.forEach(function (item, indice) {
      var detalhes = [];
      if (item.tamanho) detalhes.push("tamanho " + item.tamanho);
      if (item.cor) detalhes.push("cor " + item.cor);
      linhas.push((indice + 1) + ". " + item.nome +
        (detalhes.length ? " (" + detalhes.join(", ") + ")" : ""));
      linhas.push("   " + item.quantidade + " x " + formatarPreco(item.preco) +
        " = " + formatarPreco(item.preco * item.quantidade));
    });
    linhas.push("", "Subtotal: " + formatarPreco(subtotalCarrinho()));
    linhas.push("Pode me passar o frete e as formas de pagamento? Obrigada!");
    return linhas.join("\n");
  }

  function finalizarPeloWhatsApp() {
    if (!estado.carrinho.length) {
      mostrarToast("Seu carrinho está vazio.", true);
      return;
    }
    var url = "https://wa.me/" + WHATSAPP_NUMERO +
      "?text=" + encodeURIComponent(montarMensagemPedido());
    // Aviso explícito: abrir o WhatsApp não confirma o pedido.
    if (el.avisoWhatsApp) el.avisoWhatsApp.classList.add("destaque");
    mostrarToast("Abrindo o WhatsApp… lembre: isso ainda não confirma o " +
      "pedido — envie a mensagem e aguarde a resposta da loja.");
    window.open(url, "_blank", "noopener");
  }

  /* -------------------------------- Newsletter ------------------------------ */

  function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
  }

  function ligarNewsletter() {
    $$("#form-newsletter, #newsletter-form, .form-newsletter, [data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var campo = $("#newsletter-email", form) ||
          $('input[type="email"]', form) || $("input", form);
        var feedback = $("#newsletter-feedback", form) ||
          $(".newsletter__feedback", form) ||
          $(".newsletter-feedback", form) ||
          $("[data-newsletter-feedback]", form) ||
          primeiro(["#newsletter-feedback", ".newsletter-feedback"]);
        var email = campo ? campo.value.trim() : "";
        function responder(mensagem, erro) {
          if (feedback) {
            feedback.textContent = mensagem;
            feedback.classList.toggle("erro", !!erro);
            feedback.classList.toggle("sucesso", !erro);
            feedback.hidden = false;
          }
          mostrarToast(mensagem, erro);
        }
        if (!emailValido(email)) {
          if (campo) {
            campo.setAttribute("aria-invalid", "true");
            campo.focus();
          }
          responder("Confira o e-mail: parece que falta algo (ex.: voce@email.com).", true);
          return;
        }
        if (campo) {
          campo.removeAttribute("aria-invalid");
          campo.value = "";
        }
        responder("Prontinho! Você entrou para a lista de novidades e ofertas. 💌", false);
      });
    });
  }

  /* -------------------------------- Menu mobile ----------------------------- */

  function alternarMenu(abrir) {
    if (!el.menu) return;
    var deveAbrir = typeof abrir === "boolean"
      ? abrir : !el.menu.classList.contains("aberto");
    el.menu.classList.toggle("aberto", deveAbrir);
    el.menu.classList.toggle("ativo", deveAbrir);
    el.menu.classList.toggle("is-open", deveAbrir);
    if (el.menuUsaHidden) el.menu.hidden = !deveAbrir;
    el.menu.setAttribute("aria-hidden", deveAbrir ? "false" : "true");
    if (deveAbrir) {
      mostrarOverlay(true);
      /* Menu rola inteiro; a pagina de tras fica travada para o
         arrastar nao vazar para a loja. Abre sempre do topo. */
      document.body.classList.add("sem-rolagem", "sem-scroll");
      el.menu.scrollTop = 0;
    } else if (el.modal.hidden && !el.drawer.classList.contains("aberto") &&
        (!el.modalBusca || el.modalBusca.hidden) &&
        (!el.modalContato || el.modalContato.hidden)) {
      mostrarOverlay(false);
      document.body.classList.remove("sem-rolagem", "sem-scroll");
    }
    el.botoesMenu.forEach(function (botao) {
      botao.setAttribute("aria-expanded", deveAbrir ? "true" : "false");
    });
    if (deveAbrir) {
      var fecharMenu = $('[data-action="close-mobile-menu"]', el.menu);
      if (fecharMenu) fecharMenu.focus();
    }
  }




  /* ------------------------------ Modal de contato ----------------------------- */

  function abrirContato() {
    if (!el.modalContato) return;
    el.modalContato.hidden = false;
    el.modalContato.classList.add("aberto", "is-open");
    el.modalContato.setAttribute("aria-hidden", "false");
    mostrarOverlay(true);
    document.body.classList.add("sem-rolagem", "sem-scroll");
    var fechar = $('[data-action="close-contact"]', el.modalContato);
    if (fechar) fechar.focus();
  }

  function fecharContato() {
    if (!el.modalContato || el.modalContato.hidden) return;
    el.modalContato.hidden = true;
    el.modalContato.classList.remove("aberto", "is-open");
    el.modalContato.setAttribute("aria-hidden", "true");
    if (el.modal.hidden && !el.drawer.classList.contains("aberto") &&
        (!el.modalBusca || el.modalBusca.hidden)) {
      mostrarOverlay(false);
      document.body.classList.remove("sem-rolagem", "sem-scroll");
    }
  }

  /* ------------------------------ Modal de busca ----------------------------- */

  function abrirBusca() {
    if (!el.modalBusca) { rolarParaCatalogo(); return; }
    el.modalBusca.hidden = false;
    el.modalBusca.classList.add("aberto", "is-open");
    el.modalBusca.setAttribute("aria-hidden", "false");
    mostrarOverlay(true);
    document.body.classList.add("sem-rolagem", "sem-scroll");
    renderizarResultadosBusca();
    var campo = $("#search-input", el.modalBusca);
    if (campo) campo.focus();
  }

  function fecharBusca() {
    if (!el.modalBusca) return;
    el.modalBusca.hidden = true;
    el.modalBusca.classList.remove("aberto", "is-open");
    el.modalBusca.setAttribute("aria-hidden", "true");
    if (el.modal.hidden && !el.drawer.classList.contains("aberto") &&
        (!el.modalContato || el.modalContato.hidden)) {
      mostrarOverlay(false);
      document.body.classList.remove("sem-rolagem", "sem-scroll");
    }
  }

  function renderizarResultadosBusca() {
    if (!el.resultadosBusca) return;
    if (!estado.busca.trim()) {
      el.resultadosBusca.innerHTML = "";
      if (el.buscaVazia) el.buscaVazia.hidden = true;
      return;
    }
    var categoriaAntes = estado.categoria;
    var favoritosAntes = estado.somenteFavoritos;
    estado.categoria = "todas";
    estado.somenteFavoritos = false;
    var encontrados = produtosProprios.filter(corresponde).map(function (p) {
      return { produto: p };
    }).concat(achadinhos.filter(corresponde).map(function (p) {
      return { produto: p };
    }));
    estado.categoria = categoriaAntes;
    estado.somenteFavoritos = favoritosAntes;
    if (el.buscaVazia) el.buscaVazia.hidden = encontrados.length > 0;
    el.resultadosBusca.innerHTML = encontrados.map(function (item) {
      var produto = item.produto;
      var rotulo = escaparHTML(produto.emoji) + " " + escaparHTML(produto.nome) +
        " — " + (produto.tipo === "achadinho" ? "a partir de " : "") +
        formatarPreco(produto.preco) +
        (produto.tipo === "achadinho" ? " (Shopee ↗)" : "");
      return '<button type="button" class="resultado-busca" ' +
        'data-acao="abrir-modal" data-tipo="' + produto.tipo + '" data-id="' +
        escaparHTML(produto.id) + '">' + rotulo + "</button>";
    }).join("");
  }

  // "lingerie" / "achadinhos-lingerie" / "ofertas" -> nome da categoria.
  function categoriaPorSlug(slug) {
    var limpo = normalizar(slug).replace(/^achadinhos-/, "");
    for (var i = 0; i < categorias.length; i++) {
      if (normalizar(categorias[i].nome) === limpo) return categorias[i].nome;
    }
    return limpo ? limpo.charAt(0).toUpperCase() + limpo.slice(1) : "todas";
  }

  // Links genéricos de WhatsApp do HTML: [data-whatsapp].
  function ligarWhatsAppGenerico() {
    var mensagens = {
      geral: "Olá! Vim pelo site e quero saber mais sobre os produtos. 💗",
      ajuda: "Olá! Preciso de ajuda com um pedido no site. Pode me ajudar?"
    };
    $$("[data-whatsapp]").forEach(function (link) {
      var contexto = link.getAttribute("data-whatsapp-context") || "geral";
      link.href = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" +
        encodeURIComponent(mensagens[contexto] || mensagens.geral);
      link.target = "_blank";
      link.rel = "noopener";
    });
    $$("[data-current-year]").forEach(function (elAno) {
      elAno.textContent = String(new Date().getFullYear());
    });
  }


  /* ------------- Hero: carrossel de banners (6s, loop infinito) ------------- */

  var heroIndice = 0, heroPosicao = 1, heroTimer = null, heroRetoma = null;
  var heroReposiciona = null; // volta invisivel do clone para o banner real
  var heroArrastando = false, heroMoveu = false, heroInicioX = 0, heroDeltaX = 0;

  function slugCategoria(nome) {
    return normalizar(nome).replace(/\s+/g, "-");
  }

  function renderizarHero() {
    var trilho = $("[data-hero-track]");
    if (!trilho || !banners.length) return;
    var slidesHero = banners.map(function (b, i) {
      var titulo = escaparHTML(b.titulo).replace(/, /, ",<br>")
        .replace("sua essência", '<em class="hero__title-script">sua essência</em>');
      return '<article class="hero__slide' + (i === 0 ? " is-active" : " hero__slide--lado") + '"' +
        ' aria-roledescription="banner" aria-label="' + (i + 1) + " de " + banners.length + '">' +
        '<img class="hero__image" src="' + escaparHTML(b.imagem) + '" alt="" aria-hidden="true"' +
          ' style="object-position:' + escaparHTML(b.posicao) + '"' +
          (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ">" +
        '<div class="container hero__inner"><div class="hero__content">' +
          (i === 0
            ? '<h1 class="hero__title">' + titulo + "</h1>"
            : '<p class="hero__title" role="heading" aria-level="2">' + titulo + "</p>") +
          '<p class="hero__subtitle">' + escaparHTML(b.subtitulo) + "</p>" +
          '<a class="button button--primary hero__cta" href="#categoria-' + slugCategoria(b.categoria) + '"' +
            ' data-category-link="' + slugCategoria(b.categoria) + '">' +
            escaparHTML(b.botao) +
            ' <svg class="icon icon--arrow" aria-hidden="true"><use href="#icon-seta"/></svg></a>' +
        "</div></div></article>";
    });
    // Loop infinito de verdade: clone do ultimo banner antes do primeiro
    // e clone do primeiro depois do ultimo. Ao cruzar a ponta, o trilho
    // desliza ate o clone (sem voltar de uma vez) e depois reposiciona
    // invisivel no banner real equivalente.
    if (slidesHero.length > 1) {
      var cloneUltimo = slidesHero[slidesHero.length - 1]
        .replace('class="hero__slide', 'class="hero__slide hero__slide--clone')
        .replace('aria-roledescription="banner"', 'aria-hidden="true" data-hero-clone="ultimo"');
      var clonePrimeiro = slidesHero[0]
        .replace('class="hero__slide is-active"', 'class="hero__slide hero__slide--clone"')
        .replace('aria-roledescription="banner"', 'aria-hidden="true" data-hero-clone="primeiro"');
      slidesHero = [cloneUltimo].concat(slidesHero, [clonePrimeiro]);
    }
    trilho.innerHTML = slidesHero.join("");
    var pontos = $("[data-hero-dots]");
    if (pontos) {
      pontos.innerHTML = banners.map(function (_, i) {
        return '<button class="hero__dot' + (i === 0 ? " is-active" : "") + '" type="button"' +
          ' data-hero-ir="' + i + '" aria-label="Ir para o banner ' + (i + 1) + '"></button>';
      }).join("");
    }
    irParaBanner(0, false);
  }

  function aplicarPosicaoHero(animar) {
    var trilho = $("[data-hero-track]");
    if (trilho) {
      trilho.style.transition = animar && !semAnimacao()
        ? "transform .6s cubic-bezier(.22,.8,.28,1)" : "none";
      trilho.style.transform = "translateX(" + (-heroPosicao * 100) + "%)";
      $$(".hero__slide", trilho).forEach(function (slide, j) {
        var ehClone = slide.hasAttribute("data-hero-clone");
        var ativo = !ehClone && j === heroPosicao;
        slide.classList.toggle("is-active", ativo);
        slide.setAttribute("aria-hidden", ativo ? "false" : "true");
        $$("a,button", slide).forEach(function (foco) {
          if (ativo) foco.removeAttribute("tabindex");
          else foco.setAttribute("tabindex", "-1");
        });
      });
    }
    $$("[data-hero-dots] .hero__dot").forEach(function (ponto, j) {
      ponto.classList.toggle("is-active", j === heroIndice);
    });
  }

  function cancelarReposicaoHero() {
    if (heroReposiciona) { window.clearTimeout(heroReposiciona); heroReposiciona = null; }
  }

  // Se o trilho estiver sobre um clone, volta invisivel ao banner real.
  function normalizarPosicaoHero() {
    cancelarReposicaoHero();
    if (banners.length > 1 && (heroPosicao === 0 || heroPosicao === banners.length + 1)) {
      heroPosicao = heroIndice + 1;
      aplicarPosicaoHero(false);
    }
  }

  function irParaBanner(i, animar) {
    if (!banners.length) return;
    normalizarPosicaoHero();
    var total = banners.length;
    heroIndice = ((i % total) + total) % total;
    if (total > 1 && animar && !semAnimacao() && (i < 0 || i >= total)) {
      // Cruzando a ponta: desliza ate o clone e reposiciona invisivel.
      heroPosicao = i < 0 ? 0 : total + 1;
      aplicarPosicaoHero(true);
      heroReposiciona = window.setTimeout(function () {
        heroReposiciona = null;
        heroPosicao = heroIndice + 1;
        aplicarPosicaoHero(false);
      }, 630);
      return;
    }
    heroPosicao = total > 1 ? heroIndice + 1 : 0;
    aplicarPosicaoHero(animar);
  }

  function pararHero() {
    if (heroTimer) { window.clearInterval(heroTimer); heroTimer = null; }
    if (heroRetoma) { window.clearTimeout(heroRetoma); heroRetoma = null; }
  }
  function iniciarHero() {
    pararHero();
    if (banners.length < 2 || semAnimacao() || document.hidden ||
        estado.paginaCategoria || estado.paginaFavoritos) return;
    heroTimer = window.setInterval(function () { irParaBanner(heroIndice + 1, true); }, 6000);
  }
  function pausarHeroEretomar() {
    pararHero();
    heroRetoma = window.setTimeout(iniciarHero, 4000);
  }

  function ligarHero() {
    var viewport = $("[data-hero-viewport]");
    if (!viewport || !banners.length) return;
    var antes = $("[data-hero-antes]"), depois = $("[data-hero-depois]");
    if (antes) antes.addEventListener("click", function () { irParaBanner(heroIndice - 1, true); pausarHeroEretomar(); });
    if (depois) depois.addEventListener("click", function () { irParaBanner(heroIndice + 1, true); pausarHeroEretomar(); });
    var pontos = $("[data-hero-dots]");
    if (pontos) pontos.addEventListener("click", function (ev) {
      var ponto = ev.target.closest("[data-hero-ir]");
      if (ponto) { irParaBanner(parseInt(ponto.getAttribute("data-hero-ir"), 10) || 0, true); pausarHeroEretomar(); }
    });
    viewport.addEventListener("pointerdown", function (ev) {
      normalizarPosicaoHero();
      heroArrastando = true; heroMoveu = false;
      heroInicioX = ev.clientX; heroDeltaX = 0;
      pararHero();
    });
    viewport.addEventListener("pointermove", function (ev) {
      if (!heroArrastando) return;
      heroDeltaX = ev.clientX - heroInicioX;
      if (Math.abs(heroDeltaX) > 10) heroMoveu = true;
      if (heroMoveu) {
        var trilho = $("[data-hero-track]");
        if (trilho) {
          trilho.style.transition = "none";
          trilho.style.transform = "translateX(calc(" + (-heroPosicao * 100) + "% + " + heroDeltaX + "px))";
        }
      }
    });
    function soltarHero() {
      if (!heroArrastando) return;
      heroArrastando = false;
      if (heroMoveu && Math.abs(heroDeltaX) > 48) {
        irParaBanner(heroIndice + (heroDeltaX < 0 ? 1 : -1), true);
      } else {
        irParaBanner(heroIndice, true);
      }
      pausarHeroEretomar();
      window.setTimeout(function () { heroMoveu = false; }, 60);
    }
    viewport.addEventListener("pointerup", soltarHero);
    viewport.addEventListener("pointercancel", soltarHero);
    viewport.addEventListener("click", function (ev) {
      if (heroMoveu) { ev.preventDefault(); ev.stopPropagation(); }
    }, true);
    viewport.addEventListener("dragstart", function (ev) { ev.preventDefault(); });
    var hero = $(".hero");
    if (hero) {
      hero.addEventListener("pointerenter", pararHero);
      hero.addEventListener("pointerleave", pausarHeroEretomar);
      hero.addEventListener("focusin", pararHero);
      hero.addEventListener("focusout", pausarHeroEretomar);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pararHero(); else iniciarHero();
    });
  }

  /* ---------------- Menu: cartoes de categoria com foto ---------------- */

  function renderizarMenuCategorias() {
    var html = categorias.map(function (c) {
      var foto = c.imagem
        ? '<img src="' + escaparHTML(c.imagem) + '" alt="" aria-hidden="true" loading="lazy"' +
          ' style="object-position:' + escaparHTML(c.posicao || "center 25%") + '">'
        : '<span class="menu-categoria__sem-foto" aria-hidden="true">' + escaparHTML(c.icone || "🌸") + "</span>";
      return '<a class="menu-categoria" href="#categoria-' + slugCategoria(c.nome) + '"' +
        ' data-category-link="' + slugCategoria(c.nome) + '">' +
        '<span class="menu-categoria__foto">' + foto + "</span>" +
        '<span class="menu-categoria__nome">' + escaparHTML(c.nome) + "</span></a>";
    }).join("");
    $$("[data-menu-categorias]").forEach(function (caixa) { caixa.innerHTML = html; });
  }

  /* --------------- Pagina propria da categoria: filtrar/ordenar --------------- */

  var ORDENACOES = [
    { valor: "destaque", rotulo: "Destaque" },
    { valor: "menor-preco", rotulo: "Menor preço" },
    { valor: "maior-preco", rotulo: "Maior preço" },
    { valor: "novidades", rotulo: "Novidades" },
    { valor: "mais-vendidos", rotulo: "Mais vendidos" }
  ];
  var CORES_HEX = {
    preto: "#2b2b2b", branco: "#ffffff", vermelho: "#c81e3a", rosa: "#f2a9c0",
    nude: "#e3c2a8", champagne: "#e8d5b0", vinho: "#7a1233", sortidas: "#c98bb0",
    azul: "#5b8dd9", verde: "#4caf7d", marrom: "#8a5a3b", bege: "#e6d7c3",
    cinza: "#9aa0a6", dourado: "#d4af37", cru: "#efe6da"
  };

  function itensDaCategoria(nome) {
    var todos = produtosProprios.concat(achadinhos);
    if (normalizar(nome) === "novidades") return todos.slice();
    if (normalizar(nome) === "ofertas") {
      return todos.filter(function (p) {
        return p.tipo === "achadinho" || (p.precoAntigo && p.precoAntigo > p.preco) || p.selo;
      });
    }
    return todos.filter(function (p) { return normalizar(p.categoria) === normalizar(nome); });
  }

  function ordenarItens(itens) {
    var lista = itens.slice();
    function tempo(p) {
      var t = p.criadoEm ? Date.parse(p.criadoEm) : NaN;
      return isNaN(t) ? 0 : t;
    }
    switch (estado.ordenacao) {
      case "menor-preco": lista.sort(function (a, b) { return a.preco - b.preco; }); break;
      case "maior-preco": lista.sort(function (a, b) { return b.preco - a.preco; }); break;
      case "novidades":
        lista.sort(function (a, b) { return tempo(b) - tempo(a) || b.ordem - a.ordem; });
        break;
      case "mais-vendidos":
        lista.sort(function (a, b) {
          return b.vendas - a.vendas || (b.destaque - a.destaque) || a.ordem - b.ordem;
        });
        break;
      default:
        lista.sort(function (a, b) {
          return (b.destaque - a.destaque) || b.vendas - a.vendas || a.ordem - b.ordem;
        });
    }
    return lista;
  }

  function temOpcao(produto, campo, selecionadas) {
    var nomes = Object.keys(selecionadas);
    if (!nomes.length) return true;
    return (produto[campo] || []).some(function (opcao) {
      return selecionadas[normalizar(opcao.nome)] && opcao.disponivel !== false;
    });
  }

  function contagensOpcoes(itens, campo) {
    var mapa = {}, ordem = [];
    itens.forEach(function (p) {
      (p[campo] || []).forEach(function (opcao) {
        var chave = normalizar(opcao.nome);
        if (!mapa[chave]) { mapa[chave] = { nome: opcao.nome, total: 0 }; ordem.push(chave); }
        mapa[chave].total++;
      });
    });
    return ordem.map(function (chave) { return mapa[chave]; });
  }

  function renderizarFiltrosCategoria(base) {
    var caixaOrdem = $("[data-ordenar-opcoes]");
    if (caixaOrdem) {
      caixaOrdem.innerHTML = ORDENACOES.map(function (o) {
        var ativo = estado.ordenacao === o.valor;
        return '<button type="button" class="categoria-filtro-opcao' + (ativo ? " is-active" : "") + '"' +
          ' data-ordenar="' + o.valor + '" role="radio" aria-checked="' + ativo + '">' +
          '<span class="categoria-filtro-opcao__radio" aria-hidden="true"></span>' +
          escaparHTML(o.rotulo) + "</button>";
      }).join("");
    }
    var caixaCores = $("[data-filtro-cores]");
    if (caixaCores) {
      var cores = contagensOpcoes(base, "cores");
      caixaCores.innerHTML = cores.length ? cores.map(function (c) {
        var chave = normalizar(c.nome);
        var ativo = !!estado.filtroCores[chave];
        var hex = CORES_HEX[chave] || "#e8a7ba";
        return '<button type="button" class="categoria-filtro-opcao' + (ativo ? " is-active" : "") + '"' +
          ' data-filtro-cor="' + escaparHTML(chave) + '" aria-pressed="' + ativo + '">' +
          '<span class="categoria-filtro-opcao__check" aria-hidden="true">' + (ativo ? "✓" : "") + "</span>" +
          escaparHTML(c.nome) + " (" + c.total + ")" +
          '<span class="categoria-filtro-opcao__bolinha" style="background:' + hex + '" aria-hidden="true"></span></button>';
      }).join("") : '<p class="categoria-filtros__dica">Sem cores informadas nesta categoria.</p>';
    }
    var caixaTamanhos = $("[data-filtro-tamanhos]");
    if (caixaTamanhos) {
      var tamanhos = contagensOpcoes(base, "tamanhos");
      var ordemTam = ["pp", "p", "m", "g", "gg", "unico"];
      tamanhos.sort(function (a, b) {
        return ordemTam.indexOf(normalizar(a.nome)) - ordemTam.indexOf(normalizar(b.nome));
      });
      caixaTamanhos.innerHTML = tamanhos.length ? tamanhos.map(function (t) {
        var chave = normalizar(t.nome);
        var ativo = !!estado.filtroTamanhos[chave];
        return '<button type="button" class="categoria-tamanho' + (ativo ? " is-active" : "") + '"' +
          ' data-filtro-tamanho="' + escaparHTML(chave) + '" aria-pressed="' + ativo + '">' +
          escaparHTML(t.nome) + "</button>";
      }).join("") : '<p class="categoria-filtros__dica">Sem tamanhos informados nesta categoria.</p>';
    }
    var ativos = Object.keys(estado.filtroCores).length +
      Object.keys(estado.filtroTamanhos).length +
      (estado.precoMin != null || estado.precoMax != null ? 1 : 0) +
      (estado.ordenacao !== "destaque" ? 1 : 0);
    var badge = $("[data-filtros-ativos]");
    if (badge) { badge.hidden = ativos === 0; badge.textContent = String(ativos); }
    $$("[data-categoria-origem] [data-origem]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-origem") === estado.origemCategoria);
    });
  }

  function renderizarPaginaCategoria() {
    if (!estado.paginaCategoria) return;
    var nome = estado.paginaCategoria;
    var base = itensDaCategoria(nome).filter(function (p) {
      return estado.origemCategoria === "todas" || p.tipo === estado.origemCategoria;
    });
    renderizarFiltrosCategoria(base);

    /* Cor e preco escondem quem nao combina. Tamanho NAO esconde: quem nao
       tem o tamanho escolhido vai para o fim, esmaecido e com selo
       "Indisponivel", como o usuario pediu. */
    var visiveis = base.filter(function (p) {
      if (!temOpcao(p, "cores", estado.filtroCores)) return false;
      if (estado.precoMin != null && p.preco < estado.precoMin) return false;
      if (estado.precoMax != null && p.preco > estado.precoMax) return false;
      return true;
    });
    var ordenados = ordenarItens(visiveis);
    var disponiveis = [], indisponiveis = [];
    ordenados.forEach(function (p) {
      if (temOpcao(p, "tamanhos", estado.filtroTamanhos)) disponiveis.push(p);
      else indisponiveis.push(p);
    });

    var grade = $("#categoria-pagina-grade");
    if (grade) {
      grade.innerHTML =
        disponiveis.map(function (p) {
          return p.tipo === "achadinho" ? cardAchadinhoHTML(p, false) : cardProprioHTML(p, false);
        }).join("") +
        indisponiveis.map(function (p) {
          return p.tipo === "achadinho" ? cardAchadinhoHTML(p, true) : cardProprioHTML(p, true);
        }).join("");
    }
    var vazio = $("#categoria-pagina-vazio");
    if (vazio) vazio.hidden = disponiveis.length + indisponiveis.length > 0;
    var contagem = $("#categoria-pagina-contagem");
    if (contagem) {
      var total = disponiveis.length;
      contagem.textContent = total === 1 ? "1 produto" : total + " produtos";
      if (indisponiveis.length) {
        contagem.textContent += " · " + indisponiveis.length + " indisponível(is) no tamanho escolhido";
      }
    }
  }

  var rolagemAntesCategoria = 0;

  /* Transicao de pagina perceptivel, mas leve (home, categoria e
     lista de desejos, nos dois sentidos e no voltar do navegador):
     a pagina que sai desliza e desvanece (150ms), a troca acontece
     no meio e a nova entra deslizando do lado oposto (300ms) -
     total ~450ms, sem parecer carregamento e sem travar cliques
     (clique durante a transicao conclui a troca na hora e segue).
     Avancar desliza para a esquerda; voltar, para a direita.
     Sem animacao forcada com movimento reduzido (Brave/escala
     desativada) nem na abertura inicial pelo link/hash. */
  var paginaInicialPronta = false;
  var transicaoPagina = { saida: null, entrada: null, pendente: null };
  var CLASSES_TRANSICAO = ["pagina-saindo", "pagina-saindo-voltar",
    "pagina-entrando", "pagina-entrando-voltar"];
  function limparTransicaoPagina(principal) {
    if (transicaoPagina.saida) clearTimeout(transicaoPagina.saida);
    if (transicaoPagina.entrada) clearTimeout(transicaoPagina.entrada);
    transicaoPagina.saida = transicaoPagina.entrada = null;
    if (principal) CLASSES_TRANSICAO.forEach(function (c) {
      principal.classList.remove(c);
    });
  }
  function trocarPagina(trocar, direcao) {
    var principal = document.querySelector("main");
    if (!principal || !paginaInicialPronta || semAnimacao()) {
      trocar();
      return;
    }
    if (transicaoPagina.pendente) {
      /* Clique no meio da transicao: conclui a troca pendente na
         hora, sem perder nenhuma navegacao, e anima so a entrada. */
      var pendente = transicaoPagina.pendente;
      transicaoPagina.pendente = null;
      limparTransicaoPagina(principal);
      pendente();
      trocar();
      void principal.offsetWidth;
      principal.classList.add(direcao === "voltar"
        ? "pagina-entrando-voltar" : "pagina-entrando");
      transicaoPagina.entrada = setTimeout(function () {
        limparTransicaoPagina(principal);
      }, 340);
      return;
    }
    limparTransicaoPagina(principal);
    transicaoPagina.pendente = trocar;
    void principal.offsetWidth; // reinicia a animacao a cada troca
    principal.classList.add(direcao === "voltar"
      ? "pagina-saindo-voltar" : "pagina-saindo");
    transicaoPagina.saida = setTimeout(function () {
      var executar = transicaoPagina.pendente;
      transicaoPagina.pendente = null;
      transicaoPagina.saida = null;
      CLASSES_TRANSICAO.forEach(function (c) {
        principal.classList.remove(c);
      });
      if (executar) executar();
      void principal.offsetWidth;
      principal.classList.add(direcao === "voltar"
        ? "pagina-entrando-voltar" : "pagina-entrando");
      transicaoPagina.entrada = setTimeout(function () {
        limparTransicaoPagina(principal);
      }, 340);
    }, 150);
  }

  function abrirPaginaCategoriaInterna(nome, origem, empurrarHistorico) {
    var pagina = $("#pagina-categoria");
    if (!pagina) { aplicarCategoria(nome, true); return; }
    if (!estado.paginaCategoria && !estado.paginaFavoritos) {
      rolagemAntesCategoria = window.scrollY || 0;
    }
    estado.paginaFavoritos = false;
    estado.paginaCategoria = nome;
    estado.origemCategoria = origem || "todas";
    estado.ordenacao = normalizar(nome) === "novidades" ? "novidades" : "destaque";
    estado.filtroCores = {};
    estado.filtroTamanhos = {};
    estado.precoMin = null;
    estado.precoMax = null;
    var min = $("[data-preco-min]"), max = $("[data-preco-max]");
    if (min) min.value = "";
    if (max) max.value = "";
    var filtros = $("#categoria-filtros");
    if (filtros) filtros.hidden = true;
    var botaoFiltros = $('[data-action="alternar-filtros"]');
    if (botaoFiltros) botaoFiltros.setAttribute("aria-expanded", "false");

    var info = categorias.filter(function (c) {
      return normalizar(c.nome) === normalizar(nome);
    })[0] || {};
    var titulo = $("#categoria-pagina-titulo");
    if (titulo) titulo.textContent = nome;
    var descricao = $("#categoria-pagina-descricao");
    if (descricao) descricao.textContent = info.descricao || "";
    var foto = $("#categoria-pagina-foto");
    if (foto && info.imagem) {
      foto.src = info.imagem;
      foto.style.objectPosition = info.posicao || "center 25%";
    }

    $$("main > section").forEach(function (secao) {
      secao.hidden = secao.id !== "pagina-categoria";
    });
    document.body.classList.remove("em-favoritos");
    document.body.classList.add("em-categoria");
    pararHero();
    renderizarPaginaCategoria();
    atualizarContadores();
    window.scrollTo(0, 0);
    if (empurrarHistorico !== false && window.history && history.pushState) {
      try { history.pushState({ categoria: nome }, "", "#categoria-" + slugCategoria(nome)); } catch (e) {}
    }
  }

  function fecharPaginaCategoriaInterna(voltarHistorico) {
    if (!estado.paginaCategoria) {
      if (estado.paginaFavoritos) fecharPaginaFavoritosInterna(voltarHistorico);
      return;
    }
    estado.paginaCategoria = null;
    $$("main > section").forEach(function (secao) {
      secao.hidden = secao.id === "pagina-categoria" ||
        secao.id === "pagina-favoritos";
    });
    document.body.classList.remove("em-categoria");
    iniciarHero();
    window.scrollTo(0, rolagemAntesCategoria || 0);
    if (voltarHistorico && window.history && history.pushState) {
      try { history.pushState({}, "", "#inicio"); } catch (e) {}
    }
  }

  function abrirPaginaCategoria(nome, origem, empurrarHistorico) {
    trocarPagina(function () {
      abrirPaginaCategoriaInterna(nome, origem, empurrarHistorico);
    }, "avancar");
  }
  function fecharPaginaCategoria(voltarHistorico) {
    if (!estado.paginaCategoria && !estado.paginaFavoritos) return;
    if (!estado.paginaCategoria && estado.paginaFavoritos) {
      fecharPaginaFavoritos(voltarHistorico);
      return;
    }
    trocarPagina(function () {
      fecharPaginaCategoriaInterna(voltarHistorico);
    }, "voltar");
  }

  function ligarPaginaCategoria() {
    var pagina = $("#pagina-categoria");
    if (!pagina) return;
    pagina.addEventListener("click", function (ev) {
      var origem = ev.target.closest("[data-origem]");
      if (origem) {
        estado.origemCategoria = origem.getAttribute("data-origem");
        renderizarPaginaCategoria();
        return;
      }
      var ordenar = ev.target.closest("[data-ordenar]");
      if (ordenar) {
        estado.ordenacao = ordenar.getAttribute("data-ordenar");
        renderizarPaginaCategoria();
        return;
      }
      var cor = ev.target.closest("[data-filtro-cor]");
      if (cor) {
        var chaveCor = cor.getAttribute("data-filtro-cor");
        if (estado.filtroCores[chaveCor]) delete estado.filtroCores[chaveCor];
        else estado.filtroCores[chaveCor] = true;
        renderizarPaginaCategoria();
        return;
      }
      var tamanho = ev.target.closest("[data-filtro-tamanho]");
      if (tamanho) {
        var chaveTam = tamanho.getAttribute("data-filtro-tamanho");
        if (estado.filtroTamanhos[chaveTam]) delete estado.filtroTamanhos[chaveTam];
        else estado.filtroTamanhos[chaveTam] = true;
        renderizarPaginaCategoria();
        return;
      }
    });
    window.addEventListener("popstate", function () {
      var hash = window.location.hash || "";
      if (hash.indexOf("#categoria-") === 0) {
        abrirPaginaCategoria(categoriaPorSlug(hash.replace("#categoria-", "")), "todas", false);
      } else if (hash === "#lista-de-desejos" || hash === "#favoritos") {
        abrirPaginaFavoritos(false);
      } else if (estado.paginaCategoria || estado.paginaFavoritos) {
        fecharPaginaCategoria(false);
      }
    });
  }

  /* ------------- Pagina propria: Minha lista de desejos ------------- */

  function itensFavoritos() {
    return Object.keys(estado.favoritos).map(function (chave) {
      var partes = chave.split(":");
      var tipo = partes.shift();
      return buscarProduto(tipo, partes.join(":"));
    }).filter(Boolean);
  }

  function renderizarPaginaFavoritos() {
    var itens = itensFavoritos();
    var grade = $("#favoritos-pagina-grade");
    if (grade) {
      grade.innerHTML = itens.map(function (produto) {
        return produto.tipo === "achadinho"
          ? cardAchadinhoHTML(produto, false)
          : cardProprioHTML(produto, false);
      }).join("");
      grade.hidden = itens.length === 0;
    }
    var vazio = $("#favoritos-pagina-vazio");
    if (vazio) vazio.hidden = itens.length > 0;
    var contagem = $("#favoritos-pagina-contagem");
    if (contagem) {
      contagem.textContent = itens.length === 1
        ? "1 produto guardado"
        : itens.length + " produtos guardados";
    }
  }

  var rolagemAntesFavoritos = 0;

  function abrirPaginaFavoritosInterna(empurrarHistorico) {
    var pagina = $("#pagina-favoritos");
    if (!pagina) return;
    if (!estado.paginaFavoritos && !estado.paginaCategoria) {
      rolagemAntesFavoritos = window.scrollY || 0;
    }
    estado.paginaCategoria = null;
    estado.paginaFavoritos = true;
    estado.somenteFavoritos = false;
    $$("main > section").forEach(function (secao) {
      secao.hidden = secao.id !== "pagina-favoritos";
    });
    document.body.classList.remove("em-categoria");
    document.body.classList.add("em-favoritos");
    pararHero();
    renderizarPaginaFavoritos();
    atualizarContadores();
    window.scrollTo(0, 0);
    if (empurrarHistorico !== false && window.history && history.pushState) {
      try { history.pushState({ favoritos: true }, "", "#lista-de-desejos"); } catch (e) {}
    }
  }

  function fecharPaginaFavoritosInterna(voltarHistorico) {
    if (!estado.paginaFavoritos) return;
    estado.paginaFavoritos = false;
    $$("main > section").forEach(function (secao) {
      secao.hidden = secao.id === "pagina-categoria" ||
        secao.id === "pagina-favoritos";
    });
    document.body.classList.remove("em-favoritos");
    iniciarHero();
    atualizarContadores();
    window.scrollTo(0, rolagemAntesFavoritos || 0);
    if (voltarHistorico && window.history && history.pushState) {
      try { history.pushState({}, "", "#inicio"); } catch (e) {}
    }
  }

  function abrirPaginaFavoritos(empurrarHistorico) {
    trocarPagina(function () {
      abrirPaginaFavoritosInterna(empurrarHistorico);
    }, "avancar");
  }
  function fecharPaginaFavoritos(voltarHistorico) {
    if (!estado.paginaFavoritos) return;
    trocarPagina(function () {
      fecharPaginaFavoritosInterna(voltarHistorico);
    }, "voltar");
  }

  /* --------------------------------- Eventos -------------------------------- */

  function ligarEventos() {
    // Delegação geral: cards, filtros, modal e drawer são re-renderizados.
    document.addEventListener("click", function (evento) {
      var alvo = evento.target.closest("[data-acao], [data-action], " +
        "[data-categoria], [data-category-link], [data-search-term], " +
        "#btn-carrinho, .btn-carrinho, [data-abrir-carrinho], " +
        "#btn-fechar-carrinho, #btn-finalizar, #btn-continuar-comprando, " +
        "#btn-favoritos, .btn-favoritos, [data-filtro-favoritos], " +
        "#btn-menu, #btn-menu-mobile, .btn-menu, [data-abrir-menu], " +
        "#btn-fechar-menu, .btn-fechar-menu, [data-fechar-menu]");
      if (!alvo) {
        // Clique no fundo do modal (fora da caixa) fecha.
        if (evento.target === el.modal) fecharModal();
        if (el.modalBusca && evento.target === el.modalBusca) fecharBusca();
        if (el.modalContato && evento.target === el.modalContato) fecharContato();
        return;
      }

      // Hooks do HTML (06-estrutura.html): [data-action], links de
      // categoria por slug e chips de busca popular.
      if (alvo.hasAttribute("data-category-link")) {
        evento.preventDefault();
        var slug = alvo.getAttribute("data-category-link");
        alternarMenu(false);
        abrirPaginaCategoria(
          categoriaPorSlug(slug),
          normalizar(slug).indexOf("achadinhos-") === 0 ? "achadinho" : "todas");
        return;
      }
      if (alvo.hasAttribute("data-search-term")) {
        estado.busca = alvo.getAttribute("data-search-term");
        el.camposBusca.forEach(function (campo) { campo.value = estado.busca; });
        renderizarGrades();
        return;
      }
      var acaoHtml = alvo.getAttribute("data-action");
      if (acaoHtml && !alvo.getAttribute("data-acao")) {
        var cartao = alvo.closest("[data-id]");
        var idCartao = cartao ? cartao.getAttribute("data-id") : null;
        var itemEl = alvo.closest("[data-chave]");
        var chaveItemEl = itemEl ? itemEl.getAttribute("data-chave") : null;
        switch (acaoHtml) {
          case "open-cart": evento.preventDefault(); alternarMenu(false); abrirCarrinho(); return;
          case "close-cart": fecharCarrinho(); return;
          case "checkout-whatsapp": finalizarPeloWhatsApp(); return;
          case "open-favorites":
            evento.preventDefault(); alternarMenu(false);
            abrirPaginaFavoritos();
            return;
          case "voltar-favoritos":
            fecharPaginaFavoritos(true);
            return;
          case "explorar-favoritos":
            fecharPaginaFavoritos(true);
            rolarParaCatalogo();
            return;
          case "open-mobile-menu": evento.preventDefault(); alternarMenu(true); return;
          case "close-mobile-menu": alternarMenu(false); return;
          case "open-search": evento.preventDefault(); alternarMenu(false); abrirBusca(); return;
          case "close-search": fecharBusca(); return;
          case "open-contact":
            evento.preventDefault(); alternarMenu(false); abrirContato(); return;
          case "close-contact": fecharContato(); return;
          case "voltar-categoria": fecharPaginaCategoria(true); return;
          case "alternar-filtros": {
            var painelFiltros = $("#categoria-filtros");
            if (painelFiltros) {
              painelFiltros.hidden = !painelFiltros.hidden;
              alvo.setAttribute("aria-expanded", painelFiltros.hidden ? "false" : "true");
            }
            return;
          }
          case "aplicar-preco": {
            var campoMin = $("[data-preco-min]"), campoMax = $("[data-preco-max]");
            var valorMin = campoMin && campoMin.value !== "" ? Number(campoMin.value) : null;
            var valorMax = campoMax && campoMax.value !== "" ? Number(campoMax.value) : null;
            estado.precoMin = valorMin != null && isFinite(valorMin) ? Math.round(valorMin * 100) : null;
            estado.precoMax = valorMax != null && isFinite(valorMax) ? Math.round(valorMax * 100) : null;
            renderizarPaginaCategoria();
            return;
          }
          case "limpar-filtros":
            estado.filtroCores = {};
            estado.filtroTamanhos = {};
            estado.precoMin = null;
            estado.precoMax = null;
            estado.ordenacao = normalizar(estado.paginaCategoria) === "novidades" ? "novidades" : "destaque";
            var limparMin = $("[data-preco-min]"), limparMax = $("[data-preco-max]");
            if (limparMin) limparMin.value = "";
            if (limparMax) limparMax.value = "";
            renderizarPaginaCategoria();
            return;
          case "close-overlays":
            fecharModal(); fecharCarrinho(); fecharBusca(); fecharContato(); alternarMenu(false);
            return;
          case "close-toast": fecharToast(); return;
          case "close-product-modal": fecharModal(); return;
          case "open-account":
            evento.preventDefault(); alternarMenu(false);
            mostrarToast("Área da cliente em breve. Por enquanto, " +
              "finalize seu pedido pelo WhatsApp. 💗");
            return;
          case "load-more-shopee":
            evento.preventDefault();
            mostrarToast("Todos os achadinhos já estão na tela. 🛍️");
            return;
          case "toggle-favorite":
            if (idCartao) {
              alternarFavorito(
                buscarProduto("achadinho", idCartao) &&
                !buscarProduto("proprio", idCartao) ? "achadinho" : "proprio",
                idCartao, alvo);
            }
            return;
          case "scroll-to-reviews": {
            var avaliacoes = $("#product-modal-reviews", el.modal);
            if (avaliacoes) {
              avaliacoes.scrollIntoView({
                behavior: semAnimacao() ? "auto" : "smooth", block: "start"
              });
            }
            return;
          }
          case "add-to-cart":
          case "open-product":
            if (idCartao && buscarProduto("proprio", idCartao)) {
              fecharBusca();
              abrirModal("proprio", idCartao);
            }
            return;
          case "add-to-cart-from-modal": confirmarAdicao(); return;
          case "increase-modal-quantity":
            estado.modalQuantidade = Math.min(QUANTIDADE_MAXIMA,
              estado.modalQuantidade + 1);
            renderizarModal();
            return;
          case "decrease-modal-quantity":
            estado.modalQuantidade = Math.max(1, estado.modalQuantidade - 1);
            renderizarModal();
            return;
          case "increase-quantity":
            if (chaveItemEl) alterarQuantidadeItem(chaveItemEl, 1);
            return;
          case "decrease-quantity":
            if (chaveItemEl) alterarQuantidadeItem(chaveItemEl, -1);
            return;
          case "remove-cart-item":
            if (chaveItemEl) removerItem(chaveItemEl);
            return;
        }
      }

      var acao = alvo.getAttribute("data-acao");

      if (alvo.matches("#btn-carrinho, .btn-carrinho, [data-abrir-carrinho]")) {
        evento.preventDefault(); abrirCarrinho(); return;
      }
      if (alvo.id === "btn-fechar-carrinho" || alvo.id === "btn-continuar-comprando") {
        fecharCarrinho(); return;
      }
      if (alvo.id === "btn-finalizar") { finalizarPeloWhatsApp(); return; }
      if (alvo.matches("#btn-favoritos, .btn-favoritos, [data-filtro-favoritos]")) {
        evento.preventDefault(); alternarMenu(false);
        abrirPaginaFavoritos();
        return;
      }
      if (alvo.matches("#btn-menu, #btn-menu-mobile, .btn-menu, [data-abrir-menu]")) {
        evento.preventDefault(); alternarMenu(); return;
      }
      if (alvo.matches("#btn-fechar-menu, .btn-fechar-menu, [data-fechar-menu]")) {
        alternarMenu(false); return;
      }

      switch (acao) {
        case "favoritar":
          alternarFavorito(alvo.getAttribute("data-tipo"),
            alvo.getAttribute("data-id"), alvo);
          return;
        case "abrir-modal":
          fecharBusca();
          abrirModal(alvo.getAttribute("data-tipo") || "proprio",
            alvo.getAttribute("data-id"));
          return;
        case "galeria-foto":
          galeriaInteragindo = false;
          irParaFoto(parseInt(alvo.getAttribute("data-indice"), 10) || 0, true);
          pausarGaleriaEretomar();
          return;
        case "fechar-modal":
          fecharModal();
          return;
        case "selecionar-tamanho":
          estado.modalTamanho = alvo.getAttribute("data-valor");
          renderizarModal();
          return;
        case "selecionar-cor":
          estado.modalCor = alvo.getAttribute("data-valor");
          renderizarModal();
          return;
        case "modal-aumentar":
          estado.modalQuantidade = Math.min(QUANTIDADE_MAXIMA,
            estado.modalQuantidade + 1);
          renderizarModal();
          return;
        case "modal-diminuir":
          estado.modalQuantidade = Math.max(1, estado.modalQuantidade - 1);
          renderizarModal();
          return;
        case "confirmar-adicao":
          confirmarAdicao();
          return;
        case "item-aumentar":
          alterarQuantidadeItem(alvo.getAttribute("data-chave"), 1);
          return;
        case "item-diminuir":
          alterarQuantidadeItem(alvo.getAttribute("data-chave"), -1);
          return;
        case "item-remover":
          removerItem(alvo.getAttribute("data-chave"));
          return;
        case "filtrar-categoria":
          // Toda categoria abre a pagina propria dela; nenhuma rola a home.
          alternarMenu(false);
          if (normalizar(alvo.getAttribute("data-categoria")) === "todas") {
            fecharPaginaCategoria(true);
            aplicarCategoria("todas", false);
          } else {
            abrirPaginaCategoria(alvo.getAttribute("data-categoria"), "todas");
          }
          return;
        case "ver-oferta":
          // Link externo de afiliado: o navegador segue o href normalmente
          // (target=_blank, rel=sponsored noopener noreferrer). Nunca entra
          // no carrinho.
          return;
      }

      // Cards/links de categoria fora dos filtros: [data-categoria]
      if (alvo.hasAttribute("data-categoria")) {
        evento.preventDefault();
        alternarMenu(false);
        if (normalizar(alvo.getAttribute("data-categoria")) === "todas") {
          fecharPaginaCategoria(true);
          aplicarCategoria("todas", false);
        } else {
          abrirPaginaCategoria(alvo.getAttribute("data-categoria"), "todas");
        }
      }
    });

    // Busca (todos os campos sincronizados).
    el.camposBusca.forEach(function (campo) {
      campo.addEventListener("input", function () {
        estado.busca = campo.value;
        el.camposBusca.forEach(function (outro) {
          if (outro !== campo) outro.value = campo.value;
        });
        renderizarGrades();
      });
      var formBusca = campo.closest("form");
      if (formBusca) {
        formBusca.addEventListener("submit", function (evento) {
          evento.preventDefault();
          if (el.modalBusca && el.modalBusca.contains(campo)) {
            renderizarResultadosBusca();
          } else {
            rolarParaCatalogo();
          }
        });
      }
    });

    el.overlay.addEventListener("click", function () {
      fecharModal();
      fecharCarrinho();
      fecharBusca();
      fecharContato();
      alternarMenu(false);
    });

    document.addEventListener("keydown", function (evento) {
      if (!el.modal.hidden && estado.modalProduto &&
          (evento.key === "ArrowRight" || evento.key === "ArrowLeft")) {
        irParaFoto(estado.galeriaIndice +
          (evento.key === "ArrowRight" ? 1 : -1), true);
        pausarGaleriaEretomar();
        return;
      }
      if (evento.key === "Escape") {
        if (el.modalContato && !el.modalContato.hidden) fecharContato();
        else if (!el.modal.hidden) fecharModal();
        else if (el.drawer.classList.contains("aberto")) fecharCarrinho();
        else if (el.modalBusca && !el.modalBusca.hidden) fecharBusca();
        else alternarMenu(false);
      }
    });

    // Links dentro do menu fecham o menu ao navegar; links da home tambem
    // saem da pagina da categoria.
    if (el.menu) {
      el.menu.addEventListener("click", function (evento) {
        var link = evento.target.closest("a");
        if (link && link.hasAttribute("data-menu-home")) {
          fecharPaginaCategoria(true);
          alternarMenu(false);
        } else if (link && !link.hasAttribute("data-category-link") &&
            !link.hasAttribute("data-categoria")) {
          alternarMenu(false);
        }
      });
    }
    // "Categorias" generico nunca rola ate a secao do loop: no PC o
    // mega-menu abre no hover/foco; no celular as categorias ficam no
    // loop "Por categoria" e nos cartoes do menu dos tres risquinhos.
    $$('a[href="#categorias"]').forEach(function (link) {
      link.addEventListener("click", function (evento) {
        evento.preventDefault();
      });
    });
    // Logo e links de secao da home saem da pagina da categoria.
    $$('a[href="#inicio"], a[href="#loja-propria"], a[href="#achadinhos"], a[href="#sobre"]')
      .forEach(function (link) {
        if (link.hasAttribute("data-category-link")) return;
        link.addEventListener("click", function () {
          if (estado.paginaCategoria || estado.paginaFavoritos) fecharPaginaCategoria(true);
        });
      });
  }

  /* ---------------------------------- Início -------------------------------- */

  function iniciar() {
    garantirElementos();
    renderizarHero();
    renderizarMenuCategorias();
    renderizarFiltros();
    renderizarGrades();
    renderizarCarrinho();
    atualizarContadores();
    ligarEventos();
    ligarHero();
    ligarPaginaCategoria();
    ligarNewsletter();
    ligarWhatsAppGenerico();
    iniciarHero();
    var hashInicial = window.location.hash || "";
    if (hashInicial.indexOf("#categoria-") === 0) {
      abrirPaginaCategoria(categoriaPorSlug(hashInicial.replace("#categoria-", "")), "todas", false);
    } else if (hashInicial === "#lista-de-desejos" || hashInicial === "#favoritos") {
      abrirPaginaFavoritos(false);
    }
    paginaInicialPronta = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  // API mínima para depuração e para outras partes da página.
  window.LojaApp = {
    abrirCarrinho: abrirCarrinho,
    abrirContato: abrirContato,
    fecharContato: fecharContato,
    fecharCarrinho: fecharCarrinho,
    abrirProduto: abrirModal,
    aplicarCategoria: function (nome) { abrirPaginaCategoria(nome, "todas"); },
    abrirCategoria: abrirPaginaCategoria,
    fecharCategoria: function () { fecharPaginaCategoria(true); },
    abrirFavoritos: function () { abrirPaginaFavoritos(); },
    fecharFavoritos: function () { fecharPaginaFavoritos(true); },
    limparBusca: function () {
      estado.busca = "";
      el.camposBusca.forEach(function (campo) { campo.value = ""; });
      renderizarGrades();
    },
    getCarrinho: function () { return estado.carrinho.slice(); },
    getFavoritos: function () { return Object.keys(estado.favoritos); }
  };
})();
/* Microinteração: pulso no contador ao adicionar (respeita reduced-motion) */
(function(){
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("click", function(ev){
    if (ev.target.closest && ev.target.closest(".btn-adicionar,.button--order")) {
      document.querySelectorAll("[data-cart-count]").forEach(function(b){
        b.classList.remove("pulsar"); void b.offsetWidth; b.classList.add("pulsar");
      });
    }
  });
})();

/* ===== Categorias: carrossel centralizado em loop infinito =====
   Celular e PC: mesma organização, formatação de cada tela.
   Centro destacado, lados transparentes, autoplay a cada 3s e arrastar
   com o dedo para os dois lados, como um círculo: depois da última
   categoria vem a primeira de novo, sem salto e sem "voltar de uma vez".

   Como o loop funciona (invisível para quem usa):
   - O trilho tem TRÊS conjuntos completos de categorias: [clones][originais]
     [clones]. A posição central vive sempre no conjunto do meio.
   - Ao cruzar a fronteira (autoplay, arrastar ou foco), a posição é
     reposicionada para o item equivalente do conjunto do meio, sem
     animação. Como os conjuntos são idênticos e a pintura de
     transparência/escala é circular (periódica), o reposicionamento é
     imperceptível: o que está na tela antes e depois é exatamente igual.
   - Durante o arrastar, o reposicionamento acontece no meio do gesto,
     então dá para arrastar quantas categorias quiser, para qualquer
     lado, sem nunca chegar a um "fim".
   Sem autoplay com reduced-motion. */
(function () {
  var lista = document.querySelector(".categories__list");
  if (!lista) return;
  var itensOriginais = Array.prototype.slice.call(lista.children);
  var total = itensOriginais.length;
  if (total < 3) return;

  var mqMobile = window.matchMedia("(max-width: 820px)");
  var mqCalmo = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* Um conjunto inteiro de clones de cada lado: a janela visível (centro
     + vizinhos transparentes) está sempre completa, mesmo no instante
     do cruzamento da fronteira. */
  var CLONES = total;
  var indice = CLONES; /* posição no trilho (com clones) do item central */
  var timer = null, timerRetoma = null, timerNormalizar = null;
  var interagindo = false, arrastando = false, moveu = false;
  var inicioX = 0, inicioY = 0, deltaX = 0, ponteiroId = null;
  var posicaoBase = indice; /* posição contínua (fracionária) ao pegar */
  var posicaoAtual = indice; /* posição contínua durante o arrastar */

  function clonar(li) {
    var c = li.cloneNode(true);
    c.setAttribute("data-clone", "1");
    c.setAttribute("aria-hidden", "true");
    var a = c.querySelector("a");
    if (a) a.setAttribute("tabindex", "-1");
    return c;
  }
  /* Clones na MESMA ordem dos originais dos dois lados. (Inserir um a um
     com insertBefore no primeiro filho inverteria a ordem da esquerda.) */
  var primeiroOriginal = lista.firstChild;
  itensOriginais.forEach(function (li) {
    lista.insertBefore(clonar(li), primeiroOriginal);
  });
  itensOriginais.forEach(function (li) {
    lista.appendChild(clonar(li));
  });
  var itens = Array.prototype.slice.call(lista.children);
  lista.setAttribute("aria-roledescription", "carrossel");
  lista.setAttribute("aria-label", "Categorias, arraste para o lado");

  function passo() {
    var gap = parseFloat(getComputedStyle(lista).columnGap ||
      getComputedStyle(lista).gap) || 12;
    return itens[0].getBoundingClientRect().width + gap;
  }
  function centroX() {
    return (lista.clientWidth - itens[0].getBoundingClientRect().width) / 2;
  }
  function xPara(posicao) {
    return centroX() - posicao * passo();
  }
  /* Traz qualquer posição para o conjunto do meio, somando/subtraindo
     conjuntos inteiros. A categoria central e as vizinhas continuam as
     mesmas, então visualmente nada muda. */
  function paraConjuntoDoMeio(posicao) {
    while (posicao < CLONES) posicao += total;
    while (posicao >= CLONES + total) posicao -= total;
    return posicao;
  }
  function pintar(posicaoContinua) {
    itens.forEach(function (li, i) {
      /* Distância CIRCULAR: cópias da mesma categoria (original e clones)
         recebem sempre a mesma transparência/escala, em qualquer ponto
         do cruzamento. É isso que torna o reposicionamento invisível. */
      var bruta = Math.abs(i - posicaoContinua) % total;
      var dist = Math.min(bruta, total - bruta, 2);
      var cartao = li.querySelector(".category-card");
      li.classList.toggle("is-center", dist < 0.5);
      if (cartao) {
        cartao.style.setProperty("--cat-op", String(1 - dist * 0.38));
        cartao.style.setProperty("--cat-sc", String(1 - dist * 0.07));
      }
    });
  }
  function aplicar(animar) {
    lista.style.transition = animar && !mqCalmo.matches
      ? "transform .55s cubic-bezier(.22,.8,.28,1)" : "none";
    lista.style.transform = "translateX(" + xPara(indice) + "px)";
    pintar(indice);
  }
  function cancelarNormalizacao() {
    if (timerNormalizar) {
      window.clearTimeout(timerNormalizar);
      timerNormalizar = null;
    }
  }
  /* Reposiciona o centro para o conjunto do meio sem animação. Só mexe
     se estiver num conjunto de clones; nesse caso o quadro é idêntico. */
  function normalizar() {
    cancelarNormalizacao();
    var equivalente = paraConjuntoDoMeio(indice);
    if (equivalente !== indice) {
      indice = equivalente;
      aplicar(false);
      /* Força o navegador a registrar a posição nova antes de qualquer
         transição seguinte, para ela não animar a partir da antiga. */
      void lista.offsetWidth;
    }
  }
  function irPara(i, animar) {
    cancelarNormalizacao();
    /* Se um movimento anterior parou num clone (ex.: pegaram no meio da
       animação), primeiro volta ao equivalente do meio, invisível, e
       desloca o destino pelo mesmo tanto: a direção não muda. */
    var deslocamento = paraConjuntoDoMeio(indice) - indice;
    if (deslocamento !== 0) {
      indice += deslocamento;
      i += deslocamento;
      aplicar(false);
      void lista.offsetWidth;
    }
    indice = i;
    aplicar(animar);
    if (animar && !mqCalmo.matches) {
      /* Ao terminar de deslizar para o clone, troca pelo original
         equivalente sem animação. Se algo interromper antes (toque,
         novo movimento), o timer é cancelado e quem assume reposiciona. */
      timerNormalizar = window.setTimeout(normalizar, 580);
    } else {
      normalizar();
    }
  }
  function avancar() { irPara(indice + 1, true); }

  function pararAutoplay() {
    if (timer) { window.clearInterval(timer); timer = null; }
    if (timerRetoma) { window.clearTimeout(timerRetoma); timerRetoma = null; }
  }
  function iniciarAutoplay() {
    pararAutoplay();
    if (mqCalmo.matches || document.hidden || interagindo) return;
    timer = window.setInterval(avancar, 3000);
  }
  function pausarEretomar() {
    pararAutoplay();
    timerRetoma = window.setTimeout(iniciarAutoplay, 4000);
  }

  /* Posição contínua atual a partir do transform real (vale também no
     meio de uma animação, quando o trilho ainda está deslizando). */
  function posicaoDoTransform() {
    var transform = getComputedStyle(lista).transform;
    var x = null;
    if (transform && transform !== "none") {
      var partes = transform.match(/matrix\(([^)]+)\)/);
      if (partes) x = parseFloat(partes[1].split(",")[4]);
    }
    if (x === null || isNaN(x)) return indice;
    return (centroX() - x) / passo();
  }

  /* Arrastar com o dedo / mouse, sem fim para os dois lados */
  lista.addEventListener("pointerdown", function (ev) {
    interagindo = true; arrastando = true; moveu = false;
    ponteiroId = ev.pointerId; inicioX = ev.clientX; inicioY = ev.clientY;
    deltaX = 0;
    pararAutoplay();
    cancelarNormalizacao();
    /* Congela onde o trilho está (mesmo no meio do autoplay) e já traz
       para o conjunto do meio: o quadro não muda, só a referência. */
    posicaoAtual = paraConjuntoDoMeio(posicaoDoTransform());
    posicaoBase = posicaoAtual;
    indice = Math.round(posicaoAtual);
    lista.classList.add("is-dragging");
    lista.style.transition = "none";
    lista.style.transform = "translateX(" + xPara(posicaoAtual) + "px)";
    pintar(posicaoAtual);
  });
  lista.addEventListener("pointermove", function (ev) {
    if (!arrastando || ev.pointerId !== ponteiroId) return;
    deltaX = ev.clientX - inicioX;
    if (Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(ev.clientY - inicioY)) {
      moveu = true;
      if (lista.setPointerCapture) {
        try { lista.setPointerCapture(ponteiroId); } catch (e) {}
      }
    }
    if (!moveu) return;
    posicaoAtual = posicaoBase - deltaX / passo();
    /* Cruzou a fronteira no meio do gesto? Reposiciona a referência um
       conjunto inteiro: o dedo continua do mesmo lugar e a tela não
       percebe, porque as categorias se repetem em círculo. */
    var equivalente = paraConjuntoDoMeio(posicaoAtual);
    if (equivalente !== posicaoAtual) {
      posicaoBase += equivalente - posicaoAtual;
      posicaoAtual = equivalente;
    }
    lista.style.transform = "translateX(" + xPara(posicaoAtual) + "px)";
    pintar(posicaoAtual);
  });
  function soltar(ev) {
    if (!arrastando || (ev && ev.pointerId !== ponteiroId)) return;
    arrastando = false; interagindo = false;
    lista.classList.remove("is-dragging");
    if (moveu) {
      /* Encaixa na categoria mais próxima de onde o dedo soltou, tenha
         arrastado uma ou várias. Se soltou quase no mesmo lugar mas
         houve arrasto, avança/volta uma, como antes. */
      var destino = Math.round(posicaoAtual);
      if (destino === Math.round(posicaoBase)) {
        destino += deltaX < 0 ? 1 : -1;
      }
      indice = Math.round(posicaoAtual);
      irPara(destino, true);
    } else {
      irPara(Math.round(posicaoAtual), true);
    }
    pausarEretomar();
  }
  lista.addEventListener("pointerup", soltar);
  lista.addEventListener("pointercancel", soltar);
  /* Clique depois de arrastar não filtra; clique limpo filtra normalmente,
     inclusive nos clones (eles mantêm o data-category-link original). */
  lista.addEventListener("click", function (ev) {
    if (moveu) { ev.preventDefault(); ev.stopPropagation(); moveu = false; }
  }, true);
  lista.addEventListener("dragstart", function (ev) { ev.preventDefault(); });

  /* Foco por teclado centra o item e pausa o automático. Vai pelo
     caminho mais curto no círculo (nunca atravessa todas de volta). */
  lista.addEventListener("focusin", function (ev) {
    var li = ev.target.closest("li");
    if (li && !li.hasAttribute("data-clone")) {
      interagindo = true; pararAutoplay();
      var destino = itens.indexOf(li);
      while (destino - indice > total / 2) destino -= total;
      while (indice - destino > total / 2) destino += total;
      irPara(destino, true);
    }
  });
  lista.addEventListener("focusout", function () {
    interagindo = false; pausarEretomar();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pararAutoplay(); else iniciarAutoplay();
  });
  function aoMudarTela() {
    pararAutoplay();
    cancelarNormalizacao();
    normalizar(); aplicar(false); iniciarAutoplay();
  }
  if (mqMobile.addEventListener) mqMobile.addEventListener("change", aoMudarTela);
  if (mqCalmo.addEventListener) mqCalmo.addEventListener("change", aoMudarTela);
  var timerResize = null;
  window.addEventListener("resize", function () {
    window.clearTimeout(timerResize);
    timerResize = window.setTimeout(function () {
      if (!arrastando) { normalizar(); aplicar(false); }
    }, 120);
  }, { passive: true });

  aplicar(false);
  iniciarAutoplay();
})();
