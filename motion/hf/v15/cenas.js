/* Vídeo 15: os comentários podem fazer seu canal crescer (5 passos + rotina de 10 minutos).
   Estilo dinâmico (motor do vídeo 10). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const PASSO = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `passo ${n}/5`);
  NUM(T(b, 0), n, { pre: 'PASSO ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v36', { txt: 'O QUE CANAL GIGANTE NÃO CONSEGUE', tt: W(1, 0, 'gigante'), fs: 95, tr: 'flash', kb: 'in' });
F(T(1, 1), 'v27', { txt: 'CONVERSAR COM CADA PESSOA', tt: W(1, 1, 'pessoa'), fs: 105, cor: 'a' });
F(T(1, 2), 'oceano', { txt: 'MILHARES DE COMENTÁRIOS', tt: W(1, 2, 'milhares'), fs: 105, kb: 'in' });
F(T(1, 3), 'v09', { txt: 'O DONO NÃO LÊ', tt: W(1, 3, 'le'), cor: 'r' });
NUM(T(1, 4), 20, { pre: '5, 10, ', lab: 'comentários no seu canal', dc: 0.5 });
F(T(1, 5), 'v39', { txt: 'DÁ PRA RESPONDER TODOS', tt: W(1, 5, 'todos'), fs: 105, cor: 'v' });
F(T(1, 6), 'v35', { txt: 'VANTAGEM ENORME', tt: W(1, 6, 'vantagem'), cor: 'a' });
F(T(1, 7), 'v15', { txt: 'COMENTÁRIO = SÓ UM NÚMERO?', tt: W(1, 7, 'numero'), fs: 100 });
TEXTO(T(1, 8), [['3', W(1, 8, 'tres'), 'v'], ['😀', W(1, 8, 'feliz')]], { bg: COR.ver, fs: 240 });
TEXTO(T(1, 9), [['0', W(1, 9, 'zero'), 'r'], ['😢', W(1, 9, 'triste')]], { bg: COR.verm, fs: 240 });
F(T(1, 10), 'v38', { txt: 'E PRONTO', tt: T(1, 10) + 0.05 });
F(T(1, 11), 'whatsapp', { txt: 'UMA PESSOA PAROU PRA FALAR COM VOCÊ', tt: W(1, 11, 'parou'), fs: 85 });
CARTAS(T(1, 12), [['💥', 'o vídeo mexeu com alguém', W(1, 12, 'mexeu')], ['💡', 'ideia pro próximo roteiro', W(1, 13, 'ideia')], ['🧱', 'o primeiro tijolo da comunidade', W(1, 14, 'tijolo')]], { bg: COR.roxo });
NUM(T(1, 15), 5, { suf: ' PASSOS', lab: 'pra transformar comentário em crescimento', tr: 'punch' });
F(T(1, 16), 'relogio', { txt: 'ROTINA DE 10 MINUTOS', tt: W(1, 16, 'rotina'), fs: 105, cor: 'a' });
F(T(1, 17), 'v38', { txt: 'ZERO COMENTÁRIOS?', tt: W(1, 17, 'nenhum'), fs: 110, cor: 'r' });
F(T(1, 18), 'v37', { txt: 'O PASSO 1 RESOLVE', tt: W(1, 18, 'resolve'), cor: 'v' });

/* ===== BLOCO 2: por que importa ===== */
CANTO(T(2, 0), 'por quê?');
F(T(2, 0), 'v36', { txt: 'POR QUE VALE O SEU TEMPO', tt: W(2, 0, 'tempo'), fs: 105, tr: 'flash' });
NUM(T(2, 1), 1, { pre: 'MOTIVO ', lab: 'o vídeo gerou conversa', dc: 0.4, cor: 'a' });
F(T(2, 2), 'equipe', { txt: 'MAIS TEMPO COM O CONTEÚDO', tt: W(2, 2, 'tempo'), fs: 100 });
F(T(2, 3), 'v29', { txt: 'AS PESSOAS SE IMPORTAM', tt: W(2, 3, 'importam'), fs: 105, cor: 'v' });
NUM(T(2, 4), 2, { pre: 'MOTIVO ', lab: 'quem recebe resposta volta', dc: 0.4, cor: 'a' });
F(T(2, 5), 'v36', { txt: 'PENSA EM VOCÊ', tt: W(2, 5, 'pensa') });
F(T(2, 6), 'whatsapp', { txt: 'O DONO TE RESPONDEU', tt: W(2, 6, 'responde'), fs: 105, cor: 'v' });
F(T(2, 7), 'v16', { txt: 'VOCÊ CLICA COM MAIS VONTADE', tt: W(2, 7, 'clica'), fs: 95 });
NUM(T(2, 8), 3, { pre: 'MOTIVO ', lab: 'pesquisa de mercado', dc: 0.4, cor: 'a' });
TEXTO(T(2, 9), [['DE', T(2, 9) + 0.05], ['GRAÇA', W(2, 9, 'graca'), 'v'], ['🎁', W(2, 9, 'graca') + 0.2]], { bg: COR.ver, fs: 200 });
CARTAS(T(2, 10), [['❓', 'o que não entenderam', W(2, 10, 'entenderam')], ['🎬', 'o que querem ver', W(2, 10, 'querem')], ['🤔', 'a dúvida que ficou', W(2, 10, 'duvida')]], { bg: COR.cre });
F(T(2, 11), 'v14', { txt: 'É SÓ LER', tt: W(2, 11, 'ler'), cor: 'a' });
NUM(T(2, 12), 4, { pre: 'MOTIVO ', lab: 'o mais humano', dc: 0.4, cor: 'a' });
F(T(2, 13), 'v09', { txt: 'FAZER VÍDEO SOZINHO CANSA', tt: W(2, 13, 'cansa'), fs: 100, cor: 'r' });
F(T(2, 14), 'jarra', { txt: 'DÁ ENERGIA PRO PRÓXIMO', tt: W(2, 14, 'energia'), fs: 105, cor: 'v' });
F(T(2, 15), 'v38', { txt: 'FALANDO COM O VAZIO', tt: W(2, 15, 'vazio'), fs: 110, cor: 'r' });
F(T(2, 16), 'v29', { txt: 'NÃO ESTÁ', tt: W(2, 16, 'nao'), cor: 'v' });

