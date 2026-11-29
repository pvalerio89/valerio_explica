/* Vídeo 14: 6 truques de roteiro pra pessoa assistir seu vídeo até o fim.
   Estilo dinâmico (motor do vídeo 10). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const TRUQUE = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `truque ${n}/6`);
  NUM(T(b, 0), n, { pre: 'TRUQUE ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v01', { txt: 'TODO MUNDO FALA DO COMEÇO', tt: W(1, 0, 'comeco'), fs: 100, tr: 'flash', kb: 'in' });
CARTAS(T(1, 1), [['⏱️', 'primeiros segundos', W(1, 1, 'segundos')], ['💬', 'primeira frase', W(1, 1, 'frase')], ['🪝', 'o gancho', W(1, 1, 'gancho')]], { bg: COR.roxo });
F(T(1, 2), 'v37', { txt: 'TUDO ISSO IMPORTA', tt: W(1, 2, 'importa'), cor: 'v' });
F(T(1, 3), 'v36', { txt: 'MAS QUASE NINGUÉM OLHA...', tt: W(1, 3, 'olha'), fs: 105 });
TEXTO(T(1, 4), [['O', T(1, 4) + 0.05], ['MEIO', W(1, 4, 'meio'), 'a'], ['DO', W(1, 4, 'do')], ['VÍDEO', W(1, 4, 'video')]], { bg: COR.esc, fs: 200 });
F(T(1, 5), 'v15', { txt: 'O GRÁFICO DE RETENÇÃO', tt: W(1, 5, 'retencao'), fs: 110 });
F(T(1, 6), 'v15', { txt: 'DESCIDA LENTA ATÉ O FIM', tt: W(1, 6, 'descida'), fs: 105, cor: 'r', kb: 'in', tr: 'corte' });
F(T(1, 7), 'relogio', { txt: 'SAINDO SEM BARULHO', tt: W(1, 7, 'barulho'), fs: 115 });
F(T(1, 8), 'v36', { txt: 'NÃO ODIARAM', tt: W(1, 8, 'odiaram') });
F(T(1, 9), 'v09', { txt: 'SEM MOTIVO PRA FICAR', tt: W(1, 9, 'ficar'), fs: 115, cor: 'r' });
TEXTO(T(1, 10), [['E', T(1, 10) + 0.05], ['ISSO', W(1, 10, 'isso')], ['PESA', W(1, 10, 'pesa'), 'r'], ['⚖️', W(1, 10, 'pesa') + 0.2]], { bg: COR.verm });
F(T(1, 11), 'v32', { txt: 'ASSISTEM MAIS TEMPO...', tt: W(1, 11, 'tempo'), fs: 115 });
F(W(1, 11, 'tende'), 'v07', { txt: '...MOSTRA PRA MAIS GENTE', tt: W(1, 11, 'gente'), fs: 105, cor: 'v' });
NUM(T(1, 12), 6, { suf: ' TRUQUES', lab: 'de roteiro pro meio e o fim do vídeo', tr: 'punch' });
VS(T(1, 13), ['🎥', 'CÂMERA CARA'], ['✍️', 'JEITO DE ESCREVER'], T(1, 14));
F(T(1, 15), 'v37', { txt: 'NESTE PRÓPRIO VÍDEO', tt: W(1, 15, 'proprio'), fs: 115, cor: 'a' });
TEXTO(T(1, 16), [['NO', W(1, 16, 'no')], ['FINAL', W(1, 16, 'final'), 'a'], ['EU', W(1, 16, 'eu')], ['MOSTRO', W(1, 16, 'mostro')], ['👀', W(1, 16, 'onde')]], { bg: COR.roxo, fs: 160 });

/* ===== BLOCO 2: truque 1, loop aberto ===== */
TRUQUE(2, 1, 'O loop aberto', 'v36', 'loop');
F(T(2, 1), 'v14', { txt: 'PERGUNTA AGORA, RESPOSTA DEPOIS', tt: W(2, 1, 'tarde'), fs: 90 });
F(T(2, 2), 'v36', { txt: 'O CÉREBRO ODEIA SEM FINAL', tt: W(2, 2, 'final'), fs: 100, cor: 'r' });
F(T(2, 3), 'v30', { txt: 'QUER SABER A RESPOSTA', tt: W(2, 3, 'resposta'), fs: 110, cor: 'a' });
TEXTO(T(2, 4), [['VOCÊ', W(2, 4, 'voce')], ['ACABOU', W(2, 4, 'acabou')], ['DE', W(2, 4, 'de')], ['VER', W(2, 4, 'ver')], ['UM', W(2, 4, 'um'), 'a']], { bg: COR.ver, fs: 160 });
F(T(2, 5), 'v37', { txt: '"NO FINAL EU MOSTRO"', tt: W(2, 5, 'mostrar'), fs: 115 });
F(T(2, 6), 'v14', { txt: 'ISSO É UM LOOP ABERTO', tt: W(2, 6, 'loop'), fs: 110, cor: 'a' });
F(T(2, 7), 'v25', { txt: 'A RESPOSTA ESTÁ NO FINAL', tt: W(2, 7, 'final'), fs: 105 });
F(T(2, 8), 'v27', { txt: 'NA PRÁTICA', tt: W(2, 8, 'pratica'), cor: 'v' });
F(T(2, 9), 'cofre', { txt: 'ANUNCIA E SEGURA', tt: W(2, 9, 'segura'), cor: 'a' });
F(T(2, 10), 'v26', { txt: '"TEM UM ERRO NESSA RECEITA..."', tt: W(2, 10, 'receita'), fs: 95 });
F(W(2, 10, 'chegar'), 'v12', { txt: '"...JÁ JÁ EU CHEGO NELE"', tt: W(2, 10, 'pouco'), fs: 100, cor: 'a' });
F(T(2, 11), 'v39', { txt: 'PRONTO', tt: T(2, 11) + 0.05, cor: 'v' });
F(T(2, 12), 'v29', { txt: 'MOTIVO PRA CONTINUAR', tt: W(2, 12, 'continuar'), fs: 110 });
TEXTO(T(2, 13), [['LOOP', W(2, 13, 'loop')], ['=', W(2, 13, 'e')], ['PROMESSA', W(2, 13, 'promessa'), 'a']], { bg: COR.verm, fs: 170 });
F(T(2, 14), 'jarra', { txt: 'TEM QUE CUMPRIR', tt: W(2, 14, 'cumprida'), cor: 'v' });
F(T(2, 15), 'v19', { txt: 'SE SENTE ENGANADA', tt: W(2, 15, 'enganada'), cor: 'r' });
F(T(2, 16), 'v38', { txt: 'NÃO ACREDITA MAIS', tt: W(2, 16, 'acredita'), fs: 115, cor: 'r' });
F(T(2, 17), 'v24', { txt: 'LOOP DEMAIS? NÃO', tt: W(2, 17, 'demais'), fs: 115 });
NUM(T(2, 18), 2, { pre: 'NO MÁXIMO ', lab: 'loops por vez', dc: 0.4, cor: 'v' });
F(T(2, 19), 'v09', { txt: 'VIRA ENROLAÇÃO', tt: W(2, 19, 'enrolacao'), cor: 'r' });

