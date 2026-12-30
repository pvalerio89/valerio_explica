/* Vídeo 23: o canal feito com IA parou sozinho por 18 dias (números reais da API em 14/12 e 30/12/2026).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v15', { txt: 'ESTE CANAL É UM EXPERIMENTO 🧪', tt: W(1, 0, 'experimento'), fs: 78, cor: 'a', tr: 'flash' });
CARTAS(T(1, 1), [['✍️', 'roteiro', W(1, 1, 'roteiro')], ['🎙️', 'narração', W(1, 1, 'narracao')], ['🧩', 'cenas', W(1, 1, 'cenas')], ['🖼️', 'thumbnail', W(1, 1, 'thumbnail')], ['⏰', 'publicar', W(1, 1, 'publicar')]], { titulo: 'TUDO COM IA', bg: COR.azu });
NUM(T(1, 2), 18, { suf: ' DIAS', lab: 'e o canal parou', cor: 'r' });
F(T(1, 3), 'v09', { txt: 'NENHUM VÍDEO LONGO', tt: W(1, 3, 'longo'), fs: 100, cor: 'r' });
F(T(1, 4), 'v38', { txt: 'NENHUM AVISO', tt: W(1, 4, 'aviso'), fs: 120 });
F(T(1, 5), 'v32', { txt: 'A MÁQUINA TRAVOU', tt: W(1, 5, 'travada'), fs: 100, cor: 'r', kb: 'in' });
F(T(1, 5) + 3.2, 'v36', { txt: 'ESPERANDO O QUÊ?', tt: W(1, 5, 'consegue'), fs: 100 });
F(T(1, 6), 'v34', { txt: 'UM CLIQUE 👆', tt: W(1, 6, 'clique'), fs: 150, cor: 'a', tr: 'flash' });
CARTAS(T(1, 7), [['🔒', 'o que travou', W(1, 7, 'travou')], ['📊', 'os números', W(1, 7, 'numeros')], ['💡', 'o que ensina', W(1, 7, 'ensina')]], { bg: COR.roxo });
F(T(1, 7) + 5.5, 'v10', { txt: 'DÁ PRA AUTOMATIZAR TUDO?', tt: W(1, 7, 'automatizar'), fs: 78, cor: 'a' });
F(T(1, 8), 'v39', { txt: 'A RESPOSTA SURPREENDEU', tt: W(1, 8, 'surpreendeu'), fs: 88, cor: 'v' });

/* ===== BLOCO 2: como funciona ===== */
CANTO(T(2, 0), 'como funciona');
F(T(2, 0), 'v28', { txt: 'POR TRÁS DO CANAL', tt: W(2, 0, 'funciona'), fs: 100, tr: 'flash' });
F(T(2, 1), 'v14', { txt: 'IA 1: ROTEIRO ✍️', tt: W(2, 1, 'roteiro'), fs: 100, cor: 'a' });
F(T(2, 2), 'v10', { txt: 'IA 2: NARRAÇÃO 🎙️', tt: W(2, 2, 'narra'), fs: 100, cor: 'a' });
F(T(2, 2) + 2, 'fone', { txt: 'ESSA VOZ AQUI', tt: W(2, 2, 'ouvindo'), fs: 120 });
TEXTO(T(2, 3), [['CENTENAS', W(2, 3, 'centenas'), 'a'], ['DE', W(2, 3, 'de')], ['CENAS', W(2, 3, 'cenas'), 'v']], { bg: COR.esc, fs: 160 });
F(T(2, 3) + 2.5, 'v00', { txt: 'SINCRONIZA E RENDERIZA', tt: W(2, 3, 'renderiza'), fs: 88 });
F(T(2, 4), 'v32', { txt: 'UM ROBÔ ENVIA PRO YOUTUBE 🤖', tt: W(2, 4, 'robo'), fs: 78, cor: 'a' });
CARTAS(T(2, 4) + 3, [['🏷️', 'título', W(2, 4, 'titulo')], ['📝', 'descrição', W(2, 4, 'descricao')], ['🖼️', 'thumbnail', W(2, 4, 'thumbnail')], ['📅', 'agenda', W(2, 4, 'agenda')]], { bg: COR.ver });
CARTAS(T(2, 5), [['📅', 'terça', W(2, 5, 'terca')], ['📅', 'quinta', W(2, 5, 'quinta')], ['📅', 'sábado', W(2, 5, 'sabado')]], { titulo: '3 LONGOS POR SEMANA', bg: COR.azu });
F(T(2, 6), 'v36', { txt: 'NÃO PRECISA DE NINGUÉM?', tt: W(2, 6, 'ninguem'), fs: 88 });
F(T(2, 7), 'cofre', { txt: 'PRECISA DE AUTORIZAÇÃO 🔑', tt: W(2, 7, 'autorizacao'), fs: 78, cor: 'a', kb: 'in' });
F(T(2, 8), 'v00', { txt: '"VOCÊ PERMITE?" 🔐', tt: W(2, 8, 'permite'), fs: 100, cor: 'a' });
F(T(2, 9), 'v34', { txt: 'QUEM CLICA É O DONO', tt: W(2, 9, 'dono'), fs: 100, cor: 'a' });
F(T(2, 10), 'v37', { txt: 'UMA PESSOA', tt: W(2, 10, 'pessoa'), fs: 140 });
VS(T(2, 11), ['🤖', 'A IA NÃO PODE'], ['🙋', 'SÓ O DONO'], W(2, 11, 'ia'));
F(T(2, 12), 'v28', { txt: 'AÍ COMEÇA A HISTÓRIA', tt: W(2, 12, 'historia'), fs: 88, cor: 'a' });

