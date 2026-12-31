/* Vídeo 24: mesmo canal, mesma IA: um vídeo fez 949 views e outro fez 6 (números reais da API em 30/12/2026).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v15', { txt: 'CANAL FEITO 100% COM IA 🤖', tt: W(1, 0, 'inteligencia'), fs: 78, cor: 'a', tr: 'flash' });
F(T(1, 1), 'v14', { txt: 'A MESMA IA ESCREVE ✍️', tt: W(1, 1, 'escreve'), fs: 78 });
F(T(1, 2), 'fone', { txt: 'A MESMA VOZ 🎙️', tt: W(1, 2, 'voz'), fs: 88 });
F(T(1, 3), 'v10', { txt: 'O MESMO PROGRAMA 🎬', tt: W(1, 3, 'programa'), fs: 78 });
NUM(T(1, 4), 949, { suf: ' VIEWS', lab: 'um vídeo fez', cor: 'v', dc: 0.5 });
NUM(T(1, 5), 6, { suf: ' VIEWS', lab: 'e outro fez', cor: 'r' });
F(T(1, 6), 'v38', { txt: 'SEIS.', tt: W(1, 6, 'seis'), fs: 180, cor: 'r', tr: 'flash' });
CARTAS(T(1, 7), [['📺', 'mesmo canal', W(1, 7, 'canal')], ['🤖', 'mesma ferramenta', W(1, 7, 'ferramenta')], ['🔁', 'mesmo jeito', W(1, 7, 'jeito')]], { bg: COR.azu });
NUM(T(1, 8), 8, { suf: ' DIAS', lab: 'de diferença entre os dois', dc: 0.3 });
F(T(1, 9), 'v36', { txt: 'O QUE UM TINHA?', tt: W(1, 9, 'tinha'), fs: 88, cor: 'a' });
NUM(T(1, 10), 57, { suf: ' VÍDEOS', lab: 'números reais da API', dc: 0.3 });
VS(T(1, 10) + 4, ['🏆', 'O MELHOR'], ['💀', 'O PIOR'], W(1, 10, 'pior'));
F(T(1, 11), 'v39', { txt: 'VALE PRA QUALQUER CANAL', tt: W(1, 11, 'qualquer'), fs: 78, cor: 'v' });

/* ===== BLOCO 2: os dois vídeos ===== */
CANTO(T(2, 0), 'os dois vídeos');
VS(T(2, 0), ['💀', '6 VIEWS'], ['🏆', '949 VIEWS'], W(2, 0, 'lado'));
F(T(2, 1), 'relogio', { txt: '"COMO CHEGAR NAS 4.000 HORAS"', tt: W(2, 1, 'chama'), fs: 78 });
NUM(T(2, 2), 9, { suf: '/11', lab: 'saiu em', dc: 0.2 });
CARTAS(T(2, 3), [['👍', '0 curtidas', W(2, 3, 'curtidas')], ['💬', '0 comentários', W(2, 4, 'comentarios')]], { bg: COR.verm });
F(T(2, 5), 'v35', { txt: '"15 NICHOS CHATOS QUE PAGAM MAIS"', tt: W(2, 5, 'chama'), fs: 78, cor: 'a' });
NUM(T(2, 6), 17, { suf: '/11', lab: 'saiu em', dc: 0.2 });
NUM(T(2, 7), 30, { suf: ' CURTIDAS', lab: 'o vídeo mais curtido do canal', cor: 'v' });
F(T(2, 8), 'v14', { txt: 'REPARA NUMA COISA 🔍', tt: W(2, 8, 'repara'), fs: 78 });
CARTAS(T(2, 9), [['⏱️', '8+ minutos', W(2, 9, 'minutos')], ['🖼️', 'thumb colorida', W(2, 10, 'thumbnail')], ['🎙️', 'mesma voz', W(2, 11, 'voz')]], { titulo: 'OS DOIS TINHAM', bg: COR.ver });
F(T(2, 12), 'v36', { txt: 'UMA DIFERENÇA, SIM', tt: W(2, 12, 'diferenca'), fs: 78 });
F(T(2, 13), 'v07', { txt: 'O 1º COM A EDIÇÃO NOVA ⚡', tt: W(2, 13, 'estilo'), fs: 78, cor: 'a' });
CARTAS(T(2, 14), [['🎬', 'mesma edição: 12 views', W(2, 14, 'doze')], ['🎬', 'mesma edição: 22 views', W(2, 15, 'vinte')]], { titulo: 'DEPOIS DELE', bg: COR.roxo });
F(T(2, 16), 'v38', { txt: 'A EDIÇÃO NÃO EXPLICA', tt: W(2, 16, 'explica'), fs: 78, cor: 'r' });
F(T(2, 17), 'v28', { txt: 'ANTES DE TUDO ISSO', tt: W(2, 17, 'antes'), fs: 78 });
CARTAS(T(2, 18), [['💡', 'o que falar', W(2, 18, 'falar')], ['🤝', 'como prometer', W(2, 18, 'prometer')]], { bg: COR.azu });
F(T(2, 19), 'v03', { txt: 'FOI SORTE? 🎲', tt: W(2, 19, 'sorte'), fs: 120, cor: 'a' });
F(T(2, 19) + 2.6, 'v15', { txt: 'O CANAL INTEIRO 📊', tt: W(2, 19, 'inteiro'), fs: 78, cor: 'v' });

