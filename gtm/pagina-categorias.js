/* Página /categorias/: todas as categorias em cards, separadas por tema (celular e computador).
   A página é criada na Nuvemshop; o conteúdo vem daqui. A lista daqui vale mesmo se sair do menu;
   categoria nova que entrar no menu, sem tema definido, aparece em "Outras". Ícones: Tabler Icons (MIT). */
(function () {
  if (window.__szCategorias || !/^\/categorias\/?$/.test(location.pathname)) return; window.__szCategorias = 1;
  var d = document;
  var TEMAS = [
    ['Sob medida e acessórios', [
      ['placas-personalizadas', 'Placas Personalizadas', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>'],
      ['acessorios', 'Acessórios', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4"/><path d="M14.5 5.5l4 4"/><path d="M12 8l-5 -5l-4 4l5 5"/><path d="M7 8l-1.5 1.5"/><path d="M16 12l5 5l-4 4l-5 -5"/><path d="M16 17l-1.5 1.5"/>']]],
    ['Condomínio e moradia', [
      ['placas-para-condominios', 'Condomínios', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8"/><path d="M13 7l0 .01"/><path d="M17 7l0 .01"/><path d="M17 11l0 .01"/><path d="M17 15l0 .01"/>'],
      ['academia', 'Academia', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M2 12h1"/><path d="M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2"/><path d="M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/><path d="M9 12h6"/><path d="M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/><path d="M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2"/><path d="M22 12h-1"/>'],
      ['animais', 'Animais', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14.7 13.5c-1.1 -2 -1.441 -2.5 -2.7 -2.5c-1.259 0 -1.736 .755 -2.836 2.747c-.942 1.703 -2.846 1.845 -3.321 3.291c-.097 .265 -.145 .677 -.143 .962c0 1.176 .787 2 1.8 2c1.259 0 3 -1 4.5 -1s3.241 1 4.5 1c1.013 0 1.8 -.823 1.8 -2c0 -.285 -.049 -.697 -.146 -.962c-.475 -1.451 -2.512 -1.835 -3.454 -3.538"/><path d="M20.188 8.082a1.039 1.039 0 0 0 -.406 -.082h-.015c-.735 .012 -1.56 .75 -1.993 1.866c-.519 1.335 -.28 2.7 .538 3.052c.129 .055 .267 .082 .406 .082c.739 0 1.575 -.742 2.011 -1.866c.516 -1.335 .273 -2.7 -.54 -3.052l-.001 0"/><path d="M9.474 9c.055 0 .109 0 .163 -.011c.944 -.128 1.533 -1.346 1.32 -2.722c-.203 -1.297 -1.047 -2.267 -1.932 -2.267c-.055 0 -.109 0 -.163 .011c-.944 .128 -1.533 1.346 -1.32 2.722c.204 1.293 1.048 2.267 1.933 2.267"/><path d="M16.456 6.733c.214 -1.376 -.375 -2.594 -1.32 -2.722a1.164 1.164 0 0 0 -.162 -.011c-.885 0 -1.728 .97 -1.93 2.267c-.214 1.376 .375 2.594 1.32 2.722c.054 .007 .108 .011 .162 .011c.885 0 1.73 -.974 1.93 -2.267"/><path d="M5.69 12.918c.816 -.352 1.054 -1.719 .536 -3.052c-.436 -1.124 -1.271 -1.866 -2.009 -1.866c-.14 0 -.277 .027 -.407 .082c-.816 .352 -1.054 1.719 -.536 3.052c.436 1.124 1.271 1.866 2.009 1.866c.14 0 .277 -.027 .407 -.082"/>'],
      ['airbnb', 'Airbnb', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 12l-9 -9l-9 9h2v7a2 2 0 0 0 2 2h6"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2c.39 0 .754 .112 1.061 .304"/><path d="M19 21.5l2.518 -2.58a1.74 1.74 0 0 0 0 -2.413a1.627 1.627 0 0 0 -2.346 0l-.168 .172l-.168 -.172a1.627 1.627 0 0 0 -2.346 0a1.74 1.74 0 0 0 0 2.412l2.51 2.59l0 -.009"/>']]],
    ['Veículos e ruas', [
      ['estacionamento', 'Estacionamento', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14"/><path d="M10 16v-8h2.667c.736 0 1.333 .895 1.333 2s-.597 2 -1.333 2h-2.667"/>'],
      ['transito', 'Trânsito', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20l16 0"/><path d="M9.4 10l5.2 0"/><path d="M7.8 15l8.4 0"/><path d="M6 20l5 -15h2l5 15"/>'],
      ['cracha-veicular', 'Crachá Veicular', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 12h3v4h-3l0 -4"/><path d="M10 6h-6a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h16a1 1 0 0 0 1 -1v-12a1 1 0 0 0 -1 -1h-6"/><path d="M10 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -3"/><path d="M14 16h2"/><path d="M14 12h4"/>'],
      ['placas-de-rua', 'Placas de Rua', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13.446 2.6l7.955 7.954a2.045 2.045 0 0 1 0 2.892l-7.955 7.955a2.045 2.045 0 0 1 -2.892 0l-7.955 -7.955a2.045 2.045 0 0 1 0 -2.892l7.955 -7.955a2.045 2.045 0 0 1 2.892 0"/><path d="M9 14v-2c0 -.59 .414 -1 1 -1h5"/><path d="M13 9l2 2l-2 2"/>']]],
    ['Limpeza e higiene', [
      ['lixo', 'Lixo', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>'],
      ['banheiro', 'Banheiro', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 10a3 7 0 1 0 6 0a3 7 0 1 0 -6 0"/><path d="M21 10c0 -3.866 -1.343 -7 -3 -7"/><path d="M6 3h12"/><path d="M21 10v10l-3 -1l-3 2l-3 -3l-3 2v-10"/><path d="M6 10h.01"/>'],
      ['higiene', 'Higiene', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3.486 8.965c.168 .02 .34 .033 .514 .035c.79 .009 1.539 -.178 2 -.5c.426 -.296 .777 -.5 1.5 -.5h1"/><path d="M16 8l.615 .034c.552 .067 1.046 .23 1.385 .466c.461 .322 1.21 .509 2 .5c.17 0 .339 -.014 .503 -.034"/><path d="M14 10.5l.586 .578a1.516 1.516 0 0 0 2 0c.476 -.433 .55 -1.112 .176 -1.622l-1.762 -2.456c-.37 -.506 -1.331 -1 -2 -1h-3.117a1 1 0 0 0 -.992 .876l-.499 3.986a3.857 3.857 0 0 0 2.608 4.138a2.28 2.28 0 0 0 3 -2.162v-2.338"/><path d="M3 6l1.721 10.329a2 2 0 0 0 1.973 1.671h10.612a2 2 0 0 0 1.973 -1.671l1.721 -10.329"/>'],
      ['meio-ambiente', 'Meio Ambiente', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 21c.5 -4.5 2.5 -8 7 -10"/><path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0"/>']]],
    ['Segurança e acesso', [
      ['seguranca-e-monitoramento', 'Segurança e Monitoramento', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 4a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1l0 -2"/><path d="M8 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M19 7v7a7 7 0 0 1 -14 0v-7"/><path d="M12 14l.01 0"/>'],
      ['acesso', 'Acesso', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 12v.01"/><path d="M3 21h18"/><path d="M5 21v-16a2 2 0 0 1 2 -2h6m4 10.5v7.5"/><path d="M21 7h-7m3 -3l-3 3l3 3"/>'],
      ['eletricidade', 'Eletricidade', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/>'],
      ['obras', 'Obras', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 8a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v7a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -7"/><path d="M7 16v4"/><path d="M7.5 16l9 -9"/><path d="M13.5 16l6.5 -6.5"/><path d="M4 13.5l6.5 -6.5"/><path d="M17 16v4"/><path d="M5 20h4"/><path d="M15 20h4"/><path d="M17 7v-2"/><path d="M7 7v-2"/>']]],
    ['Empresa e comércio', [
      ['placas-para-comercio', 'Comércio', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 21l18 0"/><path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4"/><path d="M5 21l0 -10.15"/><path d="M19 21l0 -10.15"/><path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4"/>'],
      ['industria', 'Indústria', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 21h18"/><path d="M5 21v-12l5 4v-4l5 4h4"/><path d="M19 21v-8l-1.436 -9.574a.5 .5 0 0 0 -.495 -.426h-1.145a.5 .5 0 0 0 -.494 .418l-1.43 8.582"/><path d="M9 17h1"/><path d="M14 17h1"/>'],
      ['setores', 'Setores', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 17a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2"/><path d="M15 17a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2"/><path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2"/><path d="M6 15v-1a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v1"/><path d="M12 9l0 3"/>']]],
    ['Avisos e leis', [
      ['avisos-diversos', 'Avisos Diversos', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 8a3 3 0 0 1 0 6"/><path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5"/><path d="M12 8l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8"/>'],
      ['leis', 'Leis', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 20l10 0"/><path d="M6 6l6 -1l6 1"/><path d="M12 3l0 17"/><path d="M9 12l-3 -6l-3 6a3 3 0 0 0 6 0"/><path d="M21 12l-3 -6l-3 6a3 3 0 0 0 6 0"/>'],
      ['preferencial', 'Preferencial', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M11 7l0 8l4 0l4 5"/><path d="M11 11l5 0"/><path d="M7 11.5a5 5 0 1 0 6 7.5"/>'],
      ['propriedade', 'Propriedade', '<path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v4h16v-4l-16 0"/><path d="M6 16v4h4v-4m0 -4v-6l-2 -2l-2 2v6"/><path d="M14 16v4h4v-4m0 -4v-6l-2 -2l-2 2v6"/>']]]];
  var AREAS = [
    ['garagem', 'Garagem', '<path d="M5 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M15 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M5 20h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5"/><path d="M3 6l9 -4l9 4"/>'],
    ['piscinas', 'Piscinas', '<path d="M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1"/><path d="M2 16a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1"/><path d="M15 12v-7.5a1.5 1.5 0 0 1 3 0"/><path d="M9 12v-7.5a1.5 1.5 0 0 0 -3 0"/><path d="M15 5l-6 0"/><path d="M9 10l6 0"/>'],
    ['elevadores', 'Elevadores', '<path d="M5 5a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -14"/><path d="M10 10l2 -2l2 2"/><path d="M10 14l2 2l2 -2"/>'],
    ['areas-comuns', 'Áreas Comuns', '<path d="M5 11a2 2 0 0 1 2 2v2h10v-2a2 2 0 1 1 4 0v4a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2"/><path d="M5 11v-5a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v5"/><path d="M6 19v2"/><path d="M18 19v2"/>'],
    ['playground-e-criancas', 'Playground e Crianças', '<path d="M3.5 17.5c5.667 4.667 11.333 4.667 17 0"/><path d="M19 18.5l-2 -8.5l1 -2l2 1l1.5 -1.5l-2.5 -4.5c-5.052 .218 -5.99 3.133 -7 6h-6a3 3 0 0 0 -3 3"/><path d="M5 18.5l2 -9.5"/><path d="M8 20l2 -5h4l2 5"/>'],
    ['churrasqueira', 'Churrasqueira', '<path d="M19 8h-14a6 6 0 0 0 6 6h2a6 6 0 0 0 6 -5.775l0 -.225"/><path d="M17 20a2 2 0 1 1 0 -4a2 2 0 0 1 0 4"/><path d="M15 14l1 2"/><path d="M9 14l-3 6"/><path d="M15 18h-8"/><path d="M15 5v-1"/><path d="M12 5v-1"/><path d="M9 5v-1"/>'],
    ['silencio-e-horarios', 'Silêncio e Horários', '<path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/><path d="M16 10l4 4m0 -4l-4 4"/>'],
    ['portoes-e-interfone', 'Portões e Interfone', '<path d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"/><path d="M9 17v1a3 3 0 0 0 6 0v-1"/><path d="M21 6.727a11.05 11.05 0 0 0 -2.794 -3.727"/><path d="M3 6.727a11.05 11.05 0 0 1 2.792 -3.727"/>'],
    ['moradores-e-visitantes', 'Moradores e Visitantes', '<path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/>'],
    ['academias', 'Academias', '<path d="M2 12h1"/><path d="M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2"/><path d="M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/><path d="M9 12h6"/><path d="M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/><path d="M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2"/><path d="M22 12h-1"/>'],
    ['escadarias', 'Escadarias', '<path d="M22 5h-5v5h-5v5h-5v5h-5"/>'],
    ['brinquedoteca', 'Brinquedoteca', '<path d="M9.5 11l.01 0"/><path d="M14.5 11l.01 0"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/><path d="M7 5h1v-2h8v2h1a3 3 0 0 1 3 3v9a3 3 0 0 1 -3 3v1h-10v-1a3 3 0 0 1 -3 -3v-9a3 3 0 0 1 3 -3"/>'],
    ['clausura', 'Clausura', '<path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/>'],
    ['conservacao', 'Conservação', '<path d="M3 21v-4a4 4 0 1 1 4 4h-4"/><path d="M21 3a16 16 0 0 0 -12.8 10.2"/><path d="M21 3a16 16 0 0 1 -10.2 12.8"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4"/>'],
    ['animais-no-condominio', 'Animais no Condomínio', '<path d="M11 5h2"/><path d="M19 12c-.667 5.333 -2.333 8 -5 8h-4c-2.667 0 -4.333 -2.667 -5 -8"/><path d="M11 16c0 .667 .333 1 1 1s1 -.333 1 -1h-2"/><path d="M12 18v2"/><path d="M10 11v.01"/><path d="M14 11v.01"/><path d="M5 4l6 .97l-6.238 6.688a1.021 1.021 0 0 1 -1.41 .111a.953 .953 0 0 1 -.327 -.954l1.975 -6.815"/><path d="M19 4l-6 .97l6.238 6.688c.358 .408 .989 .458 1.41 .111a.953 .953 0 0 0 .327 -.954l-1.975 -6.815"/>']];
  var PADRAO = '<path d="M4 4h16v10h-16z"/><path d="M12 14v7"/>';
  var CSS = '.szct{padding-top:4px;padding-bottom:36px;color:#1a1a1a}.szct *{box-sizing:border-box}' +
    '.szct h2{margin:24px 0 12px;font-size:18px;font-weight:700;line-height:1.3;color:#1a1a1a}.szct h3{margin:16px 0 10px;font-size:14px;font-weight:700;color:#1a1a1a}' +
    '.szct-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.szct-c{display:flex;align-items:center;gap:8px;min-width:0;min-height:68px;padding:8px;border-radius:8px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.12);color:#1a1a1a!important;font-size:13.5px;font-weight:600;line-height:1.25;text-decoration:none!important}' +
    '.szct-c i{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:8px;background:#ffc61a}' +
    '.szct-c svg{width:24px;height:24px;fill:none;stroke:#1a1a1a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.szct-c span{min-width:0}' +
    '.szct-a{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}.szct-a a{display:flex;align-items:center;gap:8px;min-width:0;min-height:52px;padding:6px 8px;border-radius:8px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.12);color:#1a1a1a!important;font-size:13px;font-weight:500;line-height:1.2;text-decoration:none!important}' +
    '.szct-a i{flex:none;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;background:#ffc61a}.szct-a svg{width:20px;height:20px;fill:none;stroke:#1a1a1a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.szct-a span{min-width:0}' +
    '.szct a:focus-visible{outline:3px solid #1a1a1a;outline-offset:2px}' +
    '@media(max-width:340px){.szct-a a{gap:6px;padding:6px;font-size:12px}.szct-a i{width:28px;height:28px}}@media(max-width:385px){.szct-c{flex-direction:column;align-items:flex-start;padding:10px}}' +
    '@media(min-width:768px){.szct{padding-bottom:56px}.szct-g{grid-template-columns:repeat(4,1fr);gap:16px}.szct-c{gap:12px;padding:12px;font-size:15px}.szct-a{grid-template-columns:repeat(5,1fr);gap:12px}.szct-a a{padding:8px 10px;gap:10px;font-size:14px}.szct-c:hover,.szct-a a:hover{box-shadow:0 0 0 2px #ffc61a}}';
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function el(t, c, s) { var e = d.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; }
  function lista(u) { return u ? [].slice.call(u.children) : []; }
  function chave(h) { try { return new URL(h, location.href).pathname.replace(/^\/|\/$/g, ''); } catch (e) { return ''; } }

  function menu() {
    var itens = [], por = {}, ordem = [];
    lista(d.querySelector('.js-nav-desktop-list')).forEach(function (li) {
      if (!li.classList.contains('nav-main-item')) return;
      var a = li.querySelector('a'); if (!a) return;
      if (/^\+?\s*Categorias$/.test(txt(a))) itens = itens.concat(lista(li.querySelector('.list-subitems'))); else itens.push(li);
    });
    itens.forEach(function (li) {
      var a = li.querySelector('a'), h = a && a.getAttribute('href'), k = h && chave(h);
      if (!k || k === 'categorias' || por[k]) return; ordem.push(k);
      por[k] = { n: txt(a), h: h, subs: lista(li.querySelector('.list-subitems')).map(function (x) { var b = x.querySelector('a'); return b && b.getAttribute('href') ? [txt(b), b.getAttribute('href')] : null; }).filter(Boolean) };
    });
    return { por: por, ordem: ordem };
  }
  function botao(cl, nome, h, ico) {
    var a = el('a', cl), i = el('i'); a.href = h; i.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ico + '</svg>';
    a.appendChild(i); a.appendChild(el('span', '', nome)); return a;
  }
  function secao(cx, titulo, cards) {
    if (!cards.length) return;
    cx.appendChild(el('h2', '', titulo)); var g = el('div', 'szct-g');
    cards.forEach(function (c) { g.appendChild(botao('szct-c', c[0].n, c[0].h, c[1])); });
    cx.appendChild(g);
  }
  function areas(cx, subs) {
    var tem = {}, base = '/placas-para-condominios/';
    var todas = AREAS.map(function (a) { tem[a[0]] = 1; return [a[1], base + a[0] + '/', a[2]]; });
    subs.forEach(function (x) { if (!tem[chave(x[1]).split('/').pop()]) todas.push(x); }); /* área nova no menu entra no fim */
    cx.appendChild(el('h3', '', 'Por área do condomínio')); var g = el('div', 'szct-a');
    todas.forEach(function (x) { g.appendChild(botao('', x[0], x[1], x[2] || PADRAO)); });
    cx.appendChild(g);
  }
  function run() {
    var m = menu(), f = d.querySelector('footer'); if (!f || d.querySelector('.szct')) return;
    var s = el('style'); s.setAttribute('data-sz', 'pagina-categorias'); s.textContent = CSS; d.head.appendChild(s);
    var cx = el('div', 'container szct'), usados = {};
    TEMAS.forEach(function (t) {
      secao(cx, t[0], t[1].map(function (c) { usados[c[0]] = 1; return [{ n: c[1], h: '/' + c[0] + '/' }, c[2]]; }));
      if (t[1][0][0] === 'placas-para-condominios') areas(cx, (m.por['placas-para-condominios'] || { subs: [] }).subs);
    });
    secao(cx, 'Outras', m.ordem.filter(function (k) { return !usados[k]; }).map(function (k) { return [m.por[k], PADRAO]; }));
    /* o conteúdo provisório da página ("1") dá lugar aos cards; um texto de verdade continua, com os cards embaixo */
    var h1 = d.querySelector('h1'), p = [].slice.call(d.querySelectorAll('p')).filter(function (e) { return txt(e) === '1' && !f.contains(e) && !e.closest('header'); })[0];
    if (p) { while (p.parentElement !== d.body && txt(p.parentElement) === '1' && !p.parentElement.contains(f)) p = p.parentElement; p.parentNode.insertBefore(cx, p); p.style.display = 'none'; }
    else f.parentNode.insertBefore(cx, f);
    if (h1 && txt(h1) === 'Categorias') h1.textContent = 'Todas as categorias';
  }
  function vai() { try { run(); } catch (e) { if (window.console) console.error('[pagina-categorias]', e); } }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', vai); else vai();
})();
