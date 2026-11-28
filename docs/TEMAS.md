# Temas de aparência

- Padrão: segue `prefers-color-scheme`, inclusive mudanças em tempo real.
- Claro: Premium Hybrid aprovado.
- Escuro: identidade visual original.
- Preferência salva em `localStorage` (`codigo-lucrativo-theme`), por navegador e origem; falhas de armazenamento não bloqueiam a navegação.
- Três círculos no menu, com rótulos acessíveis e nomes visíveis no menu mobile. A opção escolhida recebe destaque.
- A escolha manual prevalece sobre o sistema. Voltar a Padrão restaura a detecção automática.
- Script de tema carregado antes do CSS. Preview autônomo incorpora os mesmos arquivos.

Validação local em Chromium: 17 páginas, 5 larguras e 2 temas (170 verificações), sem overflow ou erros JavaScript; seleção manual e mudanças de sistema testadas. Persistência validada com armazenamento simulado, pois a navegação HTTP e file:// são bloqueadas no ambiente. Teste com armazenamento real e deploy permanecem pendentes.