/* ===== BLOCO 3: passo 1, pedir do jeito certo ===== */
PASSO(3, 1, 'Pedir do jeito certo', 'v37', 'pede');
F(T(3, 1), 'v34', { txt: '"DEIXA SEU COMENTÁRIO AÍ"', tt: W(3, 1, 'deixa'), fs: 100 });
F(T(3, 2), 'v38', { txt: 'NENHUM MOTIVO PRA ESCREVER', tt: W(3, 2, 'motivo'), fs: 100, cor: 'r' });
TEXTO(T(3, 3), [['COMENTAR', W(3, 3, 'comentar')], ['O', W(3, 3, 'o')], ['QUÊ?', W(3, 3, 'que'), 'a']], { bg: COR.esc, fs: 170 });
F(T(3, 4), 'v09', { txt: 'NÃO ESCREVE NADA', tt: W(3, 4, 'nada'), cor: 'r' });
F(T(3, 5), 'v30', { txt: 'PERGUNTA ESPECÍFICA E FÁCIL', tt: W(3, 5, 'especifica'), fs: 100, cor: 'a' });
F(T(3, 6), 'whatsapp', { txt: 'RESPONDE EM UMA LINHA', tt: W(3, 6, 'linha'), fs: 105 });
VS(T(3, 7), ['😴', '"COMENTA AÍ"'], ['🍝', 'QUAL PRATO VOCÊ QUER APRENDER?'], W(3, 7, 'qual'));
F(T(3, 8), 'v24', { txt: 'QUAL FASE TE FEZ SOFRER?', tt: W(3, 8, 'sofrer'), fs: 105 });
F(T(3, 9), 'v15', { txt: 'QUANTOS COMENTÁRIOS SEU ÚLTIMO VÍDEO TEVE?', tt: W(3, 9, 'teve'), fs: 85, cor: 'a' });
F(T(3, 10), 'v39', { txt: 'MELHOR COM OPÇÕES', tt: W(3, 10, 'opcoes'), cor: 'v' });
TEXTO(T(3, 11), [['A', T(3, 11) + 0.05, 'a'], ['OU', W(3, 11, 'ou')], ['B', W(3, 11, 'b'), 'v']], { bg: COR.roxo, fs: 260 });
VS(T(3, 12), ['⚡', 'CURTO'], ['🎬', 'LONGO'], W(3, 12, 'longo'));
F(T(3, 13), 'v37', { txt: 'A PESSOA SÓ ESCOLHE', tt: W(3, 13, 'escolhe'), fs: 110, cor: 'v' });
F(T(3, 14), 'v15', { txt: 'O LUGAR DA PERGUNTA IMPORTA', tt: W(3, 14, 'lugar'), fs: 100 });
F(T(3, 15), 'relogio', { txt: 'NÃO ESPERA O FIM', tt: W(3, 15, 'fim'), cor: 'r' });
F(T(3, 16), 'v27', { txt: 'NO MEIO, DEPOIS DE UMA OPINIÃO', tt: W(3, 16, 'opiniao'), fs: 95, cor: 'a' });
F(T(3, 17), 'v29', { txt: 'COM VONTADE DE FALAR', tt: W(3, 17, 'falar'), fs: 110 });