/* ===== BLOCO 3: truque 2, mini-ganchos ===== */
TRUQUE(3, 2, 'Mini-ganchos', 'escadas', 'mini');
F(T(3, 1), 'escadas', { txt: 'MOMENTOS DE TRANSIÇÃO', tt: W(3, 1, 'transicao'), fs: 105, kb: 'in' });
F(T(3, 2), 'v28', { txt: 'ACABOU UM, VEM OUTRO', tt: W(3, 2, 'outro'), fs: 110 });
F(T(3, 3), 'v38', { txt: 'É AQUI QUE MAIS SAEM', tt: W(3, 3, 'saem'), fs: 110, cor: 'r' });
F(T(3, 4), 'v09', { txt: 'PARECE QUE ACABOU', tt: W(3, 4, 'acabou'), fs: 115 });
F(T(3, 5), 'v37', { txt: 'UMA FRASE QUE EMPURRA', tt: W(3, 5, 'empurra'), fs: 110, cor: 'a' });
VS(T(3, 6), ['😴', '"BOM, AGORA OUTRA COISA"'], ['🔥', 'ALGO QUE CRIA VONTADE'], W(3, 6, 'vontade'));
CARTAS(T(3, 7), [['⚠️', 'só que isso tem um problema', T(3, 7) + 0.1], ['❌', 'é aqui que a maioria erra', T(3, 8) + 0.1], ['⭐', 'o próximo faz mais diferença', T(3, 9) + 0.1]], { titulo: 'MINI-GANCHOS', bg: COR.cre });
F(T(3, 10), 'v36', { txt: 'PERCEBE A DIFERENÇA?', tt: W(3, 10, 'diferenca'), cor: 'a' });
F(T(3, 11), 'v28', { txt: 'UMA FECHA A PORTA', tt: W(3, 11, 'porta'), cor: 'r', kb: 'esq', css: 'transform-origin:15% 50%' });
F(T(3, 12), 'v28', { txt: 'AS OUTRAS ABREM', tt: W(3, 12, 'abrem'), cor: 'v', kb: 'dir', css: 'transform-origin:85% 50%', tr: 'corte' });
TEXTO(T(3, 13), [['"MAS"', W(3, 13, 'mas'), 'a']], { bg: COR.esc, fs: 260 });
F(T(3, 14), 'v15', { txt: 'MAS TEM UM DETALHE...', tt: W(3, 14, 'detalhe'), fs: 110 });
F(T(3, 15), 'v35', { txt: 'UMA PEQUENA TENSÃO', tt: W(3, 15, 'tensao'), fs: 110, cor: 'a' });
F(T(3, 16), 'v00', { txt: 'CADA ITEM: PRENDE OU PERDE', tt: W(3, 16, 'perder'), fs: 100 });
F(T(3, 17), 'v38', { txt: 'NÃO SÓ O NÚMERO', tt: W(3, 17, 'numero'), cor: 'r' });
F(T(3, 18), 'v37', { txt: 'POR QUE ELE IMPORTA', tt: W(3, 18, 'importa'), cor: 'v' });

