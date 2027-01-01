/* Vídeo 26: "vamos parar com esse canal" (números reais da API em 01/01/2027). Motivo dado: métricas fracas.
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/ (copiadas do vídeo 25). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v38', { txt: 'O ÚLTIMO VÍDEO', tt: W(1, 0, 'ultimo'), fs: 88, cor: 'r', tr: 'flash' });
F(T(1, 1), 'v15', { txt: 'UM CANAL FEITO COM IA 🤖', tt: W(1, 1, 'experimento'), fs: 78 });
F(T(1, 1) + 4.5, 'v10', { txt: 'MOSTRANDO TUDO', tt: W(1, 1, 'tudo'), fs: 88, cor: 'v' });
VS(T(1, 2), ['✅', 'DEU CERTO'], ['❌', 'DEU ERRADO'], W(1, 2, 'errado'));
F(T(1, 3), 'v28', { txt: 'FIM DO EXPERIMENTO', tt: W(1, 3, 'termina'), fs: 78, cor: 'r' });
TEXTO(T(1, 4), [['O MOTIVO:', W(1, 4, 'motivo')], ['AS MÉTRICAS', W(1, 4, 'metricas'), 'r']], { bg: COR.esc, fs: 150 });
CARTAS(T(1, 5), [['🎬', '59 vídeos', W(1, 5, 'videos')], ['👀', '5 mil views', W(1, 5, 'visualizacoes')], ['👥', '42 inscritos', W(1, 5, 'inscritos')]], { bg: COR.azu });
NUM(T(1, 6), 952, { suf: ' VIEWS', lab: 'o melhor vídeo', cor: 'v', dc: 0.5 });
NUM(T(1, 7), 6, { suf: ' VIEWS', lab: 'o pior vídeo', cor: 'r', dc: 0.3 });
F(T(1, 8), 'cofre', { txt: 'ABRINDO AS CONTAS', tt: W(1, 8, 'contas'), fs: 78, cor: 'a' });
F(T(1, 9), 'v16', { txt: 'NÚMEROS FRACOS 📉', tt: W(1, 9, 'fracos'), fs: 88, cor: 'r' });
CARTAS(T(1, 10), [['👀', 'poucas views', W(1, 10, 'views')], ['💬', 'poucos comentários', W(1, 10, 'comentarios')], ['👥', 'poucos inscritos', W(1, 10, 'inscritos')]], { bg: COR.verm });
F(T(1, 11), 'v15', { txt: 'OLHAR O RESULTADO 🔍', tt: W(1, 11, 'resultado'), fs: 78 });
F(T(1, 11) + 3, 'v36', { txt: 'E DECIDIR', tt: W(1, 11, 'decisao'), fs: 130, cor: 'a' });
F(T(1, 12), 'v02', { txt: 'O BALANÇO FINAL', tt: W(1, 12, 'balanco'), fs: 88, cor: 'a' });
CARTAS(T(1, 13), [['⚙️', 'como era feito', W(1, 13, 'feito')], ['📊', 'os números', W(1, 13, 'numeros')], ['🎓', 'as lições', W(1, 13, 'licao')]], { titulo: 'HOJE', bg: COR.roxo });
F(T(1, 14), 'v37', { txt: 'SEM ENFEITE', tt: W(1, 14, 'enfeite'), fs: 130, cor: 'v' });

/* ===== BLOCO 2: como era feito ===== */
CANTO(T(2, 0), 'como era feito');
F(T(2, 0), 'v00', { txt: 'POR DENTRO ⚙️', tt: W(2, 0, 'dentro'), fs: 130, tr: 'flash' });
F(T(2, 1), 'v30', { txt: '1. UM TEMA', tt: W(2, 1, 'tema'), fs: 130, cor: 'a' });
F(T(2, 2), 'v14', { txt: '2. A IA ESCREVE O ROTEIRO', tt: W(2, 2, 'roteiro'), fs: 78 });
F(T(2, 3), 'fone', { txt: 'ESTA VOZ É DE IA 🎙️', tt: W(2, 3, 'voz'), fs: 88, cor: 'a' });
NUM(T(2, 4), 10, { suf: ' VOZES/DIA', lab: 'plano grátis do Google', cor: 'a', dc: 0.3 });
F(T(2, 5), 'v12', { txt: 'ACABOU A COTA? AMANHÃ ⏳', tt: W(2, 5, 'cota'), fs: 78 });
F(T(2, 6), 'v39', { txt: 'IMAGENS: GOOGLE FLOW 🎨', tt: W(2, 6, 'flow'), fs: 78, cor: 'v' });
F(T(2, 7), 'v23', { txt: 'SEM ARRASTAR NADA', tt: W(2, 7, 'arrastando'), fs: 78 });
F(T(2, 8), 'v10', { txt: 'A IA ESCREVE O CÓDIGO 💻', tt: W(2, 8, 'codigo'), fs: 78, cor: 'v' });
CARTAS(T(2, 8) + 3.5, [['💬', 'texto', W(2, 8, 'texto')], ['✨', 'transições', W(2, 8, 'transicoes')], ['🔊', 'sons', W(2, 8, 'sons')]], { titulo: 'CADA CENA', bg: COR.ver });
F(T(2, 9), 'v13', { txt: 'ENVIO AUTOMÁTICO 🚀', tt: W(2, 9, 'enviado'), fs: 88, cor: 'a' });
TEXTO(T(2, 10), [['SEM ESTÚDIO', W(2, 10, 'estudio')], ['SEM CÂMERA', W(2, 10, 'camera'), 'a'], ['SEM MICROFONE', W(2, 10, 'microfone'), 'v']], { bg: COR.esc, fs: 130 });
F(T(2, 11), 'v27', { txt: 'QUALQUER UM USA', tt: W(2, 11, 'qualquer'), fs: 88, cor: 'v' });
CARTAS(T(2, 12), [['🧭', 'escolher o rumo', W(2, 12, 'rumo')], ['✅', 'aprovar', W(2, 12, 'aprovar')], ['🧯', 'apagar incêndio', W(2, 12, 'incendio')]], { titulo: 'O HUMANO', bg: COR.azu });
F(T(2, 13), 'v16', { txt: 'E COISA QUEBRAVA 💥', tt: W(2, 13, 'quebrava'), fs: 88, cor: 'r', tr: 'flash' });
F(T(2, 14), 'v24', { txt: 'VOZ FALHOU', tt: W(2, 14, 'falhou'), fs: 130, cor: 'r' });
F(T(2, 15), 'v38', { txt: 'LEGENDA EMBARALHADA', tt: W(2, 15, 'embaralhada'), fs: 78, cor: 'r' });
F(T(2, 16), 'v09', { txt: '18 DIAS SEM VÍDEO LONGO', tt: W(2, 16, 'dezoito'), fs: 78, cor: 'r', kb: 'in' });