/* ===== BLOCO 3: o canal inteiro ===== */
CANTO(T(3, 0), 'o canal inteiro');
CARTAS(T(3, 0), [['🎬', '22 longos', W(3, 0, 'longos')], ['📱', '35 Shorts', W(3, 0, 'shorts')]], { titulo: 'ATÉ O FIM DE DEZEMBRO', bg: COR.azu });
NUM(T(3, 1), 2684, { suf: ' VIEWS', lab: 'somando os 22 longos', dc: 0.5 });
F(T(3, 2), 'v02', { txt: 'COMO ISSO SE DIVIDE? ⚖️', tt: W(3, 2, 'divide'), fs: 78 });
NUM(T(3, 3), 35, { suf: '%', lab: 'veio só dos nichos chatos', cor: 'a', dc: 0.4 });
F(T(3, 4), 'v35', { txt: 'MAIS DE 1/3 DE TUDO', tt: W(3, 4, 'terco'), fs: 78, cor: 'a', kb: 'in' });
NUM(T(3, 5), 82, { suf: ' VIEWS', lab: 'o longo do meio (mediana)', dc: 0.4 });
F(T(3, 6), 'v36', { txt: 'QUASE NINGUÉM CONTA', tt: W(3, 6, 'conta'), fs: 78 });
F(T(3, 7), 'v12', { txt: 'NÃO É UMA ESCADA 🪜', tt: W(3, 7, 'escada'), fs: 78, cor: 'r' });
F(T(3, 8), 'v07', { txt: 'É UMA LOTERIA TREINÁVEL 🎰', tt: W(3, 8, 'loteria'), fs: 78, cor: 'a' });
F(T(3, 9), 'v24', { txt: 'A MAIORIA FICA NO MEIO', tt: W(3, 9, 'meio'), fs: 78 });
F(T(3, 9) + 3.2, 'v08', { txt: 'E UM PUXA TUDO 🚀', tt: W(3, 9, 'puxa'), fs: 88, cor: 'v' });
F(T(3, 10), 'v14', { txt: 'DÁ PRA ACHAR O PADRÃO', tt: W(3, 10, 'padrao'), fs: 78, cor: 'a' });
VS(T(3, 11), ['💀', '5 PIORES'], ['🏆', '6 MELHORES'], W(3, 11, 'melhores'));
F(T(3, 11) + 4, 'v27', { txt: 'SÓ OS TÍTULOS, LADO A LADO', tt: W(3, 11, 'titulos'), fs: 78 });