/* ===== BLOCO 4: truque 3, exemplo depois de cada ideia ===== */
TRUQUE(4, 3, 'Um exemplo por ideia', 'v14', 'exemplo');
F(T(4, 1), 'v36', { txt: 'IDEIA SOLTA = NÉVOA', tt: W(4, 1, 'imaginar'), fs: 110 });
VS(T(4, 2), ['🌫️', '"MELHORE A COMUNICAÇÃO"'], ['🎯', 'TROQUE A FRASE POR UMA PERGUNTA'], T(4, 3));
F(W(4, 3, 'enxerga'), 'v39', { txt: 'AÍ ELA ENXERGA', tt: W(4, 3, 'enxerga'), cor: 'v' });
F(T(4, 4), 'v06', { txt: 'ABSTRATO VIRA IMAGEM', tt: W(4, 4, 'imagem'), fs: 110, cor: 'a' });
F(T(4, 5), 'v35', { txt: 'IMAGEM SEGURA ATENÇÃO', tt: W(4, 5, 'atencao'), fs: 110 });
F(T(4, 6), 'v37', { txt: 'REPARA NESTE VÍDEO', tt: W(4, 6, 'repara'), fs: 115 });
CARTAS(T(4, 7), [['🍲', 'a receita com um erro', W(4, 7, 'receita')], ['💬', 'a palavra "mas"', W(4, 8, 'mas')]], { bg: COR.roxo });
F(T(4, 9), 'v27', { txt: 'NÃO É POR ACASO', tt: W(4, 9, 'acaso'), cor: 'a' });
F(T(4, 10), 'v07', { txt: 'DO DIA A DIA DO PÚBLICO', tt: W(4, 10, 'publico'), fs: 105 });
CARTAS(T(4, 11), [['💡', 'conta de luz', W(4, 11, 'luz')], ['💳', 'cartão de crédito', W(4, 11, 'cartao')], ['🛒', 'compra do mercado', W(4, 11, 'mercado')]], { titulo: 'CANAL DE FINANÇAS', bg: COR.cre });
F(T(4, 12), 'v24', { txt: 'GAMES: A FASE DIFÍCIL', tt: W(4, 12, 'preso'), fs: 110 });
F(T(4, 13), 'v10', { txt: 'MOSTRA EM VEZ DE FALAR', tt: W(4, 13, 'mostrar'), fs: 105, cor: 'a' });
F(T(4, 14), 'escritorio', { txt: 'ANTES E DEPOIS', tt: W(4, 14, 'antes'), kb: 'out' });
F(T(4, 15), 'v06', { txt: 'OLHOS + OUVIDOS', tt: W(4, 15, 'ouvidos'), cor: 'v' });
F(T(4, 16), 'v11', { txt: 'MARCA CADA CONSELHO', tt: W(4, 16, 'conselho'), fs: 110 });
F(T(4, 17), 'v04', { txt: 'SEM EXEMPLO = DISTRAÇÃO', tt: W(4, 17, 'distrair'), fs: 105, cor: 'r' });

