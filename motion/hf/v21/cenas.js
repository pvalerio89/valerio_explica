/* Vídeo 21: o experimento, canal feito com IA (43 dias, 47 vídeos, 35 inscritos; números reais da API em 10/12/2026).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);

/* ===== BLOCO 1: gancho ===== */
NUM(T(1, 0), 43, { suf: ' DIAS', lab: 'de canal', tr: 'flash', cor: 'a' });
NUM(T(1, 1), 47, { suf: ' VÍDEOS', lab: 'publicados', tr: 'punch' });
NUM(T(1, 2), 35, { suf: ' INSCRITOS', lab: 'os números reais', tr: 'punch', cor: 'v' });
F(T(1, 3), 'v15', { txt: 'OS NÚMEROS REAIS DESTE CANAL', tt: W(1, 3, 'reais'), fs: 90, cor: 'a', kb: 'in' });
F(T(1, 4), 'v10', { txt: 'FEITO COM IA 🤖', tt: W(1, 4, 'inteligencia'), fs: 120, cor: 'a' });
CARTAS(T(1, 5), [['✍️', 'roteiro', W(1, 5, 'roteiro')], ['🎙️', 'voz', W(1, 5, 'voz')], ['🖼️', 'imagens', W(1, 5, 'imagens')], ['🎬', 'edição', W(1, 5, 'edicao')]], { bg: COR.roxo });
F(T(1, 6), 'v32', { txt: 'TUDO PASSA POR IA', tt: W(1, 6, 'ia'), fs: 115 });
F(T(1, 7), 'v36', { txt: 'O TESTE', tt: W(1, 7, 'simples'), cor: 'a' });
F(T(1, 8), 'v00', { txt: 'SÓ COM FERRAMENTAS QUE TODO MUNDO TEM', tt: W(1, 8, 'hoje'), fs: 85 });
F(T(1, 9), 'v24', { txt: 'A RESPOSTA NÃO É A DA INTERNET', tt: W(1, 9, 'vender'), fs: 95, cor: 'r' });
F(T(1, 10), 'v38', { txt: 'NÃO TEVE EXPLOSÃO', tt: W(1, 10, 'explosao'), fs: 115, cor: 'r' });
F(T(1, 11), 'v35', { txt: 'NADA DE 1 MILHÃO', tt: W(1, 11, 'milhao'), fs: 115 });
F(T(1, 12), 'v39', { txt: 'MAS TEVE O QUE FUNCIONOU', tt: W(1, 12, 'funcionou'), fs: 100, cor: 'v' });
F(T(1, 13), 'v09', { txt: 'E O QUE DEU ZERO', tt: W(1, 13, 'zero'), fs: 115, cor: 'r' });
F(T(1, 14), 'v34', { txt: 'HOJE EU ABRO TUDO', tt: W(1, 14, 'tudo'), fs: 110, cor: 'a' });
CARTAS(T(1, 15), [['⚙️', 'como é feito', W(1, 15, 'feito')], ['📊', 'os números', W(1, 15, 'numeros')], ['✅', 'o que deu certo', W(1, 15, 'certo')], ['❌', 'o que deu errado', W(1, 15, 'errado')]], { bg: COR.azu });
F(T(1, 16), 'relogio', { txt: '43 DIAS PRA TE POUPAR MESES', tt: W(1, 16, 'meses'), fs: 95, cor: 'a', kb: 'in' });