/* ===== BLOCO 3: os números finais ===== */
CANTO(T(3, 0), 'os números');
F(T(3, 0), 'v15', { txt: 'OS NÚMEROS 📊', tt: W(3, 0, 'numeros'), fs: 130, tr: 'flash' });
F(T(3, 1), 'v00', { txt: 'DIRETO DO YOUTUBE', tt: W(3, 1, 'youtube'), fs: 78, cor: 'v' });
NUM(T(3, 2), 65, { suf: ' DIAS', lab: 'de canal', dc: 0.4 });
NUM(T(3, 3), 59, { suf: ' VÍDEOS', lab: 'públicos', cor: 'v', dc: 0.4 });
CARTAS(T(3, 4), [['🎬', '23 longos', W(3, 4, 'longos')], ['📱', '36 Shorts', W(3, 4, 'shorts')]], { bg: COR.azu });
NUM(T(3, 5), 5135, { suf: ' VIEWS', lab: 'somando tudo', dc: 0.6 });
NUM(T(3, 6), 133, { suf: ' CURTIDAS', lab: 'no canal todo', dc: 0.4 });
NUM(T(3, 7), 8, { suf: ' COMENTÁRIOS', lab: 'em 59 vídeos', cor: 'r', dc: 0.3 });
NUM(T(3, 8), 42, { suf: ' INSCRITOS', lab: 'no fim do experimento', cor: 'a', dc: 0.5 });
NUM(T(3, 9), 43, { suf: ' DE 59', lab: 'ficaram abaixo de 100 views', cor: 'r', dc: 0.5 });
F(T(3, 10), 'v07', { txt: 'SÓ 2 PASSARAM DE 500', tt: W(3, 10, 'dois'), fs: 78, cor: 'a' });
F(T(3, 11), 'v32', { txt: 'QUASE 1 VÍDEO POR DIA', tt: W(3, 11, 'dia'), fs: 78, cor: 'a' });
F(T(3, 12), 'v10', { txt: 'PRODUZIR NÃO ERA O PROBLEMA', tt: W(3, 12, 'problema'), fs: 78, cor: 'v' });
CARTAS(T(3, 13), [['✍️', 'escreve rápido', W(3, 13, 'escreve')], ['🎙️', 'narra rápido', W(3, 13, 'narra')], ['🎬', 'monta rápido', W(3, 13, 'monta')]], { titulo: 'A IA', bg: COR.ver });
F(T(3, 14), 'v14', { txt: 'A DIVISÃO DAS VIEWS 🔍', tt: W(3, 14, 'divisao'), fs: 78 });
VS(T(3, 15), ['🎬', '23 LONGOS'], ['📱', '36 SHORTS'], W(3, 16, 'shorts'));
TEXTO(T(3, 15) + 3.2, [['2.792', W(3, 15, 'noventa'), 'v'], ['x', W(3, 16, 'shorts')], ['2.355', W(3, 16, 'cinquenta'), 'a']], { bg: COR.esc, fs: 150 });
F(T(3, 17), 'v32', { txt: 'MAIS VÍDEO ≠ MAIS VIEW', tt: W(3, 17, 'assistindo'), fs: 78, cor: 'r' });
F(T(3, 18), 'v36', { txt: 'A GRANDE LIÇÃO', tt: W(3, 18, 'licao'), fs: 88, cor: 'a' });

