# Carrossel — Áreas de atuação

Exclusivo da Home. A seta direita pulsa em verde durante a espera pelo primeiro avanço automático, parando no primeiro avanço ou interação manual. Avança a cada 5 segundos enquanto visível, pausa ao toque, foco, interação manual e quando a aba está oculta. Pausa ao passar o mouse e retoma ao sair, salvo pausa manual. Seleção por deslize nativo, setas, indicadores e teclado; botão de retomar. Preferência de movimento reduzido desativa a rotação inicial. Os links e textos originais permanecem.

## Fotografias
- Desenvolvimento: Nemuel Sereti — https://www.pexels.com/photo/programming-code-on-laptop-screen-6424590/
- Mentoria: Kindel Media — https://www.pexels.com/photo/planning-a-business-7688454/
- Educação: Tima Miroshnichenko — https://www.pexels.com/photo/a-person-researching-and-typing-on-the-laptop-6549856/
- Licença: https://www.pexels.com/license/

O download direto das fotografias foi bloqueado no ambiente de implementação. O carrossel busca primeiro os JPEGs locais, depois as URLs Pexels, com fallback nas imagens existentes do projeto. No preview, os JPEGs incorporados são preferidos; na ausência deles, usa imagens existentes offline e tenta o Pexels se houver rede.

Para internalizar as três fotos na VPS: `python fetch_area_photos.py && python build.py`. Depois versione os JPEGs, dist e preview. Sem executar esse passo, as fotos selecionadas exigem conexão com Pexels. Nenhuma fotografia nova foi gerada por IA. Testes visuais em navegador e confirmação de carregamento externo no ambiente real pendentes.
