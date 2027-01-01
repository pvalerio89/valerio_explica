/* Vídeo 25: fizemos as contas: nesse ritmo, nosso canal feito com IA só monetiza em 2030 (números reais da API em 31/12/2026).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow (copiadas do vídeo 24). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v15', { txt: 'CANAL FEITO 100% COM IA 🤖', tt: W(1, 0, 'inteligencia'), fs: 78, tr: 'flash' });
F(T(1, 0) + 3.2, 'v38', { txt: 'UMA CONTA NADA BONITA', tt: W(1, 0, 'conta'), fs: 78, cor: 'r' });
CARTAS(T(1, 1), [['👥', '1.000 inscritos', W(1, 1, 'inscritos')], ['⏱️', '4.000 horas', W(1, 1, 'horas')]], { titulo: 'PRA MONETIZAR', bg: COR.ver });
NUM(T(1, 2), 42, { suf: ' INSCRITOS', lab: 'é o que a gente tem', cor: 'r', dc: 0.5 });
F(T(1, 3), 'v02', { txt: 'NÚMEROS REAIS NUMA CONTA 🧮', tt: W(1, 3, 'conta'), fs: 78 });
F(T(1, 3) + 4, 'v36', { txt: 'QUANDO MONETIZA?', tt: W(1, 3, 'monetiza'), fs: 88, cor: 'a' });
TEXTO(T(1, 4), [['2030', W(1, 4, 'trinta'), 'r']], { bg: COR.esc, fs: 260 });
F(T(1, 5), 'v38', { txt: '4 ANOS.', tt: W(1, 5, 'anos'), fs: 180, cor: 'r', tr: 'flash' });
F(T(1, 6), 'v21', { txt: 'E ISSO É O OTIMISTA', tt: W(1, 6, 'otimista'), fs: 78, cor: 'a' });
F(T(1, 7), 'relogio', { txt: 'AS HORAS ⏱️', tt: W(1, 7, 'horas'), fs: 120 });
F(T(1, 7) + 4, 'v05', { txt: 'NÃO CHEGA NUNCA', tt: W(1, 7, 'nunca'), fs: 88, cor: 'r', kb: 'in' });
F(T(1, 8), 'v09', { txt: 'NEM ASSISTINDO TUDO', tt: W(1, 8, 'assistisse'), fs: 78 });
F(T(1, 9), 'v15', { txt: 'A CONTA, PASSO A PASSO', tt: W(1, 9, 'passo'), fs: 78, cor: 'v' });
F(T(1, 10), 'v37', { txt: 'VALE PRA QUALQUER CANAL', tt: W(1, 10, 'qualquer'), fs: 78, cor: 'v' });

/* ===== BLOCO 2: onde o canal está ===== */
CANTO(T(2, 0), 'onde estamos');
F(T(2, 0), 'v00', { txt: 'A FOTO DE HOJE 📸', tt: W(2, 0, 'foto'), fs: 88, tr: 'flash' });
NUM(T(2, 1), 28, { suf: '/10', lab: 'o canal nasceu', dc: 0.3 });
NUM(T(2, 2), 64, { suf: ' DIAS', lab: 'até 31 de dezembro', dc: 0.4 });
NUM(T(2, 3), 58, { suf: ' VÍDEOS', lab: 'públicos', cor: 'v', dc: 0.4 });
CARTAS(T(2, 4), [['🎬', '23 longos', W(2, 4, 'longos')], ['📱', '35 Shorts', W(2, 4, 'shorts')]], { bg: COR.azu });
NUM(T(2, 5), 5000, { pre: '~', suf: ' VIEWS', lab: 'somando tudo', dc: 0.6 });
CARTAS(T(2, 6), [['👍', '133 curtidas', W(2, 6, 'curtidas')], ['💬', '8 comentários', W(2, 7, 'comentarios')]], { bg: COR.roxo });
NUM(T(2, 8), 42, { suf: ' INSCRITOS', lab: 'o número que importa', cor: 'a', dc: 0.5 });
F(T(2, 9), 'v32', { txt: '58 VÍDEOS EM 2 MESES', tt: W(2, 9, 'cinquenta'), fs: 78, cor: 'a' });
CARTAS(T(2, 10), [['✍️', 'escreve rápido', W(2, 10, 'escreve')], ['🎙️', 'narra rápido', W(2, 10, 'narra')], ['🎬', 'monta rápido', W(2, 10, 'monta')]], { titulo: 'A IA', bg: COR.ver });
F(T(2, 11), 'v10', { txt: 'PRODUZIR NÃO É O PROBLEMA', tt: W(2, 11, 'problema'), fs: 78, cor: 'v' });
F(T(2, 12), 'v23', { txt: 'MUITO VÍDEO ≠ INSCRITO', tt: W(2, 12, 'inscreva'), fs: 78, cor: 'r' });
F(T(2, 13), 'v14', { txt: 'COMO OS INSCRITOS CHEGARAM? 🔍', tt: W(2, 13, 'chegando'), fs: 78 });