/* ===== BLOCO 4: passo 2, responder rápido ===== */
PASSO(4, 2, 'Responder rápido', 'relogio', 'responde');
F(T(4, 1), 'oceano', { txt: 'AS PRIMEIRAS HORAS', tt: W(4, 1, 'horas'), fs: 110, kb: 'in' });
F(T(4, 2), 'live', { txt: 'A CONVERSA GANHA VIDA', tt: W(4, 2, 'vida'), fs: 105, cor: 'v' });
F(T(4, 3), 'equipe', { txt: 'O DONO ESTÁ PRESENTE', tt: W(4, 3, 'presente'), fs: 105 });
F(T(4, 4), 'v00', { txt: 'POSTA QUANDO ESTIVER LIVRE', tt: W(4, 4, 'livre'), fs: 100, cor: 'a' });
F(T(4, 5), 'v09', { txt: 'NÃO LANÇA E SOME', tt: W(4, 5, 'sumir'), cor: 'r' });
F(T(4, 6), 'v37', { txt: 'NÃO PRECISA SER LONGA', tt: W(4, 6, 'longa'), fs: 105 });
TEXTO(T(4, 7), [['SÓ', W(4, 7, 'so')], ['👍', W(4, 7, 'emoji')], ['"VALEU"?', W(4, 7, 'valeu'), 'r']], { bg: COR.verm, fs: 170 });
CARTAS(T(4, 8), [['👀', 'mostra que leu', W(4, 8, 'leu')], ['❓', 'devolve uma pergunta', W(4, 8, 'devolve')]], { titulo: 'RESPOSTA BOA', bg: COR.cre });
F(T(4, 9), 'whatsapp', { txt: '"ESSE TRUQUE ME AJUDOU"', tt: W(4, 9, 'truque'), fs: 105 });
VS(T(4, 10), ['😐', '"VALEU"'], ['💬', '"EM QUAL VÍDEO VOCÊ VAI TESTAR?"'], W(4, 11, 'testar'));
F(T(4, 12), 'v39', { txt: 'PRONTO', tt: T(4, 12) + 0.05, cor: 'v' });
F(T(4, 13), 'v29', { txt: 'MOTIVO PRA VOLTAR', tt: W(4, 13, 'voltar'), cor: 'a' });
F(T(4, 14), 'v27', { txt: 'CHAMA PELO NOME', tt: W(4, 14, 'nome'), cor: 'a' });
F(T(4, 15), 'jarra', { txt: 'NÃO SÓ MAIS UM NÚMERO', tt: W(4, 15, 'numero'), fs: 105 });

