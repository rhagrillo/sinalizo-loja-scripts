# Home nova (celular)

Busca, placa personalizada e atalhos no lugar do miolo da home. Só em `/` e abaixo de 768 px.

- **Por enquanto só com o link de prévia:** `https://www.sinalizo.com/?previa=home-nova` (vale 2 horas naquele navegador). Sem ele, nada muda.
- **"Ver site completo":** mostra a home normal e guarda a escolha em um cookie de `.sinalizo.com` (`szn_completo`, 1 ano; o Safari encurta para 7 dias). Vale em sinalizo.com e em www, que são endereços separados. Abrir o link de prévia apaga essa escolha.
- **Busca:** lê `/search/?q=` da loja. Só oferece a personalizada quando nenhum resultado tem todas as palavras digitadas.
- **Continuar:** abre Texto Livre com `?texto=...&origem=home`; o `preenche-personalizado` escreve o texto e abre o estúdio em Cores.
- **Rodapé:** fechado em "Informações". Abrir manda `home_nova_informacoes`; clicar em um link de dentro manda `home_nova_rodape` com o `destino`.
- **Eventos GA4:** lista no topo de `src.js`. Na prévia, `versao_home` = `nova_previa`.
- Se algo falhar, a home normal aparece.