/* ===== BLOCO 3: a conta dos inscritos ===== */
CANTO(T(3, 0), 'os inscritos');
F(T(3, 0), 'v12', { txt: 'A GENTE ANOTA TUDO 📝', tt: W(3, 0, 'anota'), fs: 78 });
F(T(3, 1), 'v15', { txt: 'A CURVA 📈', tt: W(3, 1, 'curva'), fs: 130, cor: 'v' });
NUM(T(3, 2), 35, { suf: ' INSCRITOS', lab: '10 de dezembro', dc: 0.4 });
NUM(T(3, 3), 37, { de: 35, suf: ' INSCRITOS', lab: '14 de dezembro', dc: 0.3 });
NUM(T(3, 4), 41, { de: 37, suf: ' INSCRITOS', lab: '30 de dezembro', dc: 0.3 });
NUM(T(3, 5), 42, { de: 41, suf: ' INSCRITOS', lab: '31 de dezembro', cor: 'a', dc: 0.3 });
VS(T(3, 6), ['👥', '42 INSCRITOS'], ['⏳', '64 DIAS'], W(3, 6, 'sessenta'));
F(T(3, 7), 'v29', { txt: '1 INSCRITO A CADA 1,5 DIA', tt: W(3, 7, 'inscrito'), fs: 78, cor: 'a' });
NUM(T(3, 8), 958, { suf: ' FALTAM', lab: 'pra chegar nos 1.000', cor: 'r', dc: 0.6 });
NUM(T(3, 9), 1460, { pre: '~', suf: ' DIAS', lab: 'um a cada dia e meio', cor: 'r', dc: 0.6 });
F(T(3, 10), 'v38', { txt: '4 ANOS.', tt: W(3, 10, 'anos'), fs: 180, cor: 'r', tr: 'flash' });
TEXTO(T(3, 11), [['MIL INSCRITOS', W(3, 11, 'mil')], ['FIM DE 2030', W(3, 11, 'trinta'), 'r']], { bg: COR.esc, fs: 140 });
F(T(3, 12), 'v36', { txt: 'E FICA PIOR...', tt: W(3, 12, 'pior'), fs: 88, cor: 'r' });
F(T(3, 13), 'v16', { txt: 'O RITMO CAIU 📉', tt: W(3, 13, 'caiu'), fs: 88, cor: 'r' });
NUM(T(3, 14), 7, { suf: ' INSCRITOS', lab: 'em 21 dias (10/12 a 31/12)', dc: 0.3 });
F(T(3, 15), 'v12', { txt: '1 A CADA 3 DIAS', tt: W(3, 15, 'tres'), fs: 88, cor: 'r' });
F(T(3, 16), 'v09', { txt: '16 DIAS PARADO 😴', tt: W(3, 16, 'parado'), fs: 88 });
F(T(3, 17), 'v38', { txt: 'QUASE 8 ANOS', tt: W(3, 17, 'oito'), fs: 140, cor: 'r', kb: 'in' });
VS(T(3, 18), ['⏳', '4 ANOS'], ['⏳', '8 ANOS'], W(3, 18, 'oito'));
F(T(3, 19), 'v35', { txt: 'E ESSA É A PARTE FÁCIL', tt: W(3, 19, 'facil'), fs: 78, cor: 'a' });

