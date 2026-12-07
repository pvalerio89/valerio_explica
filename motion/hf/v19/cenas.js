/* Vídeo 19: vídeo com cara de IA não cresce (usar IA como assistente que monta a cena).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const PASSO = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `passo ${n}/5`);
  NUM(T(b, 0), n, { pre: 'PASSO ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v32', { txt: 'NUNCA FOI TÃO FÁCIL', tt: W(1, 0, 'facil'), fs: 110, tr: 'flash', kb: 'in' });
F(T(1, 1), 'v10', { txt: 'UMA FRASE = UMA CENA', tt: W(1, 1, 'cena'), fs: 110, cor: 'a' });
F(T(1, 2), 'oceano', { txt: 'TODO MUNDO AO MESMO TEMPO', tt: W(1, 2, 'tempo'), fs: 100 });
F(T(1, 3), 'v32', { txt: 'TUDO COM A MESMA CARA', tt: W(1, 3, 'cara'), fs: 105, cor: 'r' });
CARTAS(T(1, 4), [['🖐️', 'mãos estranhas', W(1, 4, 'maos')], ['🫠', 'objetos mudando', W(1, 4, 'mudam')], ['✨', 'brilho artificial', W(1, 4, 'brilho')]], { bg: COR.verm });
F(T(1, 5), 'v38', { txt: '"FEITO NO AUTOMÁTICO"', tt: W(1, 5, 'automatico'), fs: 110, cor: 'r' });
F(T(1, 6), 'v28', { txt: 'E PASSA PRO PRÓXIMO', tt: W(1, 6, 'proximo'), fs: 110 });
F(T(1, 7), 'v36', { txt: 'EXISTE OUTRO JEITO', tt: W(1, 7, 'jeito'), cor: 'a' });
VS(T(1, 8), ['🎰', 'IA ENTREGA PRONTO'], ['🛠️', 'IA MONTA COM VOCÊ'], W(1, 8, 'peca'));
F(T(1, 9), 'v15', { txt: 'CÂMERA, LUZ E MOVIMENTO SOB CONTROLE', tt: W(1, 9, 'controle'), fs: 85, cor: 'v' });
F(T(1, 10), 'v39', { txt: 'NADA DERRETE', tt: W(1, 10, 'derrete'), cor: 'v' });
NUM(T(1, 11), 5, { suf: ' PASSOS', lab: 'pra usar IA com cara de profissional', tr: 'punch' });
F(T(1, 12), 'v14', { txt: 'E UMA REGRA DO YOUTUBE', tt: W(1, 12, 'regra'), fs: 105, cor: 'a' });
F(T(1, 13), 'v37', { txt: 'NÃO PRECISA SABER ANIMAR', tt: W(1, 13, 'animar'), fs: 105 });
F(T(1, 14), 'v36', { txt: 'MAS PRECISA DE UMA COISA...', tt: W(1, 14, 'coisa'), fs: 105, cor: 'a' });

/* ===== BLOCO 2: por que importa ===== */
CANTO(T(2, 0), 'por quê?');
F(T(2, 0), 'v36', { txt: 'POR QUE ISSO IMPORTA', tt: W(2, 0, 'diferenca'), fs: 110, tr: 'flash' });
F(T(2, 1), 'v07', { txt: 'FICOU FÁCIL, TODO MUNDO USA', tt: W(2, 1, 'usar'), fs: 100 });
TEXTO(T(2, 2), [['DEIXA', W(2, 2, 'deixa')], ['DE', W(2, 2, 'de')], ['SER', W(2, 2, 'ser')], ['VANTAGEM', W(2, 2, 'vantagem'), 'r']], { bg: COR.esc, fs: 160 });
F(T(2, 3), 'v09', { txt: 'VIRA O MÍNIMO', tt: W(2, 3, 'minimo'), cor: 'r' });
CARTAS(T(2, 4), [['📱', 'edição no celular', W(2, 4, 'celular')], ['🖼️', 'thumb de aplicativo', W(2, 4, 'thumbnails')], ['🤖', 'vídeo de IA', W(2, 4, 'gerado')]], { bg: COR.roxo });
F(T(2, 5), 'oceano', { txt: 'IGUAL A OUTROS MIL?', tt: W(2, 5, 'mil'), fs: 110, cor: 'r', kb: 'in' });
F(T(2, 6), 'v28', { txt: 'O SEGUNDO PONTO', tt: W(2, 6, 'ponto') });
F(T(2, 7), 'v19', { txt: 'FEITO EM MASSA = PROBLEMA PRA GANHAR', tt: W(2, 7, 'dinheiro'), fs: 85, cor: 'r' });
F(T(2, 8), 'v37', { txt: 'USAR IA NÃO É PROIBIDO', tt: W(2, 8, 'proibido'), fs: 105, cor: 'v' });
F(T(2, 9), 'v32', { txt: 'O PROBLEMA: TUDO NO AUTOMÁTICO', tt: W(2, 9, 'automatico'), fs: 90, cor: 'r' });
F(T(2, 10), 'celloja', { txt: 'PENSA NUMA COZINHA 🍳', tt: W(2, 10, 'cozinha'), fs: 110 });
VS(T(2, 11), ['🧊', 'CONGELADO DE PACOTE'], ['🍲', 'PANELA MODERNA + SUA RECEITA'], W(2, 12, 'receita'));
TEXTO(T(2, 13), [['PANELA', W(2, 13, 'panela')], ['=', W(2, 13, 'e')], ['IA', W(2, 13, 'ia'), 'a']], { bg: COR.azu, fs: 190 });
TEXTO(T(2, 14), [['RECEITA', W(2, 14, 'receita')], ['=', W(2, 14, 'e')], ['SUA', W(2, 14, 'sua'), 'v']], { bg: COR.ver, fs: 190 });
F(T(2, 15), 'jarra', { txt: 'É ISSO QUE FAZ VOLTAR', tt: W(2, 15, 'voltar'), fs: 105 });
F(T(2, 16), 'v29', { txt: 'A IA FAZ O PESADO, VOCÊ DECIDE', tt: W(2, 16, 'decide'), fs: 90, cor: 'a' });

