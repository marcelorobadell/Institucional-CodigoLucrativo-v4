# Mapeamento e validação da entrega

## Fonte analisada

Arquivo `pagina-lucrativa-consolidada-main.zip`, 1.356 entradas. Foram examinados `README.md`, `client/src/App.tsx`, `client/src/pages/Home.tsx`, `client/src/pages/PublicInfoPage.tsx`, `client/index.html` e `DESENVOLVIMENTO DE LAYOUT/01-MAPEAMENTO-LAYOUT-PAGINA-PUBLICA.md`. A aplicação original React/TypeScript/Express/tRPC/Drizzle/MySQL opera um produto, não a marca institucional. Foram preservadas como referências a progressão problema → solução → evidência → objeções → ação, a estrutura pública e a estética escura com verde/dourado.

| Origem | Destino institucional | Decisão |
|---|---|---|
| `/`, Home.tsx / PublicHome.tsx | `/` | Reescrita para marca-mãe, dor, produtos, VDI e CTA. |
| `/institucional` | `/institucional/` | Adaptação de história, propósito e transparência. |
| `/termos-de-uso` | `/termos-de-uso/` | Minuta específica do portal, sem regras do produto anterior. |
| `/politica-de-privacidade` | `/politica-de-privacidade/` | Minuta baseada no novo fluxo local, sem banco de dados. |
| `/regras-comerciais` | `/regras-comerciais/` | Condições gerais institucionais, sem pagamento direto do produto antigo. |
| `/perguntas-frequentes` | `/perguntas-frequentes/` | Objeções da empresa e Método VDI, sem benefícios não confirmados. |
| `/contato` | `/contato/` | Briefing local e canais oficiais opcionais. |
| Seção `#depoimentos` | `/depoimentos/` e seções home/VDI | Relatos autorizados configuráveis, sem inventar avaliações. |
| Identidade original | assets | 3 imagens originais neutras: client/public/assets/hero.jpg, delivery.jpg e method.jpg; convertidas para WebP. Thumbnail e logo CL novos. Não reutilizados banners e screenshots que apresentam o produto antigo como Código Lucrativo. |
| Demais áreas públicas de pedido, pagamento, tracking, personalização, login | Excluídas do novo portal | Permanecem na fonte original, para futura migração do produto; não foram removidas da origem. |

Páginas adicionais: produtos, Método VDI, tecnologia, portfólio, depoimentos, parcerias, conteúdos, área do aluno e 404. Total: 16 páginas (15 indexáveis no build padrão). Sem backend ou dependências administrativas. Os quatro projetos do portfólio foram selecionados com base nos nomes e contexto discutidos anteriormente; revisão de escopo e publicação pendente.

## Estratégia de conversão

A proposta utiliza dor contextual, benefícios, segmentação por intenção, redução de objeções, transparência, autoridade atribuída, prova social por produto e CTA progressivo. Não emprega escassez ou urgência artificiais, promessas de renda, depoimentos inventados ou superlativos não comprovados. As métricas de ROI devem ser aferidas após publicação. Sugestão de eventos futuros (não instalados): clique em produto, visita à página VDI, clique Hotmart, início de briefing, envio efetivo confirmado pelo canal, venda confirmada. Medir conversão por canal e origem; avaliar custo por lead/cliente, receita líquida e custos; testar variações de título/CTA com dados suficientes. Antes de analytics, avaliar privacidade e consentimento conforme a configuração efetiva.

## Evidências da validação local

- 16 HTML analisados: H1 único, títulos, descrições, canonical, JSON-LD parseável e Open Graph.
- Links internos e arquivos de imagem, CSS, JS e ícone: destinos locais verificados.
- sitemap XML: 15 URLs; thumbnail 1200×630.
- 64 verificações de layout: 16 páginas em 360, 390, 768 e 1440 px, sem overflow horizontal, H1 visível. Renderização em Chromium com conteúdo HTML/CSS/JS e imagens carregados em memória porque a política do navegador bloqueou navegação direta. Validação de menus, fechamento por Escape e geração do texto do briefing (interceptação do Blob). Download real e clipboard não foram testados devido à política do ambiente.
- HTTP em servidor local: 16 rotas diretas retornaram 200 (inclusive arquivo 404 acessado diretamente; status 404 para rotas inexistentes depende da configuração de servidor). Nenhum erro JavaScript observado nas verificações em memória.
- Prévia visual desktop e mobile conferida.
- SEO de domínio alternativo e modo noindex verificados com build de teste; build final restaurado ao domínio informado.

## Referências externas consultadas

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/appearance/core-web-vitals
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content

Pendências: dados oficiais de checkout/acesso, depoimentos, contato, identificação jurídica, validação do conteúdo do curso, links de portfólio, configuração/validação real de hospedagem, métricas de SEO/ROI e autorização de uso dos assets. Nenhuma mudança em GitHub, domínio ou ZIP original.
