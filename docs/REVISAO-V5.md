# V5 — refinamento visual e movimento

Referência analisada: captura MHTML F.C. TECH SOLUTIONS (HTML e CSS incorporados). Adaptação independente à identidade verde/dourada do Código Lucrativo; nenhum conteúdo, contato ou ativo da empresa de referência foi importado.

- Malha técnica suave, iluminação difusa, painel translúcido na imagem e etiquetas monoespaçadas.
- Botões arredondados, efeitos de hover em dispositivos compatíveis e realce de foco.
- Revelação progressiva via IntersectionObserver, com preferência de movimento reduzido respeitada; conteúdo visível sem JavaScript.
- Home com chamadas institucionais lado a lado no desktop, empilhadas no mobile. Método VDI continua em Recursos Premium; projetos individuais exclusivamente no Portfólio.
- Mobile até 600px: margens laterais de 18px (14px até 350px), cards separados por 13px, seções principais com 29px de preenchimento vertical; botões de ação com altura mínima de 46px.

## Validação
17 páginas × 5 larguras (320, 390, 768, 1024, 1440 px), sem overflow horizontal; comparação de texto integral do conteúdo principal e metadados de descrição/canônicos com a V4; links internos; navegação por hash, menu/Escape, download do briefing; revelação durante a rolagem e modo de movimento reduzido. Sem erros JavaScript observados ou requisições HTTP externas no preview. Chromium com HTML carregado em memória e rede desativada; abertura direta file:// bloqueada pela política do ambiente. Não houve deploy nem publicação remota.

Geração: `python build.py`. O `preview.html` incorpora CSS, JS e imagens. Para publicação, utilize `dist/`. Configurações e pendências comerciais anteriores permanecem.
