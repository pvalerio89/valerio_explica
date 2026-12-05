/* Vídeo 18: como fazer a pessoa assistir mais de um vídeo seu (5 ferramentas grátis).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const FERR = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `ferramenta ${n}/5`);
  NUM(T(b, 0), n, { pre: 'FERRAMENTA ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v36', { txt: 'O CLIQUE É A PARTE MAIS DIFÍCIL', tt: W(1, 0, 'dificil'), fs: 90, tr: 'flash', kb: 'in' });
CARTAS(T(1, 1), [['🔤', 'bom título', W(1, 1, 'titulo')], ['🖼️', 'boa thumbnail', W(1, 1, 'thumbnail')], ['🍀', 'sorte', W(1, 1, 'sorte')]], { bg: COR.roxo });
F(T(1, 2), 'v37', { txt: 'AGORA IMAGINA', tt: W(1, 2, 'imagina'), cor: 'a' });
CARTAS(T(1, 3), [['👆', 'clicou', W(1, 3, 'clicou')], ['👀', 'assistiu até o fim', W(1, 3, 'assistiu')], ['😊', 'gostou', W(1, 3, 'gostou')]], { bg: COR.ver });
F(T(1, 4), 'v38', { txt: 'E FOI EMBORA', tt: W(1, 4, 'embora'), cor: 'r' });
F(T(1, 5), 'oceano', { txt: 'PRO VÍDEO DE OUTRO CANAL', tt: W(1, 5, 'outro'), fs: 100, cor: 'r' });
F(T(1, 6), 'v09', { txt: 'ACONTECE O TEMPO TODO', tt: W(1, 6, 'tempo'), fs: 105 });
F(T(1, 7), 'v38', { txt: 'TODO O TRABALHO... 1 VÍDEO SÓ', tt: W(1, 7, 'so'), fs: 95, cor: 'r' });
NUM(T(1, 8), 3, { pre: '2, ', lab: 'vídeos seguidos = conhece o canal', dc: 0.4 });
F(T(1, 9), 'jarra', { txt: 'COMEÇA A CONFIAR', tt: W(1, 9, 'confiar'), cor: 'v' });
F(T(1, 10), 'v39', { txt: 'SE INSCREVE E VOLTA', tt: W(1, 10, 'volte'), fs: 110, cor: 'v' });
F(T(1, 11), 'cofre', { txt: 'FERRAMENTAS GRÁTIS', tt: W(1, 11, 'gratis'), fs: 110, cor: 'a' });
F(T(1, 12), 'v19', { txt: 'QUASE NINGUÉM USA DIREITO', tt: W(1, 12, 'usa', 1), fs: 100, cor: 'r' });
NUM(T(1, 13), 5, { suf: ' FERRAMENTAS', lab: 'pra assistirem mais de um vídeo seu', tr: 'punch' });
F(T(1, 14), 'v14', { txt: 'CHECKLIST DE 5 MINUTOS', tt: W(1, 14, 'checklist'), fs: 105, cor: 'a' });
TEXTO(T(1, 15), [['CUSTO:', W(1, 15, 'nenhuma')], ['R$', W(1, 15, 'custa')], ['0', W(1, 15, 'nada'), 'v']], { bg: COR.ver, fs: 190 });
F(T(1, 16), 'v00', { txt: 'SÓ UNS MINUTOS', tt: W(1, 16, 'minutos'), cor: 'a' });

/* ===== BLOCO 2: por que importa ===== */
CANTO(T(2, 0), 'por quê?');
F(T(2, 0), 'v36', { txt: 'POR QUE VALE TANTO', tt: W(2, 0, 'pena'), fs: 110, tr: 'flash' });
F(T(2, 1), 'v04', { txt: 'CELULAR NA MÃO, QUERENDO MAIS', tt: W(2, 1, 'mais'), fs: 95 });
F(T(2, 2), 'v35', { txt: 'O CLIQUE MAIS FÁCIL', tt: W(2, 2, 'clique'), cor: 'a' });
F(T(2, 3), 'v37', { txt: 'NÃO PRECISA CONVENCER', tt: W(2, 3, 'convencida'), fs: 105 });
F(T(2, 4), 'v39', { txt: 'ELA JÁ ESTÁ LÁ', tt: W(2, 4, 'la'), cor: 'v' });
F(T(2, 5), 'v28', { txt: 'VOCÊ NÃO OFERECE? O YOUTUBE OFERECE', tt: W(2, 5, 'oferece'), fs: 85 });
F(T(2, 6), 'oceano', { txt: 'O VÍDEO DE OUTRO CANAL', tt: W(2, 6, 'canal'), fs: 105, cor: 'r' });
F(T(2, 7), 'vitrine', { txt: 'PENSA NUMA LOJA 🛍️', tt: W(2, 7, 'loja'), fs: 110 });
F(T(2, 8), 'celloja', { txt: 'COMPROU UMA CAMISETA', tt: W(2, 8, 'camiseta'), fs: 105 });
F(T(2, 9), 'vitrine', { txt: 'ALGO QUE COMBINA, DO LADO DO CAIXA', tt: W(2, 9, 'combina'), fs: 85, cor: 'a', kb: 'in' });
F(T(2, 10), 'v19', { txt: 'NÃO É EMPURRAR', tt: W(2, 10, 'empurrar'), cor: 'r' });
F(T(2, 11), 'escadas', { txt: 'O PRÓXIMO PASSO NATURAL', tt: W(2, 11, 'natural'), fs: 105, cor: 'v' });
F(T(2, 12), 'v27', { txt: 'COM VÍDEO É IGUAL', tt: W(2, 12, 'igual') });
CARTAS(T(2, 13), [['🏃', 'começar a correr', W(2, 13, 'correr')], ['👟', 'o primeiro tênis', W(2, 13, 'tenis')], ['🩹', 'não se machucar', W(2, 13, 'machucar')]], { bg: COR.cre });
F(T(2, 14), 'v25', { txt: 'E TEM UM BÔNUS', tt: W(2, 14, 'bonus'), cor: 'a' });
F(T(2, 15), 'relogio', { txt: 'MAIS TEMPO NO SEU CANAL', tt: W(2, 15, 'tempo'), fs: 105 });
F(T(2, 16), 'v15', { txt: 'SEU CONTEÚDO PRENDE', tt: W(2, 16, 'prende'), fs: 110, cor: 'v' });
F(T(2, 17), 'v37', { txt: 'VAMOS ÀS FERRAMENTAS', tt: W(2, 17, 'ferramentas'), fs: 105, cor: 'a' });