/* ===== BLOCO 2: como é feito ===== */
CANTO(T(2, 0), 'por trás');
F(T(2, 0), 'v00', { txt: 'COMO FUNCIONA POR TRÁS', tt: W(2, 0, 'tras'), fs: 105, tr: 'flash' });
F(T(2, 1), 'v36', { txt: 'COMEÇA COM UM TEMA', tt: W(2, 1, 'tema'), fs: 110 });
F(T(2, 2), 'v14', { txt: 'A IA PESQUISA E ESCREVE', tt: W(2, 2, 'roteiro'), fs: 105, cor: 'a' });
F(T(2, 3), 'v10', { txt: 'DEPOIS, A VOZ 🎙️', tt: W(2, 3, 'voz') });
F(T(2, 4), 'fone', { txt: 'VOZ DE IA, PLANO GRÁTIS', tt: W(2, 4, 'gratis'), fs: 105, cor: 'v' });
NUM(T(2, 5), 10, { suf: ' PEDIDOS', lab: 'por dia, o limite', dc: 0.4, cor: 'r' });
F(T(2, 6), 'v27', { txt: 'POUCOS BLOCOS GRANDES', tt: W(2, 6, 'blocos'), fs: 110 });
F(T(2, 7), 'v37', { txt: 'IMAGENS: GOOGLE FLOW', tt: W(2, 7, 'flow'), fs: 110, cor: 'a' });
F(T(2, 8), 'v34', { txt: 'O CAPUZ VIROU A CARA DO CANAL', tt: W(2, 8, 'cara'), fs: 95 });
F(T(2, 9), 'v26', { txt: 'NÃO É PROGRAMA DE ARRASTAR', tt: W(2, 9, 'arrastar'), fs: 100, cor: 'r' });
CARTAS(T(2, 10), [['🧩', 'monta a cena', W(2, 10, 'cena')], ['⏱️', 'texto na hora da fala', W(2, 10, 'fala')], ['✨', 'transições', W(2, 10, 'transicoes')]], { titulo: 'A IA ESCREVE O CÓDIGO', bg: COR.esc });
F(T(2, 11), 'v15', { txt: 'ENVIADO SOZINHO, COM HORÁRIO MARCADO', tt: W(2, 11, 'horario'), fs: 85, cor: 'v' });
F(T(2, 12), 'v36', { txt: 'E O HUMANO?', tt: W(2, 12, 'humano'), fs: 130, cor: 'a' });
CARTAS(T(2, 13), [['🧭', 'escolhe o rumo', W(2, 13, 'rumo')], ['👍', 'aprova', W(2, 13, 'aprova')], ['🔧', 'corrige', W(2, 13, 'corrige')]], { bg: COR.ver });
F(T(2, 14), 'v38', { txt: 'PORQUE SAI TORTO', tt: W(2, 14, 'torto'), fs: 115, cor: 'r' });
F(T(2, 15), 'v19', { txt: 'A VOZ FALHA', tt: W(2, 15, 'falhar'), cor: 'r' });
F(T(2, 16), 'relogio', { txt: 'ACESSO VENCE, VÍDEO ATRASA', tt: W(2, 16, 'atrasar'), fs: 100, cor: 'r' });
F(T(2, 17), 'v35', { txt: 'NÃO É BOTÃO MÁGICO', tt: W(2, 17, 'magico'), fs: 110 });
F(T(2, 18), 'v32', { txt: 'LINHA DE PRODUÇÃO + ALGUÉM DE OLHO 👁️', tt: W(2, 18, 'olho'), fs: 85, cor: 'a' });

