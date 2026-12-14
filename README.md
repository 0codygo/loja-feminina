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

- Home reorganizada de **Mais Vendidos da Nossa Loja** para baixo (imagem aprovada): 4 produtos + card **Loja Própria** ao lado, depois **Achadinhos da Shopee** + **Sobre a Sua Marca** lado a lado, newsletter/ajuda e rodapé. A grade de achadinhos **não** fica na home: só aparece ao clicar em **Ver achadinhos** (vista própria com filtros). "Por categoria" e animações inalterados.
- Catálogo de produtos fictícios com busca/filtros no navegador.
- Carrinho no navegador (sem cadastro e sem pagamento no site).
- Finalização simulada pelo WhatsApp (número fictício) para produtos próprios.
- Botões para a Shopee (links genéricos) nos achadinhos.
- Recomendações de SEO e acessibilidade em [`parts/07-seo-acessibilidade.md`](parts/07-seo-acessibilidade.md) — inclusive o `noindex` que deve ficar ligado enquanto for teste.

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
  `imagem` é a foto do cartão no menu (três risquinhos) e no mega-menu do PC;
  `descricao` aparece no topo da página da categoria. `virtual: true` =
  página montada por regra: **Novidades** (todos, do mais novo ao mais antigo)
  e **Ofertas** (desconto real via `precoAntigo`/`selo` + achadinhos).
  Calcinhas/Acessórios usam fotos de ambiente da loja como provisórias —
  trocar por fotos próprias no painel.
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
