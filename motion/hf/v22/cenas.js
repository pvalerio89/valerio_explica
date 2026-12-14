/* Vídeo 22: postamos 1 vídeo a cada 36 horas, valeu a pena? (números reais da API em 14/12/2026).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
NUM(T(1, 0), 36, { suf: ' HORAS', lab: '1 vídeo longo a cada', tr: 'flash', cor: 'a' });
F(T(1, 1), 'relogio', { txt: 'SEM PARAR', tt: W(1, 1, 'parar'), fs: 130, kb: 'in' });
F(T(1, 2), 'v16', { txt: '+ 1 SHORT 10 MIN ANTES', tt: W(1, 2, 'minutos'), fs: 105, cor: 'a' });
CARTAS(T(1, 3), [['🎬', '8 longos', W(1, 3, 'oito')], ['📱', '15 Shorts', W(1, 3, 'quinze')], ['📅', '14 dias', W(1, 3, 'quatorze')]], { bg: COR.azu });
F(T(1, 4), 'v10', { txt: 'TUDO FEITO COM IA 🤖', tt: W(1, 4, 'inteligencia'), fs: 110, cor: 'a' });
F(T(1, 5), 'v36', { txt: 'POSTAR MAIS = CRESCER MAIS?', tt: W(1, 5, 'rapido'), fs: 95, cor: 'a' });
F(T(1, 6), 'v37', { txt: '"CONSTÂNCIA É TUDO"', tt: W(1, 6, 'tudo'), fs: 115 });
F(T(1, 7), 'v32', { txt: '"O ALGORITMO GOSTA"', tt: W(1, 7, 'algoritmo'), fs: 115 });
F(T(1, 8), 'v00', { txt: 'ENTÃO A GENTE TESTOU 🧪', tt: W(1, 8, 'testou'), fs: 110, cor: 'a' });
F(T(1, 9), 'v38', { txt: 'NÃO DEU O ESPERADO', tt: W(1, 9, 'esperava'), fs: 110, cor: 'r' });
VS(T(1, 10), ['🐢', 'ANTES'], ['⚡', 'RITMO ACELERADO'], W(1, 10, 'acelerado'));
CARTAS(T(1, 11), [['📈', 'o que melhorou', W(1, 11, 'melhorou')], ['📉', 'o que piorou', W(1, 11, 'piorou')], ['💡', 'o que ensina', W(1, 11, 'ensina')]], { bg: COR.roxo });
F(T(1, 12), 'v35', { txt: 'UM DETALHE MUDOU TUDO', tt: W(1, 12, 'mudou'), fs: 110, cor: 'a' });

/* ===== BLOCO 2: o teste ===== */
CANTO(T(2, 0), 'o teste');
F(T(2, 0), 'v14', { txt: 'COMO FOI O TESTE', tt: W(2, 0, 'teste'), fs: 115, tr: 'flash' });
F(T(2, 1), 'v28', { txt: 'DUAS FASES', tt: W(2, 1, 'fases'), fs: 130, cor: 'a' });
F(T(2, 2), 'v12', { txt: 'FASE 1: SEM RITMO FIXO', tt: W(2, 2, 'fixo'), fs: 105 });
F(T(2, 3), 'v33', { txt: 'SEM RITMO NENHUM', tt: W(2, 3, 'tres'), fs: 110 });
CARTAS(T(2, 4), [['📅', '21 dias', W(2, 4, 'vinte')], ['🎬', '11 longos', W(2, 4, 'onze')], ['📱', '13 Shorts', W(2, 4, 'treze')]], { titulo: 'FASE 1', bg: COR.cre });
F(T(2, 5), 'v09', { txt: 'PAUSA: 8 DIAS SEM VÍDEO 😴', tt: W(2, 5, 'pausa'), fs: 100, cor: 'r' });
F(T(2, 6), 'escadas', { txt: 'FASE 2', tt: W(2, 6, 'fase'), fs: 140, cor: 'a', kb: 'in' });
F(T(2, 7), 'relogio', { txt: '1 LONGO A CADA 36 H + 1 SHORT', tt: W(2, 7, 'seis'), fs: 90, cor: 'a' });
CARTAS(T(2, 8), [['📅', '14 dias', W(2, 8, 'catorze')], ['🎬', '8 longos', W(2, 8, 'oito')], ['📱', '15 Shorts', W(2, 8, 'quinze')]], { titulo: 'FASE 2', bg: COR.ver });
F(T(2, 9), 'v24', { txt: 'A FASE 1 TAMBÉM TEVE MUITO', tt: W(2, 9, 'bastante'), fs: 100 });
F(T(2, 10), 'relogio', { txt: 'RITMO FIXO, SEM FOLGA', tt: W(2, 10, 'folga'), fs: 105, cor: 'a' });
F(T(2, 11), 'v36', { txt: 'ENTÃO A FASE 2 IRIA MELHOR?', tt: W(2, 11, 'melhor'), fs: 100 });
F(T(2, 12), 'v36', { txt: 'POR QUE 36 HORAS?', tt: W(2, 12, 'horas'), fs: 115, cor: 'a' });
VS(T(2, 13), ['☀️', 'UM DIA DE MANHÃ'], ['🌙', 'NO OUTRO À NOITE'], W(2, 13, 'noite'));
F(T(2, 14), 'oceano', { txt: 'PÚBLICOS DIFERENTES', tt: W(2, 14, 'diferentes'), fs: 110 });
F(T(2, 15), 'v10', { txt: 'E POR QUE A IA?', tt: W(2, 15, 'ia'), fs: 120, cor: 'a' });
F(T(2, 16), 'v23', { txt: 'SOZINHO, QUASE IMPOSSÍVEL', tt: W(2, 16, 'impossivel'), fs: 105, cor: 'r' });
CARTAS(T(2, 17), [['⏱️', '8+ minutos', W(2, 17, 'minutos')], ['✍️', 'roteiro', W(2, 17, 'roteiro')], ['🎙️', 'narração', W(2, 17, 'narracao')], ['🧩', 'centenas de cenas', W(2, 17, 'cenas')]], { bg: COR.azu });
F(T(2, 18), 'v15', { txt: 'DEIXAR RODAR E OLHAR OS NÚMEROS', tt: W(2, 18, 'numeros'), fs: 85, cor: 'v' });