/* ===== BLOCO 3: o detalhe ===== */
CANTO(T(3, 0), 'o detalhe');
F(T(3, 0), 'v00', { txt: 'APLICATIVO NO GOOGLE', tt: W(3, 0, 'google'), fs: 88, tr: 'flash' });
F(T(3, 0) + 3, 'v14', { txt: 'MODO TESTE 🧪', tt: W(3, 0, 'teste'), fs: 120, cor: 'a' });
F(T(3, 1), 'v39', { txt: 'FUNCIONA TUDO ✅', tt: W(3, 1, 'tudo'), fs: 120, cor: 'v' });
CARTAS(T(3, 2), [['📤', 'envia', W(3, 2, 'envia')], ['📅', 'agenda', W(3, 2, 'agenda')], ['🖼️', 'thumb', W(3, 2, 'thumbnail')]], { bg: COR.ver });
F(T(3, 3), 'v14', { txt: 'UM DETALHE ESCONDIDO', tt: W(3, 3, 'escondido'), fs: 88 });
NUM(T(3, 3) + 2.4, 7, { suf: ' DIAS', lab: 'e a autorização vence', cor: 'r' });
F(T(3, 4), 'v05', { txt: 'O ROBÔ PERDE O ACESSO 🔒', tt: W(3, 4, 'acesso'), fs: 88, cor: 'r', kb: 'in' });
F(T(3, 5), 'v34', { txt: 'ALGUÉM PRECISA CLICAR DE NOVO', tt: W(3, 5, 'permitir'), fs: 78 });
F(T(3, 6), 'v15', { txt: 'POR SEMANAS, FUNCIONOU', tt: W(3, 6, 'funcionou'), fs: 88, cor: 'v' });
CARTAS(T(3, 7), [['📩', 'o aviso ia', W(3, 7, 'aviso')], ['👆', 'o clique vinha', W(3, 7, 'clique')], ['🔁', 'o canal rodava', W(3, 7, 'rodando')]], { bg: COR.azu });
NUM(T(3, 8), 15, { pre: '', suf: '/12', lab: 'a autorização venceu', cor: 'r' });
F(T(3, 8) + 3.5, 'v38', { txt: 'NO DIA DO ÚLTIMO VÍDEO', tt: W(3, 8, 'ultimo'), fs: 88 });
F(T(3, 9), 'v08', { txt: 'FIM DE ANO 🎆', tt: W(3, 9, 'ano'), fs: 120, cor: 'a' });
F(T(3, 10), 'whatsapp', { txt: 'O LINK FICOU ESPERANDO', tt: W(3, 10, 'esperando'), fs: 88 });
CARTAS(T(3, 11), [['✍️', 'escrever', W(3, 11, 'escrever')], ['🎙️', 'narrar', W(3, 11, 'narrar')], ['🎬', 'editar', W(3, 11, 'editar')], ['📤', 'publicar', W(3, 11, 'publicar')]], { titulo: 'O ROBÔ SABIA', bg: COR.roxo });
F(T(3, 11) + 4.2, 'v23', { txt: 'MENOS A ÚNICA QUE FALTAVA', tt: W(3, 11, 'faltava'), fs: 78, cor: 'r' });
F(T(3, 12), 'v16', { txt: 'SÓ OS SHORTS AGENDADOS', tt: W(3, 12, 'agendados'), fs: 88 });
NUM(T(3, 12) + 3, 21, { pre: 'ATÉ ', suf: '/12', lab: 'o último Short', dc: 0.3 });
F(T(3, 13), 'v09', { txt: 'SILÊNCIO TOTAL 🤫', tt: W(3, 13, 'silencio'), fs: 100, kb: 'in' });
NUM(T(3, 14), 18, { suf: ' DIAS', lab: 'sem vídeo longo novo', cor: 'r' });

