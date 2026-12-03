/* Vídeo 17: quantas vezes por semana postar no YouTube (5 fatores + regra prática).
   Estilo dinâmico (motor do vídeo 10). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const FATOR = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `fator ${n}/5`);
  NUM(T(b, 0), n, { pre: 'FATOR ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v07', { txt: '"POSTA TODO DIA!"', tt: W(1, 0, 'todo'), fs: 115, tr: 'flash', kb: 'in' });
F(T(1, 1), 'v12', { txt: '"1 POR SEMANA BASTA"', tt: W(1, 1, 'semana'), fs: 110 });
F(T(1, 2), 'v25', { txt: '"SÓ QUANDO FOR MUITO BOM"', tt: W(1, 2, 'bom'), fs: 100 });
F(T(1, 3), 'v36', { txt: 'E VOCÊ NO MEIO', tt: W(1, 3, 'meio'), cor: 'a' });
CARTAS(T(1, 4), [['🔥', 'posta todo dia', W(1, 4, 'tenta')], ['😮‍💨', 'duas semanas', W(1, 4, 'aguenta')], ['🛑', 'para de vez', W(1, 4, 'para')]], { bg: COR.verm });
F(T(1, 5), 'v09', { txt: 'POR QUE CANAL PEQUENO MORRE', tt: W(1, 5, 'morrer'), fs: 100, cor: 'r' });
F(T(1, 6), 'v38', { txt: 'NÃO É FALTA DE TALENTO', tt: W(1, 6, 'talento'), fs: 105 });
TEXTO(T(1, 7), [['RITMO', W(1, 7, 'ritmo'), 'a'], ['QUE', W(1, 7, 'que')], ['NÃO', W(1, 7, 'nao'), 'r'], ['DAVA', W(1, 7, 'dava')]], { bg: COR.esc, fs: 170 });
F(T(1, 8), 'v30', { txt: 'NÃO EXISTE NÚMERO MÁGICO', tt: W(1, 8, 'magico'), fs: 105 });
F(T(1, 9), 'v37', { txt: 'O NÚMERO CERTO PRA VOCÊ', tt: W(1, 9, 'certo'), fs: 105, cor: 'v' });
NUM(T(1, 10), 5, { suf: ' FATORES', lab: 'que decidem quanto postar', tr: 'punch' });
F(T(1, 11), 'relogio', { txt: 'QUANDO AUMENTAR OU DIMINUIR', tt: W(1, 11, 'aumentar'), fs: 100, cor: 'a' });
F(T(1, 12), 'v29', { txt: 'CULPA OU CANSAÇO? É PRA VOCÊ', tt: W(1, 12, 'cansaco'), fs: 95 });

/* ===== BLOCO 2: o que importa ===== */
CANTO(T(2, 0), 'o que importa');
F(T(2, 0), 'v36', { txt: 'O QUE A FREQUÊNCIA FAZ', tt: W(2, 0, 'frequencia'), fs: 105, tr: 'flash' });
F(T(2, 1), 'v15', { txt: 'CADA VÍDEO PELO INTERESSE', tt: W(2, 1, 'interesse'), fs: 100 });
CARTAS(T(2, 2), [['👆', 'clicam?', W(2, 2, 'clicam')], ['👀', 'assistem?', W(2, 2, 'assistem')], ['😊', 'ficam satisfeitas?', W(2, 2, 'satisfeitas')]], { bg: COR.roxo });
F(T(2, 3), 'v38', { txt: 'POSTAR MUITO NÃO GANHA PRÊMIO', tt: W(2, 3, 'muito'), fs: 95, cor: 'r' });
F(T(2, 4), 'v36', { txt: 'ENTÃO POR QUE POSTAR MAIS?', tt: W(2, 4, 'mais'), fs: 105 });
F(T(2, 5), 'v25', { txt: 'CADA VÍDEO = NOVA CHANCE', tt: W(2, 5, 'chance'), fs: 105, cor: 'a' });
TEXTO(T(2, 6), [['🎯', T(2, 6) + 0.05], ['DARDOS', W(2, 6, 'dardos'), 'a']], { bg: COR.azu, fs: 220 });
F(T(2, 7), 'v39', { txt: 'MAIS DARDOS, MAIS ACERTOS', tt: W(2, 7, 'acertar'), fs: 105, cor: 'v' });
F(T(2, 8), 'v37', { txt: 'SE FOR COM CUIDADO', tt: W(2, 8, 'cuidado'), fs: 110, cor: 'a' });
F(T(2, 9), 'v19', { txt: '100 DE OLHO FECHADO = NADA', tt: W(2, 9, 'nada'), fs: 100, cor: 'r' });
F(T(2, 10), 'v27', { txt: 'COM VÍDEO É IGUAL', tt: W(2, 10, 'igual') });
CARTAS(T(2, 11), [['📚', 'aprender mais rápido', W(2, 11, 'aprender')], ['🧪', 'testar mais ideias', W(2, 11, 'testar')], ['👋', 'aparecer mais vezes', W(2, 11, 'aparecer')]], { bg: COR.cre });
F(T(2, 12), 'v14', { txt: 'SE CADA VÍDEO FOR BOM', tt: W(2, 12, 'bom'), fs: 105, cor: 'a' });
F(T(2, 13), 'v28', { txt: 'O SEGUNDO LADO', tt: W(2, 13, 'lado') });
F(T(2, 14), 'jarra', { txt: 'O PÚBLICO CRIA HÁBITO', tt: W(2, 14, 'habito'), fs: 110, cor: 'v' });
F(T(2, 15), 'v09', { txt: 'SUMIU UM MÊS? ELES ACOSTUMAM COM OUTROS', tt: W(2, 15, 'outros'), fs: 85, cor: 'r' });
VS(T(2, 16), ['📏', 'REGRA'], ['🛠️', 'FERRAMENTA'], W(2, 17, 'regra'));
NUM(T(2, 18), 5, { suf: ' FATORES', lab: 'decidem a sua frequência', dc: 0.4, cor: 'a' });