/* ===== BLOCO 4: a conta das horas ===== */
CANTO(T(4, 0), 'as horas');
F(T(4, 0), 'v35', { txt: 'A PARTE QUE ASSUSTOU 😱', tt: W(4, 0, 'assustou'), fs: 78, cor: 'r', tr: 'flash' });
F(T(4, 1), 'relogio', { txt: '4.000 HORAS DE QUÊ?', tt: W(4, 1, 'qualquer'), fs: 78, cor: 'a' });
CARTAS(T(4, 2), [['🎬', 'só vídeos longos', W(4, 2, 'longos')], ['🌍', 'só públicos', W(4, 2, 'publicos')], ['⏳', 'só 12 meses', W(4, 2, 'meses')]], { titulo: 'O QUE CONTA', bg: COR.azu });
F(T(4, 3), 'v16', { txt: 'SHORTS FICAM DE FORA', tt: W(4, 3, 'fora'), fs: 78, cor: 'r' });
F(T(4, 4), 'v05', { txt: 'AS HORAS NÃO APARECEM 🔒', tt: W(4, 4, 'publicos'), fs: 78 });
F(T(4, 5), 'v02', { txt: 'A CONTA MAIS GENEROSA', tt: W(4, 5, 'generoso'), fs: 78, cor: 'v' });
NUM(T(4, 6), 23, { suf: ' LONGOS', lab: 'no canal', dc: 0.3 });
NUM(T(4, 7), 2744, { suf: ' VIEWS', lab: 'somando os 23 longos', dc: 0.6 });
F(T(4, 8), 'relogio', { txt: '8,5 MINUTOS CADA', tt: W(4, 8, 'minutos'), fs: 88, cor: 'a' });
F(T(4, 9), 'v09', { txt: 'O CENÁRIO IMPOSSÍVEL', tt: W(4, 9, 'impossivel'), fs: 78, cor: 'a' });
F(T(4, 9) + 3.4, 'v00', { txt: 'TODO MUNDO ATÉ O FIM', tt: W(4, 9, 'segundo'), fs: 78 });
TEXTO(T(4, 10), [['NINGUÉM SAIU.', W(4, 10, 'saiu'), 'v'], ['NINGUÉM PULOU.', W(4, 11, 'pulou'), 'v']], { bg: COR.esc, fs: 130 });
NUM(T(4, 12), 414, { suf: ' HORAS', lab: 'mesmo assim', cor: 'r', dc: 0.6 });
F(T(4, 13), 'v12', { txt: 'EM 64 DIAS', tt: W(4, 13, 'dias'), fs: 120 });
NUM(T(4, 14), 2300, { pre: '~', suf: ' H/ANO', lab: 'esticando pro ano inteiro', cor: 'a', dc: 0.6 });
VS(T(4, 15), ['⏱️', '2.300 H'], ['🎯', '4.000 H'], W(4, 15, 'longe'));
F(T(4, 16), 'v21', { txt: 'AS HORAS VÃO VENCENDO ⌛', tt: W(4, 16, 'vencendo'), fs: 78, cor: 'r' });
F(T(4, 17), 'v23', { txt: 'QUASE NINGUÉM VAI ATÉ O FIM', tt: W(4, 17, 'fim'), fs: 78 });
F(T(4, 18), 'v38', { txt: 'BEM MENOS QUE 400', tt: W(4, 18, 'menor'), fs: 78, cor: 'r' });
F(T(4, 19), 'v36', { txt: 'NÃO É QUE DEMORA...', tt: W(4, 19, 'demorar'), fs: 78 });
F(T(4, 20), 'v05', { txt: 'ELE NÃO CHEGA.', tt: W(4, 20, 'chega'), fs: 88, cor: 'r', tr: 'flash' });