/* ===== BLOCO 5: truque 4, cortar a enrolação ===== */
TRUQUE(5, 4, 'Cortar a enrolação', 'v18', 'enrolacao');
F(T(5, 1), 'v09', { txt: 'TEMPO SEM ENTREGAR NADA', tt: W(5, 1, 'nada'), fs: 105, cor: 'r' });
CARTAS(T(5, 2), [['🔁', 'repetir a ideia', T(5, 2) + 0.1], ['🗣️', 'explicar o que vai explicar', T(5, 3) + 0.1], ['🙏', 'pedir desculpa', T(5, 4) + 0.1], ['📜', 'história sem fim', T(5, 5) + 0.1]], { titulo: 'ENROLAÇÃO', bg: COR.verm, h: 400 });
F(T(5, 6), 'v10', { txt: 'GRAVANDO PARECE POUCO', tt: W(5, 6, 'pouco'), fs: 110 });
NUM(T(5, 7), 15, { suf: ' SEG', lab: 'aqui, ali...', dc: 0.5, cor: 'r' });
F(T(5, 8), 'v16', { txt: 'UM CONVITE PRO CELULAR', tt: W(5, 8, 'celular'), fs: 105, cor: 'r' });
F(T(5, 9), 'v11', { txt: 'TIRA ESSA FRASE: FAZ FALTA?', tt: W(5, 9, 'perde'), fs: 95, cor: 'a' });
TEXTO(T(5, 10), [['NÃO?', W(5, 10, 'nao'), 'r'], ['CORTA', W(5, 10, 'corta'), 'a'], ['✂️', W(5, 10, 'corta') + 0.2]], { bg: COR.esc, fs: 200 });
F(T(5, 11), 'v10', { txt: 'VALE NA EDIÇÃO', tt: W(5, 11, 'edicao'), cor: 'v' });
CARTAS(T(5, 12), [['⏸️', 'pausa longa', W(5, 12, 'pausa')], ['😮‍💨', 'respiração', W(5, 12, 'respiracao')], ['🤷', '"tipo assim"', W(5, 12, 'tipo')]], { bg: COR.roxo });
TEXTO(T(5, 13), [['PODE', W(5, 13, 'pode')], ['CORTAR', W(5, 13, 'cortar'), 'a']], { bg: COR.ver, fs: 200 });
F(T(5, 14), 'relogio', { txt: 'RESPEITA O TEMPO DELA', tt: W(5, 14, 'tempo'), fs: 105, cor: 'v' });
F(T(5, 15), 'v21', { txt: 'CORTAR ≠ CORRER', tt: W(5, 15, 'correr'), fs: 120, cor: 'a' });
F(T(5, 16), 'v29', { txt: 'CALMO, MAS SEM SOBRA', tt: W(5, 16, 'sobrando'), fs: 110 });
F(T(5, 17), 'v08', { txt: 'NÃO É A VELOCIDADE', tt: W(5, 17, 'velocidade'), fs: 110 });
TEXTO(T(5, 18), [['É', T(5, 18) + 0.05], ['O', W(5, 18, 'o')], ['TEMPO', W(5, 18, 'tempo')], ['VAZIO', W(5, 18, 'vazio'), 'r']], { bg: COR.esc, fs: 170 });
VS(T(5, 19), ['🕳️', 'LONGO E OCO'], ['🎁', 'CURTO E CHEIO'], W(5, 19, 'oco'));
F(T(5, 20), 'v39', { txt: 'LONGO E CHEIO: MELHOR AINDA', tt: W(5, 20, 'melhor'), fs: 100, cor: 'v' });