/* ===== BLOCO 5: passo 3, comentário fixado ===== */
PASSO(5, 3, 'O comentário fixado', 'v30', 'fixado');
F(T(5, 1), 'v14', { txt: 'SEMPRE NO TOPO 📌', tt: W(5, 1, 'topo'), fs: 110, cor: 'a' });
F(T(5, 2), 'vitrine', { txt: 'O PRIMEIRO QUE TODOS VEEM', tt: W(5, 2, 'primeiro'), fs: 100 });
F(T(5, 3), 'v38', { txt: 'QUASE NINGUÉM USA', tt: W(5, 3, 'usa'), cor: 'r' });
F(T(5, 4), 'v37', { txt: 'FIXA UM COMENTÁRIO SEU', tt: W(5, 4, 'seu'), fs: 105 });
F(T(5, 5), 'v36', { txt: 'UMA PERGUNTA QUE PUXA CONVERSA', tt: W(5, 5, 'conversa'), fs: 95, cor: 'a' });
TEXTO(T(5, 6), [['E', T(5, 6) + 0.05], ['VOCÊ,', W(5, 6, 'voce')], ['JÁ', W(5, 6, 'ja')], ['PASSOU', W(5, 6, 'passou'), 'a'], ['POR', W(5, 6, 'por')], ['ISSO?', W(5, 6, 'isso')]], { bg: COR.roxo, fs: 140 });
F(T(5, 7), 'whatsapp', { txt: 'ME CONTA AQUI EMBAIXO 👇', tt: W(5, 7, 'embaixo'), fs: 100 });
VS(T(5, 8), ['📄', 'COMEÇAR DO ZERO'], ['📌', 'RESPONDER A PERGUNTA'], W(5, 8, 'zero'));
NUM(T(5, 9), 2, { pre: 'USO ', lab: 'um comentário útil', dc: 0.4, cor: 'a' });
CARTAS(T(5, 10), [['✏️', 'uma correção', W(5, 10, 'correcao')], ['➕', 'um complemento', W(5, 10, 'complemento')], ['🔗', 'link de um vídeo', W(5, 10, 'link')]], { bg: COR.cre });
F(T(5, 11), 'v15', { txt: 'EXTENSÃO DO VÍDEO', tt: W(5, 11, 'extensao'), cor: 'v' });
NUM(T(5, 12), 3, { pre: 'USO ', lab: 'o comentário de um espectador', dc: 0.4, cor: 'a', tr: 'punch' });
CARTAS(T(5, 13), [['👍', 'bom', W(5, 13, 'bom')], ['😂', 'engraçado', W(5, 13, 'engracado')], ['🧠', 'pergunta inteligente', W(5, 13, 'inteligente')]], { bg: COR.roxo });
F(T(5, 14), 'v29', { txt: 'A PESSOA SE SENTE RECONHECIDA', tt: W(5, 14, 'reconhecida'), fs: 95, cor: 'v' });
F(T(5, 15), 'relogio', { txt: 'TROCA DE VEZ EM QUANDO', tt: W(5, 15, 'trocar'), fs: 105 });
F(T(5, 16), 'v15', { txt: 'DEPENDE DO MOMENTO', tt: W(5, 16, 'momento'), cor: 'a' });