/* ===== BLOCO 3: longos ===== */
CANTO(T(3, 0), 'vídeos longos');
F(T(3, 0), 'v15', { txt: 'OS VÍDEOS LONGOS', tt: W(3, 0, 'longos'), fs: 115, tr: 'flash' });
NUM(T(3, 1), 1652, { suf: ' VIEWS', lab: 'fase 1: 11 vídeos somados', dc: 0.5 });
NUM(T(3, 2), 93, { suf: ' VIEWS', lab: 'mediana da fase 1', cor: 'v' });
NUM(T(3, 3), 664, { suf: ' VIEWS', lab: 'fase 2: 8 vídeos somados', dc: 0.5 });
NUM(T(3, 4), 71, { suf: ' VIEWS', lab: 'mediana da fase 2', cor: 'r' });
VS(T(3, 5), ['📉', 'FASE 2: 71'], ['📈', 'FASE 1: 93'], W(3, 5, 'menos'));
F(T(3, 6), 'v37', { txt: 'MAS CALMA ✋', tt: W(3, 6, 'calma'), fs: 130 });
F(T(3, 7), 'v14', { txt: 'UMA RESSALVA', tt: W(3, 7, 'ressalva'), fs: 125, cor: 'a' });
F(T(3, 8), 'relogio', { txt: 'FASE 1: MAIS TEMPO NO AR', tt: W(3, 8, 'tempo'), fs: 105 });
F(T(3, 9), 'v12', { txt: 'ALGUNS HÁ MAIS DE 1 MÊS', tt: W(3, 9, 'mes'), fs: 105 });
F(T(3, 10), 'v24', { txt: 'FASE 2: POUCOS DIAS', tt: W(3, 10, 'dias'), fs: 110 });
F(T(3, 11), 'v08', { txt: 'MAIS VELHO, MAIS VIEWS', tt: W(3, 11, 'views'), fs: 110, kb: 'in' });
F(T(3, 12), 'v36', { txt: 'COMPARAÇÃO NÃO É PERFEITA', tt: W(3, 12, 'perfeita'), fs: 100 });
F(T(3, 13), 'v38', { txt: 'O RITMO NÃO FEZ RENDER MAIS', tt: W(3, 13, 'render'), fs: 95, cor: 'r' });
F(T(3, 14), 'v24', { txt: 'NO MÁXIMO, PARECIDO', tt: W(3, 14, 'parecido'), fs: 115 });
F(T(3, 15), 'v32', { txt: 'MAIS VÍDEOS, MESMA FAIXA', tt: W(3, 15, 'faixa'), fs: 110, cor: 'a' });
F(T(3, 16), 'v24', { txt: 'DIFERENÇA ENORME', tt: W(3, 16, 'enorme'), fs: 115 });
NUM(T(3, 17), 186, { suf: ' VIEWS', lab: '"por que seu vídeo morre em 2 dias"', cor: 'v', tr: 'punch' });
NUM(T(3, 18), 11, { suf: ' VIEWS', lab: '"7 erros que travam canal pequeno"', cor: 'r', tr: 'punch' });
CARTAS(T(3, 19), [['⏱️', 'mesmo ritmo', W(3, 19, 'ritmo')], ['🏭', 'mesma produção', W(3, 19, 'producao')], ['🕘', 'mesmo horário', W(3, 19, 'horario')]], { bg: COR.cre });
F(T(3, 20), 'v35', { txt: 'QUASE 17x MAIS', tt: W(3, 20, 'dezessete'), fs: 135, cor: 'a' });