/* ===== BLOCO 5: e os Shorts? ===== */
CANTO(T(5, 0), 'os Shorts');
F(T(5, 0), 'v16', { txt: 'E OS SHORTS? 📱', tt: W(5, 0, 'shorts'), fs: 88, cor: 'a', tr: 'flash' });
F(T(5, 1), 'v13', { txt: 'O OUTRO CAMINHO', tt: W(5, 1, 'outro'), fs: 88 });
CARTAS(T(5, 2), [['👥', '1.000 inscritos', W(5, 2, 'inscritos')], ['📱', '10 milhões de views', W(5, 2, 'milhoes')], ['⏳', 'em 90 dias', W(5, 2, 'noventa')]], { titulo: 'O CAMINHO DOS SHORTS', bg: COR.roxo });
TEXTO(T(5, 3), [['10 MILHÕES.', W(5, 3, 'milhoes'), 'a']], { bg: COR.esc, fs: 170 });
NUM(T(5, 4), 2353, { suf: ' VIEWS', lab: 'os 35 Shorts somados', cor: 'r', dc: 0.6 });
F(T(5, 5), 'v12', { txt: 'DESDE O COMEÇO', tt: W(5, 5, 'comeco'), fs: 88, cor: 'r' });
NUM(T(5, 6), 877, { suf: ' VIEWS', lab: 'o melhor Short', cor: 'v', dc: 0.5 });
NUM(T(5, 7), 19, { suf: ' VIEWS', lab: 'o Short do meio', cor: 'r', dc: 0.3 });
F(T(5, 8), 'v28', { txt: 'NÃO ESTÁ PERTO', tt: W(5, 8, 'perto'), fs: 88, cor: 'r' });
NUM(T(5, 9), 100000, { pre: '+', suf: '/DIA', lab: 'views em Shorts, por 90 dias', cor: 'a', dc: 0.7 });
F(T(5, 10), 'v30', { txt: 'SHORTS SERVEM, SIM', tt: W(5, 10, 'servem'), fs: 78, cor: 'v' });
F(T(5, 11), 'v01', { txt: 'TRAZEM GENTE NOVA', tt: W(5, 11, 'gente'), fs: 78, cor: 'v' });
F(T(5, 12), 'v05', { txt: 'MAS NÃO SÃO ATALHO', tt: W(5, 12, 'atalho'), fs: 78, cor: 'r' });
F(T(5, 13), 'v37', { txt: 'PRA QUEM ESTÁ COMEÇANDO 👉', tt: W(5, 13, 'comecando'), fs: 78 });
F(T(5, 14), 'v32', { txt: '"PRODUZIR MUITO RESOLVE"', tt: W(5, 14, 'produzir'), fs: 78 });
F(T(5, 15), 'v10', { txt: 'QUASE DE GRAÇA 🤖', tt: W(5, 15, 'graca'), fs: 88, cor: 'a' });
F(T(5, 16), 'v38', { txt: 'VOLUME NÃO FECHA A CONTA', tt: W(5, 16, 'volume'), fs: 78, cor: 'r' });