/* ===== BLOCO 3: fator 1, tempo real ===== */
FATOR(3, 1, 'O seu tempo real', 'relogio', 'tempo');
F(T(3, 1), 'v36', { txt: 'NÃO O QUE VOCÊ GOSTARIA', tt: W(3, 1, 'gostaria'), fs: 105 });
CARTAS(T(3, 2), [['💼', 'trabalho', W(3, 2, 'trabalho')], ['📚', 'estudos', W(3, 2, 'estudos')], ['👨‍👩‍👧', 'família', W(3, 2, 'familia')], ['😴', 'descanso', W(3, 2, 'descanso')]], { titulo: 'DEPOIS DE...', bg: COR.cre, h: 400 });
F(T(3, 3), 'v02', { txt: 'UMA CONTA SIMPLES', tt: W(3, 3, 'conta'), cor: 'a' });
F(T(3, 4), 'v00', { txt: 'QUANTAS HORAS POR SEMANA?', tt: W(3, 4, 'horas'), fs: 105 });
F(T(3, 5), 'v37', { txt: 'SEJA HONESTO', tt: W(3, 5, 'honesto'), cor: 'a' });
NUM(T(3, 6), 5, { suf: ' HORAS', lab: 'é cinco horas', dc: 0.4 });
F(T(3, 7), 'relogio', { txt: 'QUANTO LEVA UM VÍDEO?', tt: W(3, 7, 'leva'), fs: 105 });
CARTAS(T(3, 8), [['💡', 'ideia', W(3, 8, 'ideia')], ['✍️', 'roteiro', W(3, 8, 'roteiro')], ['🎙️', 'gravação', W(3, 8, 'gravacao')], ['✂️', 'edição', W(3, 8, 'edicao')]], { bg: COR.roxo, h: 400 });
F(T(3, 9), 'v10', { txt: 'CRONOMETRA O PRÓXIMO ⏱️', tt: W(3, 9, 'cronometra'), fs: 105, cor: 'a' });
F(T(3, 10), 'v02', { txt: 'HORAS ÷ TEMPO POR VÍDEO', tt: W(3, 10, 'maxima'), fs: 105 });
TEXTO(T(3, 11), [['10H', W(3, 11, 'dez'), 'a'], ['÷', W(3, 11, 'leva')], ['5H', W(3, 11, 'cinco')], ['=', W(3, 11, 'fazer')], ['2', W(3, 11, 'dois'), 'v']], { bg: COR.ver, fs: 170 });
TEXTO(T(3, 12), [['10H', W(3, 12, 'leva')], ['÷', W(3, 12, 'dez')], ['10H', W(3, 12, 'dez') + 0.2], ['=', W(3, 12, 'fazer')], ['1', W(3, 12, 'um'), 'a']], { bg: COR.azu, fs: 170 });
F(T(3, 13), 'v38', { txt: 'QUASE NINGUÉM FAZ ESSA CONTA', tt: W(3, 13, 'conta'), fs: 95 });
F(T(3, 14), 'v09', { txt: '3 POR SEMANA × 8 HORAS CADA', tt: W(3, 14, 'oito'), fs: 100, cor: 'r' });
F(T(3, 15), 'v37', { txt: 'DEIXA UMA FOLGA', tt: W(3, 15, 'folga'), cor: 'v' });
F(T(3, 16), 'v16', { txt: 'SEMPRE TEM IMPREVISTO', tt: W(3, 16, 'imprevisto'), fs: 105, cor: 'r' });
F(T(3, 17), 'v04', { txt: 'SEMANA CORRIDA', tt: W(3, 17, 'corrida'), fs: 110 });
F(T(3, 18), 'v38', { txt: 'SEM FOLGA, O PLANO QUEBRA', tt: W(3, 18, 'quebra'), fs: 105, cor: 'r' });