/* ===== BLOCO 4: os 5 piores ===== */
CANTO(T(4, 0), 'os 5 piores');
F(T(4, 0), 'v38', { txt: 'OS DE BAIXO 👇', tt: W(4, 0, 'baixo'), fs: 88, cor: 'r', tr: 'flash' });
NUM(T(4, 1), 6, { suf: ' VIEWS', lab: 'como chegar nas 4.000 horas', cor: 'r' });
NUM(T(4, 2), 12, { suf: ' VIEWS', lab: '7 erros que travam canal pequeno', cor: 'r' });
NUM(T(4, 3), 13, { suf: ' VIEWS', lab: 'os 5 números do YouTube Studio', cor: 'r' });
NUM(T(4, 4), 19, { suf: ' VIEWS', lab: 'canal de Shorts sem aparecer', cor: 'r' });
NUM(T(4, 5), 22, { suf: ' VIEWS', lab: '6 lugares pra palavra certa', cor: 'r' });
F(T(4, 6), 'v14', { txt: 'REPARA NO TOM', tt: W(4, 6, 'tom'), fs: 88 });
TEXTO(T(4, 7), [['7 ERROS.', W(4, 7, 'erros'), 'r'], ['5 NÚMEROS.', W(4, 8, 'numeros'), 'r'], ['6 LUGARES.', W(4, 9, 'lugares'), 'r']], { bg: COR.esc, fs: 120 });
F(T(4, 10), 'relogio', { txt: '"COMO CHEGAR EM..."', tt: W(4, 10, 'chegar'), fs: 78 });
F(T(4, 11), 'v23', { txt: 'CARA DE AULA 📚', tt: W(4, 11, 'aula'), fs: 88, cor: 'r', kb: 'in' });
F(T(4, 12), 'v12', { txt: 'LISTA DE TAREFA 📝', tt: W(4, 12, 'tarefa'), fs: 78 });
VS(T(4, 13), ['📚', 'AULA'], ['❓', 'SEM PERGUNTA'], W(4, 13, 'pergunta'));
F(T(4, 14), 'v21', { txt: 'OUTRO DETALHE ⚠️', tt: W(4, 14, 'detalhe'), fs: 88 });
F(T(4, 15), 'v03', { txt: 'UM GRUPO PEQUENO 🔍', tt: W(4, 15, 'pequeno'), fs: 78, cor: 'a' });
F(T(4, 15) + 3, 'v25', { txt: 'SÓ QUEM VAI MONETIZAR', tt: W(4, 15, 'monetizar'), fs: 78 });
F(T(4, 16), 'v01', { txt: 'A MAIORIA NEM PENSA NISSO', tt: W(4, 16, 'pensando'), fs: 78 });
F(T(4, 17), 'v21', { txt: 'UM AVISO IMPORTANTE ⚠️', tt: W(4, 17, 'aviso'), fs: 78, cor: 'a', tr: 'flash' });
CARTAS(T(4, 18), [['👀', 'views ✅', W(4, 18, 'views')], ['👍', 'curtidas ✅', W(4, 18, 'curtidas')], ['🖱️', 'quem não clicou ❌', W(4, 18, 'clicaram')]], { titulo: 'A API MOSTRA', bg: COR.cre });
F(T(4, 19), 'v14', { txt: 'LEITURA, NÃO PROVA', tt: W(4, 19, 'prova'), fs: 78, cor: 'a' });