/* ===== BLOCO 6: o que teria que mudar ===== */
CANTO(T(6, 0), 'virando a conta');
F(T(6, 0), 'v02', { txt: 'A CONTA AO CONTRÁRIO 🔄', tt: W(6, 0, 'contrario'), fs: 78, tr: 'flash' });
F(T(6, 1), 'v29', { txt: 'E PRA CHEGAR EM 1 ANO?', tt: W(6, 1, 'ano'), fs: 78, cor: 'a' });
F(T(6, 2), 'v15', { txt: 'INSCRITOS 👥', tt: W(6, 2, 'inscritos'), fs: 130 });
F(T(6, 3), 'v15', { txt: '2,5 POR DIA', tt: W(6, 3, 'dia'), fs: 140, cor: 'v' });
F(T(6, 4), 'v23', { txt: 'HOJE: 2/3 DE UM', tt: W(6, 4, 'tercos'), fs: 88, cor: 'r' });
TEXTO(T(6, 5), [['4X', W(6, 5, 'quatro'), 'a'], ['MAIS', W(6, 5, 'mais')]], { bg: COR.esc, fs: 220 });
F(T(6, 6), 'relogio', { txt: 'HORAS ⏱️', tt: W(6, 6, 'horas'), fs: 140 });
NUM(T(6, 7), 11, { suf: ' H/DIA', lab: 'pra 4.000 horas em um ano', cor: 'v', dc: 0.4 });
VS(T(6, 8), ['⏱️', 'HOJE: 6,5'], ['🎯', 'PRECISA: 11'], W(6, 8, 'meia'));
F(T(6, 9), 'v38', { txt: 'NA VIDA REAL, MENOS', tt: W(6, 9, 'menos'), fs: 78, cor: 'r' });
F(T(6, 10), 'v14', { txt: 'REPARA NUMA COISA 🔍', tt: W(6, 10, 'repara'), fs: 78 });
VS(T(6, 11), ['👥', '4X INSCRITOS'], ['🎬', '4X VÍDEOS'], W(6, 11, 'postar'));
F(T(6, 12), 'v32', { txt: 'O CANAL JÁ POSTA MUITO', tt: W(6, 12, 'muito'), fs: 78 });
F(T(6, 13), 'v21', { txt: 'A CADA 36 HORAS: NÃO SUBIU', tt: W(6, 13, 'subiu'), fs: 78, cor: 'r' });
F(T(6, 14), 'v36', { txt: 'VEM DE OUTRA COISA', tt: W(6, 14, 'outra'), fs: 78, cor: 'a' });
F(T(6, 15), 'v08', { txt: 'VÍDEOS MUITO ACIMA DA MÉDIA 🚀', tt: W(6, 15, 'media'), fs: 78, cor: 'v' });
F(T(6, 16), 'v35', { txt: '"15 NICHOS CHATOS"', tt: W(6, 16, 'nichos'), fs: 88, cor: 'a' });
NUM(T(6, 17), 949, { suf: ' VIEWS', lab: 'o campeão do canal', cor: 'v', dc: 0.5 });
NUM(T(6, 18), 35, { suf: '%', lab: 'das views de todos os longos', cor: 'a', dc: 0.4 });
NUM(T(6, 19), 69, { suf: ' VIEWS', lab: 'o longo do meio (mediana)', cor: 'r', dc: 0.4 });
F(T(6, 20), 'v25', { txt: '1 VÍDEO > VÁRIOS JUNTOS', tt: W(6, 20, 'juntos'), fs: 78, cor: 'a' });
F(T(6, 21), 'v39', { txt: 'MAIS VÍDEOS ASSIM', tt: W(6, 21, 'assim'), fs: 78, cor: 'v' });
F(T(6, 22), 'v32', { txt: 'NÃO MAIS VÍDEOS', tt: W(6, 22, 'videos'), fs: 88, cor: 'r', tr: 'flash' });

