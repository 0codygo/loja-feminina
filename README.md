# SUA MARCA — Loja Feminina (site estático de teste)

Site de vitrine em HTML/CSS/JS puro, sem servidor e sem banco de dados, feito para **testar o visual e o fluxo de compra** antes da versão completa.

> ⚠️ **Isto é um teste, não é a loja no ar.**
> - A marca é provisória (“SUA MARCA”); o nome definitivo ainda será escolhido.
> - **Produtos, preços, descontos e avaliações são fictícios**, só para preencher o layout.
> - O **número de WhatsApp é fictício** — pedidos feitos aqui não chegam a ninguém.
> - Os botões “Ver na Shopee” apontam para **links genéricos da Shopee**, sem código de afiliado; nenhuma comissão é gerada.
> - As fotos são de referência/placeholder e ainda precisam ser trocadas por fotos autorizadas.
>
> Não divulgue este site como loja real nem compartilhe os preços dele como se fossem verdadeiros.

## O que tem nesta versão

- Home enxuta, só o essencial que vende (reorganização de 2026-12-16): **hero de destaques arrastável** em loop circular (dedo/setinhas/pontinhos, **sem autoplay** — o Edvaldo mandou voltar), **Por categoria**, **Destaques da loja**, **O que você procura?** (atalhos certeiros), **Comprar por ocasião**, vistos recentemente (se houver) e cards de entrada **Achadinhos da Shopee** + **Ajuda e trocas**. Nada de página infinita: guia de tamanho é **molde compacto sobre a tela** (simula, escolhe a categoria e vê as peças no tamanho, sem rolar a página) e benefícios/quem vende/FAQ/newsletter vivem na **tela própria Ajuda e sobre**, aberta com a animação leve de troca de tela e voltar à mesma tela. Texto curto e direto na vitrine; detalhe longo só onde a pessoa foi procurar (FAQ/políticas abertos por ela).
- Catálogo fictício completo: **48 produtos próprios** (8 por categoria: Lingerie, Calcinhas, Pijamas, Roupas, Bodies, Acessórios) + **18 achadinhos** (3 por categoria), com tamanhos P/M/G/GG/Único, disponibilidade por tamanho e preços de exemplo por categoria (com variação por tamanho/cor em alguns itens). Fotos de exemplo geradas em `assets/novo/` (hero, categorias e conjunto de 4 por categoria) — trocar por fotos autorizadas quando os produtos forem reais.
- Funções da pesquisa de lojas famosas (2026-12-16): guia de medidas por peça + como medir + fita para imprimir, molde "Descubra seu tamanho" com "meu tamanho" salvo no navegador e botão "Ver peças no meu tamanho" por categoria, selo de origem Loja Própria × Achadinhos, barra de benefícios/selos de confiança, trocas/higiene + FAQ com perguntas prontas no WhatsApp, filtros de lingerie (bojo/aro/modelo/tecido/sustentação/plus/só disponíveis) com chips removíveis, "Complete o conjunto" e kits com preço por peça, "Pedir agora no WhatsApp" separado da sacola, barra fixa no produto, breadcrumb, ficha técnica, galeria com zoom, barra de frete grátis/brinde e cupom de primeira compra (**valores de exemplo, a confirmar pela dona** — centralizados no topo do `app.js`), busca completa com sugestões foto+nome sem preço e sinônimos, coleções por ocasião, menu em 2 níveis, "Avise-me" por tamanho, vistos recentemente, lista de desejos compartilhável, embalagem discreta/presente, guias educativos curtos na tela de ajuda e bloco "Quem vende" (identidade de exemplo). **Vale-presente removido a pedido do Edvaldo (2026-12-16) — não recolocar.**
- Sacola no navegador com grupos separados (achadinho nunca entra no total), persistente, e finalização simulada pelo WhatsApp (número fictício) só para produtos próprios. Benefício da loja própria nunca vale para Achadinhos/Shopee.
- Sem avaliações (loja começando), coração só dentro do produto, preço exato por tamanho/cor (faixa exata no card quando varia), `noindex` ligado enquanto for teste.
- Fora desta versão (fase backend, sem simular): checkout Pix/cartão, frete real por transportadora (a interface de CEP existe, com valores de **exemplo** marcados), login Google, banco/pedidos/estoque, painel da dona, avaliações verificadas e provador com IA.

## Rodada AMARO — funcionamento (2026-12-16, noite)

Referência só de **funcionamento** (nada de marca/foto/texto copiados):