/* ===== BLOCO 3: ferramenta 1, playlists ===== */
FERR(3, 1, 'As playlists', 'v32', 'playlists');
F(T(3, 1), 'v32', { txt: 'UM VÍDEO ATRÁS DO OUTRO', tt: W(3, 1, 'atras'), fs: 105, kb: 'in' });
F(T(3, 2), 'v16', { txt: 'O PRÓXIMO COMEÇA SOZINHO', tt: W(3, 2, 'sozinho'), fs: 105, cor: 'a' });
F(T(3, 3), 'v35', { txt: 'O GRANDE PODER', tt: W(3, 3, 'poder'), cor: 'a' });
F(T(3, 4), 'v36', { txt: 'TIRA A DECISÃO DA PESSOA', tt: W(3, 4, 'decisao'), fs: 105 });
F(T(3, 5), 'v39', { txt: 'O SEU JÁ ESTÁ TOCANDO', tt: W(3, 5, 'tocando'), fs: 110, cor: 'v' });
F(T(3, 6), 'v37', { txt: 'O JEITO CERTO DE MONTAR', tt: W(3, 6, 'montar'), fs: 105 });
F(T(3, 7), 'v14', { txt: 'UM TEMA CLARO', tt: W(3, 7, 'tema'), cor: 'a' });
VS(T(3, 8), ['🗂️', '"TODOS OS MEUS VÍDEOS"'], ['🎯', '"CORRER DO ZERO"'], W(3, 9, 'correr'));
F(T(3, 10), 'v27', { txt: 'PENSA COMO UM CURSO', tt: W(3, 10, 'curso'), fs: 110, cor: 'a' });
CARTAS(T(3, 11), [['1️⃣', 'o que ver primeiro?', W(3, 11, 'primeiro')], ['2️⃣', 'e depois?', W(3, 12, 'depois')]], { bg: COR.roxo });
F(T(3, 13), 'escadas', { txt: 'ORGANIZA NESSA ORDEM', tt: W(3, 13, 'ordem'), fs: 105, kb: 'in' });
F(T(3, 14), 'v14', { txt: 'O TÍTULO DA PLAYLIST IMPORTA', tt: W(3, 14, 'importa'), fs: 100 });
F(T(3, 15), 'v30', { txt: 'AS PALAVRAS QUE PROCURAM', tt: W(3, 15, 'procuram'), fs: 105, cor: 'a' });
F(T(3, 16), 'v30', { txt: 'PLAYLIST APARECE NA BUSCA', tt: W(3, 16, 'busca'), fs: 105, cor: 'v', tr: 'corte' });
F(T(3, 17), 'whatsapp', { txt: 'COMPARTILHA DENTRO DA PLAYLIST', tt: W(3, 17, 'playlist'), fs: 95, cor: 'a' });
F(T(3, 18), 'v32', { txt: 'MODO UM ATRÁS DO OUTRO', tt: W(3, 18, 'outro'), fs: 105 });