/* ===== BLOCO 3: números gerais ===== */
CANTO(T(3, 0), 'os números');
F(T(3, 0), 'v15', { txt: 'OS NÚMEROS', tt: W(3, 0, 'numeros'), fs: 130, tr: 'flash', cor: 'a' });
F(T(3, 1), 'v00', { txt: 'DIRETO DO YOUTUBE', tt: W(3, 1, 'youtube'), fs: 110 });
VS(T(3, 2), ['🎬', '19 LONGOS'], ['📱', '28 SHORTS'], W(3, 2, 'shorts'));
NUM(T(3, 3), 4286, { suf: ' VIEWS', lab: 'somando tudo', dc: 0.5 });
NUM(T(3, 4), 35, { suf: ' INSCRITOS', lab: 'em 43 dias', cor: 'v' });
F(T(3, 5), 'v36', { txt: 'PARECE POUCO?', tt: W(3, 5, 'pouco'), fs: 120 });
F(T(3, 6), 'v38', { txt: 'É POUCO', tt: W(3, 6, 'pouco'), fs: 140, cor: 'r' });
F(T(3, 7), 'v24', { txt: 'O TOTAL NÃO IMPORTA TANTO', tt: W(3, 7, 'total'), fs: 100 });
F(T(3, 8), 'v14', { txt: 'A MEDIANA', tt: W(3, 8, 'mediana'), fs: 130, cor: 'a' });
F(T(3, 9), 'v30', { txt: 'O VÍDEO DO MEIO', tt: W(3, 9, 'meio'), fs: 115 });
TEXTO(T(3, 10), [['PIOR', W(3, 10, 'pior'), 'r'], ['→', W(3, 10, 'pro')], ['MEIO', W(3, 10, 'centro'), 'a'], ['→', W(3, 10, 'centro') + 0.2], ['MELHOR', W(3, 10, 'centro') + 0.4, 'v']], { bg: COR.esc, fs: 130 });
NUM(T(3, 11), 68, { suf: ' VIEWS', lab: 'mediana dos longos', cor: 'a' });
NUM(T(3, 12), 20, { suf: ' VIEWS', lab: 'mediana dos Shorts', cor: 'r' });
F(T(3, 13), 'escadas', { txt: 'A MÉDIA ENGANA', tt: W(3, 13, 'engana'), fs: 115, cor: 'r', kb: 'in' });
F(T(3, 14), 'v24', { txt: 'O VÍDEO COMUM, SEM SORTE', tt: W(3, 14, 'sorte'), fs: 100 });
F(T(3, 15), 'v09', { txt: 'POUCAS DEZENAS DE PESSOAS', tt: W(3, 15, 'dezenas'), fs: 100, cor: 'r' });
F(T(3, 16), 'v37', { txt: 'NORMAL PRA CANAL NOVO', tt: W(3, 16, 'normal'), fs: 110, cor: 'v' });
F(T(3, 17), 'v27', { txt: 'QUASE TODO CANAL COMEÇA ASSIM', tt: W(3, 17, 'assim'), fs: 95 });
F(T(3, 18), 'v36', { txt: 'O QUE VOCÊ FAZ COM ISSO', tt: W(3, 18, 'informacao'), fs: 105, cor: 'a' });
F(T(3, 19), 'whatsapp', { txt: 'E OS COMENTÁRIOS?', tt: W(3, 19, 'comentarios'), fs: 110 });
NUM(T(3, 20), 5, { suf: '', lab: 'comentários', dc: 0.3, cor: 'r', tr: 'punch' });
F(T(3, 21), 'v38', { txt: '5 NO CANAL INTEIRO', tt: W(3, 21, 'inteiro'), fs: 115, cor: 'r' });
F(T(3, 22), 'v14', { txt: 'PRIMEIRO APRENDIZADO', tt: W(3, 22, 'aprendizado'), fs: 110, cor: 'a' });
VS(T(3, 23), ['⚡', 'PRODUZIR: FÁCIL'], ['🛑', 'FAZER PARAR E CONVERSAR: DIFÍCIL'], W(3, 24, 'dificil'));
F(T(3, 25), 'v30', { txt: 'UM PADRÃO BEM CLARO', tt: W(3, 25, 'padrao'), fs: 110, cor: 'a' });
F(T(3, 26), 'v36', { txt: 'AQUI FICA INTERESSANTE', tt: W(3, 26, 'interessante'), fs: 105 });