/* ===== BLOCO 4: o que deu certo ===== */
CANTO(T(4, 0), 'deu certo');
F(T(4, 0), 'v39', { txt: 'O QUE FUNCIONOU ✅', tt: W(4, 0, 'funcionou'), fs: 88, cor: 'v', tr: 'flash' });
F(T(4, 1), 'v08', { txt: '15 NICHOS CHATOS', tt: W(4, 1, 'nichos'), fs: 88, cor: 'a' });
NUM(T(4, 2), 952, { suf: ' VIEWS', lab: 'o campeão do canal', cor: 'v', dc: 0.5 });
NUM(T(4, 3), 34, { suf: '%', lab: 'das views de todos os longos', cor: 'a', dc: 0.4 });
TEXTO(T(4, 4), [['3 COISAS', W(4, 4, 'tres'), 'a']], { bg: COR.esc, fs: 200 });
F(T(4, 5), 'v35', { txt: '1. TEMA DE DINHEIRO 💰', tt: W(4, 5, 'dinheiro'), fs: 78, cor: 'a' });
F(T(4, 6), 'v37', { txt: '2. PROMESSA CLARA', tt: W(4, 6, 'promessa'), fs: 78, cor: 'v' });
F(T(4, 7), 'v01', { txt: '3. ESTILO MAIS RÁPIDO ⚡', tt: W(4, 7, 'rapido'), fs: 78 });
F(T(4, 8), 'whatsapp', { txt: 'NOS SHORTS, IGUAL 📱', tt: W(4, 8, 'shorts'), fs: 78 });
NUM(T(4, 9), 877, { suf: ' VIEWS', lab: '"postar todo dia pode matar seu canal"', cor: 'v', dc: 0.5 });
CARTAS(T(4, 10), [['💪', 'opinião forte', W(4, 10, 'opiniao')], ['⚡', 'entende em 2 s', W(4, 10, 'segundos')], ['😤', 'dá vontade de discordar', W(4, 10, 'discordar')]], { bg: COR.roxo });
F(T(4, 12), 'v21', { txt: 'MORRE EM 2 DIAS: 186', tt: W(4, 12, 'morre'), fs: 78, cor: 'a' });
F(T(4, 13), 'v12', { txt: 'QUANTAS VEZES POSTAR: 156', tt: W(4, 13, 'quantas'), fs: 78, cor: 'a' });
F(T(4, 11), 'v37', { txt: 'A MESMA LINHA', tt: W(4, 11, 'linha'), fs: 88, cor: 'v' });
VS(T(4, 14), ['🤖', 'A IA'], ['🎯', 'O TEMA CERTO'], W(4, 15, 'tema'));