/* ===== BLOCO 4: ferramenta 2, tela final ===== */
FERR(4, 2, 'A tela final', 'live', 'tela');
CARTAS(T(4, 1), [['🎬', 'outro vídeo', W(4, 1, 'outro')], ['📃', 'uma playlist', W(4, 1, 'playlist')], ['🔔', 'se inscrever', W(4, 1, 'inscrever')]], { titulo: 'NOS ÚLTIMOS SEGUNDOS', bg: COR.cre });
NUM(T(4, 2), 20, { pre: 'ATÉ ', suf: ' S', lab: 'de tela final', dc: 0.5 });
F(T(4, 3), 'v38', { txt: 'O ERRO: NÃO FALAR NADA', tt: W(4, 3, 'nada'), fs: 105, cor: 'r' });
F(T(4, 4), 'v09', { txt: 'A PESSOA NEM REPARA', tt: W(4, 4, 'repara'), fs: 110 });
F(T(4, 5), 'v37', { txt: 'PREPARA O MOMENTO', tt: W(4, 5, 'momento'), cor: 'a' });
F(T(4, 6), 'v27', { txt: 'O PRÓXIMO PASSO + UM MOTIVO', tt: W(4, 6, 'motivo'), fs: 100 });
F(T(4, 7), 'v29', { txt: '"ESSE VÍDEO AQUI EXPLICA"', tt: W(4, 7, 'explica'), fs: 105, cor: 'a' });
F(T(4, 8), 'v36', { txt: 'ESCOLHE BEM O VÍDEO', tt: W(4, 8, 'escolhe'), fs: 110 });
VS(T(4, 9), ['➡️', 'CONTINUA O ASSUNTO'], ['🤖', 'O YOUTUBE ESCOLHE'], W(4, 11, 'indicado'));
F(T(4, 12), 'v24', { txt: '4, 5 OPÇÕES? NÃO', tt: W(4, 12, 'opcoes'), fs: 110, cor: 'r' });
F(T(4, 13), 'v28', { txt: 'MUITAS ESCOLHAS = NENHUMA', tt: W(4, 13, 'nada'), fs: 100 });
CARTAS(T(4, 14), [['🎬', '1 vídeo', W(4, 14, 'video')], ['🔔', 'inscrição', W(4, 14, 'inscricao')]], { titulo: 'BASTA', bg: COR.ver });
F(T(4, 15), 'live', { txt: 'DEIXA ESPAÇO NO FINAL', tt: W(4, 15, 'espaco'), fs: 105 });
F(T(4, 16), 'v20', { txt: 'NADA IMPORTANTE EMBAIXO', tt: W(4, 16, 'dividida'), fs: 100, cor: 'r' });