/* ===== BLOCO 4: Shorts ===== */
CANTO(T(4, 0), 'shorts');
F(T(4, 0), 'v16', { txt: 'AGORA OS SHORTS', tt: W(4, 0, 'shorts'), fs: 120, tr: 'flash' });
F(T(4, 1), 'v36', { txt: 'FICA MAIS INTERESSANTE', tt: W(4, 1, 'interessante'), fs: 105, cor: 'a' });
NUM(T(4, 2), 29, { suf: ' VIEWS', lab: 'mediana dos Shorts, fase 1', cor: 'v' });
NUM(T(4, 3), 17, { suf: ' VIEWS', lab: 'mediana dos Shorts, fase 2', cor: 'r' });
F(T(4, 4), 'v09', { txt: 'O SHORT TÍPICO CAIU', tt: W(4, 4, 'caiu'), fs: 110, cor: 'r' });
NUM(T(4, 5), 1430, { suf: ' VIEWS', lab: 'soma dos Shorts da fase 2', dc: 0.5, cor: 'a' });
F(T(4, 6), 'v39', { txt: 'QUASE O DOBRO', tt: W(4, 6, 'dobro'), fs: 130, cor: 'v' });
F(T(4, 7), 'v36', { txt: 'COMO ASSIM?', tt: W(4, 7, 'possivel'), fs: 130 });
F(T(4, 8), 'v34', { txt: 'UM SHORT FEZ A DIFERENÇA', tt: W(4, 8, 'diferenca'), fs: 105, cor: 'a' });
F(T(4, 9), 'v09', { txt: '"POSTAR TODO DIA PODE MATAR"', tt: W(4, 9, 'matar'), fs: 95, cor: 'a' });
NUM(T(4, 10), 873, { suf: ' VIEWS', lab: 'um Short só', cor: 'v', tr: 'punch' });
F(T(4, 11), 'v35', { txt: 'A IRONIA 😅', tt: W(4, 11, 'ironia'), fs: 130 });
VS(T(4, 12), ['⚡', 'FASE DE POSTAR MAIS'], ['🎯', 'SHORT: "NÃO POSTE DEMAIS"'], W(4, 12, 'atrapalhar'));
F(T(4, 13), 'v33', { txt: 'O RESTO: ENTRE 6 E 26 VIEWS', tt: W(4, 13, 'vinte'), fs: 95, cor: 'r' });
NUM(T(4, 14), 3, { suf: '', lab: 'passaram disso', dc: 0.3 });
F(T(4, 15), 'oceano', { txt: 'A DISTRIBUIÇÃO DO YOUTUBE', tt: W(4, 15, 'distribuicao'), fs: 100, kb: 'in' });
F(T(4, 16), 'escadas', { txt: 'A MAIORIA BAIXA, UM PUXA TUDO', tt: W(4, 16, 'puxa'), fs: 90, cor: 'a' });
F(T(4, 17), 'v27', { txt: 'MUDA A PERGUNTA', tt: W(4, 17, 'pergunta'), fs: 120 });
VS(T(4, 18), ['❌', 'QUANTOS VÍDEOS?'], ['✅', 'QUANTAS CHANCES?'], W(4, 18, 'chances'));
F(T(4, 19), 'v37', { txt: 'CHANCE REAL = TEMA FORTE', tt: W(4, 19, 'forte'), fs: 105, cor: 'v' });
F(T(4, 20), 'v24', { txt: 'NÃO É A FREQUÊNCIA', tt: W(4, 20, 'frequencia'), fs: 110, cor: 'r' });
F(T(4, 21), 'v34', { txt: 'É O QUE ELE DIZ', tt: W(4, 21, 'diz'), fs: 130, cor: 'a' });