/* ===== BLOCO 5: o que deu errado ===== */
CANTO(T(5, 0), 'deu errado');
F(T(5, 0), 'v05', { txt: 'O OUTRO LADO ❌', tt: W(5, 0, 'lado'), fs: 88, cor: 'r', tr: 'flash' });
F(T(5, 1), 'v38', { txt: 'E ELE É MAIOR', tt: W(5, 1, 'maior'), fs: 88, cor: 'r' });
NUM(T(5, 2), 6, { suf: ' VIEWS', lab: 'o pior vídeo do canal', cor: 'r', dc: 0.3 });
TEXTO(T(5, 3), [['SEIS.', W(5, 3, 'seis'), 'r']], { bg: COR.esc, fs: 260 });
F(T(5, 4), 'relogio', { txt: '"AS 4.000 HORAS"', tt: W(5, 4, 'horas'), fs: 88 });
NUM(T(5, 5), 1, { suf: ' VIEW', lab: 'teve Short que ficou nisso', cor: 'r', dc: 0.3 });
NUM(T(5, 6), 19, { suf: ' VIEWS', lab: 'o Short do meio', cor: 'r', dc: 0.3 });
F(T(5, 7), 'v29', { txt: 'O TESTE DE FREQUÊNCIA ⏱️', tt: W(5, 7, 'frequencia'), fs: 78 });
F(T(5, 8), 'v32', { txt: '1 VÍDEO A CADA 36 H', tt: W(5, 8, 'trinta'), fs: 78, cor: 'a' });
F(T(5, 9), 'v38', { txt: 'NÃO FEZ.', tt: W(5, 9, 'fez'), fs: 180, cor: 'r', tr: 'flash' });
F(T(5, 10), 'v16', { txt: 'A MÉDIA NÃO SUBIU', tt: W(5, 10, 'subiu'), fs: 78, cor: 'r' });
F(T(5, 11), 'v32', { txt: 'MAIS VÍDEO, MESMA ATENÇÃO', tt: W(5, 11, 'atencao'), fs: 78 });
F(T(5, 12), 'v36', { txt: 'A PARTE CURIOSA 🤔', tt: W(5, 12, 'curiosa'), fs: 88, cor: 'a' });
F(T(5, 13), 'v09', { txt: 'CANAL PARADO 😴', tt: W(5, 13, 'parado'), fs: 130 });
NUM(T(5, 14), 205, { suf: ' VIEWS', lab: 'em 16 dias sem vídeo novo', cor: 'v', dc: 0.5 });
NUM(T(5, 14) + 3.6, 4, { suf: ' INSCRITOS', lab: 'no mesmo período', cor: 'v', dc: 0.3 });
VS(T(5, 15), ['📼', 'O ANTIGO'], ['🏃', 'A PRESSA'], W(5, 15, 'pressa'));
F(T(5, 16), 'v12', { txt: 'CARA DE AULA 📚', tt: W(5, 16, 'aula'), fs: 88, cor: 'r' });
CARTAS(T(5, 17), [['📝', 'lista de dicas', W(5, 17, 'dicas')], ['🥱', 'título genérico', W(5, 17, 'generico')], ['🔁', 'tema repetido', W(5, 17, 'tema')]], { bg: COR.verm });
F(T(5, 18), 'v32', { txt: 'IGUAL A MIL OUTROS', tt: W(5, 18, 'mil'), fs: 78, cor: 'r' });