/* ===== BLOCO 5: ferramenta 3, cards ===== */
FERR(5, 3, 'Os cards', 'v30', 'cards');
F(T(5, 1), 'v04', { txt: 'O AVISO NO CANTO ↗️', tt: W(5, 1, 'canto'), fs: 110 });
VS(T(5, 2), ['🏁', 'TELA FINAL: NO FIM'], ['📍', 'CARD: ONDE QUISER'], W(5, 4, 'quiser'));
F(T(5, 5), 'v14', { txt: 'QUANDO CITA OUTRO ASSUNTO', tt: W(5, 5, 'cita'), fs: 105, cor: 'a' });
F(T(5, 6), 'v37', { txt: '"JÁ FIZ UM VÍDEO SÓ SOBRE ISSO"', tt: W(5, 6, 'isso'), fs: 95 });
F(T(5, 7), 'v30', { txt: 'APARECE O CARD', tt: W(5, 7, 'card'), cor: 'a', kb: 'in' });
F(T(5, 8), 'escadas', { txt: 'QUER SE APROFUNDAR? TEM CAMINHO', tt: W(5, 8, 'caminho'), fs: 90, cor: 'v' });
F(T(5, 9), 'v27', { txt: 'QUEM NÃO QUER, SEGUE', tt: W(5, 9, 'normalmente'), fs: 105 });
F(T(5, 10), 'v36', { txt: 'CUIDADO', tt: W(5, 10, 'cuidado'), cor: 'r' });
F(T(5, 11), 'v19', { txt: 'CARD NO COMEÇO TIRA A PESSOA', tt: W(5, 11, 'tirar'), fs: 95, cor: 'r' });
F(T(5, 12), 'v38', { txt: 'O VÍDEO ATUAL PERDE', tt: W(5, 12, 'perde'), fs: 110 });
F(T(5, 13), 'v15', { txt: 'DO MEIO PRA FRENTE', tt: W(5, 13, 'frente'), fs: 110, cor: 'a' });
NUM(T(5, 14), 2, { pre: '1 OU ', lab: 'cards por vídeo', dc: 0.4, cor: 'v' });
F(T(5, 15), 'v20', { txt: 'CARD DEMAIS = POLUIÇÃO', tt: W(5, 15, 'poluicao'), fs: 105, cor: 'r' });

/* ===== BLOCO 6: ferramenta 4, página do canal ===== */
FERR(6, 4, 'A página do canal', 'vitrine', 'pagina');
F(T(6, 1), 'v16', { txt: 'CLICA NO NOME DO CANAL', tt: W(6, 1, 'nome'), fs: 105 });
F(T(6, 2), 'vitrine', { txt: 'A SUA VITRINE', tt: W(6, 2, 'vitrine'), cor: 'a', kb: 'in' });
F(T(6, 3), 'v20', { txt: 'BAGUNÇADA', tt: W(6, 3, 'baguncada'), cor: 'r' });
NUM(T(6, 4), 1, { pre: 'PARTE ', lab: 'o vídeo em destaque', dc: 0.4, cor: 'a' });
F(T(6, 5), 'live', { txt: 'GRANDE NO TOPO PRA QUEM NÃO É INSCRITO', tt: W(6, 5, 'inscrito'), fs: 80 });
F(T(6, 6), 'v35', { txt: 'O SEU MELHOR VÍDEO', tt: W(6, 6, 'melhor'), fs: 110, cor: 'a' });
NUM(T(6, 7), 2, { pre: 'PARTE ', lab: 'as seções', dc: 0.4, cor: 'a' });
CARTAS(T(6, 8), [['🔥', 'populares', W(6, 8, 'populares')], ['🎓', 'pra iniciantes', W(6, 8, 'iniciantes')], ['📱', 'Shorts', W(6, 8, 'shorts')]], { titulo: 'PRATELEIRAS', bg: COR.cre });
F(T(6, 9), 'celloja', { txt: 'PENSA COMO VITRINE DE LOJA', tt: W(6, 9, 'loja'), fs: 100 });
F(T(6, 10), 'v36', { txt: 'O QUE FAZ QUERER ENTRAR?', tt: W(6, 10, 'entrar'), fs: 105 });
CARTAS(T(6, 11), [['⭐', 'destaque', W(6, 11, 'destaque')], ['🎓', 'pra começar', W(6, 11, 'comecando')], ['🔥', 'populares', W(6, 11, 'populares')]], { titulo: 'UMA BOA ORDEM', bg: COR.roxo });
F(T(6, 12), 'escadas', { txt: 'UM CAMINHO CLARO', tt: W(6, 12, 'caminho'), cor: 'v' });
F(T(6, 13), 'v14', { txt: 'BANNER E DESCRIÇÃO', tt: W(6, 13, 'banner'), fs: 110 });
F(T(6, 14), 'v29', { txt: 'EM 1 FRASE: POR QUE SE INSCREVER', tt: W(6, 14, 'inscrever'), fs: 90, cor: 'a' });