/* ===== BLOCO 4: o medo ===== */
CANTO(T(4, 0), 'o medo');
F(T(4, 0), 'v36', { txt: 'E PARAR DE POSTAR?', tt: W(4, 0, 'parar'), fs: 100, tr: 'flash' });
F(T(4, 1), 'v32', { txt: '"O ALGORITMO ESQUECE"', tt: W(4, 1, 'esquece'), fs: 88 });
F(T(4, 2), 'v38', { txt: '"O CANAL MORRE"', tt: W(4, 2, 'morre'), fs: 120, cor: 'r' });
F(T(4, 3), 'v05', { txt: '"VOCÊ PERDE TUDO"', tt: W(4, 3, 'perde'), fs: 100, cor: 'r' });
F(T(4, 4), 'v09', { txt: 'JÁ TEVE UMA PAUSA', tt: W(4, 4, 'pausa'), fs: 100 });
NUM(T(4, 5), 8, { suf: ' DIAS', lab: 'parado em novembro', dc: 0.3 });
F(T(4, 6), 'v39', { txt: 'E A VOLTA FOI BOA', tt: W(4, 6, 'boa'), fs: 100, cor: 'v' });
VS(T(4, 7), ['😴', '8 DIAS'], ['😱', '18 DIAS'], W(4, 8, 'dobro'));
F(T(4, 9), 'v13', { txt: 'E NO FIM DE ANO ✈️', tt: W(4, 9, 'viajando'), fs: 100, cor: 'a' });
F(T(4, 9) + 3.5, 'v01', { txt: 'TODO MUNDO VENDO OUTRA COISA', tt: W(4, 9, 'coisas'), fs: 78 });
F(T(4, 10), 'v14', { txt: 'UM TESTE DE VERDADE', tt: W(4, 10, 'verdade'), fs: 100, cor: 'a' });
TEXTO(T(4, 11), [['MENOS', W(4, 11, 'menos')], ['DE 50', W(4, 11, 'cinquenta'), 'a'], ['INSCRITOS', W(4, 11, 'inscritos')]], { bg: COR.esc, fs: 150 });
F(T(4, 11) + 3, 'v36', { txt: 'QUASE 3 SEMANAS FORA', tt: W(4, 11, 'semanas'), fs: 88 });
F(T(4, 12), 'v15', { txt: 'VAMOS AOS NÚMEROS 📊', tt: W(4, 12, 'numeros'), fs: 100, cor: 'v' });