/* ===== BLOCO 6: a conta que não fechou ===== */
CANTO(T(6, 0), 'a conta');
F(T(6, 0), 'v02', { txt: 'A CONTA DO DINHEIRO 💰', tt: W(6, 0, 'dinheiro'), fs: 78, tr: 'flash' });
CARTAS(T(6, 1), [['👥', '1.000 inscritos', W(6, 1, 'inscritos')], ['⏱️', '4.000 horas', W(6, 1, 'horas')]], { titulo: 'PRA MONETIZAR', bg: COR.ver });
VS(T(6, 2), ['👥', '42 INSCRITOS'], ['⏳', '65 DIAS'], W(6, 2, 'sessenta'));
F(T(6, 2) + 3.5, 'v29', { txt: 'MENOS DE 1 POR DIA', tt: W(6, 2, 'menos'), fs: 78, cor: 'r' });
F(T(6, 3), 'v12', { txt: '~4 ANOS PROS MIL', tt: W(6, 3, 'anos'), fs: 88, cor: 'r', kb: 'in' });
F(T(6, 4), 'relogio', { txt: 'AS HORAS: PIOR ⏱️', tt: W(6, 4, 'horas'), fs: 88, cor: 'r' });
NUM(T(6, 5), 420, { pre: '~', suf: ' HORAS', lab: 'se todo mundo assistisse até o fim', cor: 'r', dc: 0.5 });
VS(T(6, 6), ['⏱️', '~420 H'], ['🎯', '4.000 H'], W(6, 6, 'longe'));
F(T(6, 7), 'v21', { txt: 'NO CENÁRIO IMPOSSÍVEL', tt: W(6, 7, 'impossivel'), fs: 78, cor: 'a' });
CARTAS(T(6, 8), [['👥', '1.000 inscritos', W(6, 8, 'shorts')], ['📱', '10 milhões de views', W(6, 8, 'milhoes')], ['⏳', 'em 90 dias', W(6, 8, 'noventa')]], { titulo: 'PELOS SHORTS', bg: COR.roxo });
NUM(T(6, 9), 2355, { suf: ' VIEWS', lab: 'os 36 Shorts somados', cor: 'r', dc: 0.6 });
F(T(6, 10), 'v38', { txt: 'DESDE O PRIMEIRO DIA', tt: W(6, 10, 'primeiro'), fs: 78, cor: 'r' });
TEXTO(T(6, 11), [['R$ 0', W(6, 11, 'zero'), 'r']], { bg: COR.esc, fs: 260 });
F(T(6, 12), 'v05', { txt: 'LONGE DE MONETIZAR', tt: W(6, 12, 'monetizar'), fs: 78, cor: 'r' });
F(T(6, 13), 'v28', { txt: 'A DECISÃO: PARAR', tt: W(6, 13, 'parar'), fs: 88, cor: 'r', tr: 'flash' });
F(T(6, 14), 'v21', { txt: 'CONTINUAR = TEIMOSIA', tt: W(6, 14, 'teimosia'), fs: 78, cor: 'a' });
F(T(6, 15), 'v27', { txt: 'MAS ENSINOU MUITO 🎓', tt: W(6, 15, 'ensinou'), fs: 78, cor: 'v' });
F(T(6, 17), 'v03', { txt: 'O GARGALO 🔍', tt: W(6, 17, 'gargalo'), fs: 130, cor: 'a' });