/* ===== BLOCO 5: os 6 melhores ===== */
CANTO(T(5, 0), 'os 6 melhores');
F(T(5, 0), 'v39', { txt: 'OS DE CIMA 👆', tt: W(5, 0, 'cima'), fs: 130, cor: 'v', tr: 'flash' });
NUM(T(5, 1), 949, { suf: ' VIEWS', lab: '15 nichos chatos que pagam mais', cor: 'v', dc: 0.5 });
NUM(T(5, 2), 186, { suf: ' VIEWS', lab: 'por que seu vídeo morre em 2 dias', cor: 'v', dc: 0.4 });
NUM(T(5, 3), 156, { suf: ' VIEWS', lab: 'quantas vezes postar (a resposta honesta)', cor: 'v', dc: 0.4 });
NUM(T(5, 4), 149, { suf: ' VIEWS', lab: 'como o YouTube mudou em 2026', cor: 'v', dc: 0.4 });
NUM(T(5, 5), 148, { suf: ' VIEWS', lab: '5 negócios pra montar com um canal', cor: 'v', dc: 0.4 });
NUM(T(5, 6), 148, { suf: ' VIEWS', lab: 'postamos a cada 36 horas: valeu a pena?', cor: 'v', dc: 0.4 });
F(T(5, 7), 'v36', { txt: 'SENTE A DIFERENÇA?', tt: W(5, 7, 'diferenca'), fs: 78, cor: 'a' });
VS(T(5, 8), ['📚', 'AULA'], ['💬', 'CONVERSA'], W(5, 9, 'conversa'));
F(T(5, 10), 'v38', { txt: '"POR QUE SEU VÍDEO MORRE"', tt: W(5, 10, 'morre'), fs: 78 });
F(T(5, 11), 'v37', { txt: '"A RESPOSTA HONESTA"', tt: W(5, 11, 'honesta'), fs: 78, cor: 'v' });
F(T(5, 12), 'v36', { txt: '"VALEU A PENA?"', tt: W(5, 12, 'pena'), fs: 88, cor: 'a' });
F(T(5, 13), 'v21', { txt: '"POR QUE SEU VÍDEO TRAVA"', tt: W(5, 13, 'trava'), fs: 78 });
CARTAS(T(5, 14), [['❓', 'abre uma pergunta', W(5, 14, 'pergunta')], ['😣', 'mexe com uma dor', W(5, 14, 'dor')]], { bg: COR.ver });
F(T(5, 15), 'v25', { txt: 'E DINHEIRO 💸', tt: W(5, 15, 'dinheiro'), fs: 130, cor: 'a', tr: 'flash' });
F(T(5, 15) + 3, 'v35', { txt: 'O TEMA QUE MAIS PUXOU', tt: W(5, 15, 'puxou'), fs: 78, cor: 'a' });

/* ===== BLOCO 6: o campeão ===== */
CANTO(T(6, 0), 'o campeão');
F(T(6, 0), 'v39', { txt: 'O CAMPEÃO DE PERTO 🏆', tt: W(6, 0, 'campeao'), fs: 78, cor: 'a', tr: 'flash' });
F(T(6, 1), 'v35', { txt: '15 NICHOS CHATOS QUE PAGAM MAIS', tt: W(6, 1, 'nichos'), fs: 78, cor: 'a', kb: 'in' });
TEXTO(T(6, 2), [['1.', W(6, 2, 'primeiro'), 'a'], ['UM', W(6, 2, 'um')], ['NÚMERO', W(6, 2, 'numero'), 'v']], { bg: COR.esc, fs: 150 });
NUM(T(6, 3), 15, { lab: 'a pessoa sabe o que vai receber', cor: 'a' });
F(T(6, 4), 'v15', { txt: 'SABE O QUE VAI RECEBER', tt: W(6, 4, 'receber'), fs: 78 });
TEXTO(T(6, 5), [['2.', W(6, 5, 'segundo'), 'a'], ['DINHEIRO', W(6, 5, 'dinheiro'), 'v']], { bg: COR.esc, fs: 160 });
F(T(6, 6), 'v25', { txt: '"PAGAM MAIS" 💰', tt: W(6, 6, 'pagam'), fs: 88, cor: 'a' });
F(T(6, 7), 'v02', { txt: 'QUANTO ISSO PAGA?', tt: W(6, 7, 'paga'), fs: 78 });
TEXTO(T(6, 8), [['3.', W(6, 8, 'terceiro'), 'a'], ['UMA', W(6, 8, 'uma')], ['CONTRADIÇÃO', W(6, 8, 'contradicao'), 'v']], { bg: COR.esc, fs: 140 });
VS(T(6, 9), ['😴', 'CHATO'], ['💰', 'PAGA MAIS'], W(6, 9, 'paga'));
F(T(6, 10), 'v36', { txt: 'A CABEÇA ESTRANHA 🤔', tt: W(6, 10, 'estranha'), fs: 78 });
F(T(6, 11), 'v30', { txt: 'COMO ASSIM?', tt: W(6, 11, 'assim'), fs: 130, cor: 'a' });
F(T(6, 12), 'v34', { txt: 'E ELA CLICA 👆', tt: W(6, 12, 'clica'), fs: 88, cor: 'v', tr: 'flash' });
F(T(6, 13), 'v38', { txt: 'AGORA O DE 6 VIEWS', tt: W(6, 13, 'seis'), fs: 78, cor: 'r' });
F(T(6, 14), 'relogio', { txt: '"COMO CHEGAR NAS 4.000 HORAS"', tt: W(6, 14, 'chegar'), fs: 78 });
CARTAS(T(6, 15), [['🎯', 'meta ✅', W(6, 15, 'meta')], ['📅', 'prazo ✅', W(6, 15, 'prazo')], ['😮', 'surpresa ❌', W(6, 15, 'surpresa')]], { bg: COR.roxo });
F(T(6, 16), 'v23', { txt: 'JÁ IMAGINA O QUE VEM', tt: W(6, 16, 'imagina'), fs: 78 });
F(T(6, 17), 'v09', { txt: 'SEM CURIOSIDADE 😴', tt: W(6, 17, 'curiosidade'), fs: 78, cor: 'r' });
F(T(6, 18), 'v15', { txt: 'MAIS UM SINAL ✅', tt: W(6, 18, 'sinal'), fs: 88, cor: 'v' });
NUM(T(6, 19), 30, { suf: ' CURTIDAS', lab: 'o vídeo mais curtido do canal', cor: 'v' });
F(T(6, 20), 'v29', { txt: 'QUEM CLICOU GOSTOU ❤️', tt: W(6, 20, 'gostou'), fs: 78, cor: 'v' });
F(T(6, 21), 'v37', { txt: 'PROMESSA CUMPRIDA', tt: W(6, 21, 'cumprida'), fs: 78, cor: 'a' });
F(T(6, 22), 'v08', { txt: 'E NÃO PAROU DE CRESCER 📈', tt: W(6, 22, 'crescer'), fs: 78, cor: 'v' });
NUM(T(6, 23), 80, { pre: '+', suf: ' VIEWS', lab: 'com o canal parado, em 16 dias', cor: 'v' });
F(T(6, 24), 'v30', { txt: 'UM TEMA QUE CONTINUA SENDO PROCURADO', tt: W(6, 24, 'procurando'), fs: 78 });