/* ===== BLOCO 5: os números ===== */
CANTO(T(5, 0), 'os números');
F(T(5, 0), 'v15', { txt: 'DIRETO DA API DO YOUTUBE', tt: W(5, 0, 'api'), fs: 78, tr: 'flash' });
VS(T(5, 0) + 4.5, ['📸', '14/12'], ['📸', '30/12'], W(5, 0, 'trinta'));
NUM(T(5, 1), 16, { suf: ' DIAS', lab: 'entre uma foto e outra', dc: 0.3 });
CARTAS(T(5, 2), [['👥', '37 inscritos', W(5, 2, 'inscritos')], ['👀', '4.588 views', W(5, 2, 'visualizacoes')]], { titulo: '14/12', bg: COR.cre });
CARTAS(T(5, 3), [['👥', '41 inscritos', W(5, 3, 'inscritos')], ['👀', '5.032 views', W(5, 3, 'visualizacoes')]], { titulo: '30/12', bg: COR.ver });
NUM(T(5, 4), 4, { pre: '+', suf: ' INSCRITOS', lab: 'quase parado', cor: 'v' });
NUM(T(5, 4) + 3, 444, { pre: '+', suf: ' VIEWS', lab: 'em 16 dias', cor: 'v', dc: 0.4 });
F(T(5, 5), 'v24', { txt: 'NÃO É MUITO', tt: W(5, 5, 'muito'), fs: 130 });
F(T(5, 6), 'v12', { txt: 'ANTES: QUASE 1 POR DIA', tt: W(5, 6, 'dia'), fs: 88 });
F(T(5, 7), 'v23', { txt: 'NA PARADA: 1 A CADA 4 DIAS', tt: W(5, 7, 'quatro'), fs: 78, cor: 'r' });
F(T(5, 8), 'v38', { txt: 'O RITMO CAIU', tt: W(5, 8, 'caiu'), fs: 120, cor: 'r' });
F(T(5, 9), 'v37', { txt: 'MAS NÃO PAROU', tt: W(5, 9, 'parou'), fs: 120, cor: 'v' });
F(T(5, 10), 'v08', { txt: 'VIEWS TODO DIA 📈', tt: W(5, 10, 'dias'), fs: 100, cor: 'v' });
F(T(5, 11), 'v36', { txt: 'DE ONDE VIERAM?', tt: W(5, 11, 'vieram'), fs: 120 });
F(T(5, 12), 'v14', { txt: 'AQUI FICA INTERESSANTE', tt: W(5, 12, 'interessante'), fs: 88, cor: 'a' });
NUM(T(5, 13), 239, { suf: ' VIEWS', lab: 'dos 5 vídeos do começo da parada', dc: 0.4 });
CARTAS(T(5, 13) + 4.5, [['🎬', '1 longo', W(5, 13, 'longo')], ['📱', '4 Shorts', W(5, 13, 'agendados')]], { bg: COR.azu });
NUM(T(5, 14), 205, { suf: ' VIEWS', lab: 'de vídeos antigos', cor: 'a', dc: 0.4 });
F(T(5, 15), 'v12', { txt: 'NINGUÉM TOCOU NELES', tt: W(5, 15, 'tocou'), fs: 100 });