/* ===== BLOCO 4: o que deu certo no longo ===== */
CANTO(T(4, 0), 'deu certo');
F(T(4, 0), 'v35', { txt: '"15 NICHOS CHATOS"', tt: W(4, 0, 'chatos'), fs: 120, cor: 'a', tr: 'flash' });
NUM(T(4, 1), 862, { suf: ' VIEWS', lab: 'o melhor vídeo longo', cor: 'v', tr: 'punch' });
F(T(4, 2), 'v39', { txt: '+10x A MEDIANA', tt: W(4, 2, 'mediana'), fs: 130, cor: 'v' });
F(T(4, 3), 'v36', { txt: 'POR QUE ESSE?', tt: W(4, 3, 'funcionou'), fs: 125 });
F(T(4, 4), 'cofre', { txt: '1. FALA DE DINHEIRO 💰', tt: W(4, 4, 'dinheiro'), fs: 110, cor: 'a' });
F(T(4, 5), 'v02', { txt: 'QUANTO PAGA', tt: W(4, 5, 'paga'), fs: 125 });
F(T(4, 6), 'v27', { txt: 'INTERESSA A QUASE TODO MUNDO', tt: W(4, 6, 'interessa'), fs: 95 });
F(T(4, 7), 'v24', { txt: '2. VAI CONTRA O ESPERADO', tt: W(4, 7, 'esperado'), fs: 105, cor: 'a' });
F(T(4, 8), 'v01', { txt: 'ENTRETENIMENTO DÁ DINHEIRO?', tt: W(4, 8, 'dinheiro'), fs: 95 });
F(T(4, 9), 'v11', { txt: 'O CHATO PAGA MAIS', tt: W(4, 9, 'paga'), fs: 120, cor: 'v' });
F(T(4, 10), 'v35', { txt: '3. A THUMBNAIL', tt: W(4, 10, 'thumbnail'), fs: 120, cor: 'a' });
CARTAS(T(4, 11), [['🧍', 'personagem grande', W(4, 11, 'grande')], ['😱', 'reação forte', W(4, 11, 'forte')], ['🔤', 'texto curto', W(4, 11, 'curto')]], { bg: COR.lar });
F(T(4, 12), 'v36', { txt: 'O QUE ELE NÃO É', tt: W(4, 12, 'nao'), fs: 115 });
F(T(4, 13), 'v26', { txt: 'NÃO É AULA', tt: W(4, 13, 'aula'), fs: 130, cor: 'r' });
F(T(4, 14), 'v23', { txt: '"APRENDA OS 5 PASSOS" ❌', tt: W(4, 14, 'passos'), fs: 100, cor: 'r' });
F(T(4, 15), 'v30', { txt: 'MOSTRA O QUE A PESSOA NÃO SABIA', tt: W(4, 15, 'sabia'), fs: 90, cor: 'v' });
F(T(4, 16), 'v15', { txt: 'OS OUTROS ACIMA DA MÉDIA', tt: W(4, 16, 'media'), fs: 100 });
NUM(T(4, 17), 148, { suf: ' VIEWS', lab: 'negócios com um canal', dc: 0.4, cor: 'v' });
NUM(T(4, 18), 143, { suf: ' VIEWS', lab: 'quantas vezes postar por semana', dc: 0.4, cor: 'v' });
CARTAS(T(4, 19), [['💰', 'dinheiro', W(4, 19, 'dinheiro')], ['🔥', 'opinião', W(4, 19, 'opiniao')], ['🎯', 'resposta direta', W(4, 19, 'resposta')]], { titulo: 'O PADRÃO', bg: COR.ver });