/* ===== BLOCO 7: as três alavancas ===== */
CANTO(T(7, 0), 'as 3 alavancas');
F(T(7, 0), 'v15', { txt: '3 ALAVANCAS 🎚️', tt: W(7, 0, 'alavancas'), fs: 88, tr: 'flash' });
F(T(7, 1), 'v02', { txt: 'O QUE MEXE NA CONTA', tt: W(7, 1, 'mexem'), fs: 78, cor: 'a' });
TEXTO(T(7, 2), [['1.', W(7, 2, 'primeira'), 'a'], ['O TEMA', W(7, 2, 'tema'), 'v']], { bg: COR.esc, fs: 170 });
CARTAS(T(7, 3), [['💰', 'dinheiro', W(7, 3, 'dinheiro')], ['🤖', 'IA', W(7, 3, 'ia')], ['💪', 'opinião forte', W(7, 3, 'opiniao')]], { titulo: 'FORAM BEM', bg: COR.ver });
CARTAS(T(7, 4), [['📚', 'cara de aula', W(7, 4, 'aula')], ['📝', 'lista de tarefas', W(7, 4, 'tarefas')]], { titulo: 'FORAM MAL', bg: COR.verm });
F(T(7, 5), 'v03', { txt: 'A ALAVANCA MAIS FORTE', tt: W(7, 5, 'forte'), fs: 78, cor: 'a' });
TEXTO(T(7, 6), [['2.', W(7, 6, 'segunda'), 'a'], ['QUANTO TEMPO', W(7, 6, 'tempo')], ['A PESSOA FICA', W(7, 6, 'fica'), 'v']], { bg: COR.esc, fs: 130 });
F(T(7, 7), 'relogio', { txt: 'ATÉ A METADE = 4 MIN', tt: W(7, 7, 'metade'), fs: 78 });
F(T(7, 8), 'v00', { txt: 'ATÉ O FIM = 8 MIN', tt: W(7, 8, 'fim'), fs: 78, cor: 'v' });
F(T(7, 9), 'v25', { txt: 'A MESMA VIEW VALE O DOBRO', tt: W(7, 9, 'dobro'), fs: 78, cor: 'a' });
F(T(7, 10), 'v05', { txt: 'NÃO DÁ PRA VER (AINDA) 🔒', tt: W(7, 10, 'ver'), fs: 78 });
F(T(7, 10) + 3.8, 'v15', { txt: 'O EXPERIMENTO VAI MEDIR', tt: W(7, 10, 'medir'), fs: 78, cor: 'v' });
TEXTO(T(7, 11), [['3.', W(7, 11, 'terceira'), 'a'], ['CONSTÂNCIA', W(7, 11, 'constancia'), 'v']], { bg: COR.esc, fs: 150 });
F(T(7, 12), 'v09', { txt: '16 DIAS PARADO', tt: W(7, 12, 'parado'), fs: 88 });
NUM(T(7, 13), 205, { suf: ' VIEWS', lab: 'sozinho, de vídeos antigos', cor: 'v', dc: 0.5 });
F(T(7, 14), 'v08', { txt: 'OS VÍDEOS TRABALHAM 🌳', tt: W(7, 14, 'trabalhando'), fs: 78, cor: 'v' });
NUM(T(7, 15), 4, { suf: ' INSCRITOS', lab: 'em 16 dias sem vídeo novo', cor: 'r', dc: 0.3 });
F(T(7, 16), 'v14', { txt: 'O QUE NÃO ESTÁ NA LISTA', tt: W(7, 16, 'lista'), fs: 78, cor: 'a' });
CARTAS(T(7, 17), [['🎬', 'mais vídeos', W(7, 17, 'videos')], ['🤖', 'IA melhor', W(7, 18, 'melhor')]], { titulo: 'NÃO ESTÁ NA LISTA', bg: COR.verm });
F(T(7, 19), 'v10', { txt: 'A IA JÁ FAZ O VÍDEO', tt: W(7, 19, 'faz'), fs: 78 });
F(T(7, 20), 'v36', { txt: 'MAS NÃO ESCOLHE O ASSUNTO', tt: W(7, 20, 'assunto'), fs: 78, cor: 'a' });

