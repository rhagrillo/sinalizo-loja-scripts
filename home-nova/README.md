# Home nova (celular)

Busca, placa personalizada e atalhos no lugar do miolo da home. Só em `/` e abaixo de 768 px.

- **Teste A/B (ligado em 27/12/2026):** o carregador do GTM sorteia 50/50 quem abre a home no celular e guarda em `szn_ab` (`a` atual, `b` nova, 90 dias; o Safari encurta para 7). Os dois grupos mandam um evento a cada visita à home: `home_teste_atual` ou `home_teste_nova`. Quem clica em "Ver site completo" continua contado no grupo da nova. Robôs conhecidos ficam fora.
- **Prévia:** `https://www.sinalizo.com/?previa=home-nova` mostra a nova por 2 horas naquele navegador e fica fora do teste.
- **Encerrar o teste:** republicar a versão 143 do GTM (volta para só o link).
- **"Ver site completo":** mostra a home normal e guarda a escolha em um cookie de `.sinalizo.com` (`szn_completo`, 1 ano; o Safari encurta para 7 dias). Vale em sinalizo.com e em www, que são endereços separados. Abrir o link de prévia apaga essa escolha.
- **Busca:** lê `/search/?q=` da loja. Só oferece a personalizada quando nenhum resultado tem todas as palavras digitadas.
- **Continuar:** abre Texto Livre com `?texto=...&origem=home`; o `preenche-personalizado` escreve o texto e abre o estúdio em Cores.
- **Rodapé:** fechado em "Informações". Abrir manda `home_nova_informacoes`; clicar em um link de dentro manda `home_nova_rodape` com o `destino`.
- **Eventos GA4:** lista no topo de `src.js`. `versao_home`: `nova` no teste, `nova_previa` na prévia, `atual` no grupo de comparação.
- Se algo falhar, a home normal aparece.