/* ===== BLOCO 3: passo 1, assistente ===== */
PASSO(3, 1, 'A IA como assistente', 'v27', 'assistente');
F(T(3, 1), 'v13', { txt: 'GERADOR = CÂMERA MÁGICA', tt: W(3, 1, 'magica'), fs: 105 });
F(T(3, 2), 'v30', { txt: 'INVENTA CADA QUADRO', tt: W(3, 2, 'quadro'), fs: 110, cor: 'a' });
F(T(3, 3), 'v19', { txt: 'DERRETE, MUDA, SEIS DEDOS 🖐️', tt: W(3, 3, 'dedos'), fs: 100, cor: 'r' });
F(T(3, 4), 'v10', { txt: 'A IA ESCREVE O CÓDIGO', tt: W(3, 4, 'codigo'), fs: 110, cor: 'v' });
F(T(3, 5), 'v00', { txt: 'BLENDER: ANIMAÇÃO 3D GRÁTIS', tt: W(3, 5, 'gratis'), fs: 95, cor: 'a' });
F(T(3, 6), 'v15', { txt: 'ACEITA COMANDOS EM CÓDIGO', tt: W(3, 6, 'codigo'), fs: 100 });
CARTAS(T(3, 7), [['🪵', 'mesa escura', W(3, 7, 'mesa')], ['💡', 'luz de cima', W(3, 7, 'luz')], ['🎥', 'câmera se aproximando', W(3, 7, 'camera')]], { titulo: 'O PEDIDO', bg: COR.cre });
VS(T(3, 8), ['🤖', 'IA ESCREVE'], ['🧊', 'BLENDER MONTA'], W(3, 8, 'monta'));
F(T(3, 9), 'v35', { txt: 'A DIFERENÇA É ENORME', tt: W(3, 9, 'enorme'), cor: 'a' });
F(T(3, 10), 'v11', { txt: 'UM OBJETO DE VERDADE', tt: W(3, 10, 'verdade'), fs: 110 });
F(T(3, 11), 'v39', { txt: 'NÃO MUDA DE FORMA', tt: W(3, 11, 'forma'), cor: 'v' });
F(T(3, 12), 'v15', { txt: 'A LUZ FICA ONDE VOCÊ MANDOU', tt: W(3, 12, 'mandou'), fs: 95 });
F(T(3, 13), 'v37', { txt: 'O MOVIMENTO QUE VOCÊ PEDIU', tt: W(3, 13, 'pediu'), fs: 100, cor: 'a' });
F(T(3, 14), 'v24', { txt: 'NÃO PRECISA SORTEAR DE NOVO', tt: W(3, 14, 'sortear'), fs: 100 });
F(T(3, 15), 'v27', { txt: '"LUZ MAIS QUENTE, CÂMERA MAIS PERTO"', tt: W(3, 15, 'camera'), fs: 85, cor: 'a' });
F(T(3, 16), 'v10', { txt: 'UM ASSISTENTE DE EDIÇÃO', tt: W(3, 16, 'edicao'), fs: 105 });
CARTAS(T(3, 17), [['🌐', 'animação no navegador', W(3, 18, 'navegador')], ['📊', 'gráficos', W(3, 18, 'graficos')], ['🗺️', 'mapas', W(3, 18, 'mapas')]], { titulo: 'NÃO SÓ BLENDER', bg: COR.roxo });
CARTAS(T(3, 19), [['🤖', 'a IA escreve', W(3, 19, 'escreve')], ['🧩', 'a ferramenta monta', W(3, 19, 'monta')], ['🎯', 'você controla', W(3, 19, 'controla')]], { bg: COR.ver });