/* ===== BLOCO 7: ferramenta 5, vídeos em sequência ===== */
FERR(7, 5, 'Vídeos em sequência', 'escadas', 'sequencia');
F(T(7, 1), 'v36', { txt: 'NÃO É UM BOTÃO', tt: W(7, 1, 'botao'), cor: 'a' });
F(T(7, 2), 'v14', { txt: 'É PLANEJAMENTO', tt: W(7, 2, 'planejar'), cor: 'v' });
VS(T(7, 3), ['🧩', 'VÍDEOS SOLTOS'], ['🔗', 'VÍDEOS QUE SE CONECTAM'], W(7, 3, 'conectam'));
F(T(7, 4), 'v08', { txt: 'UM CANAL DE JARDINAGEM 🌱', tt: W(7, 4, 'jardinagem'), fs: 105, kb: 'in' });
CARTAS(T(7, 5), [['🪴', 'o vaso', W(7, 5, 'vaso')], ['🟫', 'a terra', W(7, 6, 'terra')], ['💧', 'quanto regar', W(7, 7, 'regar')]], { bg: COR.ver });
F(T(7, 8), 'escadas', { txt: 'JUNTOS: UM CAMINHO', tt: W(7, 8, 'caminho'), fs: 110, cor: 'a' });
F(T(7, 9), 'v37', { txt: 'UM MOTIVO PRA VER O OUTRO', tt: W(7, 9, 'outro'), fs: 105 });
F(T(7, 10), 'v35', { txt: 'AS FERRAMENTAS FICAM MAIS FORTES', tt: W(7, 10, 'fortes'), fs: 90, cor: 'v' });
F(T(7, 11), 'v32', { txt: 'OU UMA SÉRIE', tt: W(7, 11, 'serie'), cor: 'a' });
TEXTO(T(7, 12), [['PARTE', W(7, 12, 'parte')], ['1,', W(7, 12, 'um'), 'a'], ['PARTE', W(7, 12, 'parte', 1)], ['2', W(7, 12, 'dois'), 'a']], { bg: COR.roxo, fs: 170 });
F(T(7, 13), 'oceano', { txt: 'ASSUNTO GRANDE DEMAIS', tt: W(7, 13, 'grande'), fs: 105 });
F(T(7, 14), 'v27', { txt: 'CADA UM FUNCIONA SOZINHO', tt: W(7, 14, 'sozinho'), fs: 105, cor: 'a' });
F(T(7, 15), 'v16', { txt: 'CAIU NO EPISÓDIO 3', tt: W(7, 15, 'tres'), fs: 110 });
F(T(7, 16), 'v38', { txt: 'NÃO ENTENDEU? FOI EMBORA', tt: W(7, 16, 'embora'), fs: 105, cor: 'r' });
VS(T(7, 17), ['✅', 'COMPLETO SOZINHO'], ['➡️', 'PRÓXIMO PASSO CLARO'], W(7, 17, 'claro'));