/* ===== BLOCO 5: Shorts ===== */
CANTO(T(5, 0), 'shorts');
F(T(5, 0), 'v16', { txt: 'NOS SHORTS, MAIS CLARO AINDA', tt: W(5, 0, 'claro'), fs: 95, tr: 'flash' });
F(T(5, 1), 'v09', { txt: '"POSTAR TODO DIA PODE MATAR SEU CANAL"', tt: W(5, 1, 'matar'), fs: 85, cor: 'a' });
NUM(T(5, 2), 871, { suf: ' VIEWS', lab: 'o melhor Short', cor: 'v', tr: 'punch' });
F(T(5, 3), 'v39', { txt: 'MAIS QUE VÁRIOS LONGOS JUNTOS', tt: W(5, 3, 'juntos'), fs: 95, cor: 'v' });
F(T(5, 4), 'relogio', { txt: '"O QUE NÃO CONTA COMO HORA ASSISTIDA"', tt: W(5, 4, 'assistida'), fs: 80 });
NUM(T(5, 5), 310, { suf: ' VIEWS', lab: 'o segundo melhor', dc: 0.4, cor: 'v' });
F(T(5, 6), 'v36', { txt: 'O QUE TÊM EM COMUM?', tt: W(5, 6, 'comum'), fs: 110 });
F(T(5, 7), 'v34', { txt: 'FRASE FORTE NO 1º SEGUNDO', tt: W(5, 7, 'segundo'), fs: 100, cor: 'a' });
F(T(5, 8), 'v24', { txt: 'DÁ VONTADE DE DISCORDAR', tt: W(5, 8, 'discordar'), fs: 105 });
TEXTO(T(5, 9), [['POSTAR', W(5, 9, 'postar')], ['TODO', W(5, 9, 'todo')], ['DIA', W(5, 9, 'dia')], ['MATA?', W(5, 9, 'matar'), 'r']], { bg: COR.esc, fs: 170 });
F(T(5, 10), 'v35', { txt: 'COMO ASSIM?', tt: W(5, 10, 'assim'), fs: 130, cor: 'a' });
F(T(5, 11), 'v20', { txt: 'EU ACHAVA QUE ERA BOM', tt: W(5, 11, 'bom'), fs: 105 });
F(T(5, 12), 'v38', { txt: 'OS QUE FORAM MAL', tt: W(5, 12, 'mal'), fs: 115, cor: 'r' });
F(T(5, 13), 'v33', { txt: 'SÓ UM PEDAÇO DO LONGO ✂️', tt: W(5, 13, 'pedaco'), fs: 105, cor: 'r' });
F(T(5, 14), 'v09', { txt: 'SOZINHOS, FICAVAM SOLTOS', tt: W(5, 14, 'soltos'), fs: 105 });
F(T(5, 15), 'v37', { txt: 'O SHORT FUNCIONA SOZINHO', tt: W(5, 15, 'sozinho'), fs: 105, cor: 'v' });
F(T(5, 16), 'v28', { txt: 'NÃO É TRAILER', tt: W(5, 16, 'trailer'), fs: 125, cor: 'r' });
F(T(5, 17), 'v39', { txt: 'UMA IDEIA COMPLETA', tt: W(5, 17, 'completa'), fs: 115, cor: 'a' });
F(T(5, 18), 'v34', { txt: 'E TEM UM BÔNUS 🎁', tt: W(5, 18, 'bonus') });
F(T(5, 19), 'v28', { txt: 'SHORT → CANAL → LONGO', tt: W(5, 19, 'longos'), fs: 110, cor: 'v' });
F(T(5, 20), 'equipe', { txt: 'UM AJUDA O OUTRO', tt: W(5, 20, 'longo'), fs: 115 });

