# Código Lucrativo — Portal institucional

Entrega independente. Marca: Código Lucrativo. Produto carro-chefe: Método VDI. Não altera o ZIP de origem nem o GitHub. O projeto antigo, seus fluxos comerciais e seu código permanecem intactos para rebranding futuro.

## Publicação e preview

- `dist/` contém as páginas HTML e assets finais, prontas para hospedagem estática na raiz do domínio. Não é necessário Node, PHP ou banco de dados em produção.
- `build.py` gera o portal completo usando somente Python 3 e biblioteca padrão; `config.json` é a configuração central; `assets/` contém CSS, JS e imagens.
- Para revisar localmente: `python3 -m http.server 8000 --directory dist` e acesse `http://localhost:8000/`. Não abra `index.html` diretamente por `file://`, porque os links partem da raiz.
- Para publicar, envie o CONTEÚDO de `dist/` ao diretório público de um novo site, sem substituir o projeto Método VDI. Aplique a configuração adequada de servidor, TLS e DNS. Exemplos em `deploy/`. O domínio não foi publicado nem teve DNS alterado.
- Para editar o conteúdo ou configuração, altere `build.py` / `config.json` / `assets/` e execute `python3 build.py` novamente.

## Configuração antes de produção comercial

1. Preencha `hotmart_url` com o link oficial do produto ou da página de vendas; `student_url` com o acesso oficial de aluno.
2. Preencha `contact_email` e/ou `whatsapp_number` (DDI, apenas dígitos). Sem esses dados, o contato permite gerar, copiar e baixar um briefing, mas NÃO o envia. Ao configurar os canais, o usuário escolhe abrir seu e-mail/WhatsApp para enviar. O portal não possui servidor de leads e não afirma que uma mensagem foi enviada.
3. Adicione em `testimonials` somente relatos autorizados e verificados, usando objetos `{"name":"...", "product":"Método VDI", "quote":"...", "approved":true}`. O sistema não publica relatos não aprovados. Não há notas ou métricas inventadas. Confira direito de uso dos assets originais.
4. Revise `portfolio`: confirme os projetos a exibir, estágio real e links públicos. São referências de projetos, não ofertas disponíveis automaticamente.
5. Preencha `legal_name` e `cnpj`, se aplicável; revise Termos, Privacidade e condições comerciais conforme o responsável legal, hospedagem, canais e tratamento efetivo de dados. Os textos são minutas institucionais, não parecer jurídico. Identidade visual CL proposta, não logotipo oficial confirmado.
6. Revise a página do VDI com o conteúdo real da Hotmart. Não se anunciou como disponível a futura estrutura do produto que será rebatizado. Confirme a oferta e os benefícios antes de acrescentá-los.
7. Configure HTTPS, redirecionamento permanente de aliases, respostas 404 reais e domínio canônico. Valide Search Console e envie sitemap após lançamento.

## Domínio e SEO

Origem padrão `https://codigolucrativo.site`. O gerador detecta, na ordem: variável explícita `SITE_URL`, variável de domínio de produção `VERCEL_PROJECT_PRODUCTION_URL`, variável de produção `URL` (Netlify), e `site_url` no config. Isso atualiza canonical, Open Graph, JSON-LD e sitemap no HTML entregue aos robôs. Não depende de JavaScript nem confia em cabeçalho Host arbitrário. Exemplo `SITE_URL=https://outro-dominio.example python3 build.py`. Para homologação `NOINDEX=1 python3 build.py` (meta noindex e sitemap vazio); após validar, `python3 build.py` para produção. Para servidor genérico não há descoberta automática de domínio em cada requisição; use variável ou configuração.

SEO técnico: HTML pré-renderizado; título e meta descrição por página; H1 único; links internos; navegação sem JS; Open Graph/Twitter Cards; imagem social JPEG 1200x630; favicon SVG e logo PNG; canonical absoluto; robots.txt; sitemap XML; Organization, WebSite, WebPage, BreadcrumbList e Course em JSON-LD; 404 sem indexação; imagens WebP; layout responsivo e preferência de movimento reduzido. Sem metakeywords, keyword stuffing, reviews falsas ou promessa de posição no Google. As URLs de páginas são diretórios estáticos com barra final.

## Organização e validação

Veja `docs/MAPEAMENTO-E-VALIDACAO.md` para fonte, decisões, testes e pendências. A entrega é uma base pronta para homologação, não uma publicação comercial completa enquanto faltarem dados oficiais e revisão legal. Não foi feita aferição real de conversão, ROI, Lighthouse ou Search Console.

## Revisão Slim

Abra `preview.html` diretamente no navegador: arquivo único com as 17 páginas, CSS, JavaScript e imagens incorporados. Não precisa de servidor nem internet para a navegação interna; links externos ainda precisam de conexão. A prévia é noindex e não deve ser enviada ao servidor de produção. O gerador também cria a prévia ao executar `python3 build.py`. A versão de produção em `dist/` continua com URLs reais, metadados e SEO separados. A camada `refine.py` controla os ajustes editoriais e preserva as versões anteriores dos textos em seções recolhidas. Consulte `docs/REVISAO-SLIM.md`.

## Hierarquia institucional (versão 4)

- `/` apresenta exclusivamente a marca e áreas de atuação, sem oferta direta do Método VDI nem listagem de projetos. A chamada “Conheça nossos projetos” encaminha à página exclusiva de portfólio.
- `/recursos-premium/` apresenta o treinamento e encaminha à página `/recursos-premium/metodo-vdi/`, à área do aluno e aos depoimentos.
- `/portfolio/` reúne os projetos tecnológicos (QR Studio, LinkFree, CobraFlux e LandingPRO). O Método VDI não integra essa listagem.
- `hierarchy.py` aplica a reorganização depois da revisão Slim. As versões anteriores da home e soluções estão preservadas em `docs/acervo-editorial/` e não são publicadas. A prévia agora inclui 17 páginas. A URL do VDI mudou; se a rota antiga tiver sido publicada fora deste ambiente, configure redirecionamento permanente para a nova.

## V5 — refinamento visual

Consulte `docs/REVISAO-V5.md` para alterações e validações.

## Identidade visual original

A marca original foi restaurada no cabeçalho, rodapé, favicon e compartilhamento. Consulte `docs/IDENTIDADE-VISUAL.md`.

## Temas de aparência

Padrão, Claro (Premium Hybrid) e Escuro, com preferência persistente no navegador. Consulte `docs/TEMAS.md`.

## Carrossel de áreas de atuação

Consulte `docs/CARROSSEL-AREAS.md` para a origem das fotografias e a configuração offline.