/* ===== BLOCO 6: truque 5, mudar alguma coisa na tela ===== */
TRUQUE(6, 5, 'Mudar algo na tela', 'live', 'tela');
F(T(6, 1), 'v06', { txt: 'O OLHO GOSTA DE NOVIDADE', tt: W(6, 1, 'novidade'), fs: 105 });
F(T(6, 2), 'v09', { txt: 'IMAGEM PARADA = ATENÇÃO ESCAPA', tt: W(6, 2, 'escapar'), fs: 90, cor: 'r' });
F(T(6, 3), 'v17', { txt: 'NÃO PRECISA SER CARO', tt: W(6, 3, 'caro'), fs: 110, cor: 'v' });
CARTAS(T(6, 4), [['🔍', 'corte mais perto', T(6, 4) + 0.1], ['🔤', 'texto na tela', T(6, 5) + 0.1], ['🖼️', 'imagem', T(6, 6) + 0.1], ['📐', 'ângulo', T(6, 7) + 0.1], ['📊', 'gráfico', T(6, 8) + 0.1]], { titulo: 'O QUE MUDAR', bg: COR.cre, h: 380 });
F(T(6, 9), 'v10', { txt: 'ALGO NOVO A CADA POUCOS SEGUNDOS', tt: W(6, 9, 'segundos'), fs: 85, cor: 'a' });
F(T(6, 10), 'v34', { txt: 'UM BOM ALARME', tt: W(6, 10, 'alarme'), cor: 'a' });
F(T(6, 11), 'v11', { txt: 'O ROTEIRO AJUDA A EDIÇÃO', tt: W(6, 11, 'edicao'), fs: 105 });
CARTAS(T(6, 12), [['🗣️', 'o que você fala', W(6, 12, 'escreve')], ['🖥️', 'o que aparece', W(6, 12, 'aparecer')]], { titulo: 'DUAS COLUNAS', bg: COR.azu });
F(T(6, 13), 'v35', { txt: 'FALOU DE DINHEIRO? DINHEIRO', tt: W(6, 13, 'dinheiro', 1), fs: 95, cor: 'a' });
TEXTO(T(6, 14), [['ERRO', W(6, 14, 'erro')], ['=', W(6, 14, 'aparece')], ['❌', W(6, 14, 'vermelho')]], { bg: COR.verm, fs: 200 });
F(T(6, 15), 'v15', { txt: 'MAIS RICO E MAIS RÁPIDO', tt: W(6, 15, 'rapida'), fs: 110, cor: 'v' });
F(T(6, 16), 'v38', { txt: 'CUIDADO COM O EXAGERO', tt: W(6, 16, 'exagero'), fs: 110, cor: 'r' });
F(T(6, 17), 'v16', { txt: 'EFEITO DEMAIS CANSA', tt: W(6, 17, 'cansa'), cor: 'r' });
F(T(6, 18), 'v27', { txt: 'AJUDAR A ENTENDER', tt: W(6, 18, 'entender'), cor: 'v' });