- **Identidade nova:** vermelho (ação/botões/destaques) + branco predominante + vinho sofisticado/secundário, consistente no site inteiro; o rosa predominante saiu.
- **Imagens novas** em `assets/novo/`: `hero-1..3.webp` (hero de destaques arrastável, **sem autoplay**), `cat-{lingerie,calcinhas,pijamas,roupas,bodies,acessorios,ofertas}.webp` (categorias em foto circular, sem ícone) e `prod-<categoria>-1..4.webp` atribuídas por ordem dentro da categoria (achadinhos reutilizam o conjunto; galeria de cada item = as 4 fotos do conjunto, começando na foto dele). Catálogo intacto: 48 próprios + 18 achadinhos fictícios.
- **Card que decide:** foto, nome, **seletor de cores clicável** (indisponível riscada; a cor do card já entra escolhida na quick view), preço riscado, preço promocional, **% de desconto**, Pix/parcelas de exemplo e botão **Adicionar**.
- **Quick view** ao clicar na foto/nome/Adicionar (e na busca e nos vídeos): janela sobre a página, sem redirecionar — celular painel expansível de baixo para cima (94% da tela), PC modal centralizado; galeria com setas/miniaturas/contador 1/4, nome, preços/desconto, cor+tamanho+quantidade, fechar, **“Adicionar ao carrinho” grande e centralizado** (60–62px, fonte 17,5–18,5px) e **“Ver todos os detalhes”** também grande/centralizado, os dois **fixos no rodapé do painel** (visíveis na abertura, sem corte pelo fim da tela — reforço expresso do Edvaldo, conferido em 360/390/430px e PC). “Ver todos os detalhes” abre a página completa preservando cor/tamanho/quantidade.
- **Seleção obrigatória** cor+tamanho+quantidade no card rápido/quick view/produto: sem escolher, **não adiciona** e avisa certeiro o que falta (“Falta escolher a cor e o tamanho…”); indisponível riscado/esmaecido e bloqueado. Achadinhos nunca entram no carrinho (**Ver na Shopee**).
- **Carrinho sem recarregar:** contador, confirmação visual (mini-resumo), variações preservadas, totais automáticos, alterar quantidade/remover; finalização pelo WhatsApp mantida (número de exemplo).
- **Página completa do produto:** galeria 1/4, descrição, preços/pagamento, cores/tamanhos, guia de medidas (molde), disponibilidade, **frete por CEP funcionando como interface** (valores/prazos de **exemplo** marcados, sem fingir transportadora; achadinho não mostra), entrega/troca, adicionar, selos curtos, comprar pelo WhatsApp, coração só dentro do produto.
- **Vídeos curtos criados, mas PARADOS:** seção “Vídeos da loja” em carrossel, card com nome+preço sobre placeholder elegante (poster `prod-*` + play decorativo + “Vídeo em breve”), **sem autoplay e sem vídeo tocando**; tocar no placeholder avisa “vídeos em breve” e tocar no produto abre a quick view. Estrutura pronta em `VIDEOS` (`produtos.js`, campo `video` vazio): preencher o caminho depois e o app mostra `<video controls preload="none">`, que só toca no toque da pessoa.
- **Preservado:** molde “Descobrir meu tamanho” perto dos destaques (ao voltar não reaparece), busca foto+nome sem preço, favoritos, cookies/persistência, Achadinhos fora da home como produtos + selo de origem, vale-presente fora, `noindex`, sem avaliações inventadas, sem urgência falsa, benefício da loja própria nunca para Achadinhos, menos texto/solução rápida, telas separadas com animação leve e **nada de rolagem automática** (o carrossel de categorias também parou de andar sozinho — só dedo/mouse/teclado).
- **Testes desta rodada:** jsdom 53/53 (quick view abre/fecha/galeria, seleção obrigatória bloqueia, carrinho sincroniza, achadinho fora, vídeos parados, CEP, sem autoplay em 3,6s) + Chromium real medindo proporção em **360/390/430/1280px** (botões 60–62px, fontes 17,5–18,5/16,5–17,5px, frases inteiras e centralizadas, visíveis na abertura, zero rolagem horizontal, imagens carregando) + prints conferidos (home, quick view, vídeos, categoria, produto).

## Como visualizar localmente

### Opção 1 — abrir o arquivo (mais simples)

Abra o arquivo `index.html` desta pasta no navegador (no celular, pelo gerenciador de arquivos ou pelo navegador; no computador, dois cliques).

Funciona para ver o visual. Se alguma imagem ou recurso não carregar ao abrir direto do arquivo, use a opção 2.

### Opção 2 — servidor local com Python

Na pasta do site (`~/workspace/loja-feminina/site`), rode:

```bash
python3 -m http.server 8000
```

Depois abra no navegador:

```
http://localhost:8000
```

Para parar, volte ao terminal e aperte `Ctrl+C`.

Para testar no celular na mesma rede Wi-Fi, troque `localhost` pelo IP do computador na rede (ex.: `http://192.168.0.10:8000`). Como o trabalho é feito só pelo celular, a opção 1 costuma ser suficiente para conferir o visual.