/* ===== BLOCO 7: os Shorts ===== */
CANTO(T(7, 0), 'os Shorts');
F(T(7, 0), 'v16', { txt: 'E NOS SHORTS? 📱', tt: W(7, 0, 'shorts'), fs: 88, tr: 'flash' });
NUM(T(7, 1), 19, { suf: ' VIEWS', lab: 'o Short do meio do canal', dc: 0.3 });
F(T(7, 2), 'v24', { txt: 'METADE: 19 OU MENOS', tt: W(7, 2, 'menos'), fs: 78, cor: 'r' });
NUM(T(7, 3), 877, { suf: ' VIEWS', lab: 'o Short campeão', cor: 'v', dc: 0.5 });
F(T(7, 4), 'v38', { txt: '"POSTAR TODO DIA PODE MATAR SEU CANAL"', tt: W(7, 4, 'postar'), fs: 78, cor: 'a' });
F(T(7, 5), 'v37', { txt: 'OPINIÃO FORTE 💪', tt: W(7, 5, 'opiniao'), fs: 88, cor: 'v' });
VS(T(7, 6), ['📢', 'TODOS DIZEM'], ['🙅', 'O SHORT'], W(7, 6, 'contra'));
F(T(7, 7), 'v36', { txt: 'ESPERA, COMO ASSIM?', tt: W(7, 7, 'espera'), fs: 78, cor: 'a' });
F(T(7, 8), 'v12', { txt: 'NO OUTRO EXTREMO...', tt: W(7, 8, 'extremo'), fs: 78 });
NUM(T(7, 8) + 3.6, 1, { suf: ' VIEW', lab: 'dois Shorts de 18/11, cada um', cor: 'r' });
F(T(7, 9), 'v13', { txt: '"EM 2027 FAZER VÍDEO VAI SER FÁCIL..."', tt: W(7, 9, 'dizia'), fs: 78 });
F(T(7, 10), 'v02', { txt: '"10 MIL VIEWS PAGAM UM ALMOÇO..."', tt: W(7, 10, 'outro'), fs: 78 });
F(T(7, 11), 'v23', { txt: 'FRASE LONGA, DUAS PARTES', tt: W(7, 11, 'longas'), fs: 78, cor: 'r' });
NUM(T(7, 12), 2, { pre: '1 A ', suf: ' SEGUNDOS', lab: 'pra pessoa decidir', cor: 'a' });
F(T(7, 13), 'v16', { txt: 'PASSA PRO PRÓXIMO 👆', tt: W(7, 13, 'passa'), fs: 78, cor: 'r' });
F(T(7, 14), 'v34', { txt: 'A FRASE QUE BATE DE PRIMEIRA', tt: W(7, 14, 'primeira'), fs: 78, cor: 'v' });