/* ===== BLOCO 4: passo 2, referência ===== */
PASSO(4, 2, 'Referência visual primeiro', 'v14', 'referencia');
F(T(4, 1), 'v36', { txt: '"FAZ UMA CENA BONITA"', tt: W(4, 1, 'bonita'), fs: 110, cor: 'r' });
F(T(4, 2), 'v24', { txt: 'BONITA PRA QUEM?', tt: W(4, 2, 'quem'), cor: 'a' });
F(T(4, 3), 'v38', { txt: 'A IA NÃO LÊ SUA MENTE', tt: W(4, 3, 'imagina'), fs: 105 });
F(T(4, 4), 'v32', { txt: 'ELA ENTREGA A MÉDIA', tt: W(4, 4, 'media'), fs: 110 });
F(T(4, 5), 'v09', { txt: 'A MÉDIA = CARA GENÉRICA', tt: W(4, 5, 'generica'), fs: 105, cor: 'r' });
F(T(4, 6), 'v14', { txt: 'JUNTA REFERÊNCIAS', tt: W(4, 6, 'referencias'), cor: 'a' });
F(T(4, 7), 'v04', { txt: 'PINTEREST E SITES DE IMAGEM', tt: W(4, 7, 'pinterest'), fs: 100 });
CARTAS(T(4, 8), [['🌑', 'escuro e misterioso', W(4, 8, 'misterioso')], ['🎨', 'colorido e divertido', W(4, 8, 'divertido')], ['⚪', 'limpo e minimalista', W(4, 8, 'minimalista')]], { titulo: 'QUAL CLIMA?', bg: COR.cre });
NUM(T(4, 9), 5, { suf: ' IMAGENS', lab: 'com a mesma cara', dc: 0.4 });
F(T(4, 10), 'v25', { txt: 'MESMAS CORES, MESMA LUZ', tt: W(4, 10, 'luz'), fs: 105, cor: 'a' });
F(T(4, 11), 'v10', { txt: '"QUERO ESSE CLIMA"', tt: W(4, 11, 'clima'), fs: 110 });
F(T(4, 12), 'v30', { txt: 'OU UMA IMAGEM PARADA COMO MAPA', tt: W(4, 12, 'mapa'), fs: 90, cor: 'a' });
VS(T(4, 13), ['🖼️', 'IMAGEM: FÁCIL DE ACERTAR'], ['🎞️', 'VÍDEO: DIFÍCIL'], W(4, 13, 'inteiro'));
F(T(4, 14), 'v39', { txt: 'ACERTOU? AÍ ANIMA', tt: W(4, 14, 'animada'), fs: 110, cor: 'v' });
F(T(4, 15), 'v26', { txt: 'RASCUNHO ANTES DO QUADRO ✏️', tt: W(4, 15, 'rascunho'), fs: 100 });
F(T(4, 16), 'v37', { txt: 'RASCUNHO É BARATO', tt: W(4, 16, 'barato'), cor: 'v' });
F(T(4, 17), 'v38', { txt: 'O QUADRO FINAL, NÃO', tt: W(4, 17, 'final'), fs: 110, cor: 'r' });