## Como publicar depois (GitHub + Vercel) — ainda não publicar

Publicação fica para quando a marca, o WhatsApp, os links e as fotos forem reais. O caminho previsto:

1. Criar um repositório no GitHub e subir os arquivos desta pasta (`site/`), com o `index.html` na raiz do que será publicado.
2. Na Vercel, importar esse repositório (“Add New → Project”), sem comando de build (é site estático: framework “Other”, build vazio) e com a pasta raiz apontando para onde está o `index.html`.
3. Publicar e conferir o endereço `*.vercel.app` gerado; domínio próprio pode ser ligado depois, nas configurações do projeto na Vercel.
4. Só então: trocar os placeholders do `<head>` (canonical, Open Graph) pelo endereço final, **remover o `noindex`** e testar o compartilhamento do link no WhatsApp (imagem e descrição).

Enquanto isso não acontece, nada deve ser publicado nem divulgado.

## Pendências reais (fora desta versão estática)

Estas pendências vêm das especificações v3 / super prompt da loja feminina e **não** fazem parte deste teste estático:

- [ ] **Marca definitiva:** nome, logotipo floral, paleta e tipografia finais (substituir “SUA MARCA” em todo o site e no `<head>`).
- [ ] **WhatsApp real:** número oficial da loja nos botões e na mensagem de pedido, com conferência de disponibilidade, valor final, frete e pagamento na conversa — abrir o WhatsApp não confirma a venda.
- [ ] **Links de afiliado reais:** trocar os links genéricos da Shopee pelos links personalizados de afiliado de cada produto, conferindo preço e disponibilidade no app antes de divulgar.
- [ ] **Produtos e preços reais:** catálogo verdadeiro da loja própria e dos achadinhos, sem preço, desconto ou avaliação inventados.
- [ ] **Fotos autorizadas:** imagens próprias ou com permissão de uso (incluindo a imagem de compartilhamento `og-cover.jpg`, 1200×630 px).
- [ ] **Backend (Supabase):** banco de dados, pedidos, estoque e regras de segurança conforme a especificação v3/super prompt — nada disso existe nesta versão, que guarda tudo só no navegador.
- [ ] **Login com Google (OAuth):** via Supabase Auth, conforme a especificação — fora desta versão estática, que não tem cadastro nem login.
- [ ] **Painel administrativo:** área protegida para a única conta administradora autorizada gerenciar produtos, pedidos e segurança — também fora desta versão.
- [ ] **Publicação:** GitHub + Vercel (passos acima), domínio, remoção do `noindex`, `sitemap.xml`/`robots.txt` e dados estruturados só com produtos reais.

## Estrutura desta pasta

```
site/
├── index.html          ← página principal (abrir este arquivo para testar)
├── assets/             ← imagens e ícones
├── parts/              ← especificações por frente de trabalho
│   └── 07-seo-acessibilidade.md
└── README.md           ← este arquivo
```

## Dados prontos para o painel administrador (em `produtos.js`)

- **`BANNERS_HERO`** — banners da primeira imagem (loop infinito, **sem autoplay**:
  não passa sozinho; só se move com o dedo, nas setinhas ou nos pontinhos, arrastável, no celular e no
  PC). Cada item: `{ imagem, posicao, titulo, subtitulo, categoria, botao }`;
  clicar leva à página da categoria. No painel: trocar foto/textos, reordenar,
  adicionar/remover banners.
- **`CATEGORIAS`** — `{ nome, icone, imagem, posicao, descricao, virtual }`.
  `imagem` (`assets/novo/cat-*.webp`) é a foto circular de “Por categoria”,
  do cartão no menu (três risquinhos), do mega-menu do PC e do topo da página
  da categoria; `descricao` aparece no topo da página da categoria.
  `virtual: true` = página montada por regra: **Novidades** (todos, do mais
  novo ao mais antigo) e **Ofertas** (desconto real via
  `precoAntigo`/`selo` + achadinhos).
- **`VIDEOS`** — carrossel de vídeos curtos, **parado**: cada item
  `{ id, produtoId, tipo, titulo, poster, video }` com `video: ""` mostra
  placeholder (poster + play decorativo, sem autoplay). Para ligar um vídeo,
  preencher `video` com o caminho/URL do arquivo curto — ele só toca quando a
  pessoa apertar o play (`controls preload="none"`).
- **Produtos** — `cores[]` e `tamanhos[]` alimentam "Filtrar e ordenar" da
  página da categoria (cor com contagem, botões de tamanho, faixa de preço;
  quem não tem o tamanho escolhido aparece esmaecido com selo
  **Indisponível**). Campos opcionais de ordenação: `criadoEm`
  (`"2026-12-01"`, novidades), `vendas` (número real, mais vendidos),
  `destaque` (true/false) e `precoAntigo` (centavos). Sem esses campos, a
  ordenação usa a ordem do catálogo — nada é inventado.