/* ===== BLOCO 7: truque 6, não fechar antes da hora ===== */
TRUQUE(7, 6, 'Não fechar antes da hora', 'v38', 'feche');
F(T(7, 1), 'v34', { txt: '"BOM, ERA ISSO, PESSOAL"', tt: W(7, 1, 'era'), fs: 105, cor: 'r' });
F(W(7, 1, 'minutos'), 'relogio', { txt: 'AINDA FALTAM 2 MINUTOS', tt: W(7, 1, 'minutos'), fs: 105 });
F(T(7, 2), 'v11', { txt: 'RESUMO LONGO, REPETINDO', tt: W(7, 2, 'repetindo'), fs: 105 });
F(T(7, 3), 'v36', { txt: '"ACABOU"', tt: W(7, 3, 'acabou'), cor: 'a' });
F(T(7, 4), 'v09', { txt: 'E VAI EMBORA', tt: W(7, 4, 'embora'), cor: 'r' });
F(T(7, 5), 'v25', { txt: 'AINDA TINHA CONTEÚDO', tt: W(7, 5, 'conteudo'), fs: 110 });
F(T(7, 6), 'v35', { txt: 'ÀS VEZES O MAIS IMPORTANTE', tt: W(7, 6, 'importante'), fs: 100, cor: 'a' });
F(T(7, 7), 'v28', { txt: 'E A TELA FINAL', tt: W(7, 7, 'final'), fs: 115 });
TEXTO(T(7, 8), [['NINGUÉM', W(7, 8, 'ninguem'), 'r'], ['VIU', W(7, 8, 'viu')]], { bg: COR.esc, fs: 200 });
F(T(7, 9), 'v37', { txt: 'CURTO E COM VALOR', tt: W(7, 9, 'valor'), cor: 'v' });
CARTAS(T(7, 10), [['⚡', 'resumo rápido', T(7, 10) + 0.1], ['💡', 'uma última dica', T(7, 11) + 0.1], ['🔒', 'a resposta do loop', T(7, 12) + 0.1]], { titulo: 'O FECHAMENTO CERTO', bg: COR.cre });
F(T(7, 13), 'v34', { txt: 'E A INSCRIÇÃO?', tt: W(7, 13, 'inscricao'), cor: 'a' });
F(T(7, 14), 'v17', { txt: 'PODE, CLARO', tt: W(7, 14, 'claro'), cor: 'v' });
F(T(7, 15), 'v27', { txt: 'RÁPIDO, DEPOIS DE ENTREGAR', tt: W(7, 15, 'entregar'), fs: 100 });
VS(T(7, 16), ['💸', 'GORJETA ANTES'], ['🍽️', 'PRATO PRIMEIRO'], W(7, 16, 'servir'));
F(T(7, 17), 'escadas', { txt: 'O ÚLTIMO DEGRAU', tt: W(7, 17, 'degrau'), cor: 'a', kb: 'dir', css: 'transform-origin:80% 50%' });
F(T(7, 18), 'v39', { txt: 'SAI COM VONTADE DE MAIS', tt: W(7, 18, 'vontade'), fs: 105, cor: 'v' });
F(T(7, 19), 'v32', { txt: 'O YOUTUBE VÊ A SAÍDA', tt: W(7, 19, 'saida'), fs: 110, cor: 'r' });