/* ===== BLOCO 7: o que a IA faz e não faz ===== */
CANTO(T(7, 0), 'a IA');
F(T(7, 0), 'v36', { txt: 'O GARGALO É ESSE', tt: W(7, 0, 'gargalo'), fs: 88, tr: 'flash' });
F(T(7, 1), 'v10', { txt: 'FAZER: ✅', tt: W(7, 1, 'fazer'), fs: 150, cor: 'v' });
CARTAS(T(7, 2), [['✍️', 'roteiro', W(7, 2, 'roteiro')], ['🎙️', 'voz', W(7, 2, 'voz')], ['🎨', 'imagem', W(7, 2, 'imagem')], ['🚀', 'envio', W(7, 2, 'envio')]], { bg: COR.ver });
VS(T(7, 3), ['🐢', 'DIAS'], ['⚡', 'HORAS'], W(7, 3, 'horas'));
F(T(7, 4), 'v36', { txt: 'ESCOLHER: ❌', tt: W(7, 4, 'escolher'), fs: 150, cor: 'r' });
F(T(7, 5), 'v30', { txt: 'QUAL TEMA?', tt: W(7, 5, 'tema'), fs: 130, cor: 'a' });
F(T(7, 6), 'whatsapp', { txt: 'QUAL TÍTULO?', tt: W(7, 6, 'titulo'), fs: 130, cor: 'a' });
F(T(7, 7), 'v03', { txt: 'QUAL IDEIA NOVA?', tt: W(7, 7, 'ideia'), fs: 88, cor: 'a' });
F(T(7, 8), 'v15', { txt: 'A IA LÊ OS NÚMEROS 📊', tt: W(7, 8, 'numeros'), fs: 78 });
F(T(7, 9), 'v30', { txt: 'MAS NÃO ADIVINHA', tt: W(7, 9, 'adivinha'), fs: 88, cor: 'r' });
F(T(7, 10), 'v12', { txt: 'SÓ MOSTRA O QUE JÁ FOI', tt: W(7, 10, 'aconteceu'), fs: 78 });
VS(T(7, 11), ['💸', 'CUSTO'], ['👆', 'CLIQUE'], W(7, 12, 'clica'));
F(T(7, 12), 'v01', { txt: 'CLIQUE + TEMPO ASSISTIDO', tt: W(7, 12, 'assistindo'), fs: 78, cor: 'v' });
F(T(7, 13), 'v32', { txt: 'FÁCIL PRA TODO MUNDO', tt: W(7, 13, 'vantagem'), fs: 78 });
F(T(7, 15), 'v37', { txt: 'SABER O QUE FAZER', tt: W(7, 15, 'saber'), fs: 78, cor: 'v' });
F(T(7, 16), 'v36', { txt: 'UM DETALHE QUE PESA', tt: W(7, 16, 'pesa'), fs: 78, cor: 'a' });
VS(T(7, 17), ['🤖', 'VOZ DE IA'], ['🙋', 'PESSOA REAL'], W(7, 17, 'pessoa'));
F(T(7, 18), 'v10', { txt: 'DÁ PRA FAZER BOM', tt: W(7, 18, 'bom'), fs: 88, cor: 'v' });
F(T(7, 19), 'v29', { txt: 'MAS QUEM VOLTA?', tt: W(7, 19, 'voltar'), fs: 88, cor: 'r' });
F(T(7, 20), 'v00', { txt: 'FERRAMENTA TINHA', tt: W(7, 20, 'ferramentas'), fs: 88 });
VS(T(7, 21), ['🏆', 'VÍDEO FORTE'], ['🗑️', 'SÓ VOLUME'], W(7, 21, 'espaco'));

/* ===== BLOCO 8: se fosse começar de novo ===== */
CANTO(T(8, 0), 'as lições');
F(T(8, 0), 'v27', { txt: 'SE FOSSE COMEÇAR HOJE', tt: W(8, 0, 'comecar'), fs: 78, tr: 'flash' });
TEXTO(T(8, 1), [['1.', W(8, 1, 'primeiro'), 'a'], ['MENOS VÍDEO,', W(8, 1, 'menos')], ['MAIS ESCOLHA', W(8, 1, 'escolha'), 'v']], { bg: COR.esc, fs: 140 });
F(T(8, 2), 'v03', { txt: 'O TEMA JÁ ESTÁ RODANDO? 🔭', tt: W(8, 2, 'recentes'), fs: 78 });
F(T(8, 3), 'v36', { txt: 'A IA NÃO MUDA ISSO', tt: W(8, 3, 'mudar'), fs: 78, cor: 'r' });
TEXTO(T(8, 4), [['2.', W(8, 4, 'segundo'), 'a'], ['TÍTULO E CAPA', W(8, 4, 'titulo'), 'v'], ['> EDIÇÃO', W(8, 4, 'edicao')]], { bg: COR.esc, fs: 140 });
F(T(8, 5), 'v08', { txt: 'NÃO ERA O MAIS BONITO', tt: W(8, 5, 'feito'), fs: 78 });
F(T(8, 6), 'v37', { txt: 'ERA A PROMESSA MAIS CLARA', tt: W(8, 6, 'promessa'), fs: 78, cor: 'v' });
TEXTO(T(8, 7), [['3.', W(8, 7, 'terceiro'), 'a'], ['OPINIÃO FORTE', W(8, 7, 'opiniao'), 'v'], ['> LISTA DE DICAS', W(8, 7, 'lista')]], { bg: COR.esc, fs: 130 });
F(T(8, 8), 'whatsapp', { txt: 'DISCORDAR DO CONSELHO', tt: W(8, 8, 'conselho'), fs: 78, cor: 'a' });
TEXTO(T(8, 9), [['4.', W(8, 9, 'quarto'), 'a'], ['MEDIR CEDO', W(8, 9, 'medir'), 'v'], ['MUDAR RÁPIDO', W(8, 9, 'mudar'), 'v']], { bg: COR.esc, fs: 140 });
F(T(8, 10), 'v15', { txt: 'OS NÚMEROS AVISARAM', tt: W(8, 10, 'semanas'), fs: 78 });
F(T(8, 11), 'v23', { txt: 'MENOS VÍDEO NO LIXO 🗑️', tt: W(8, 11, 'lixo'), fs: 78 });
TEXTO(T(8, 12), [['5.', W(8, 12, 'quinto'), 'a'], ['DEU CERTO?', W(8, 12, 'bem'), 'v'], ['FAZ OUTRO IGUAL', W(8, 12, 'parecidos'), 'v']], { bg: COR.esc, fs: 140 });
F(T(8, 13), 'v38', { txt: 'NUNCA TEVE PARTE 2', tt: W(8, 13, 'segunda'), fs: 78, cor: 'r' });
TEXTO(T(8, 14), [['6.', W(8, 14, 'sexto'), 'a'], ['ALGUÉM DE OLHO', W(8, 16, 'olho'), 'v']], { bg: COR.esc, fs: 150 });
F(T(8, 15), 'v16', { txt: 'UMA PEÇA QUEBRA, TUDO PARA', tt: W(8, 15, 'quebra'), fs: 78, cor: 'r' });
VS(T(8, 17), ['🛠️', 'FERRAMENTA'], ['🧭', 'DECISÃO'], W(8, 18, 'decisao'));