- **Achadinhos** sem `cores`/`tamanhos` informados aparecem como
  Indisponível quando um tamanho é escolhido (conferir no anúncio da Shopee);
  preencher os campos no painel quando os anúncios reais entrarem.


## Design (rodada AMARO, 2026-12-16 — substitui o comparativo anterior)

**Vermelho** para ação/botões/destaques, **branco** predominante e **vinho**
sofisticado/secundário; rosa predominante fora. Script só numa palavra,
Playfair só em título grande, Poppins em preço/botão/texto; card 4:5 com
seletor de cores, tamanhos disponíveis, preço forte e % de desconto (sem
coração no card — coração só dentro do produto); produto com "por que você
vai amar", regra de caimento, medidas em cm, políticas sob o botão e
comparativo entre modelos; navegação por necessidade (com/sem bojo, com/sem
aro, fio, cintura alta, kit); rodapé e políticas completos com identidade de
exemplo a preencher. Aviso de **cookies e armazenamento do navegador**:
sacola, favoritos, meu tamanho, vistos e buscas recentes ficam no
aparelho da cliente (localStorage), sem rastreamento de terceiros.

## Regras permanentes do Edvaldo (toda entrega)

- **Proporção dos textos sempre conferida** nas duas revisões finais, no celular e no PC: tudo aparecendo certinho, sem corte, sem estourar card/botão, sem quebrar feio (títulos, preços, botões, cards, molde de tamanho, hero).
- **Função certeira:** nome do botão diz exatamente o que faz; função importante visível onde a pessoa procura (menu, topo, produto, sacola); zero caça ao tesouro, zero função escondida em texto longo. Soluções rápidas e fáceis: frase de uma linha, caminho mais curto até comprar.
- **Telas separadas e limpas**, com a animação leve de troca de tela; nada de página infinita com tudo empilhado, nada de rolagem automática levando a pessoa para outra parte da página.
- Hero de destaques arrastável em loop, **sem autoplay**. Coração só dentro do produto. Achadinhos fora da home como produtos. Sem avaliação/venda inventada, sem urgência falsa.

## Ajustes da chamada de voz (2026-12-16, noite)

- Topo limpo e compacto: sem topbar/faixas de texto; só menu (três risquinhos), marca, lupa, coração (favoritos) e sacola. Cadastre-se continua dentro do menu.
- Hero "Seu estilo, sua essência" sem botão "Explorar coleção": só setinhas laterais e pontinhos, imagem mais alta na vertical, animação mantida, sem autoplay.
- Faixa abaixo do hero removida ("preço exato no card", "guia de tamanho em cm", "pedido pelo WhatsApp", "embalagem discreta (exemplo)").
- "Por categoria": círculos maiores (celular ~92–112px, PC até 132px).
- "Destaques da loja" na horizontal: trilho com 10 peças arrastando para o lado, igual a Vídeos (que segue parado). "O que você procura?" mantido.
- "Comprar por ocasião" reposicionado abaixo dos cards Achadinhos/Ajuda, discreto, sem apagar a função (ele ainda vai pensar o lugar definitivo).
- Rodapé enxuto: marca + slogan + redes em ícones, Links rápidos, Ajuda e Políticas recolhidas; detalhe longo só ao abrir.
- "Ajuda e trocas" confirmado por ele como tela separada limpa, animação leve, voltando à mesma tela.

## Verificação total mobile (2026-12-16, noite)
- Auditoria mobile 320/360/390/430 em todas as telas: zero overflow
  horizontal e zero texto cortado (Chrome real). Quantidade e CEP
  dentro da tela; guia de tamanho fora do produto no celular, com
  botãozinho "Descobrir meu tamanho" perto dos tamanhos.
- Molde reorganizado: Descobrir meu tamanho → Ver itens no meu
  tamanho → Escolher categoria (abre painel novo com as categorias)
  → Apagar meu tamanho. Categorias não ficam espalhadas no final.
- Cards mobile na proporção do print de referência: dois por vez com
  o terceiro espiando nos Destaques, bolinhas, nome em 2 linhas,
  preço antigo pequeno, preço + selo de desconto, Pix/parcelas
  pequeno e botão Adicionar largo, sem tanta informação.
- Vídeos da loja: cada produto tem lista de sequências curtas
  (5 a 10s) em `sequencias` no produtos.js; tocar abre molde sobre
  a página só com as sequências daquele produto, arrastar passa
  para a próxima. Sem vídeo real ainda: placeholder "Vídeo em
  breve", nada toca sozinho. Para ligar, preencher `video` de cada
  sequência com a URL do arquivo (ex.: Cloudflare R2).