/* ===== BLOCO 8: o que isso ensina ===== */
CANTO(T(8, 0), 'no seu canal');
F(T(8, 0), 'v37', { txt: 'E O SEU CANAL? 👉', tt: W(8, 0, 'canal'), fs: 88, tr: 'flash' });
F(T(8, 1), 'v02', { txt: 'FAZ A MESMA CONTA 🧮', tt: W(8, 1, 'conta'), fs: 78, cor: 'a' });
F(T(8, 2), 'v14', { txt: 'É SIMPLES', tt: W(8, 2, 'simples'), fs: 140 });
TEXTO(T(8, 3), [['INSCRITOS', W(8, 3, 'inscritos')], ['÷ DIAS DE CANAL', W(8, 3, 'divide'), 'a'], ['= DIAS PROS MIL', W(8, 3, 'faltam'), 'v']], { bg: COR.esc, fs: 120 });
TEXTO(T(8, 4), [['VIEWS DOS LONGOS', W(8, 4, 'views')], ['× DURAÇÃO MÉDIA', W(8, 4, 'duracao'), 'a']], { bg: COR.esc, fs: 120 });
F(T(8, 5), 'v21', { txt: 'NÃO CHEGA NEM NO PERFEITO?', tt: W(8, 5, 'perfeito'), fs: 78, cor: 'r' });
F(T(8, 6), 'v37', { txt: 'MUDA ALGUMA COISA', tt: W(8, 6, 'mudar'), fs: 78, cor: 'v' });
F(T(8, 7), 'v23', { txt: 'QUASE NINGUÉM FAZ ESSA CONTA', tt: W(8, 7, 'conta'), fs: 78 });
F(T(8, 8), 'v09', { txt: 'POSTA E ESPERA... 😴', tt: W(8, 8, 'esperando'), fs: 78 });
F(T(8, 9), 'v08', { txt: 'ÀS VEZES ESTOURA 🎆', tt: W(8, 9, 'estoura'), fs: 78, cor: 'a' });
VS(T(8, 10), ['🎲', 'SORTE'], ['🧮', 'A CONTA'], W(8, 10, 'sorte'));
F(T(8, 11), 'v39', { txt: 'TEM UM LADO BOM', tt: W(8, 11, 'bom'), fs: 88, cor: 'v' });
VS(T(8, 12), ['🏆', '1 MUITO BOM'], ['😐', '10 MEDIANOS'], W(8, 12, 'medianos'));
F(T(8, 13), 'v34', { txt: 'BOA NOTÍCIA 🎉', tt: W(8, 13, 'noticia'), fs: 88, cor: 'v' });
F(T(8, 14), 'v32', { txt: 'SEM FÁBRICA DE VÍDEOS', tt: W(8, 14, 'fabrica'), fs: 78, cor: 'r' });
F(T(8, 15), 'v03', { txt: 'ACERTA O TEMA MAIS VEZES 🎯', tt: W(8, 15, 'tema'), fs: 78, cor: 'v' });

/* ===== BLOCO 9: resumo ===== */
CANTO(T(9, 0), 'resumo');
F(T(9, 0), 'v14', { txt: 'RESUMINDO A CONTA', tt: W(9, 0, 'resumindo'), fs: 78, tr: 'flash' });
VS(T(9, 1), ['👥', '42 INSCRITOS'], ['⏳', '64 DIAS'], W(9, 1, 'sessenta'));
TEXTO(T(9, 2), [['1.000 INSCRITOS', W(9, 2, 'mil')], ['4 A 8 ANOS', W(9, 2, 'anos'), 'r']], { bg: COR.esc, fs: 140 });
F(T(9, 3), 'v35', { txt: 'AS HORAS SÃO PIORES', tt: W(9, 3, 'piores'), fs: 78, cor: 'r' });
VS(T(9, 4), ['⏱️', '2.300 H/ANO'], ['🎯', '4.000 H'], W(9, 4, 'longe'));
VS(T(9, 5), ['📱', '2 MIL'], ['🎯', '10 MILHÕES'], W(9, 5, 'milhoes'));
F(T(9, 6), 'v32', { txt: 'NÃO É FAZER MAIS', tt: W(9, 6, 'mais'), fs: 88, cor: 'r' });
CARTAS(T(9, 7), [['🎯', 'acertar o tema', W(9, 7, 'tema')], ['⏱️', 'segurar a pessoa', W(9, 7, 'segurar')], ['⏳', 'não parar', W(9, 7, 'parar')]], { titulo: 'A SAÍDA', bg: COR.ver });
F(T(9, 8), 'v15', { txt: 'O EXPERIMENTO CONTINUA', tt: W(9, 8, 'experimento'), fs: 78, cor: 'v' });
F(T(9, 9), 'v38', { txt: 'NÚMEROS FEIOS TAMBÉM', tt: W(9, 9, 'feios'), fs: 78, cor: 'a' });
F(T(9, 10), 'v36', { txt: 'CHUTA: EM QUE ANO? 💬', tt: W(9, 10, 'chuta'), fs: 78, cor: 'a' });
F(T(9, 11), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 11, 'inscreve'), fs: 130, cor: 'a', tr: 'flash' });
F(T(9, 12), 'v39', { txt: '-1,5 DIA NA CONTA', tt: W(9, 12, 'dia'), fs: 78, cor: 'v' });

fechar();