/* ===== BLOCO 6: os antigos ===== */
CANTO(T(6, 0), 'vídeos antigos');
F(T(6, 0), 'v03', { txt: 'OS VÍDEOS ANTIGOS 🔍', tt: W(6, 0, 'antigos'), fs: 100, tr: 'flash' });
NUM(T(6, 1), 52, { suf: ' VÍDEOS', lab: 'antes da parada', dc: 0.3 });
NUM(T(6, 2), 205, { pre: '+', suf: ' VIEWS', lab: 'juntos, em 16 dias', dc: 0.4 });
F(T(6, 3), 'v02', { txt: 'NÃO É POR IGUAL ⚖️', tt: W(6, 3, 'igual'), fs: 100 });
NUM(T(6, 4), 80, { pre: '+', suf: ' VIEWS', lab: 'um único vídeo', cor: 'a' });
NUM(T(6, 5), 40, { pre: 'QUASE ', suf: '%', lab: 'de tudo', cor: 'a', dc: 0.3 });
F(T(6, 6), 'v35', { txt: '15 NICHOS CHATOS 💰', tt: W(6, 6, 'nichos'), fs: 100, cor: 'a' });
NUM(T(6, 7), 949, { suf: ' VIEWS', lab: 'o maior vídeo do canal', cor: 'v', dc: 0.4 });
F(T(6, 8), 'v14', { txt: 'REPARA NO TEMA', tt: W(6, 8, 'tema'), fs: 120 });
F(T(6, 9), 'v25', { txt: 'DINHEIRO 💸', tt: W(6, 9, 'dinheiro'), fs: 150, cor: 'a', tr: 'flash' });
F(T(6, 10), 'v30', { txt: 'UMA PERGUNTA QUE NÃO PARA', tt: W(6, 10, 'pergunta'), fs: 78 });
F(T(6, 11), 'v08', { txt: 'CONTINUA APARECENDO', tt: W(6, 11, 'aparecendo'), fs: 100, cor: 'v' });
CARTAS(T(6, 12), [['🥇', 'nichos chatos +80', W(6, 12, 'lugar')], ['🥈', 'truques de roteiro +33', W(6, 12, 'tres')], ['🥉', 'comentários +20', W(6, 13, 'vinte')]], { titulo: 'QUEM MAIS GANHOU', bg: COR.cre });
F(T(6, 14), 'v16', { txt: 'E OS SHORTS ANTIGOS?', tt: W(6, 14, 'shorts'), fs: 88 });
F(T(6, 15), 'v38', { txt: 'QUASE NADA', tt: W(6, 15, 'nada'), fs: 140, cor: 'r' });
NUM(T(6, 16), 19, { pre: '+', suf: ' VIEWS', lab: 'todos os Shorts antigos juntos', cor: 'r' });
F(T(6, 17), 'v16', { txt: 'O SHORT CAMPEÃO (877)', tt: W(6, 17, 'campeao'), fs: 88 });
NUM(T(6, 17) + 4, 4, { pre: '+', suf: ' VIEWS', lab: 'em 16 dias', cor: 'r' });
VS(T(6, 18), ['📱', 'SHORT'], ['🎬', 'LONGO'], W(6, 18, 'formatos'));
F(T(6, 19), 'v07', { txt: 'EXPLODE E PARA 💥', tt: W(6, 19, 'para'), fs: 100, cor: 'r' });
F(T(6, 20), 'v08', { txt: 'O LONGO CONTINUA SENDO ACHADO', tt: W(6, 20, 'achado'), fs: 78, cor: 'v', kb: 'in' });
F(T(6, 21), 'v09', { txt: 'COM O CANAL PARADO', tt: W(6, 21, 'parado'), fs: 100 });
F(T(6, 22), 'v29', { txt: 'MESMO NO NATAL 🎄', tt: W(6, 22, 'natal'), fs: 100, cor: 'v' });