/* ===== BLOCO 8: onde os truques estavam ===== */
CANTO(T(8, 0), 'a promessa');
F(T(8, 0), 'v14', { txt: 'A PROMESSA DO COMEÇO', tt: W(8, 0, 'promessa'), fs: 110, cor: 'a', tr: 'flash' });
F(T(8, 1), 'v37', { txt: 'ONDE ESTAVAM OS TRUQUES?', tt: W(8, 1, 'truques'), fs: 105 });
F(T(8, 2), 'v36', { txt: 'O LOOP: ESSA PROMESSA', tt: W(8, 2, 'promessa'), fs: 110, cor: 'a' });
F(T(8, 3), 'v39', { txt: 'POR ISSO VOCÊ ESTÁ AQUI', tt: W(8, 3, 'aqui'), fs: 110, cor: 'v' });
F(T(8, 4), 'escadas', { txt: 'MINI-GANCHOS NAS TRANSIÇÕES', tt: W(8, 4, 'transicoes'), fs: 95, kb: 'in' });
F(T(8, 5), 'v38', { txt: '"QUE DERRUBA MUITA RETENÇÃO"', tt: W(8, 5, 'derruba'), fs: 95, cor: 'a' });
F(T(8, 6), 'v29', { txt: 'UM MOTIVO PRA CONTINUAR', tt: W(8, 6, 'continuar'), fs: 105 });
CARTAS(T(8, 7), [['🍲', 'a receita', W(8, 8, 'receita')], ['💬', '"mas"', W(8, 9, 'mas')], ['💡', 'conta de luz', W(8, 10, 'luz')], ['💸', 'a gorjeta', W(8, 11, 'gorjeta')]], { titulo: 'UM EXEMPLO EM CADA', bg: COR.cre, h: 400 });
F(T(8, 12), 'v18', { txt: 'SEM INTRODUÇÃO LONGA', tt: W(8, 12, 'introducao'), fs: 110 });
F(T(8, 13), 'v37', { txt: 'DIRETO AO PONTO', tt: W(8, 13, 'ponto'), cor: 'v' });
F(T(8, 14), 'live', { txt: 'A TELA MUDOU O TEMPO TODO', tt: W(8, 14, 'mudou'), fs: 100 });
CARTAS(T(8, 15), [['🖼️', 'imagem', W(8, 15, 'imagem')], ['🔤', 'texto grande', W(8, 15, 'texto')], ['🃏', 'cartões', W(8, 15, 'cartoes')], ['⚖️', 'comparação', W(8, 15, 'comparacao')]], { bg: COR.roxo, h: 400 });
F(T(8, 16), 'v15', { txt: 'LIGADO À FALA', tt: W(8, 16, 'dito'), cor: 'a' });
F(T(8, 17), 'v17', { txt: 'FINAL CURTO DE PROPÓSITO', tt: W(8, 17, 'proposito'), fs: 105 });
F(T(8, 18), 'v01', { txt: 'NÃO É SEGREDO DE CANAL GRANDE', tt: W(8, 18, 'grande'), fs: 90 });
TEXTO(T(8, 19), [['É', T(8, 19) + 0.05], ['ORGANIZAÇÃO', W(8, 19, 'organizacao'), 'v']], { bg: COR.ver, fs: 170 });
F(T(8, 20), 'v27', { txt: 'QUALQUER PESSOA PODE', tt: W(8, 20, 'qualquer'), fs: 110, cor: 'a' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['OS', W(9, 0, 'os')], ['6', W(9, 0, 'seis'), 'a'], ['TRUQUES', W(9, 0, 'truques')]], { bg: COR.esc });
{ const L = [[1, 'v36', '1. LOOP ABERTO'], [2, 'escadas', '2. MINI-GANCHOS'], [3, 'v14', '3. UM EXEMPLO POR IDEIA'], [4, 'v18', '4. CORTAR A ENROLAÇÃO'], [5, 'live', '5. MUDAR ALGO NA TELA'], [6, 'v38', '6. NÃO FECHAR ANTES']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 5 ? 'a' : 'b' }));
}
F(T(9, 7), 'v37', { txt: 'COMEÇA HOJE', tt: W(9, 7, 'hoje'), cor: 'a' });
CARTAS(T(9, 8), [['🔁', 'tem loop aberto?', T(9, 9) + 0.1], ['🎯', 'cada conselho tem exemplo?', T(9, 10) + 0.1], ['✂️', 'alguma frase sobrando?', T(9, 11) + 0.1]], { titulo: '3 PERGUNTAS', bg: COR.cre });
F(T(9, 12), 'v15', { txt: 'ONDE AS PESSOAS SAÍRAM?', tt: W(9, 12, 'sairam'), fs: 105 });
F(T(9, 13), 'v11', { txt: 'ALI O ROTEIRO MELHORA', tt: W(9, 13, 'melhorar'), fs: 110, cor: 'v' });
TEXTO(T(9, 14), [['RETENÇÃO', W(9, 14, 'retencao')], ['NÃO', W(9, 14, 'nao'), 'r'], ['É', W(9, 14, 'e')], ['SORTE', W(9, 14, 'sorte')]], { bg: COR.esc, fs: 160 });
F(T(9, 15), 'jarra', { txt: 'É RESPEITO PELO TEMPO', tt: W(9, 15, 'respeito'), fs: 105, cor: 'v' });
F(T(9, 16), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 16, 'inscreve'), cor: 'a', tr: 'flash' });
F(T(9, 17), 'v36', { txt: 'QUAL VOCÊ VAI TESTAR?', tt: W(9, 17, 'testar'), fs: 110 });
F(T(9, 18), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 18, 'leio'), cor: 'v' });

fechar();