/* ===== BLOCO 5: o custo ===== */
CANTO(T(5, 0), 'o custo');
F(T(5, 0), 'v02', { txt: 'O CUSTO', tt: W(5, 0, 'custo'), fs: 140, tr: 'flash', cor: 'r' });
CARTAS(T(5, 1), [['💡', 'um tema', W(5, 1, 'tema')], ['🎙️', 'narração aos poucos', W(5, 1, 'narracao')], ['👀', 'revisão', W(5, 1, 'revisao')]], { titulo: 'MESMO COM IA', bg: COR.cre });
NUM(T(5, 2), 10, { suf: ' PEDIDOS', lab: 'de voz por dia, plano grátis', dc: 0.4 });
NUM(T(5, 3), 9, { suf: ' PEDIDOS', lab: 'por vídeo longo', dc: 0.3, cor: 'r' });
F(T(5, 4), 'v23', { txt: 'QUASE NÃO SOBRA FOLGA', tt: W(5, 4, 'folga'), fs: 110, cor: 'r' });
F(T(5, 5), 'v19', { txt: 'TRAVOU? ATRASOU', tt: W(5, 5, 'atrasava'), fs: 120, cor: 'r' });
F(T(5, 6), 'relogio', { txt: '12 HORAS DE ATRASO', tt: W(5, 6, 'doze'), fs: 115 });
F(T(5, 7), 'v36', { txt: 'O PIOR CUSTO: PENSAR NO TEMA', tt: W(5, 7, 'tema'), fs: 95, cor: 'a' });
VS(T(5, 8), ['😮‍💨', 'O MAIS FÁCIL'], ['🔥', 'O MAIS FORTE'], W(5, 8, 'forte'));
F(T(5, 9), 'v23', { txt: 'FÁCIL = LISTA DE DICAS', tt: W(5, 9, 'dicas'), fs: 110, cor: 'r' });
F(T(5, 10), 'v38', { txt: 'FOI O QUE ACONTECEU', tt: W(5, 10, 'aconteceu'), fs: 110 });
F(T(5, 11), 'v26', { txt: 'VÁRIAS LISTAS NA FASE 2', tt: W(5, 11, 'listas'), fs: 105 });
CARTAS(T(5, 12), [['✍️', 'truques de roteiro: 36', W(5, 12, 'roteiro')], ['❌', 'erros de canal: 11', W(5, 12, 'erros')], ['🔍', 'lugares de ideias: 28', W(5, 12, 'ideias')]], { titulo: 'AS LISTAS', bg: COR.verm });
F(T(5, 13), 'v09', { txt: 'AS QUE MENOS RENDERAM', tt: W(5, 13, 'renderam'), fs: 110, cor: 'r' });
F(T(5, 14), 'v24', { txt: 'O RITMO NÃO AJUDOU', tt: W(5, 14, 'ajudou'), fs: 115 });
F(T(5, 15), 'v33', { txt: 'EMPURROU PROS TEMAS FRACOS', tt: W(5, 15, 'fracos'), fs: 100, cor: 'r' });

/* ===== BLOCO 6: a pausa ===== */
CANTO(T(6, 0), 'a pausa');
F(T(6, 0), 'v35', { txt: 'O DETALHE', tt: W(6, 0, 'detalhe'), fs: 140, tr: 'flash', cor: 'a' });
F(T(6, 1), 'v09', { txt: 'A PAUSA 😴', tt: W(6, 1, 'pausa'), fs: 140 });
NUM(T(6, 2), 8, { suf: ' DIAS', lab: 'sem postar nada', cor: 'r' });
F(T(6, 3), 'v38', { txt: 'MUITA GENTE TEM MEDO', tt: W(6, 3, 'medo'), fs: 110 });
F(T(6, 4), 'v32', { txt: '"O ALGORITMO ESQUECE"', tt: W(6, 4, 'esquece'), fs: 115, cor: 'r' });
F(T(6, 5), 'v36', { txt: 'OLHA O QUE ACONTECEU', tt: W(6, 5, 'aconteceu'), fs: 110, cor: 'a' });
NUM(T(6, 6), 11, { suf: ' VIEWS', lab: '1º longo depois da pausa', cor: 'r' });
NUM(T(6, 7), 186, { suf: ' VIEWS', lab: 'o 2º, o melhor da fase', cor: 'v', tr: 'punch' });
NUM(T(6, 8), 179, { suf: ' VIEWS', lab: 'o Short que saiu junto', cor: 'v' });
F(T(6, 9), 'v39', { txt: 'EM MENOS DE 2 DIAS', tt: W(6, 9, 'dois'), fs: 120, cor: 'v' });
F(T(6, 10), 'v36', { txt: 'O QUE EXPLICA?', tt: W(6, 10, 'explica'), fs: 130 });
F(T(6, 11), 'v09', { txt: 'NÃO FOI A PAUSA', tt: W(6, 11, 'pausa'), fs: 120, cor: 'r' });
F(T(6, 12), 'v34', { txt: 'FOI O TEMA', tt: W(6, 12, 'tema'), fs: 150, cor: 'a' });
VS(T(6, 13), ['📋', '11: LISTA DE ERROS'], ['💔', '186: DOR REAL'], W(6, 14, 'real'));
F(T(6, 15), 'v37', { txt: 'PARAR NÃO MATOU O CANAL', tt: W(6, 15, 'matou'), fs: 105, cor: 'v' });
F(T(6, 16), 'escadas', { txt: 'VOLTAR COM TEMA FORTE', tt: W(6, 16, 'forte'), fs: 110, cor: 'a', kb: 'in' });