/* ===== BLOCO 7: o último vídeo ===== */
CANTO(T(7, 0), 'o último vídeo');
F(T(7, 0), 'v14', { txt: 'MAIS UM NÚMERO', tt: W(7, 0, 'numero'), fs: 120, tr: 'flash' });
F(T(7, 1), 'relogio', { txt: 'O TESTE DAS 36 HORAS', tt: W(7, 1, 'horas'), fs: 88, cor: 'a' });
F(T(7, 2), 'v12', { txt: '1 VÍDEO A CADA 1 DIA E MEIO', tt: W(7, 2, 'meio'), fs: 78 });
NUM(T(7, 3), 148, { suf: ' VIEWS', lab: 'o último antes da parada', cor: 'v', dc: 0.4 });
F(T(7, 4), 'v37', { txt: 'SOZINHO 💪', tt: W(7, 4, 'sozinho'), fs: 140 });
NUM(T(7, 5), 28, { suf: ' VIEWS', lab: 'o vídeo anterior', cor: 'r' });
CARTAS(T(7, 6), [['🥇', 'quantas vezes postar: 156', W(7, 6, 'postar')], ['🥈', '36 horas: 148', W(7, 6, 'cinquenta')]], { titulo: 'DEZEMBRO', bg: COR.ver });
F(T(7, 7), 'v36', { txt: 'POR QUÊ?', tt: W(7, 7, 'que'), fs: 150 });
F(T(7, 8), 'v30', { txt: 'HIPÓTESE: O TÍTULO', tt: W(7, 8, 'titulo'), fs: 100, cor: 'a' });
VS(T(7, 9), ['📋', 'UMA DICA'], ['❓', 'UMA PERGUNTA'], W(7, 9, 'pergunta'));
F(T(7, 10), 'v15', { txt: 'COM NÚMEROS REAIS', tt: W(7, 10, 'reais'), fs: 100, cor: 'v' });
F(T(7, 11), 'v27', { txt: 'A PARADA MOSTROU 3 COISAS', tt: W(7, 11, 'coisas'), fs: 78, cor: 'a' });
TEXTO(T(7, 12), [['1.', W(7, 12, 'primeiro'), 'a'], ['O CANAL', W(7, 12, 'canal')], ['NÃO MORREU', W(7, 12, 'morreu'), 'v']], { bg: COR.esc, fs: 150 });
F(T(7, 13), 'v39', { txt: 'INSCRITOS CHEGANDO', tt: W(7, 13, 'chegando'), fs: 100, cor: 'v' });
TEXTO(T(7, 14), [['2.', W(7, 14, 'segundo'), 'a'], ['OS LONGOS', W(7, 14, 'longos')], ['SEGURARAM', W(7, 14, 'segurou'), 'v']], { bg: COR.esc, fs: 150 });
TEXTO(T(7, 15), [['3.', W(7, 15, 'terceiro'), 'a'], ['O TEMA', W(7, 15, 'assunto')], ['IMPORTA MAIS', W(7, 15, 'cada'), 'v']], { bg: COR.esc, fs: 150 });

