# Home nova (celular)

Busca, placa personalizada e atalhos no lugar do miolo da home. Só em `/` e abaixo de 768 px.

- **Por enquanto só com o link de prévia:** `https://www.sinalizo.com/?previa=home-nova` (vale para a aba). Sem ele, nada muda.
- **"Ver site completo":** mostra a home normal e guarda a escolha em `localStorage.szn_completo`. Abrir o link de prévia apaga essa escolha.
- **Busca:** lê `/search/?q=` da loja. Só oferece a personalizada quando nenhum resultado tem todas as palavras digitadas.
- **Continuar:** abre Texto Livre com `?texto=...&origem=home`; o `preenche-personalizado` escreve o texto e abre o estúdio em Cores.
- **Eventos GA4:** lista no topo de `src.js`. Na prévia, `versao_home` = `nova_previa`.
- Se algo falhar, a home normal aparece.