/* ===== BLOCO 7: o que aprendemos ===== */
CANTO(T(7, 0), 'aprendemos');
F(T(7, 0), 'v14', { txt: 'O QUE O TESTE ENSINA', tt: W(7, 0, 'ensina'), fs: 110, tr: 'flash' });
F(T(7, 1), 'v38', { txt: 'FREQUÊNCIA SOZINHA NÃO CRESCE', tt: W(7, 1, 'crescer'), fs: 90, cor: 'a' });
VS(T(7, 2), ['😮‍💨', 'MAIS TRABALHO'], ['🟰', 'MESMO RESULTADO'], W(7, 2, 'resultado'));
F(T(7, 3), 'escadas', { txt: 'UM VÍDEO PUXA TUDO', tt: W(7, 3, 'funciona'), fs: 110, cor: 'a' });
F(T(7, 4), 'v34', { txt: 'TEMA FORTE > HORÁRIO ESPERTO', tt: W(7, 4, 'esperto'), fs: 95, cor: 'v' });
VS(T(7, 5), ['📅', 'CONSTÂNCIA'], ['🏃', 'PRESSA'], W(7, 5, 'pressa'));
F(T(7, 6), 'v12', { txt: 'MESMO DIA: O PÚBLICO SABE', tt: W(7, 6, 'voltar'), fs: 95 });
F(T(7, 7), 'v23', { txt: 'O MÁXIMO POSSÍVEL SÓ CANSA', tt: W(7, 7, 'cansa'), fs: 100, cor: 'r' });
F(T(7, 8), 'v33', { txt: 'PRESSA PIORA O TEMA', tt: W(7, 8, 'baixo'), fs: 110, cor: 'a' });
F(T(7, 9), 'v24', { txt: 'FAZ O QUE DÁ TEMPO', tt: W(7, 9, 'pena'), fs: 110 });
F(T(7, 10), 'v39', { txt: '4. UMA COISA BOA', tt: W(7, 10, 'boa'), fs: 120, cor: 'v' });
NUM(T(7, 11), 23, { suf: ' VÍDEOS', lab: 'pra enxergar o padrão', dc: 0.4, cor: 'v' });
F(T(7, 12), 'v37', { txt: 'NÃO FOI TEMPO PERDIDO', tt: W(7, 12, 'perdido'), fs: 110 });
VS(T(7, 13), ['📊', 'NÚMEROS'], ['🤷', 'ACHISMO'], W(7, 13, 'achismo'));
F(T(7, 14), 'v27', { txt: 'UM CANAL SÓ, POUCAS SEMANAS', tt: W(7, 14, 'semanas'), fs: 100 });
F(T(7, 15), 'v31', { txt: 'NÃO É REGRA DO YOUTUBE', tt: W(7, 15, 'regra'), fs: 110, cor: 'r' });
F(T(7, 16), 'v15', { txt: 'MAS É UM DADO REAL', tt: W(7, 16, 'real'), fs: 115, cor: 'v' });