/* ===== BLOCO 4: fator 2, tipo de conteúdo ===== */
FATOR(4, 2, 'O tipo de conteúdo', 'v24', 'tipo');
F(T(4, 1), 'v28', { txt: 'CADA FORMATO, UM RITMO', tt: W(4, 1, 'ritmo'), fs: 105 });
F(T(4, 2), 'v16', { txt: 'SHORTS: CURTOS E RÁPIDOS', tt: W(4, 2, 'rapidos'), fs: 105, cor: 'a' });
F(T(4, 3), 'oceano', { txt: 'ÀS VEZES TODO DIA', tt: W(4, 3, 'todo'), fs: 110, kb: 'in' });
F(T(4, 4), 'v10', { txt: 'VÍDEO LONGO DURA MAIS', tt: W(4, 4, 'dura'), fs: 110 });
F(T(4, 5), 'v08', { txt: 'VIEWS POR MESES OU ANOS', tt: W(4, 5, 'anos'), fs: 105, cor: 'v', kb: 'in' });
F(T(4, 6), 'v35', { txt: 'POSTA MENOS, CAPRICHA MAIS', tt: W(4, 6, 'caprichar'), fs: 100, cor: 'a' });
F(T(4, 7), 'v36', { txt: 'O ASSUNTO TAMBÉM CONTA', tt: W(4, 7, 'conta'), fs: 105 });
F(T(4, 8), 'v21', { txt: 'NOTÍCIA PRECISA SER RÁPIDA', tt: W(4, 8, 'rapido'), fs: 105, cor: 'a' });
F(T(4, 9), 'v09', { txt: 'UMA SEMANA? JÁ ESFRIOU', tt: W(4, 9, 'esfriou'), fs: 110, cor: 'r' });
CARTAS(T(4, 10), [['🍲', 'receitas', W(4, 10, 'receitas')], ['💰', 'finanças', W(4, 10, 'financas')], ['🎓', 'ensino', W(4, 10, 'ensino')]], { titulo: 'NO PRÓPRIO RITMO', bg: COR.cre });
F(T(4, 11), 'v12', { txt: 'A DÚVIDA CONTINUA DAQUI A 1 ANO', tt: W(4, 11, 'ano'), fs: 90 });
F(T(4, 12), 'v37', { txt: 'MISTURA', tt: W(4, 12, 'misturar'), cor: 'v' });
VS(T(4, 13), ['🎬', '1 LONGO POR SEMANA'], ['📱', 'SHORTS TIRADOS DELE'], W(4, 13, 'shorts'));
F(T(4, 14), 'v39', { txt: 'MAIS PRESENÇA, MESMO TRABALHO', tt: W(4, 14, 'trabalho'), fs: 95, cor: 'v' });
F(T(4, 15), 'v19', { txt: 'NÃO COPIA O RITMO DOS OUTROS', tt: W(4, 15, 'copiar'), fs: 95, cor: 'r' });
VS(T(4, 16), ['✂️', 'CORTES DIÁRIOS'], ['🎓', 'TUTORIAIS LONGOS'], W(4, 16, 'diferentes'));
F(T(4, 17), 'v37', { txt: 'OLHA PRO SEU FORMATO', tt: W(4, 17, 'formato'), fs: 110, cor: 'a' });