/* ===== BLOCO 6: o que deu errado ===== */
CANTO(T(6, 0), 'deu errado');
F(T(6, 0), 'v38', { txt: 'A PARTE QUE DÓI', tt: W(6, 0, 'doi'), fs: 120, cor: 'r', tr: 'flash' });
F(T(6, 1), 'v19', { txt: 'O QUE DEU ERRADO', tt: W(6, 1, 'errado'), fs: 115, cor: 'r' });
F(T(6, 2), 'relogio', { txt: '"4.000 HORAS ANTES DE FEVEREIRO"', tt: W(6, 2, 'fevereiro'), fs: 85 });
NUM(T(6, 3), 6, { suf: ' VIEWS', lab: 'o pior vídeo longo', cor: 'r', tr: 'punch' });
F(T(6, 4), 'v38', { txt: 'SEIS.', tt: W(6, 4, 'seis'), fs: 160, cor: 'r' });
F(T(6, 5), 'v09', { txt: '"7 ERROS": 11 VIEWS', tt: W(6, 5, 'onze'), fs: 115, cor: 'r' });
F(T(6, 6), 'v15', { txt: '"5 NÚMEROS DO STUDIO": 13', tt: W(6, 6, 'treze'), fs: 105, cor: 'r' });
F(T(6, 7), 'v36', { txt: 'O QUE TÊM EM COMUM?', tt: W(6, 7, 'comum'), fs: 110 });
F(T(6, 8), 'v23', { txt: 'LISTA DE DICAS GENÉRICA', tt: W(6, 8, 'genericas'), fs: 105, cor: 'r' });
F(T(6, 9), 'oceano', { txt: 'EXISTE EM CENTENAS DE CANAIS', tt: W(6, 9, 'centenas'), fs: 95, kb: 'in' });
F(T(6, 10), 'v24', { txt: 'O PONTO É ESSE', tt: W(6, 10, 'ponto') });
F(T(6, 11), 'v32', { txt: 'A IA ADORA LISTA DE DICAS', tt: W(6, 11, 'dicas'), fs: 100, cor: 'a' });
CARTAS(T(6, 12), [['📋', 'organizada', W(6, 12, 'organizada')], ['✅', 'correta', W(6, 12, 'correta')], ['💡', 'bem explicada', W(6, 12, 'explicada')]], { bg: COR.cre });
F(T(6, 13), 'v32', { txt: 'POR ISSO TODO MUNDO FAZ IGUAL', tt: W(6, 13, 'igual'), fs: 95, cor: 'r' });
F(T(6, 14), 'oceano', { txt: 'POR QUE CLICARIA NO SEU?', tt: W(6, 14, 'clicaria'), fs: 105, cor: 'a' });
F(T(6, 15), 'v19', { txt: 'OUTRO ERRO: O RITMO', tt: W(6, 15, 'ritmo'), fs: 110, cor: 'r' });
NUM(T(6, 16), 36, { suf: ' HORAS', lab: 'um vídeo longo a cada', dc: 0.4 });
F(T(6, 17), 'v33', { txt: 'MAIS VÍDEO NÃO SALVA TEMA FRACO', tt: W(6, 17, 'fracos'), fs: 90, cor: 'r' });
F(T(6, 18), 'v09', { txt: 'SÓ MAIS VÍDEOS COM POUCAS VIEWS', tt: W(6, 18, 'views'), fs: 90 });
F(T(6, 19), 'v38', { txt: 'E A THUMBNAIL PESOU', tt: W(6, 19, 'pesou'), fs: 110, cor: 'r' });
F(T(6, 20), 'v28', { txt: 'FUNDO ESCURO, PERSONAGEM APAGADO', tt: W(6, 20, 'apagado'), fs: 90 });
F(T(6, 21), 'v04', { txt: 'NO CELULAR, NÃO SE VIA 📱', tt: W(6, 21, 'ver'), fs: 100, cor: 'r' });