/* ===== BLOCO 6: passo 4, comentário vira vídeo ===== */
PASSO(6, 4, 'Comentário vira vídeo', 'v10', 'transforme');
F(T(6, 1), 'v30', { txt: 'MUITA GENTE COM A MESMA DÚVIDA', tt: W(6, 1, 'mesma'), fs: 95 });
F(T(6, 2), 'v25', { txt: 'TEMA PRONTO, PÚBLICO GARANTIDO', tt: W(6, 2, 'garantido'), fs: 95, cor: 'a' });
F(T(6, 3), 'v37', { txt: 'FALA DE ONDE VEIO A IDEIA', tt: W(6, 3, 'ideia'), fs: 100 });
F(T(6, 4), 'whatsapp', { txt: '"VEIO DE UM COMENTÁRIO"', tt: W(6, 4, 'comentario'), fs: 105, cor: 'a' });
F(T(6, 5), 'v39', { txt: 'COMENTAR DÁ RESULTADO', tt: W(6, 5, 'resultado'), fs: 105, cor: 'v' });
F(T(6, 6), 'v07', { txt: 'MAIS GENTE VAI PERGUNTAR', tt: W(6, 6, 'perguntar'), fs: 105 });
CARTAS(T(6, 7), [['🎬', 'responder com vídeo', W(6, 7, 'video')], ['📱', 'ou com um Short', W(6, 7, 'short')]], { bg: COR.verm });
F(T(6, 8), 'live', { txt: 'O COMENTÁRIO NA TELA', tt: W(6, 8, 'tela'), fs: 105 });
F(T(6, 9), 'v27', { txt: 'RÁPIDO E CONECTA', tt: W(6, 9, 'conecta'), cor: 'v' });
F(T(6, 10), 'v14', { txt: 'CRIA UMA LISTA', tt: W(6, 10, 'lista'), cor: 'a' });
F(T(6, 11), 'v04', { txt: 'BLOCO DE NOTAS DO CELULAR', tt: W(6, 11, 'notas'), fs: 100 });
F(T(6, 12), 'v00', { txt: 'PERGUNTA BOA? COPIA', tt: W(6, 12, 'copia'), fs: 110 });
F(T(6, 13), 'v35', { txt: 'MAIS IDEIAS DO QUE DÁ PRA GRAVAR', tt: W(6, 13, 'gravar'), fs: 90, cor: 'a' });
F(T(6, 14), 'v36', { txt: 'PERGUNTA REAL = VÍDEO ÚTIL', tt: W(6, 14, 'uteis'), fs: 100 });
F(T(6, 15), 'v38', { txt: 'NÃO FOI VOCÊ QUE IMAGINOU', tt: W(6, 15, 'imaginou'), fs: 100 });
TEXTO(T(6, 16), [['O', W(6, 16, 'o')], ['PÚBLICO', W(6, 16, 'publico'), 'a'], ['TE', W(6, 16, 'te')], ['CONTOU', W(6, 16, 'contou'), 'v']], { bg: COR.ver, fs: 160 });