/* ===== BLOCO 9: despedida ===== */
CANTO(T(9, 0), 'fim');
F(T(9, 0), 'v28', { txt: 'FIM DO EXPERIMENTO', tt: W(9, 0, 'termina'), fs: 78, tr: 'flash' });
NUM(T(9, 1), 65, { suf: ' DIAS', lab: 'de canal', dc: 0.3 });
NUM(T(9, 2), 59, { suf: ' VÍDEOS', lab: 'publicados', dc: 0.3 });
NUM(T(9, 3), 5000, { suf: ' VIEWS', lab: 'somando tudo', dc: 0.3 });
NUM(T(9, 4), 42, { suf: ' INSCRITOS', lab: 'no fim', cor: 'a', dc: 0.3 });
TEXTO(T(9, 5), [['R$ 0', W(9, 5, 'centavo'), 'r'], ['DE ANÚNCIO', W(9, 5, 'anuncio')]], { bg: COR.esc, fs: 180 });
CARTAS(T(9, 6), [['🧪', 'testando', W(9, 6, 'testando')], ['❌', 'errando', W(9, 6, 'errando')], ['📏', 'medindo', W(9, 6, 'medindo')]], { bg: COR.azu });
F(T(9, 7), 'v36', { txt: 'PARECE POUCO?', tt: W(9, 7, 'pouco'), fs: 88 });
F(T(9, 8), 'v15', { txt: 'TUDO REAL', tt: W(9, 8, 'real'), fs: 150, cor: 'v' });
F(T(9, 8) + 4.5, 'v03', { txt: 'SEM VENDER MILAGRE', tt: W(9, 8, 'milagre'), fs: 78, cor: 'a' });
F(T(9, 9), 'v34', { txt: 'OBRIGADO, 42 💚', tt: W(9, 9, 'obrigado'), fs: 130, cor: 'v' });
F(T(9, 11), 'v39', { txt: 'OBRIGADO A VOCÊ 🙏', tt: W(9, 11, 'obrigado'), fs: 88, cor: 'a' });
F(T(9, 12), 'v27', { txt: 'USE COMO ATALHO', tt: W(9, 12, 'atalho'), fs: 88, cor: 'v' });
CARTAS(T(9, 13), [['🎯', 'escolha o tema', W(9, 13, 'tema')], ['📢', 'capriche na promessa', W(9, 13, 'promessa')], ['🚫', 'volume não resolve', W(9, 13, 'volume')]], { bg: COR.ver });
F(T(9, 14), 'v38', { txt: 'O ÚLTIMO VÍDEO', tt: W(9, 14, 'ultimo'), fs: 88, cor: 'r', kb: 'in' });
F(T(9, 15), 'v34', { txt: 'OBRIGADO POR TUDO', tt: W(9, 15, 'obrigado'), fs: 78, cor: 'v' });

fechar();