/* ===== BLOCO 5: fator 3, qualidade mínima ===== */
FATOR(5, 3, 'A qualidade mínima', 'v14', 'qualidade');
F(T(5, 1), 'v36', { txt: 'ABAIXO DISSO, NÃO POSTA', tt: W(5, 1, 'posta'), fs: 110, cor: 'r' });
CARTAS(T(5, 2), [['✍️', 'tem roteiro', W(5, 2, 'roteiro')], ['⚡', 'começo forte', W(5, 2, 'forte')], ['🎧', 'áudio limpo', W(5, 2, 'limpo')]], { titulo: 'EXEMPLO DE PISO', bg: COR.cre });
TEXTO(T(5, 3), [['ESSE', W(5, 3, 'esse')], ['É', W(5, 3, 'e')], ['O', W(5, 3, 'o')], ['PISO', W(5, 3, 'piso'), 'a']], { bg: COR.esc, fs: 180 });
F(T(5, 4), 'v30', { txt: 'DÁ PRA MANTER O PISO?', tt: W(5, 4, 'piso'), fs: 110 });
F(T(5, 5), 'v38', { txt: 'PIOROU? FREQUÊNCIA ALTA DEMAIS', tt: W(5, 5, 'demais'), fs: 95, cor: 'r' });
F(T(5, 6), 'v09', { txt: 'VÍDEO FRACO NÃO SÓ VAI MAL', tt: W(5, 6, 'mal'), fs: 100 });
F(T(5, 7), 'v19', { txt: '"ESSE CANAL NÃO VALE O CLIQUE"', tt: W(5, 7, 'clique'), fs: 95, cor: 'r' });
F(T(5, 8), 'v28', { txt: 'E ELA PASSA RETO', tt: W(5, 8, 'reto'), fs: 110 });
F(T(5, 9), 'v36', { txt: 'NÃO PRECISA SER PERFEITO', tt: W(5, 9, 'perfeito'), fs: 105, cor: 'a' });
F(T(5, 10), 'v20', { txt: 'PERFEIÇÃO É ARMADILHA', tt: W(5, 10, 'armadilha'), fs: 105, cor: 'r' });
F(T(5, 11), 'v11', { txt: 'UM MÊS AJUSTANDO, NADA POSTADO', tt: W(5, 11, 'nada'), fs: 90 });
F(T(5, 12), 'v02', { txt: 'ACHAR O MEIO', tt: W(5, 12, 'meio'), cor: 'a' });
VS(T(5, 13), ['🙏', 'BOM PRA QUEM ASSISTE'], ['🚀', 'RÁPIDO PRA CONTINUAR'], W(5, 13, 'aprendendo'));
F(T(5, 14), 'v14', { txt: 'ESCREVE O SEU PISO NUM PAPEL', tt: W(5, 14, 'papel'), fs: 95, cor: 'a' });
F(T(5, 15), 'v00', { txt: 'CONFERE ANTES DE PUBLICAR', tt: W(5, 15, 'confere'), fs: 100 });
F(T(5, 16), 'v39', { txt: 'PASSOU? POSTA', tt: W(5, 16, 'posta'), cor: 'v' });
F(T(5, 17), 'v37', { txt: 'AJUSTA SÓ O QUE FALTA', tt: W(5, 17, 'falta'), fs: 105, cor: 'a' });