/* ===== BLOCO 7: passo 5, crítica ===== */
PASSO(7, 5, 'Lidar com crítica', 'v19', 'negativo');
F(T(7, 1), 'v16', { txt: 'ELE VAI APARECER', tt: W(7, 1, 'aparecer'), cor: 'r' });
CARTAS(T(7, 2), [['🛡️', 'se defender', W(7, 2, 'defender')], ['🗯️', 'discutir', W(7, 2, 'discutir')], ['🗑️', 'apagar', W(7, 2, 'apagar')]], { titulo: 'PRIMEIRA REAÇÃO', bg: COR.verm });
TEXTO(T(7, 3), [['CALMA', T(7, 3) + 0.05, 'a'], ['🧘', T(7, 3) + 0.3]], { bg: COR.azu, fs: 220 });
F(T(7, 4), 'v24', { txt: 'NEM TODO NEGATIVO É IGUAL', tt: W(7, 4, 'igual'), fs: 100 });
NUM(T(7, 5), 1, { pre: 'TIPO ', lab: 'a crítica que tem razão', dc: 0.4, cor: 'a' });
CARTAS(T(7, 6), [['❌', 'erro de informação', W(7, 6, 'erro')], ['🔇', 'áudio ruim', W(7, 6, 'audio')], ['😵', 'parte confusa', W(7, 6, 'confusa')]], { bg: COR.cre });
F(T(7, 7), 'v35', { txt: 'ESSA É OURO', tt: W(7, 7, 'ouro'), cor: 'a' });
F(T(7, 8), 'v37', { txt: 'AGRADECE E CORRIGE', tt: W(7, 8, 'corrige'), cor: 'v' });
F(T(7, 9), 'jarra', { txt: 'MAIS CONFIANÇA NO CANAL', tt: W(7, 9, 'confiar'), fs: 105 });
NUM(T(7, 10), 2, { pre: 'TIPO ', lab: 'o que discorda', dc: 0.4, cor: 'a' });
F(T(7, 11), 'v36', { txt: 'PENSA DIFERENTE, MAS É EDUCADA', tt: W(7, 11, 'educada'), fs: 90 });
F(T(7, 12), 'v27', { txt: 'RESPONDE COM RESPEITO', tt: W(7, 12, 'respeito'), fs: 105, cor: 'v' });
F(T(7, 13), 'equipe', { txt: 'DISCUSSÃO BOA AJUDA', tt: W(7, 13, 'interessante'), fs: 110 });
NUM(T(7, 14), 3, { pre: 'TIPO ', lab: 'o que só quer ofender', dc: 0.4, cor: 'r', tr: 'punch' });
CARTAS(T(7, 15), [['🤬', 'xingamento', W(7, 15, 'xingamento')], ['👊', 'ataque pessoal', W(7, 15, 'ataque')], ['🤖', 'spam', W(7, 15, 'spam')]], { bg: COR.esc });
F(T(7, 16), 'v19', { txt: 'NÃO MERECE RESPOSTA', tt: W(7, 16, 'merece'), fs: 105, cor: 'r' });
CARTAS(T(7, 17), [['🗑️', 'remover', W(7, 17, 'remover')], ['🙈', 'ocultar o usuário', W(7, 17, 'ocultar')], ['🚫', 'palavras bloqueadas', W(7, 17, 'bloqueadas')]], { titulo: 'YOUTUBE STUDIO', bg: COR.roxo });
VS(T(7, 18), ['🔥', 'QUEM SÓ QUER BRIGA'], ['🤝', 'QUEM QUER AJUDAR'], W(7, 18, 'ajudar'));
F(T(7, 19), 'v29', { txt: 'PROTEGE A SUA ENERGIA', tt: W(7, 19, 'energia'), fs: 105, cor: 'v' });