/* ===== BLOCO 5: passo 3, linguagem de cinema ===== */
PASSO(5, 3, 'Linguagem de cinema', 'v24', 'cinema');
F(T(5, 1), 'v28', { txt: 'COMPARA DOIS PEDIDOS', tt: W(5, 1, 'pedidos'), fs: 110 });
F(T(5, 2), 'v09', { txt: '"UM GLOBO BONITO"', tt: W(5, 2, 'bonito'), cor: 'r' });
CARTAS(T(5, 3), [['🌍', 'girando devagar', W(5, 3, 'girando')], ['💡', 'luz da esquerda', W(5, 3, 'esquerda')], ['✨', 'brilho na borda', W(5, 3, 'borda')], ['🎥', 'aproxima do Brasil', W(5, 3, 'brasil')]], { titulo: 'O SEGUNDO PEDIDO', bg: COR.azu, h: 400 });
F(T(5, 4), 'v37', { txt: 'MENOS ESPAÇO PRA INVENTAR', tt: W(5, 4, 'inventar'), fs: 100, cor: 'v' });
F(T(5, 5), 'v39', { txt: 'MENOS GENÉRICO', tt: W(5, 5, 'generico'), cor: 'v' });
F(T(5, 6), 'v36', { txt: 'NÃO PRECISA SER CINEASTA', tt: W(5, 6, 'cineasta'), fs: 105 });
NUM(T(5, 7), 5, { suf: ' COISAS', lab: 'em todo pedido', dc: 0.4 });
NUM(T(5, 8), 1, { pre: '', suf: '. ENQUADRAMENTO', lab: 'de cima, de lado, perto, longe', dc: 0.2, cor: 'a' });
NUM(T(5, 10), 2, { suf: '. LUZ', lab: 'de onde vem, quente ou fria', dc: 0.2, cor: 'a' });
NUM(T(5, 12), 3, { suf: '. CÂMERA', lab: 'parada, aproximando, girando', dc: 0.2, cor: 'a' });
NUM(T(5, 14), 4, { suf: '. FOCO', lab: 'fundo desfocado = cara de filme', dc: 0.2, cor: 'a' });
NUM(T(5, 16), 5, { suf: '. TEMPO', lab: 'quantos segundos dura', dc: 0.2, cor: 'a' });
F(T(5, 18), 'v14', { txt: 'GUARDA OS QUE FUNCIONARAM', tt: W(5, 18, 'funcionaram'), fs: 100, cor: 'a' });
F(T(5, 19), 'cofre', { txt: 'SUA BIBLIOTECA DE PEDIDOS', tt: W(5, 19, 'biblioteca'), fs: 100 });
F(T(5, 20), 'escadas', { txt: 'NUNCA MAIS DO ZERO', tt: W(5, 20, 'zero'), fs: 110, cor: 'v', kb: 'in' });

/* ===== BLOCO 6: passo 4, lote ===== */
PASSO(6, 4, 'Lista de cenas em lote', 'v32', 'lista');
F(T(6, 1), 'v09', { txt: 'UMA POR VEZ: CADA UMA DE UM JEITO', tt: W(6, 1, 'diferente'), fs: 85, cor: 'r' });
CARTAS(T(6, 2), [['☀️', 'mais clara', W(6, 2, 'clara')], ['🌑', 'mais escura', W(6, 2, 'escura')], ['🔤', 'letra diferente', W(6, 2, 'letra')]], { bg: COR.verm });
F(T(6, 3), 'v20', { txt: 'COLCHA DE RETALHOS', tt: W(6, 3, 'retalhos'), fs: 110, cor: 'r' });
F(T(6, 4), 'v14', { txt: 'A LISTA DO VÍDEO INTEIRO', tt: W(6, 4, 'inteiro'), fs: 105, cor: 'a' });
CARTAS(T(6, 5), [['🗺️', 'cena 1: mapa acendendo', T(6, 5) + 0.1], ['📈', 'cena 2: gráfico subindo', T(6, 6) + 0.1], ['🗂️', 'cena 3: mesa com documentos', T(6, 7) + 0.1]], { bg: COR.cre });
F(T(6, 8), 'v32', { txt: 'E ASSIM POR DIANTE', tt: W(6, 8, 'diante'), kb: 'in' });
F(T(6, 9), 'v10', { txt: 'LISTA + REGRAS DE ESTILO', tt: W(6, 9, 'estilo'), fs: 105, cor: 'a' });
F(T(6, 10), 'v39', { txt: 'TUDO COM A MESMA CARA', tt: W(6, 10, 'cara'), fs: 105, cor: 'v' });
F(T(6, 11), 'relogio', { txt: 'ECONOMIZA TEMPO', tt: W(6, 11, 'tempo'), cor: 'a' });
F(T(6, 12), 'v25', { txt: 'MONTA O ESTILO UMA VEZ', tt: W(6, 12, 'vez'), fs: 105 });
F(T(6, 13), 'vitrine', { txt: 'IDENTIDADE DO CANAL', tt: W(6, 13, 'identidade'), fs: 105, cor: 'v' });
F(T(6, 14), 'v09', { txt: 'RENDERIZA ENQUANTO DORME 😴', tt: W(6, 14, 'dorme'), fs: 100 });
F(T(6, 15), 'v39', { txt: 'DE MANHÃ: TUDO PRONTO', tt: W(6, 15, 'pronto'), fs: 105, cor: 'v' });
F(T(6, 16), 'v12', { txt: 'IGUAL GRAVAR TUDO NO MESMO DIA', tt: W(6, 16, 'dia'), fs: 90 });
F(T(6, 17), 'v35', { txt: 'EM SEQUÊNCIA É MAIS RÁPIDO', tt: W(6, 17, 'rapido'), fs: 100, cor: 'a' });