/* ===== BLOCO 6: fator 4, constância ===== */
FATOR(6, 4, 'A constância', 'escadas', 'constancia');
F(T(6, 1), 'v35', { txt: 'A PARTE QUE MAIS IMPORTA', tt: W(6, 1, 'importa'), fs: 105, cor: 'a' });
NUM(T(6, 2), 52, { lab: 'vídeos em um ano (1 por semana)', dc: 0.8, cor: 'v' });
F(T(6, 3), 'v09', { txt: 'TODO DIA... E SOME 3 MESES', tt: W(6, 3, 'some'), fs: 100, cor: 'r' });
F(T(6, 4), 'v38', { txt: 'MENOS VÍDEOS NO FIM DO ANO', tt: W(6, 4, 'menos'), fs: 100 });
VS(T(6, 5), ['🔥', 'INTENSIDADE'], ['🐢', 'CONSTÂNCIA'], W(6, 5, 'intensidade'));
F(T(6, 6), 'v12', { txt: 'UM DIA E UM HORÁRIO FIXOS', tt: W(6, 6, 'horario'), fs: 100, cor: 'a' });
TEXTO(T(6, 7), [['TERÇA', W(6, 7, 'terca'), 'a'], ['19H', W(6, 7, 'sete')], ['📅', W(6, 7, 'noite')]], { bg: COR.roxo, fs: 200 });
F(T(6, 8), 'v07', { txt: 'O PÚBLICO COMEÇA A ESPERAR', tt: W(6, 8, 'esperar'), fs: 100 });
F(T(6, 9), 'v37', { txt: 'UM COMPROMISSO COM VOCÊ', tt: W(6, 9, 'compromisso'), fs: 105, cor: 'v' });
F(T(6, 10), 'vitrine', { txt: 'FALA ISSO NO CANAL', tt: W(6, 10, 'canal'), fs: 110 });
CARTAS(T(6, 11), [['🖼️', 'no banner', W(6, 11, 'banner')], ['📝', 'na descrição', W(6, 11, 'descricao')]], { bg: COR.cre });
F(T(6, 12), 'equipe', { txt: 'QUANDO VEM COISA NOVA?', tt: W(6, 12, 'nova'), fs: 105 });
F(T(6, 13), 'v29', { txt: 'NÃO DEU? TUDO BEM', tt: W(6, 13, 'bem'), fs: 110, cor: 'v' });
F(T(6, 14), 'v37', { txt: '1 SEMANA NÃO DESTRÓI O CANAL', tt: W(6, 14, 'destroi'), fs: 95 });
CARTAS(T(6, 15), [['📉', 'perde uma semana', W(6, 15, 'perder')], ['😔', 'se sente culpado', W(6, 15, 'culpado')], ['📉', 'perde a próxima', W(6, 15, 'proxima')], ['🛑', 'desiste', W(6, 15, 'desistir')]], { titulo: 'O QUE DESTRÓI', bg: COR.verm, h: 400 });
F(T(6, 16), 'v39', { txt: 'FALHOU? VOLTA NA SEGUINTE', tt: W(6, 16, 'seguinte'), fs: 105, cor: 'v' });
TEXTO(T(6, 17), [['SEM', T(6, 17) + 0.05], ['DRAMA', W(6, 17, 'drama'), 'a']], { bg: COR.ver, fs: 220 });