/* ===== BLOCO 8: o que a IA errou ===== */
CANTO(T(8, 0), 'o que a IA errou');
F(T(8, 0), 'v32', { txt: 'PRA QUEM USA IA 🤖', tt: W(8, 0, 'ia'), fs: 78, cor: 'a', tr: 'flash' });
F(T(8, 1), 'v14', { txt: 'O CAMINHO FÁCIL: A LISTA', tt: W(8, 1, 'lista'), fs: 78 });
TEXTO(T(8, 2), [['7 ERROS.', W(8, 2, 'erros'), 'a'], ['5 DICAS.', W(8, 3, 'dicas'), 'a'], ['6 LUGARES.', W(8, 4, 'lugares'), 'a']], { bg: COR.esc, fs: 120 });
CARTAS(T(8, 5), [['🗂️', 'organizado', W(8, 5, 'organizado')], ['✅', 'completo', W(8, 5, 'completo')], ['👌', 'parece útil', W(8, 5, 'util')]], { bg: COR.cre });
F(T(8, 6), 'v38', { txt: 'OS PIORES NÚMEROS', tt: W(8, 6, 'piores'), fs: 78, cor: 'r' });
F(T(8, 7), 'v10', { txt: 'ÓTIMA NO CONTEÚDO ✅', tt: W(8, 7, 'conteudo'), fs: 78, cor: 'v' });
F(T(8, 8), 'v05', { txt: 'ESCOLHE O SEGURO 🔒', tt: W(8, 8, 'seguro'), fs: 78, cor: 'r' });
F(T(8, 9), 'v21', { txt: 'NINGUÉM PROCURA AULA', tt: W(8, 9, 'procura'), fs: 78 });
F(T(8, 9) + 2.4, 'v16', { txt: 'ROLANDO O CELULAR 📱', tt: W(8, 9, 'celular'), fs: 78 });
F(T(8, 10), 'v28', { txt: 'EM DEZEMBRO, MUDAMOS', tt: W(8, 10, 'mudou'), fs: 78, cor: 'a' });
VS(T(8, 11), ['📋', 'LISTAS'], ['🧪', 'EXPERIMENTO'], W(8, 12, 'experimento'));
CARTAS(T(8, 12) + 2.5, [['🧪', 'o que testou', W(8, 12, 'testou')], ['📊', 'o que aconteceu', W(8, 12, 'aconteceu')], ['🔢', 'número real', W(8, 12, 'verdade')]], { bg: COR.ver });
F(T(8, 13), 'v24', { txt: 'SINAIS MISTURADOS', tt: W(8, 13, 'misturados'), fs: 78 });
NUM(T(8, 14), 28, { suf: ' VIEWS', lab: 'o 1º vídeo do experimento', cor: 'r' });
NUM(T(8, 15), 148, { suf: ' VIEWS', lab: 'o das 36 horas (pergunta no título)', cor: 'v', dc: 0.4 });
F(T(8, 15) + 5, 'v15', { txt: 'MEDIANA: 82', tt: W(8, 15, 'mediana'), fs: 130, cor: 'a' });
F(T(8, 16), 'relogio', { txt: 'AINDA É CEDO ⏳', tt: W(8, 16, 'cedo'), fs: 88 });
F(T(8, 17), 'v12', { txt: 'POUCOS VÍDEOS', tt: W(8, 17, 'poucos'), fs: 88 });
F(T(8, 18), 'v37', { txt: 'DECISÃO PELOS NÚMEROS DO CANAL', tt: W(8, 18, 'numeros'), fs: 78, cor: 'v' });