/* ===== BLOCO 8: rotina de 10 minutos ===== */
CANTO(T(8, 0), 'rotina 10 min');
F(T(8, 0), 'relogio', { txt: 'A ROTINA PROMETIDA', tt: W(8, 0, 'rotina'), fs: 110, cor: 'a', tr: 'flash' });
NUM(T(8, 1), 10, { suf: ' MIN', lab: 'por dia, nenhum comentário esquecido', tr: 'punch' });
NUM(T(8, 2), 3, { pre: 'MIN 1 A ', lab: 'abre a aba de comentários do Studio', dc: 0.4, cor: 'a' });
F(T(8, 3), 'v15', { txt: 'TODOS OS VÍDEOS NUM LUGAR SÓ', tt: W(8, 3, 'lugar'), fs: 95 });
F(T(8, 4), 'v39', { txt: 'SEM ABRIR VÍDEO POR VÍDEO', tt: W(8, 4, 'abrir'), fs: 100, cor: 'v' });
NUM(T(8, 5), 7, { pre: 'MIN 4 A ', lab: 'responde os novos', dc: 0.4, cor: 'a' });
CARTAS(T(8, 6), [['❓', 'perguntas', W(8, 6, 'pergunta')], ['❤️', 'elogios', W(8, 6, 'elogios')], ['💬', 'o resto', W(8, 6, 'resto')]], { titulo: 'NESSA ORDEM', bg: COR.cre });
F(T(8, 7), 'whatsapp', { txt: 'LEU + DEVOLVEU PERGUNTA', tt: W(8, 7, 'devolveu'), fs: 100, cor: 'a' });
NUM(T(8, 8), 9, { pre: 'MIN 8 A ', lab: 'perguntas boas pra lista de ideias', dc: 0.4, cor: 'a' });
NUM(T(8, 9), 10, { pre: 'MIN ', lab: 'fixar ou remover', dc: 0.4, cor: 'a' });
F(T(8, 10), 'v39', { txt: 'PRONTO', tt: T(8, 10) + 0.05, cor: 'v' });
TEXTO(T(8, 11), [['10', W(8, 11, 'dez'), 'a'], ['MINUTOS', W(8, 11, 'minutos')]], { bg: COR.ver, fs: 200 });
F(T(8, 12), 'v00', { txt: 'POUCOS COMENTÁRIOS? SOBRA TEMPO', tt: W(8, 12, 'sobra'), fs: 90 });
F(T(8, 13), 'marcas', { txt: 'COMENTA EM CANAIS DO SEU NICHO', tt: W(8, 13, 'nicho'), fs: 95, cor: 'a' });
TEXTO(T(8, 14), [['🚫', T(8, 14) + 0.05], ['"VEM', W(8, 14, 'vem')], ['CONHECER', W(8, 14, 'conhecer')], ['MEU', W(8, 14, 'meu')], ['CANAL"', W(8, 14, 'canal'), 'r']], { bg: COR.verm, fs: 140 });
F(T(8, 15), 'vitrine', { txt: 'QUEM JÁ GOSTA DO SEU ASSUNTO', tt: W(8, 15, 'assunto'), fs: 95 });
F(T(8, 16), 'escadas', { txt: 'TODO DIA VIRA HÁBITO', tt: W(8, 16, 'habito'), fs: 105, kb: 'in' });
F(T(8, 17), 'v27', { txt: 'HÁBITO CONSTRÓI COMUNIDADE', tt: W(8, 17, 'comunidade'), fs: 100, cor: 'v' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['OS', W(9, 0, 'os')], ['5', W(9, 0, 'cinco'), 'a'], ['PASSOS', W(9, 0, 'passos')]], { bg: COR.esc });
{ const L = [[1, 'v30', '1. PERGUNTA ESPECÍFICA'], [2, 'relogio', '2. RESPONDE RÁPIDO'], [3, 'v14', '3. COMENTÁRIO FIXADO'], [4, 'v10', '4. COMENTÁRIO VIRA VÍDEO'], [5, 'v24', '5. CRÍTICA X ATAQUE']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 4 ? 'a' : 'b' }));
}
NUM(T(9, 6), 10, { suf: ' MIN', lab: 'por dia', dc: 0.4, cor: 'v' });
F(T(9, 7), 'oceano', { txt: 'CANAL GRANDE TEM ALCANCE', tt: W(9, 7, 'alcance'), fs: 105 });
F(T(9, 8), 'v29', { txt: 'VOCÊ TEM TEMPO PRA CONVERSAR', tt: W(9, 8, 'conversar'), fs: 95, cor: 'a' });
F(T(9, 9), 'v35', { txt: 'USA ESSA VANTAGEM', tt: W(9, 9, 'vantagem'), cor: 'v' });
F(T(9, 10), 'v37', { txt: 'FAZENDO O QUE EU ENSINEI', tt: W(9, 10, 'ensinei'), fs: 105 });
F(T(9, 11), 'v36', { txt: 'QUANTOS COMENTÁRIOS SEU ÚLTIMO VÍDEO TEVE?', tt: W(9, 11, 'teve'), fs: 85, cor: 'a' });
TEXTO(T(9, 12), [['SÓ', W(9, 12, 'so')], ['O', W(9, 12, 'o')], ['NÚMERO', W(9, 12, 'numero'), 'a'], ['👇', W(9, 12, 'embaixo')]], { bg: COR.roxo, fs: 170 });
F(T(9, 13), 'v39', { txt: 'EU LEIO E RESPONDO TODOS', tt: W(9, 13, 'respondo'), fs: 105, cor: 'v' });
F(T(9, 14), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 14, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