/* ===== BLOCO 7: fator 5, produção em lote ===== */
FATOR(7, 5, 'Produção em lote', 'v32', 'producao');
F(T(7, 1), 'v39', { txt: 'FREQUÊNCIA SEM CANSAÇO', tt: W(7, 1, 'cansado'), fs: 105, cor: 'v' });
F(T(7, 2), 'v28', { txt: 'SEPARA AS ETAPAS', tt: W(7, 2, 'etapas'), cor: 'a' });
CARTAS(T(7, 3), [['✍️', 'dia 1: três roteiros', T(7, 3) + 0.1], ['🎙️', 'dia 2: grava os três', T(7, 4) + 0.1], ['✂️', 'depois: edita um por vez', T(7, 5) + 0.1]], { bg: COR.roxo });
F(T(7, 6), 'v32', { txt: 'MESMA TAREFA EM SEQUÊNCIA', tt: W(7, 6, 'sequencia'), fs: 100, kb: 'in' });
F(T(7, 7), 'v10', { txt: 'EQUIPAMENTO JÁ MONTADO', tt: W(7, 7, 'montado'), fs: 105 });
F(T(7, 8), 'cofre', { txt: 'UM BANCO DE VÍDEOS', tt: W(7, 8, 'banco'), fs: 110, cor: 'a' });
NUM(T(7, 9), 3, { pre: '2, ', lab: 'vídeos guardados esperando o dia', dc: 0.4 });
F(T(7, 10), 'v25', { txt: 'ISSO MUDA TUDO', tt: W(7, 10, 'tudo'), cor: 'a' });
CARTAS(T(7, 11), [['🤒', 'ficou doente', W(7, 11, 'doente')], ['✈️', 'viajou', W(7, 11, 'viaja')], ['⏰', 'semana apertada', W(7, 11, 'aperta')]], { titulo: 'O CANAL CONTINUA', bg: COR.cre });
F(T(7, 12), 'v20', { txt: 'ADEUS CORRERIA', tt: W(7, 12, 'correria'), cor: 'v' });
F(T(7, 13), 'v12', { txt: 'O YOUTUBE DEIXA AGENDAR', tt: W(7, 13, 'agendar'), fs: 105, cor: 'a' });
F(T(7, 14), 'v39', { txt: 'SAI SOZINHO', tt: W(7, 14, 'sozinho'), cor: 'v' });
F(T(7, 15), 'v36', { txt: 'SEMPRE ATRASADO? COMEÇA PEQUENO', tt: W(7, 15, 'pequeno'), fs: 90 });
TEXTO(T(7, 16), [['SÓ', T(7, 16) + 0.05], ['1', W(7, 16, 'um'), 'a'], ['À', W(7, 16, 'um') + 0.15], ['FRENTE', W(7, 16, 'um') + 0.3]], { bg: COR.ver, fs: 200 });
F(T(7, 17), 'v29', { txt: 'MENOS PRESSÃO', tt: W(7, 17, 'pressao'), cor: 'v' });