/* ===== BLOCO 7: passo 5, testar um quadro ===== */
PASSO(7, 5, 'Testar um quadro antes', 'v30', 'testa');
F(T(7, 1), 'v00', { txt: '3D COM LUZ REALISTA DEMORA', tt: W(7, 1, 'resolucao'), fs: 100 });
F(T(7, 2), 'relogio', { txt: 'HORAS DE COMPUTADOR', tt: W(7, 2, 'horas'), fs: 110, cor: 'r' });
F(T(7, 3), 'v38', { txt: 'E A CÂMERA ESTAVA ERRADA', tt: W(7, 3, 'errado'), fs: 105, cor: 'r' });
F(T(7, 4), 'v37', { txt: 'PEDE UM QUADRO SÓ', tt: W(7, 4, 'quadro'), cor: 'a' });
F(T(7, 5), 'v30', { txt: 'O MOMENTO MAIS IMPORTANTE', tt: W(7, 5, 'importante'), fs: 105 });
F(T(7, 6), 'v14', { txt: 'COMPARA COM A REFERÊNCIA', tt: W(7, 6, 'referencia'), fs: 105, cor: 'a' });
CARTAS(T(7, 7), [['💡', 'a luz?', T(7, 7) + 0.1], ['🎨', 'as cores?', T(7, 8) + 0.1], ['🎥', 'a câmera?', T(7, 9) + 0.1], ['🔤', 'o texto?', T(7, 10) + 0.1]], { titulo: 'CONFERE', bg: COR.roxo, h: 400 });
F(T(7, 11), 'v29', { txt: 'CORRIGE AGORA, É RÁPIDO', tt: W(7, 11, 'rapido'), fs: 105, cor: 'v' });
F(T(7, 12), 'v28', { txt: 'AJUSTA, GERA, COMPARA', tt: W(7, 12, 'compara'), fs: 110 });
F(T(7, 13), 'v39', { txt: 'AÍ GERA A ANIMAÇÃO INTEIRA', tt: W(7, 13, 'inteira'), fs: 100, cor: 'v' });
F(T(7, 14), 'v04', { txt: 'TESTA EM TAMANHO PEQUENO', tt: W(7, 14, 'pequeno'), fs: 105, cor: 'a' });
F(T(7, 15), 'v04', { txt: 'QUASE TODO MUNDO VÊ NO CELULAR 📱', tt: W(7, 15, 'celular'), fs: 90, kb: 'in', tr: 'corte' });
F(T(7, 16), 'v20', { txt: 'DETALHE DEMAIS VIRA MANCHA', tt: W(7, 16, 'mancha'), fs: 100, cor: 'r' });
F(T(7, 17), 'v37', { txt: 'NÃO ENTENDEU? SIMPLIFICA', tt: W(7, 17, 'simplifica'), fs: 105, cor: 'a' });