/* ===== BLOCO 7: o que a IA faz e não faz ===== */
CANTO(T(7, 0), 'a IA');
F(T(7, 0), 'v10', { txt: 'CANAL COM IA: E AÍ?', tt: W(7, 0, 'ia'), fs: 115, tr: 'flash' });
F(T(7, 1), 'v37', { txt: 'FAZ BEM: VOLUME E VELOCIDADE', tt: W(7, 1, 'velocidade'), fs: 95, cor: 'v' });
TEXTO(T(7, 2), [['47', W(7, 2, 'quarenta'), 'a'], ['VÍDEOS', W(7, 2, 'videos')], ['EM', W(7, 2, 'em')], ['43', W(7, 2, 'tres'), 'a'], ['DIAS', W(7, 2, 'dias')]], { bg: COR.ver, fs: 150 });
F(T(7, 3), 'v23', { txt: 'SOZINHO, DIFÍCIL FAZER ISSO', tt: W(7, 3, 'tempo'), fs: 100 });
F(T(7, 4), 'v27', { txt: 'ÓTIMA NAS PARTES CHATAS', tt: W(7, 4, 'chatas'), fs: 105, cor: 'v' });
CARTAS(T(7, 5), [['📝', 'descrição', W(7, 5, 'descricao')], ['✂️', 'cortar Short', W(7, 5, 'cortar')], ['🧩', 'organizar cenas', W(7, 5, 'cenas')], ['⏰', 'publicar no horário', W(7, 5, 'horario')]], { bg: COR.azu });
F(T(7, 6), 'v36', { txt: 'NÃO FAZ: ESCOLHER O TEMA', tt: W(7, 6, 'tema'), fs: 100, cor: 'r' });
F(T(7, 7), 'v32', { txt: 'ESCREVE SOBRE QUALQUER COISA', tt: W(7, 7, 'competencia'), fs: 95 });
F(T(7, 8), 'v04', { txt: 'O QUE FAZ PARAR DE ROLAR?', tt: W(7, 8, 'tela'), fs: 105, cor: 'a' });
F(T(7, 9), 'v15', { txt: 'OS NÚMEROS MOSTRARAM', tt: W(7, 9, 'numeros'), fs: 110 });
F(T(7, 10), 'v26', { txt: 'NÃO OS MAIS BEM FEITOS', tt: W(7, 10, 'feitos'), fs: 105 });
F(T(7, 11), 'v39', { txt: 'OS DE TEMA MAIS FORTE', tt: W(7, 11, 'forte'), fs: 110, cor: 'v' });
F(T(7, 12), 'whatsapp', { txt: 'A IA NÃO CRIA CONVERSA', tt: W(7, 12, 'conversa'), fs: 105, cor: 'r' });
F(T(7, 13), 'v29', { txt: 'FALTOU ALGUÉM DO OUTRO LADO', tt: W(7, 13, 'lado'), fs: 95 });
F(T(7, 14), 'v37', { txt: 'A FERRAMENTA RESOLVE A PRODUÇÃO', tt: W(7, 14, 'producao'), fs: 90, cor: 'v' });
VS(T(7, 15), ['🤖', 'PRODUÇÃO: IA'], ['❤️', 'TEMA E CONEXÃO: VOCÊ'], W(7, 15, 'verdade'));