/* ===== BLOCO 8: checklist ===== */
CANTO(T(8, 0), 'checklist 5 min');
F(T(8, 0), 'v14', { txt: 'CHECKLIST DE 5 MINUTOS', tt: W(8, 0, 'checklist'), fs: 105, cor: 'a', tr: 'flash' });
NUM(T(8, 1), 1, { pre: 'MINUTO ', lab: 'uma playlist com tema', dc: 0.4, cor: 'a' });
F(T(8, 2), 'v32', { txt: 'NÃO TEM? CRIA', tt: W(8, 2, 'cria'), cor: 'v' });
NUM(T(8, 3), 2, { pre: 'MINUTO ', lab: 'a tela final', dc: 0.4, cor: 'a' });
CARTAS(T(8, 4), [['🎬', 'continua o assunto', W(8, 4, 'continua')], ['🤖', 'ou o mais indicado', W(8, 4, 'indicado')], ['🔔', 'inscrição', W(8, 4, 'inscricao')]], { bg: COR.cre });
NUM(T(8, 5), 3, { pre: 'MINUTO ', lab: 'um card no momento certo', dc: 0.4, cor: 'a' });
F(T(8, 6), 'v37', { txt: 'NÃO TEM? PULA', tt: W(8, 6, 'pula'), cor: 'a' });
NUM(T(8, 7), 4, { pre: 'MINUTO ', lab: 'atualiza os vídeos antigos', dc: 0.4, cor: 'a' });
F(T(8, 8), 'v08', { txt: 'VIDA NOVA PROS VÍDEOS VELHOS', tt: W(8, 8, 'velhos'), fs: 95, cor: 'v', kb: 'in' });
NUM(T(8, 9), 5, { pre: 'MINUTO ', lab: 'confere a descrição', dc: 0.4, cor: 'a' });
F(T(8, 10), 'v04', { txt: 'LINKS NAS PRIMEIRAS LINHAS', tt: W(8, 10, 'linhas'), fs: 100 });
F(T(8, 11), 'v39', { txt: 'PRONTO', tt: T(8, 11) + 0.05, cor: 'v' });
TEXTO(T(8, 12), [['5', W(8, 12, 'cinco'), 'a'], ['MINUTOS', W(8, 12, 'minutos')]], { bg: COR.ver, fs: 200 });
F(T(8, 13), 'v32', { txt: 'ISSO CRIA UMA REDE', tt: W(8, 13, 'rede'), fs: 110, cor: 'a', kb: 'in' });
VS(T(8, 14), ['🆕', 'O NOVO PUXA OS ANTIGOS'], ['📼', 'OS ANTIGOS PUXAM O NOVO'], W(8, 14, 'novo', 1));
F(T(8, 15), 'v35', { txt: 'MAIS VÍDEOS, REDE MAIS FORTE', tt: W(8, 15, 'forte'), fs: 95, cor: 'v' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['AS', W(9, 0, 'as')], ['5', W(9, 0, 'cinco'), 'a'], ['FERRAMENTAS', W(9, 0, 'ferramentas')]], { bg: COR.esc, fs: 150 });
{ const L = [[1, 'v32', '1. PLAYLISTS'], [2, 'live', '2. TELA FINAL'], [3, 'v30', '3. CARDS'], [4, 'vitrine', '4. PÁGINA DO CANAL'], [5, 'escadas', '5. VÍDEOS EM SEQUÊNCIA']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 4 ? 'a' : 'b' }));
}
F(T(9, 6), 'v14', { txt: '+ CHECKLIST DE 5 MIN', tt: W(9, 6, 'checklist'), fs: 105, cor: 'v' });
F(T(9, 7), 'v09', { txt: 'TRAZER GENTE NOVA É DIFÍCIL', tt: W(9, 7, 'dificil'), fs: 100 });
F(T(9, 8), 'v39', { txt: 'SEGURAR QUEM CHEGOU É FÁCIL', tt: W(9, 8, 'facil'), fs: 100, cor: 'v' });
F(T(9, 9), 'v38', { txt: 'QUASE NINGUÉM APROVEITA', tt: W(9, 9, 'aproveita'), fs: 105, cor: 'r' });
F(T(9, 10), 'v32', { txt: '3 VÍDEOS = 1ª PLAYLIST HOJE', tt: W(9, 10, 'playlist'), fs: 100, cor: 'a' });
F(T(9, 11), 'whatsapp', { txt: 'JÁ TEM PLAYLIST?', tt: W(9, 11, 'playlists'), fs: 110, cor: 'a' });
F(T(9, 12), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 12, 'leio'), cor: 'v' });
F(T(9, 13), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 13, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