/* ===== BLOCO 8: regra prática ===== */
CANTO(T(8, 0), 'regra prática');
F(T(8, 0), 'v37', { txt: 'A REGRA PRÁTICA', tt: W(8, 0, 'regra'), fs: 115, cor: 'a', tr: 'flash' });
NUM(T(8, 1), 1, { pre: 'PASSO ', lab: 'o mínimo que aguenta numa semana ruim', dc: 0.4, cor: 'a' });
VS(T(8, 2), ['🚫', 'O MÁXIMO'], ['✅', 'O MÍNIMO'], W(8, 3, 'minimo'));
F(T(8, 4), 'v12', { txt: '1 VÍDEO POR SEMANA', tt: W(8, 4, 'semana'), fs: 110 });
F(T(8, 5), 'v12', { txt: 'OU 1 A CADA 2 SEMANAS', tt: W(8, 5, 'duas'), fs: 105, kb: 'esq', tr: 'corte' });
F(T(8, 6), 'v29', { txt: 'ESTÁ TUDO BEM', tt: W(8, 6, 'bem'), cor: 'v' });
NUM(T(8, 7), 2, { pre: 'PASSO ', lab: 'mantém por 3 meses sem mudar', dc: 0.4, cor: 'a' });
F(T(8, 8), 'v15', { txt: 'PADRÃO NOS NÚMEROS + HÁBITO', tt: W(8, 8, 'habito'), fs: 95 });
NUM(T(8, 9), 3, { pre: 'PASSO ', lab: 'olha pra 3 sinais', dc: 0.4, cor: 'a' });
F(T(8, 10), 'v39', { txt: '⬆️ AUMENTAR: COM FOLGA E BANCO', tt: W(8, 10, 'banco'), fs: 90, cor: 'v' });
F(T(8, 11), 'v38', { txt: '⬇️ DIMINUIR: ATRASO OU ÓDIO', tt: W(8, 11, 'odiar'), fs: 95, cor: 'r' });
F(T(8, 12), 'v36', { txt: 'ESSE É SÉRIO', tt: W(8, 12, 'serio'), cor: 'r' });
F(T(8, 13), 'v09', { txt: 'SOFRIMENTO NÃO DURA', tt: W(8, 13, 'dura'), fs: 110 });
TEXTO(T(8, 14), [['NÃO', W(8, 14, 'nao'), 'r'], ['DURA', W(8, 14, 'dura')], ['=', W(8, 14, 'nao', 1)], ['NÃO', W(8, 14, 'nao', 1), 'r'], ['CRESCE', W(8, 14, 'cresce')]], { bg: COR.esc, fs: 150 });
F(T(8, 15), 'v27', { txt: '➡️ MANTER: FUNCIONA E VOCÊ ESTÁ BEM', tt: W(8, 15, 'bem'), fs: 85, cor: 'a' });
F(T(8, 16), 'v37', { txt: 'AÍ NÃO MEXE', tt: W(8, 16, 'mexe') });
F(T(8, 17), 'v35', { txt: 'MELHORA CADA VÍDEO', tt: W(8, 17, 'melhorar'), fs: 110, cor: 'v' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['OS', W(9, 0, 'os')], ['5', W(9, 0, 'cinco'), 'a'], ['FATORES', W(9, 0, 'fatores')]], { bg: COR.esc });
{ const L = [[1, 'relogio', '1. SEU TEMPO REAL'], [2, 'v24', '2. TIPO DE CONTEÚDO'], [3, 'v14', '3. QUALIDADE MÍNIMA'], [4, 'escadas', '4. CONSTÂNCIA'], [5, 'v32', '5. PRODUÇÃO EM LOTE']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 4 ? 'a' : 'b' }));
}
CARTAS(T(9, 6), [['🔽', 'começa pelo mínimo', W(9, 6, 'minimo')], ['📅', 'segura 3 meses', W(9, 6, 'segura')], ['🔧', 'depois ajusta', W(9, 6, 'ajusta')]], { titulo: 'A REGRA', bg: COR.cre });
F(T(9, 7), 'v30', { txt: 'NÃO EXISTE UMA PRA TODOS', tt: W(9, 7, 'todo'), fs: 105 });
F(T(9, 8), 'v29', { txt: 'A CERTA PRA VOCÊ, AGORA', tt: W(9, 8, 'vida'), fs: 105, cor: 'a' });
F(T(9, 9), 'v28', { txt: 'PODE MUDAR SEM PROBLEMA', tt: W(9, 9, 'problema'), fs: 105 });
F(T(9, 10), 'v07', { txt: 'NÃO É QUEM POSTA MAIS...', tt: W(9, 10, 'mais'), fs: 105 });
F(T(9, 11), 'escadas', { txt: '...É QUEM CONTINUA POSTANDO', tt: W(9, 11, 'continua'), fs: 100, cor: 'v', kb: 'in' });
F(T(9, 12), 'whatsapp', { txt: 'QUANTOS POR SEMANA, DE VERDADE?', tt: W(9, 12, 'verdade'), fs: 90, cor: 'a' });
F(T(9, 13), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 13, 'leio'), cor: 'v' });
F(T(9, 14), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 14, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