/* ===== BLOCO 8: o que muda ===== */
CANTO(T(8, 0), 'o que muda');
F(T(8, 0), 'escadas', { txt: 'O QUE MUDA AGORA', tt: W(8, 0, 'agora'), fs: 115, cor: 'a', tr: 'flash', kb: 'in' });
F(T(8, 1), 'v12', { txt: '1. MENOS LONGOS, MAIS ESCOLHIDOS', tt: W(8, 1, 'escolhidos'), fs: 90 });
CARTAS(T(8, 2), [['📅', 'terça', W(8, 2, 'terca')], ['📅', 'quinta', W(8, 2, 'quinta')], ['📅', 'sábado', W(8, 2, 'sabado')]], { titulo: 'AO MEIO-DIA', bg: COR.ver });
F(T(8, 3), 'v16', { txt: '2. SHORTS DE OPINIÃO FORTE', tt: W(8, 3, 'opiniao'), fs: 100, cor: 'a' });
F(T(8, 4), 'v33', { txt: 'NADA DE PEDAÇO SOLTO', tt: W(8, 4, 'solto'), fs: 110, cor: 'r' });
F(T(8, 5), 'v23', { txt: '3. CHEGA DE LISTA GENÉRICA', tt: W(8, 5, 'generica'), fs: 100, cor: 'r' });
F(T(8, 6), 'v00', { txt: 'O EXPERIMENTO POR DENTRO', tt: W(8, 6, 'dentro'), fs: 105, cor: 'a' });
CARTAS(T(8, 7), [['🧪', 'o que foi testado', W(8, 7, 'testado')], ['📊', 'o número', W(8, 7, 'numero')], ['💡', 'o que aprendemos', W(8, 7, 'aprendeu')]], { bg: COR.roxo });
F(T(8, 8), 'v15', { txt: 'OS DADOS DESTE CANAL', tt: W(8, 8, 'dados'), fs: 110, cor: 'v' });
F(T(8, 9), 'v35', { txt: '4. THUMBNAILS NOVAS', tt: W(8, 9, 'thumbnails'), fs: 110, cor: 'a' });
CARTAS(T(8, 10), [['🧍', 'personagem grande', W(8, 10, 'grande')], ['😱', 'reação forte', W(8, 10, 'forte')], ['🔤', 'poucas palavras', W(8, 10, 'palavras')]], { bg: COR.lar });
F(T(8, 11), 'whatsapp', { txt: '5. MAIS CONVERSA', tt: W(8, 11, 'conversa'), fs: 115, cor: 'a' });
F(T(8, 12), 'v29', { txt: 'PERGUNTA FIXADA NOS COMENTÁRIOS 📌', tt: W(8, 12, 'comentarios'), fs: 90 });
F(T(8, 13), 'v39', { txt: 'EU LEIO', tt: W(8, 13, 'leio'), fs: 130, cor: 'v' });
F(T(8, 14), 'v24', { txt: 'DAQUI A ALGUMAS SEMANAS', tt: W(8, 14, 'semanas'), fs: 105 });
VS(T(8, 15), ['📉', 'ANTES'], ['📈', 'DEPOIS DA MUDANÇA'], W(8, 15, 'mudanca'));
F(T(8, 16), 'v15', { txt: 'TUDO ABERTO', tt: W(8, 16, 'aberto'), fs: 130, cor: 'a' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
NUM(T(9, 0), 43, { suf: ' DIAS', lab: 'de canal feito com IA', tr: 'flash', cor: 'a' });
F(T(9, 1), 'v37', { txt: 'PRODUZIR FICOU FÁCIL', tt: W(9, 1, 'facil'), fs: 110, cor: 'v' });
F(T(9, 2), 'v32', { txt: '47 VÍDEOS PROVAM', tt: W(9, 2, 'provam'), fs: 115 });
F(T(9, 3), 'v36', { txt: 'NÃO FOI A QUANTIDADE', tt: W(9, 3, 'quantidade'), fs: 110, cor: 'r' });
CARTAS(T(9, 4), [['🔥', 'tema que mexe', W(9, 4, 'tema')], ['⚡', 'frase forte no começo', W(9, 4, 'frase')], ['👀', 'thumb que se vê de longe', W(9, 4, 'thumbnail')]], { titulo: 'O QUE FEZ DIFERENÇA', bg: COR.ver });
F(T(9, 5), 'v23', { txt: 'O QUE NÃO FUNCIONOU: LISTA DE DICAS', tt: W(9, 5, 'lista'), fs: 85, cor: 'r' });
F(T(9, 6), 'v10', { txt: 'USA A IA PRA PRODUZIR', tt: W(9, 6, 'produzir'), fs: 105, cor: 'a' });
F(T(9, 7), 'v36', { txt: 'GASTA O TEMPO NO TEMA', tt: W(9, 7, 'tema'), fs: 110, cor: 'v' });
F(T(9, 8), 'v34', { txt: 'AGORA EU QUERO SABER', tt: W(9, 8, 'voce'), fs: 105 });
F(T(9, 9), 'v10', { txt: 'VOCÊ ASSISTIRIA UM CANAL FEITO COM IA?', tt: W(9, 9, 'inteligencia'), fs: 85, cor: 'a' });
F(T(9, 10), 'v38', { txt: 'OU PERDE A VONTADE?', tt: W(9, 10, 'vontade'), fs: 110, cor: 'r' });
F(T(9, 11), 'whatsapp', { txt: 'CONTA COM SINCERIDADE', tt: W(9, 11, 'sinceridade'), fs: 105 });
F(T(9, 12), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 12, 'leio'), cor: 'v' });
F(T(9, 13), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 13, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