/* ===== BLOCO 8: cuidados ===== */
CANTO(T(8, 0), 'cuidados');
F(T(8, 0), 'v36', { txt: 'OS CUIDADOS QUE NINGUÉM CONTA', tt: W(8, 0, 'conta'), fs: 95, cor: 'a', tr: 'flash' });
NUM(T(8, 1), 1, { pre: 'CUIDADO ', lab: 'não é mágica de um clique', dc: 0.4, cor: 'a' });
CARTAS(T(8, 3), [['🔌', 'um conector', W(8, 3, 'conector')], ['🧩', 'uma extensão', W(8, 3, 'extensao')], ['📋', 'copiar e colar', W(8, 3, 'colar')]], { bg: COR.cre });
F(T(8, 4), 'relogio', { txt: 'SEPARA UMA TARDE', tt: W(8, 4, 'tarde'), fs: 110 });
NUM(T(8, 5), 2, { pre: 'CUIDADO ', lab: 'o computador importa', dc: 0.4, cor: 'a' });
F(T(8, 6), 'v00', { txt: '3D REALISTA É PESADO', tt: W(8, 6, 'pesada'), fs: 110, cor: 'r' });
F(T(8, 7), 'escadas', { txt: 'COMEÇA LEVE E VAI SUBINDO', tt: W(8, 7, 'subindo'), fs: 100, kb: 'in' });
NUM(T(8, 8), 3, { pre: 'CUIDADO ', lab: 'a regra do YouTube', dc: 0.4, cor: 'r', tr: 'punch' });
CARTAS(T(8, 9), [['🗣️', 'pessoa real dizendo o que não disse', W(8, 9, 'disse')], ['📰', 'fato que não aconteceu', W(8, 9, 'aconteceu')], ['🏷️', 'marcar: alterado ou sintético', W(8, 9, 'sintetico')]], { titulo: 'PARECE REAL?', bg: COR.verm });
F(T(8, 10), 'v37', { txt: 'DESENHO OU GRÁFICO: NORMALMENTE NÃO', tt: W(8, 10, 'precisa'), fs: 85, cor: 'v' });
F(T(8, 11), 'v14', { txt: 'NA DÚVIDA, CONFERE A AJUDA', tt: W(8, 11, 'ajuda'), fs: 100 });
NUM(T(8, 12), 4, { pre: 'CUIDADO ', lab: 'o mais importante', dc: 0.4, cor: 'a' });
F(T(8, 13), 'v36', { txt: 'O QUE A IA NÃO TEM?', tt: W(8, 13, 'tem'), fs: 110 });
TEXTO(T(8, 14), [['O', W(8, 14, 'o')], ['OLHO', W(8, 14, 'olho'), 'a'], ['👁️', W(8, 14, 'olho') + 0.2]], { bg: COR.esc, fs: 240 });
F(T(8, 15), 'v38', { txt: 'NÃO SABE O QUE SEU PÚBLICO ACHA BONITO', tt: W(8, 15, 'publico'), fs: 80 });
F(T(8, 16), 'v24', { txt: 'NEM QUAL CENA EXPLICA MELHOR', tt: W(8, 16, 'ideia'), fs: 95 });
F(T(8, 17), 'live', { txt: 'ASSISTE, COMPARA, PRESTA ATENÇÃO', tt: W(8, 17, 'atencao'), fs: 90, cor: 'a' });
F(T(8, 18), 'v35', { txt: 'OLHO MELHOR, PEDIDO MELHOR', tt: W(8, 18, 'pedir'), fs: 100, cor: 'v' });
VS(T(8, 19), ['🛠️', 'FERRAMENTA: IGUAL PRA TODOS'], ['👁️', 'O OLHO: SÓ SEU'], W(8, 20, 'nao'));

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['OS', W(9, 0, 'os')], ['5', W(9, 0, 'cinco'), 'a'], ['PASSOS', W(9, 0, 'passos')]], { bg: COR.esc });
{ const L = [[1, 'v27', '1. IA COMO ASSISTENTE'], [2, 'v14', '2. REFERÊNCIA PRIMEIRO'], [3, 'v24', '3. LINGUAGEM DE CINEMA'], [4, 'v32', '4. CENAS EM LOTE'], [5, 'v30', '5. TESTAR UM QUADRO']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 4 ? 'a' : 'b' }));
}
F(T(9, 6), 'oceano', { txt: 'AS MESMAS FERRAMENTAS PRA TODOS', tt: W(9, 6, 'ferramentas'), fs: 90 });
VS(T(9, 7), ['🤖', 'GENÉRICO'], ['🎬', 'PROFISSIONAL'], W(9, 7, 'usa'));
F(T(9, 8), 'v37', { txt: 'COMEÇA PEQUENO', tt: W(9, 8, 'pequeno'), cor: 'a' });
F(T(9, 9), 'v14', { txt: '1 CENA + 3 REFERÊNCIAS', tt: W(9, 9, 'referencias'), fs: 105, cor: 'v' });
F(T(9, 10), 'whatsapp', { txt: 'VOCÊ JÁ USA IA NOS VÍDEOS?', tt: W(9, 10, 'videos'), fs: 100, cor: 'a' });
F(T(9, 11), 'v36', { txt: 'PRA QUÊ?', tt: T(9, 11) + 0.05 });
F(T(9, 12), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 12, 'leio'), cor: 'v' });
F(T(9, 13), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 13, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