/* ===== BLOCO 8: o problema ===== */
CANTO(T(8, 0), 'o problema');
F(T(8, 0), 'v38', { txt: 'NÃO FOI TUDO BEM', tt: W(8, 0, 'bem'), fs: 100, cor: 'r', tr: 'flash' });
NUM(T(8, 1), 7, { suf: ' LONGOS', lab: 'que não saíram', cor: 'r' });
F(T(8, 2), 'v35', { txt: '7 CHANCES PERDIDAS', tt: W(8, 2, 'chance'), fs: 100, cor: 'r' });
F(T(8, 3), 'v21', { txt: 'UM DETALHE TÉCNICO ⚠️', tt: W(8, 3, 'tecnico'), fs: 88 });
CARTAS(T(8, 4), [['💡', 'ideia', W(8, 4, 'ideia')], ['⏱️', 'tempo', W(8, 4, 'tempo')], ['💰', 'dinheiro', W(8, 4, 'dinheiro')]], { titulo: 'NÃO FOI FALTA DE', bg: COR.roxo });
NUM(T(8, 5), 7, { suf: ' DIAS', lab: 'uma autorização de', cor: 'r' });
F(T(8, 6), 'v39', { txt: 'EXISTE SOLUÇÃO ✅', tt: W(8, 6, 'solucao'), fs: 100, cor: 'v' });
F(T(8, 7), 'v28', { txt: 'SAIR DO MODO TESTE', tt: W(8, 7, 'publicar'), fs: 100, cor: 'a' });
F(T(8, 8), 'v15', { txt: 'PARA DE VENCER', tt: W(8, 8, 'vencer'), fs: 120, cor: 'v' });
F(T(8, 9), 'v34', { txt: 'DE NOVO: UMA PESSOA', tt: W(8, 9, 'pessoa'), fs: 100 });
F(T(8, 10), 'v00', { txt: 'ACHAR A TELA E CLICAR', tt: W(8, 10, 'publicar'), fs: 88 });
F(T(8, 11), 'v14', { txt: 'A LIÇÃO MAIS IMPORTANTE', tt: W(8, 11, 'licao'), fs: 88, cor: 'a' });
F(T(8, 12), 'v32', { txt: 'DÁ PRA AUTOMATIZAR QUASE TUDO', tt: W(8, 12, 'automatizar'), fs: 78 });
CARTAS(T(8, 13), [['✍️', 'roteiro', W(8, 13, 'roteiro')], ['🎙️', 'voz', W(8, 13, 'voz')], ['🎬', 'edição', W(8, 13, 'edicao')], ['📅', 'agenda', W(8, 13, 'agendamento')]], { bg: COR.azu });
F(T(8, 14), 'v34', { txt: 'SEMPRE SOBRA UM PEDACINHO', tt: W(8, 14, 'pedacinho'), fs: 78, cor: 'a' });
CARTAS(T(8, 15), [['🔑', 'senha', W(8, 15, 'senha')], ['👆', 'clique', W(8, 15, 'clique')], ['✅', 'permissão', W(8, 15, 'permissao')]], { bg: COR.verm });
F(T(8, 16), 'v05', { txt: 'UM DIA ELE TRAVA TUDO 🔒', tt: W(8, 16, 'trava'), fs: 88, cor: 'r', kb: 'in' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
F(T(9, 0), 'v14', { txt: 'RESUMINDO', tt: W(9, 0, 'resumindo'), fs: 140, tr: 'flash' });
NUM(T(9, 1), 18, { suf: ' DIAS', lab: 'sem vídeo longo novo', cor: 'r' });
F(T(9, 1) + 4, 'cofre', { txt: 'A AUTORIZAÇÃO VENCEU', tt: W(9, 1, 'venceu'), fs: 88 });
CARTAS(T(9, 2), [['👥', '+4 inscritos', W(9, 2, 'inscritos')], ['👀', '+444 views', W(9, 2, 'visualizacoes')]], { bg: COR.ver });
F(T(9, 3), 'v35', { txt: 'UM VÍDEO SOBRE DINHEIRO 💰', tt: W(9, 3, 'dinheiro'), fs: 78, cor: 'a' });
F(T(9, 4), 'v16', { txt: 'SHORTS ANTIGOS PARARAM', tt: W(9, 4, 'pararam'), fs: 88, cor: 'r' });
F(T(9, 5), 'v08', { txt: 'LONGOS CONTINUARAM', tt: W(9, 5, 'trabalhando'), fs: 100, cor: 'v' });
F(T(9, 6), 'v32', { txt: 'O ALGORITMO NÃO ESQUECE TÃO RÁPIDO', tt: W(9, 6, 'esquece'), fs: 78, cor: 'v' });
F(T(9, 7), 'v12', { txt: 'OS VÍDEOS QUE VOCÊ JÁ FEZ', tt: W(9, 7, 'fez'), fs: 78 });
F(T(9, 8), 'v35', { txt: 'CAPRICHA NO TEMA', tt: W(9, 8, 'tema'), fs: 100, cor: 'a' });
F(T(9, 9), 'v27', { txt: 'FAZ UMA LISTA 📝', tt: W(9, 9, 'lista'), fs: 120 });
CARTAS(T(9, 10), [['🔑', 'senhas', W(9, 10, 'senhas')], ['✅', 'autorizações', W(9, 10, 'autorizacoes')], ['📅', 'prazos', W(9, 10, 'prazos')]], { bg: COR.roxo });
F(T(9, 11), 'v05', { txt: 'É ALI QUE A MÁQUINA PARA', tt: W(9, 11, 'maquina'), fs: 78, cor: 'r' });
F(T(9, 12), 'v15', { txt: 'TODOS OS NÚMEROS, SEMPRE', tt: W(9, 12, 'numeros'), fs: 78, cor: 'v' });
F(T(9, 13), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 13, 'inscreve'), fs: 140, cor: 'a', tr: 'flash' });
F(T(9, 14), 'whatsapp', { txt: 'JÁ FICOU SEM POSTAR?', tt: W(9, 14, 'postar'), fs: 88 });
F(T(9, 15), 'v36', { txt: 'ME CONTA NOS COMENTÁRIOS', tt: W(9, 15, 'canal'), fs: 78, cor: 'a' });

fechar();