/* ===== BLOCO 9: resumo ===== */
CANTO(T(9, 0), 'resumo');
F(T(9, 0), 'v14', { txt: 'RESUMINDO', tt: W(9, 0, 'resumindo'), fs: 140, tr: 'flash' });
TEXTO(T(9, 1), [['1.', W(9, 1, 'um'), 'a'], ['A PRODUÇÃO', W(9, 1, 'producao')], ['NÃO EXPLICA', W(9, 1, 'explica'), 'v']], { bg: COR.esc, fs: 140 });
VS(T(9, 2), ['🎬', '12 VIEWS'], ['🎬', '949 VIEWS'], W(9, 2, 'doze'));
TEXTO(T(9, 3), [['2.', W(9, 3, 'dois'), 'a'], ['POUCOS', W(9, 3, 'poucos')], ['PUXAM TUDO', W(9, 3, 'puxam'), 'v']], { bg: COR.esc, fs: 140 });
F(T(9, 4), 'v08', { txt: '1 VÍDEO = 1/3 DAS VIEWS', tt: W(9, 4, 'terco'), fs: 78, cor: 'a' });
TEXTO(T(9, 5), [['3.', W(9, 5, 'tres'), 'a'], ['CARA DE AULA', W(9, 5, 'aula')], ['PERDEU', W(9, 5, 'perdeu'), 'r']], { bg: COR.esc, fs: 130 });
F(T(9, 6), 'v23', { txt: 'LISTA, "COMO CHEGAR", 5 NÚMEROS', tt: W(9, 6, 'lista'), fs: 78, cor: 'r' });
CARTAS(T(9, 7), [['❓', 'pergunta', W(9, 7, 'pergunta')], ['💰', 'dinheiro', W(9, 7, 'dinheiro')], ['💪', 'opinião forte', W(9, 7, 'opiniao')]], { titulo: 'QUEM GANHOU', bg: COR.ver });
TEXTO(T(9, 8), [['4.', W(9, 8, 'quatro'), 'a'], ['NO SHORT,', W(9, 8, 'short')], ['BATE DE PRIMEIRA', W(9, 8, 'primeira'), 'v']], { bg: COR.esc, fs: 120 });
F(T(9, 9), 'v16', { txt: 'SE PEDE ESFORÇO, PASSA', tt: W(9, 9, 'passa'), fs: 78, cor: 'r' });
TEXTO(T(9, 10), [['5.', W(9, 10, 'cinco'), 'a'], ['A IA FAZ', W(9, 10, 'faz')], ['VOCÊ ESCOLHE', W(9, 10, 'escolhe'), 'v']], { bg: COR.esc, fs: 130 });
F(T(9, 11), 'v00', { txt: 'FAZ ESSE TESTE HOJE', tt: W(9, 11, 'teste'), fs: 78, cor: 'a' });
VS(T(9, 12), ['🏆', '3 MELHORES'], ['💀', '3 PIORES'], W(9, 12, 'piores'));
F(T(9, 12) + 4, 'v14', { txt: 'LÊ SÓ OS TÍTULOS 🔍', tt: W(9, 12, 'titulos'), fs: 78 });
F(T(9, 13), 'v39', { txt: 'O PADRÃO APARECE', tt: W(9, 13, 'aparecer'), fs: 88, cor: 'v' });
F(T(9, 14), 'v15', { txt: 'O EXPERIMENTO, COM NÚMEROS REAIS', tt: W(9, 14, 'experimento'), fs: 78, cor: 'v' });
F(T(9, 14) + 4.5, 'v34', { txt: 'INSCREVA-SE', tt: W(9, 14, 'inscreve'), fs: 130, cor: 'a', tr: 'flash' });

fechar();