/* ===== BLOCO 8: o que mudou ===== */
CANTO(T(8, 0), 'o que mudou');
F(T(8, 0), 'escadas', { txt: 'O CANAL MUDOU O RITMO', tt: W(8, 0, 'ritmo'), fs: 110, tr: 'flash', kb: 'in' });
NUM(T(8, 1), 3, { suf: ' LONGOS', lab: 'por semana', cor: 'a' });
CARTAS(T(8, 2), [['📅', 'terça', W(8, 2, 'terca')], ['📅', 'quinta', W(8, 2, 'quinta')], ['📅', 'sábado', W(8, 2, 'sabado')]], { titulo: 'AO MEIO-DIA', bg: COR.ver });
VS(T(8, 3), ['🎬', 'MENOS VÍDEOS'], ['🧠', 'MAIS TEMPO PRO TEMA'], W(8, 3, 'tema'));
F(T(8, 4), 'v16', { txt: 'SHORTS NOS OUTROS DIAS', tt: W(8, 4, 'dias'), fs: 110 });
CARTAS(T(8, 5), [['📱', 'segunda', W(8, 5, 'segunda')], ['📱', 'quarta', W(8, 5, 'quarta')], ['📱', 'sexta', W(8, 5, 'sexta')]], { bg: COR.azu });
F(T(8, 6), 'v34', { txt: 'CADA UM FUNCIONA SOZINHO', tt: W(8, 6, 'sozinho'), fs: 105, cor: 'a' });
F(T(8, 7), 'v00', { txt: 'TEMAS DO EXPERIMENTO 🧪', tt: W(8, 7, 'experimento'), fs: 110, cor: 'a' });
CARTAS(T(8, 8), [['🧪', 'o que foi testado', W(8, 8, 'testado')], ['📊', 'o número', W(8, 8, 'numero')], ['💡', 'o que aprendemos', W(8, 8, 'aprendemos')]], { bg: COR.roxo });
F(T(8, 9), 'v15', { txt: 'NENHUM OUTRO CANAL TEM', tt: W(8, 9, 'tem'), fs: 110, cor: 'v' });
F(T(8, 10), 'v27', { txt: 'SE VOCÊ ESTÁ COMEÇANDO', tt: W(8, 10, 'comecando'), fs: 105 });
VS(T(8, 11), ['❌', 'DURA 2 SEMANAS'], ['✅', 'DURA MESES'], W(8, 11, 'semanas'));
NUM(T(8, 12), 1, { suf: ' POR SEMANA', lab: 'pode ser', dc: 0.3 });
NUM(T(8, 13), 2, { suf: ' POR SEMANA', lab: 'pode ser', dc: 0.3 });
F(T(8, 14), 'v36', { txt: 'SOBRAR TEMPO PRO TEMA', tt: W(8, 14, 'tema'), fs: 110, cor: 'a' });
F(T(8, 15), 'v15', { txt: 'NÚMEROS ABERTOS', tt: W(8, 15, 'abertos'), fs: 120, cor: 'v' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
F(T(9, 0), 'v14', { txt: 'RESUMINDO', tt: W(9, 0, 'resumindo'), fs: 140, tr: 'flash' });
NUM(T(9, 1), 36, { suf: ' HORAS', lab: '1 longo a cada, por 2 semanas', dc: 0.4 });
F(T(9, 2), 'v38', { txt: 'MENOS VIEWS POR VÍDEO', tt: W(9, 2, 'menos'), fs: 110, cor: 'r' });
F(T(9, 3), 'v23', { txt: 'O TRABALHO APERTOU', tt: W(9, 3, 'apertou'), fs: 115 });
F(T(9, 4), 'v33', { txt: 'TEMAS MAIS FRACOS', tt: W(9, 4, 'fracos'), fs: 115, cor: 'r' });
F(T(9, 5), 'v35', { txt: 'UM TEMA QUE MEXE', tt: W(9, 5, 'mexe'), fs: 115, cor: 'a' });
VS(T(9, 6), ['➕', 'POSTAR MAIS'], ['⭐', 'POSTAR MELHOR'], W(9, 6, 'melhor'));
F(T(9, 7), 'v34', { txt: 'AGORA EU QUERO SABER', tt: W(9, 7, 'voce'), fs: 105 });
F(T(9, 8), 'v12', { txt: 'QUANTOS POR SEMANA?', tt: W(9, 8, 'automatico'), fs: 110, cor: 'a' });
F(T(9, 9), 'whatsapp', { txt: 'ME CONTA NOS COMENTÁRIOS', tt: W(9, 9, 'comentarios'), fs: 100 });
F(T(9, 10), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 10, 'leio'), cor: 'v' });
F(T(9, 11), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 11, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
