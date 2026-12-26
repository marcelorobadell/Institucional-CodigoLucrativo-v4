# Portal institucional — revisão de 26/12/2026

Base 69ca20c. O HTML em docs/index.html permanece como referência e não é lido pelo build. A versão publicada permanece independente.

O gerador aplica os modelos em templates/ depois das camadas editoriais para início, portfólio e contato. As demais páginas mantêm o conteúdo anterior e recebem os estilos e scripts compartilhados. O catálogo fica em config.json. Preserve os IDs nos links ver e p. Os destaques usam image e label. As fotos das áreas e as duas imagens dos aplicativos vieram da referência.

## Validação

Execute na raiz do projeto.

    python3 build.py
    python3 verify_portal.py
    node test_routes.cjs

O teste de navegação usa um DOM simulado. Confira em navegador os carrosséis, filtros, ampliação, menu, tema, preenchimento e download do briefing, em telas pequenas e grandes. O compartilhamento depende do suporte do navegador. E-mail e WhatsApp continuam sem configuração.

O diretório dist/ pressupõe hospedagem na raiz. Para homologar offline, abra preview.html regenerado. O arquivo versionado anteriormente pode estar desatualizado. Não publique dist/ em um subdiretório sem ajustar os caminhos absolutos.

## Alterações em 26/12/2026

Catálogo reduzido a cinco projetos, destaques com espaços reservados para imagens, rodapé simplificado e separação visual entre seções da página inicial. As páginas de termos e privacidade permanecem acessíveis separadamente.

## Revisão de experiência em celulares e tablets

O carrossel permite ampliar a arte e aumentar a imagem dentro da visualização. Em tablets de até 1024 px, a arte recebe mais espaço, com dois cartões lado a lado em telas horizontais baixas. O contato usa o WhatsApp informado, com mensagem preparada pelo visitante e envio confirmado no próprio WhatsApp.

O workflow da branch de auditoria testa os layouts em sete tamanhos, valida o menu, o carrossel, o botão de ampliação, o filtro e o endereço e texto do WhatsApp. A avaliação usa Chromium simulado e não substitui homologação em dispositivos reais.
