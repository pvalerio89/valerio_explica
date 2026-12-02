/* Vídeo 16: como achar ideias de vídeo que as pessoas já estão procurando (5 lugares grátis).
   Estilo dinâmico (motor do vídeo 10). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const LUGAR = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `lugar ${n}/5`);
  NUM(T(b, 0), n, { pre: 'LUGAR ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 100, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
F(T(1, 0), 'v00', { txt: 'DIAS FAZENDO UM VÍDEO', tt: W(1, 0, 'dias'), fs: 110, tr: 'flash', kb: 'in' });
CARTAS(T(1, 1), [['✍️', 'roteiro', W(1, 1, 'roteiro')], ['🎙️', 'gravação', W(1, 1, 'gravacao')], ['🎬', 'edição', W(1, 1, 'edicao')]], { bg: COR.roxo });
NUM(T(1, 2), 20, { lab: 'visualizações. parado.', dc: 0.6, cor: 'r' });
CARTAS(T(1, 3), [['✂️', 'a edição?', W(1, 3, 'edicao')], ['🗣️', 'a voz?', W(1, 3, 'voz')], ['🎤', 'o microfone?', W(1, 3, 'microfone')]], { bg: COR.cre });
TEXTO(T(1, 4), [['É', T(1, 4) + 0.05], ['A', W(1, 4, 'a')], ['IDEIA', W(1, 4, 'ideia'), 'a'], ['💡', W(1, 4, 'ideia') + 0.2]], { bg: COR.esc, fs: 200 });
F(T(1, 5), 'v38', { txt: 'NINGUÉM ESTAVA PROCURANDO', tt: W(1, 5, 'procurando'), fs: 100, cor: 'r' });
F(T(1, 6), 'v09', { txt: 'QUASE TODO CANAL PEQUENO', tt: W(1, 6, 'pequeno'), fs: 105 });
F(T(1, 7), 'v36', { txt: 'O PÚBLICO NÃO TINHA ESSA DÚVIDA', tt: W(1, 7, 'duvida'), fs: 90 });
F(T(1, 8), 'v39', { txt: 'BOA NOTÍCIA', tt: W(1, 8, 'noticia'), cor: 'v' });
F(T(1, 9), 'v14', { txt: 'O PÚBLICO DEIXA PISTAS', tt: W(1, 9, 'pistas'), fs: 105, cor: 'a', kb: 'in' });
CARTAS(T(1, 10), [['🔎', 'digitam na busca', W(1, 10, 'busca')], ['💬', 'perguntam nos comentários', W(1, 10, 'comentarios')], ['👆', 'clicam mais em certos vídeos', W(1, 10, 'clicam')]], { bg: COR.verm });
F(T(1, 11), 'cofre', { txt: 'ABERTO E DE GRAÇA', tt: W(1, 11, 'graca'), fs: 110, cor: 'v' });
NUM(T(1, 12), 5, { suf: ' LUGARES', lab: 'pra achar ideias que já têm procura', tr: 'punch' });
F(T(1, 13), 'v30', { txt: '3 PERGUNTAS PRA VALIDAR', tt: W(1, 13, 'perguntas'), fs: 105, cor: 'a' });
TEXTO(T(1, 14), [['🚫', T(1, 14) + 0.05], ['FERRAMENTA', W(1, 14, 'ferramenta')], ['PAGA', W(1, 14, 'paga'), 'r']], { bg: COR.verm, fs: 160 });
F(T(1, 15), 'v04', { txt: 'SÓ O CELULAR E ATENÇÃO', tt: W(1, 15, 'celular'), fs: 105 });

/* ===== BLOCO 2: por que importa ===== */
CANTO(T(2, 0), 'por quê?');
F(T(2, 0), 'v36', { txt: 'COMO OS VÍDEOS CHEGAM NAS PESSOAS', tt: W(2, 0, 'chegam'), fs: 90, tr: 'flash' });
F(T(2, 1), 'v28', { txt: 'DOIS CAMINHOS', tt: W(2, 1, 'caminhos'), cor: 'a' });
NUM(T(2, 2), 1, { pre: 'CAMINHO ', lab: 'a busca', dc: 0.4, cor: 'a' });
F(T(2, 3), 'v30', { txt: 'DÚVIDA → BUSCA → SEU VÍDEO', tt: W(2, 3, 'encontra'), fs: 95 });
NUM(T(2, 4), 2, { pre: 'CAMINHO ', lab: 'as recomendações', dc: 0.4, cor: 'a' });
F(T(2, 5), 'oceano', { txt: 'TELA INICIAL E SUGERIDOS', tt: W(2, 5, 'inicial'), fs: 100, kb: 'in' });
F(T(2, 6), 'v29', { txt: 'O QUE MANDA: INTERESSE', tt: W(2, 6, 'interesse'), fs: 105, cor: 'a' });
F(T(2, 7), 'v38', { txt: 'NINGUÉM PROCURA = NINGUÉM ACHA', tt: W(2, 7, 'encontra'), fs: 95, cor: 'r' });
F(T(2, 8), 'v16', { txt: 'VONTADE DE ASSISTIR', tt: W(2, 8, 'vontade'), fs: 110 });
F(T(2, 9), 'v09', { txt: 'SEM VONTADE, NÃO VAI LONGE', tt: W(2, 9, 'longe'), fs: 100, cor: 'r' });
F(T(2, 10), 'v36', { txt: 'NÃO É SÓ O QUE VOCÊ QUER FALAR', tt: W(2, 10, 'falar'), fs: 90 });
VS(T(2, 11), ['🎤', 'O QUE VOCÊ SABE FALAR'], ['👂', 'O QUE ELES QUEREM OUVIR'], W(2, 11, 'ouvir'));
F(T(2, 12), 'vitrine', { txt: 'PENSA NUMA PADARIA 🥖', tt: W(2, 12, 'padaria'), fs: 110 });
F(T(2, 13), 'v38', { txt: 'O PÃO MAIS BONITO... QUE NINGUÉM COME', tt: W(2, 13, 'come'), fs: 85, cor: 'r' });
F(T(2, 14), 'celloja', { txt: 'FAZ MAIS DO QUE SAI', tt: W(2, 14, 'disso'), fs: 110, cor: 'v' });
F(T(2, 15), 'v27', { txt: 'COM VÍDEO É IGUAL', tt: W(2, 15, 'igual') });
F(T(2, 16), 'v36', { txt: 'NÃO PRECISA ADIVINHAR', tt: W(2, 16, 'adivinhar'), fs: 105 });
F(T(2, 17), 'v37', { txt: 'OLHA OS LUGARES CERTOS', tt: W(2, 17, 'certos'), fs: 105, cor: 'v' });

/* ===== BLOCO 3: lugar 1, autocompletar ===== */
LUGAR(3, 1, 'O autocompletar da busca', 'v30', 'autocompletar');
F(T(3, 1), 'v04', { txt: 'AS SUGESTÕES EMBAIXO', tt: W(3, 1, 'sugestoes'), fs: 110 });
F(T(3, 2), 'v36', { txt: 'NÃO SÃO ALEATÓRIAS', tt: W(3, 2, 'aleatorias'), cor: 'a' });
F(T(3, 3), 'oceano', { txt: 'O QUE AS PESSOAS PESQUISAM', tt: W(3, 3, 'pesquisar'), fs: 100 });
F(T(3, 4), 'v37', { txt: 'FAZ ASSIM', tt: W(3, 4, 'assim'), cor: 'v' });
F(T(3, 5), 'v00', { txt: 'DIGITA O COMEÇO E PARA', tt: W(3, 5, 'para'), fs: 105 });
TEXTO(T(3, 6), [['🔎', T(3, 6) + 0.05], ['"COMO', W(3, 6, 'como')], ['TOCAR..."', W(3, 6, 'tocar'), 'a']], { bg: COR.roxo, fs: 160 });
TEXTO(T(3, 7), [['🔎', T(3, 7) + 0.05], ['"VIOLÃO', W(3, 7, 'violao')], ['PARA..."', W(3, 7, 'para'), 'a']], { bg: COR.azu, fs: 160 });
F(T(3, 8), 'v07', { txt: 'PERGUNTA REAL DE MUITA GENTE', tt: W(3, 8, 'real'), fs: 95, cor: 'a' });
F(T(3, 9), 'v14', { txt: 'TRUQUE: UMA LETRA DEPOIS', tt: W(3, 9, 'letra'), fs: 105, cor: 'a' });
CARTAS(T(3, 10), [['🅰️', 'violão a', W(3, 10, 'violao', 0)], ['🅱️', 'violão b', W(3, 10, 'violao', 1)], ['©️', 'violão c', W(3, 10, 'violao', 2)]], { bg: COR.cre });
F(T(3, 11), 'v35', { txt: 'UM MONTE DE SUGESTÕES', tt: W(3, 11, 'monte'), fs: 110 });
F(T(3, 12), 'v36', { txt: 'PALAVRAS DE DÚVIDA', tt: W(3, 12, 'duvida'), cor: 'a' });
CARTAS(T(3, 13), [['❓', 'como', W(3, 13, 'como')], ['🤔', 'por que', W(3, 13, 'por')], ['📊', 'qual / quanto', W(3, 13, 'qual')], ['🆘', 'o que fazer quando', W(3, 13, 'fazer')]], { bg: COR.roxo, h: 400 });
F(T(3, 14), 'v30', { txt: 'O QUE A PESSOA NÃO SABE', tt: W(3, 14, 'sabe'), fs: 105 });
F(T(3, 15), 'v14', { txt: 'ANOTA TUDO', tt: W(3, 15, 'anota'), cor: 'v' });
F(T(3, 16), 'v37', { txt: 'NÃO FILTRA AINDA', tt: W(3, 16, 'filtra'), cor: 'a' });
NUM(T(3, 17), 50, { pre: '+', lab: 'ideias na lista? melhor', dc: 0.5, cor: 'v' });
F(T(3, 18), 'v19', { txt: 'ABA ANÔNIMA 🕶️', tt: W(3, 18, 'anonima'), fs: 110, cor: 'a' });
F(T(3, 19), 'v36', { txt: 'SEM O SEU HISTÓRICO', tt: W(3, 19, 'historico'), fs: 110 });

/* ===== BLOCO 4: lugar 2, aba de pesquisa do Studio ===== */
LUGAR(4, 2, 'A aba de pesquisa do Studio', 'v15', 'aba');
F(T(4, 1), 'v38', { txt: 'MUITA GENTE NEM SABE', tt: W(4, 1, 'sabe'), fs: 110 });
F(T(4, 2), 'v15', { txt: 'ESTATÍSTICAS → PESQUISA', tt: W(4, 2, 'pesquisa'), fs: 105, cor: 'a', tr: 'corte' });
F(T(4, 3), 'v30', { txt: 'O QUE BUSCAM SOBRE O ASSUNTO', tt: W(4, 3, 'buscando'), fs: 95 });
VS(T(4, 4), ['🔎', 'MUITA PROCURA'], ['📭', 'POUCO CONTEÚDO BOM'], W(4, 4, 'conteudo'));
F(T(4, 5), 'v38', { txt: 'BUSCAM E NÃO ENCONTRAM', tt: W(4, 5, 'encontrando'), fs: 105, cor: 'r' });
F(T(4, 6), 'v35', { txt: 'ISSO É OURO', tt: W(4, 6, 'ouro'), cor: 'a' });
F(T(4, 7), 'oceano', { txt: 'MILHARES DE VÍDEOS ENORMES', tt: W(4, 7, 'milhares'), fs: 100, cor: 'r', kb: 'in' });
F(T(4, 8), 'v39', { txt: 'SER O MELHOR NUM ASSUNTO COM POUCA RESPOSTA', tt: W(4, 8, 'possivel'), fs: 80, cor: 'v' });
F(T(4, 9), 'equipe', { txt: 'O QUE O SEU PÚBLICO PESQUISA', tt: W(4, 9, 'pesquisa'), fs: 100 });
F(T(4, 10), 'v27', { txt: 'QUEM JÁ ASSISTE VOCÊ', tt: W(4, 10, 'assistem'), fs: 105 });
F(T(4, 11), 'v29', { txt: 'COMBINA COM QUEM GOSTA DE VOCÊ', tt: W(4, 11, 'gosta'), fs: 95, cor: 'a' });
F(T(4, 12), 'escadas', { txt: 'O CAMINHO MAIS CURTO', tt: W(4, 12, 'curto'), fs: 110, cor: 'v' });
F(T(4, 13), 'v09', { txt: 'CANAL NOVO? PODE VIR VAZIA', tt: W(4, 13, 'vazia'), fs: 100 });
F(T(4, 14), 'v37', { txt: 'TUDO BEM', tt: T(4, 14) + 0.05, cor: 'v' });
F(T(4, 15), 'v30', { txt: 'A BUSCA GERAL SERVE PRA TODOS', tt: W(4, 15, 'qualquer'), fs: 95 });

/* ===== BLOCO 5: lugar 3, fora da curva ===== */
LUGAR(5, 3, 'Vídeos fora da curva', 'v35', 'fora');
NUM(T(5, 1), 5, { suf: ' CANAIS', lab: 'parecidos com o seu', dc: 0.4 });
VS(T(5, 2), ['🐣', 'PEQUENOS TAMBÉM'], ['🐘', 'NÃO SÓ OS GIGANTES'], W(5, 2, 'gigantes'));
F(T(5, 3), 'v00', { txt: 'ORDENA POR MAIS POPULARES', tt: W(5, 3, 'populares'), fs: 100, cor: 'a' });
F(T(5, 4), 'v36', { txt: 'O QUE SE DESTACA?', tt: W(5, 4, 'destaca'), fs: 110 });
NUM(T(5, 5), 1000, { lab: 'visualizações por vídeo, normalmente', dc: 0.4 });
NUM(W(5, 5, 'cinquenta'), 50000, { lab: 'nesse vídeo: fora da curva!', dc: 0.6, cor: 'v', tr: 'punch' });
F(T(5, 6), 'v38', { txt: 'NÃO FOI O TAMANHO DO CANAL', tt: W(5, 6, 'grande'), fs: 100 });
F(T(5, 7), 'v35', { txt: 'O ASSUNTO CHAMOU ATENÇÃO', tt: W(5, 7, 'atencao'), fs: 105, cor: 'a' });
F(T(5, 8), 'v14', { txt: 'PISTA FORTÍSSIMA', tt: W(5, 8, 'fortissima'), cor: 'a', kb: 'in' });
F(T(5, 9), 'v07', { txt: 'O PÚBLICO VOTOU COM CLIQUES', tt: W(5, 9, 'cliques'), fs: 100, cor: 'v' });
F(T(5, 10), 'v02', { txt: 'COMPARA COM O PRÓPRIO CANAL', tt: W(5, 10, 'comparar'), fs: 100 });
F(T(5, 11), 'v09', { txt: '50 MIL ONDE SEMPRE FAZ 1 MILHÃO? NADA', tt: W(5, 11, 'nada'), fs: 85, cor: 'r' });
F(T(5, 12), 'v39', { txt: 'ONDE FAZ MIL? DIZ MUITO', tt: W(5, 12, 'muito'), fs: 105, cor: 'v' });
F(T(5, 13), 'v19', { txt: 'NÃO É PRA COPIAR', tt: W(5, 13, 'copiar'), cor: 'r' });
F(T(5, 14), 'v27', { txt: 'A SUA VERSÃO, MAIS COMPLETA', tt: W(5, 14, 'completa'), fs: 100, cor: 'v' });

/* ===== BLOCO 6: lugar 4, comentários dos outros ===== */
LUGAR(6, 4, 'Os comentários dos outros', 'whatsapp', 'comentarios');
F(T(6, 1), 'v04', { txt: 'DESCE ATÉ OS COMENTÁRIOS', tt: W(6, 1, 'desce'), fs: 105 });
NUM(T(6, 2), 3, { suf: ' TIPOS', lab: 'de comentário pra procurar', dc: 0.4 });
NUM(T(6, 3), 1, { pre: 'TIPO ', lab: 'a dúvida que ficou', dc: 0.4, cor: 'a' });
F(T(6, 4), 'whatsapp', { txt: '"FUNCIONA PRA INICIANTE?"', tt: W(6, 4, 'iniciante'), fs: 100 });
F(T(6, 5), 'v25', { txt: 'UM VÍDEO QUE NINGUÉM FEZ', tt: W(6, 5, 'feito'), fs: 105, cor: 'a' });
NUM(T(6, 6), 2, { pre: 'TIPO ', lab: 'o pedido', dc: 0.4, cor: 'a' });
F(T(6, 7), 'whatsapp', { txt: '"FAZ UM VÍDEO SOBRE ISSO"', tt: W(6, 7, 'isso'), fs: 100 });
F(T(6, 8), 'v37', { txt: 'ELE TE DIZ O QUE QUER', tt: W(6, 8, 'literalmente'), fs: 105, cor: 'v' });
NUM(T(6, 9), 3, { pre: 'TIPO ', lab: 'a reclamação', dc: 0.4, cor: 'r' });
F(T(6, 10), 'v20', { txt: '"FALTOU O PASSO A PASSO"', tt: W(6, 10, 'faltou'), fs: 100, cor: 'r' });
F(T(6, 11), 'v39', { txt: 'ONDE O SEU PODE SER MELHOR', tt: W(6, 11, 'melhor'), fs: 100, cor: 'v' });
F(T(6, 12), 'v14', { txt: 'OLHA AS CURTIDAS 👍', tt: W(6, 12, 'curtidas'), fs: 110, cor: 'a' });
F(T(6, 13), 'v07', { txt: 'MUITA GENTE COM A MESMA DÚVIDA', tt: W(6, 13, 'mesma'), fs: 95 });
VS(T(6, 14), ['📖', '10 MIN LENDO'], ['🎲', '1 HORA ADIVINHANDO'], W(6, 14, 'adivinhar'));
F(T(6, 15), 'jarra', { txt: 'E OS DO SEU PRÓPRIO CANAL', tt: W(6, 15, 'proprio'), fs: 100 });
F(T(6, 16), 'v29', { txt: 'QUEM JÁ CONHECE VOCÊ', tt: W(6, 16, 'conhece'), fs: 110, cor: 'v' });

/* ===== BLOCO 7: lugar 5, Google ===== */
LUGAR(7, 5, 'As perguntas do Google', 'v16', 'google');
F(T(7, 1), 'v00', { txt: 'PESQUISA E DESCE UM POUCO', tt: W(7, 1, 'desce'), fs: 105 });
F(T(7, 2), 'v30', { txt: '"AS PESSOAS TAMBÉM PERGUNTAM"', tt: W(7, 2, 'perguntas'), fs: 95, cor: 'a' });
F(T(7, 3), 'v37', { txt: 'CLICA NUMA', tt: W(7, 3, 'clica') });
F(T(7, 4), 'v35', { txt: 'APARECEM MAIS PERGUNTAS', tt: W(7, 4, 'perguntas'), fs: 105 });
F(T(7, 5), 'v14', { txt: 'LISTA DE DÚVIDAS REAIS', tt: W(7, 5, 'reais'), fs: 110, cor: 'v' });
F(T(7, 6), 'v04', { txt: 'PESQUISAS RELACIONADAS', tt: W(7, 6, 'relacionadas'), fs: 105 });
F(T(7, 7), 'v39', { txt: 'MAIS UMA FONTE', tt: W(7, 7, 'fonte'), cor: 'a' });
F(T(7, 8), 'v15', { txt: 'GOOGLE TRENDS (GRÁTIS)', tt: W(7, 8, 'trends'), fs: 105, cor: 'a', tr: 'punch' });
VS(T(7, 9), ['📈', 'SUBINDO'], ['📉', 'CAINDO'], W(7, 9, 'caindo'));
F(T(7, 10), 'v28', { txt: 'ENTRE DUAS IDEIAS PARECIDAS', tt: W(7, 10, 'parecidas'), fs: 100 });
F(T(7, 11), 'v15', { txt: 'COMEÇA PELA QUE CRESCE', tt: W(7, 11, 'comecar'), fs: 105, cor: 'v' });
F(T(7, 12), 'v30', { txt: 'FILTRO: SÓ PESQUISAS NO YOUTUBE', tt: W(7, 12, 'youtube'), fs: 95 });
F(T(7, 13), 'v16', { txt: 'QUEM PROCURA VÍDEO', tt: W(7, 13, 'video'), fs: 110, cor: 'a' });
F(T(7, 14), 'v27', { txt: 'COM AS PALAVRAS DELES', tt: W(7, 14, 'palavras'), fs: 105 });
F(T(7, 15), 'v37', { txt: 'ISSO AJUDA NO TÍTULO', tt: W(7, 15, 'titulo'), fs: 110, cor: 'v' });

/* ===== BLOCO 8: validar a ideia ===== */
CANTO(T(8, 0), 'validar');
F(T(8, 0), 'v35', { txt: 'UMA LISTA ENORME', tt: W(8, 0, 'enorme'), fs: 110, tr: 'flash' });
F(T(8, 1), 'v36', { txt: 'QUAL VALE A PENA?', tt: W(8, 1, 'pena'), fs: 110, cor: 'a' });
NUM(T(8, 2), 3, { suf: ' PERGUNTAS', lab: 'pra cada ideia', tr: 'punch' });
NUM(T(8, 3), 1, { pre: 'PERGUNTA ', lab: 'tem gente procurando?', dc: 0.4, cor: 'a' });
CARTAS(T(8, 4), [['🔎', 'autocompletar', W(8, 4, 'autocompletar')], ['📊', 'aba de pesquisa', W(8, 4, 'aba')], ['💬', 'comentários', W(8, 4, 'comentarios')], ['🌐', 'Google', W(8, 4, 'google')]], { bg: COR.cre, h: 400 });
F(T(8, 5), 'v39', { txt: 'EM MAIS DE UM? MELHOR', tt: W(8, 5, 'melhor'), fs: 105, cor: 'v' });
NUM(T(8, 6), 2, { pre: 'PERGUNTA ', lab: 'consigo fazer melhor?', dc: 0.4, cor: 'a' });
CARTAS(T(8, 7), [['🔍', 'mais claro', W(8, 7, 'claro')], ['🆕', 'mais atual', W(8, 7, 'atual')], ['📚', 'mais completo', W(8, 7, 'completo')], ['🎯', 'mais direto', W(8, 7, 'direto')]], { bg: COR.roxo, h: 400 });
F(T(8, 8), 'v28', { txt: 'SE NÃO, ESCOLHE OUTRA', tt: W(8, 8, 'outra'), fs: 110, cor: 'r' });
NUM(T(8, 9), 3, { pre: 'PERGUNTA ', lab: 'combina com o meu canal?', dc: 0.4, cor: 'a' });
F(T(8, 10), 'v24', { txt: 'MUITA PROCURA, PÚBLICO ERRADO', tt: W(8, 10, 'publico'), fs: 95, cor: 'r' });
F(T(8, 11), 'v09', { txt: 'GENTE QUE NÃO VOLTA', tt: W(8, 11, 'voltar'), fs: 110 });
TEXTO(T(8, 12), [['✅', T(8, 12) + 0.05], ['✅', W(8, 12, 'nas')], ['✅', W(8, 12, 'tres')]], { bg: COR.ver, fs: 220 });
F(T(8, 13), 'v39', { txt: 'IDEIA FORTE', tt: W(8, 13, 'forte'), cor: 'v' });
F(T(8, 14), 'v14', { txt: 'AS PALAVRAS DO PÚBLICO NO TÍTULO', tt: W(8, 14, 'titulo'), fs: 90, cor: 'a' });
VS(T(8, 15), ['🎻', 'TÍTULO POÉTICO'], ['🎸', '"COMO AFINAR VIOLÃO SEM AFINADOR"'], W(8, 15, 'poetico'));
F(T(8, 16), 'v37', { txt: 'O JEITO QUE ELES FALAM', tt: W(8, 16, 'falam'), fs: 105, cor: 'a' });
F(T(8, 17), 'v14', { txt: 'UMA LISTA SÓ', tt: W(8, 17, 'lista'), cor: 'a' });
F(T(8, 18), 'v00', { txt: 'ACHOU? ANOTA', tt: W(8, 18, 'anota'), fs: 110 });
F(T(8, 19), 'v08', { txt: 'UMA LISTA QUE NUNCA ACABA', tt: W(8, 19, 'acaba'), fs: 105, cor: 'v', kb: 'in' });

/* ===== BLOCO 9: fechamento ===== */
CANTO(T(9, 0), 'resumo');
TEXTO(T(9, 0), [['OS', W(9, 0, 'os')], ['5', W(9, 0, 'cinco'), 'a'], ['LUGARES', W(9, 0, 'lugares')]], { bg: COR.esc });
{ const L = [[1, 'v30', '1. AUTOCOMPLETAR'], [2, 'v15', '2. ABA DE PESQUISA'], [3, 'v35', '3. FORA DA CURVA'], [4, 'whatsapp', '4. COMENTÁRIOS DOS OUTROS'], [5, 'v16', '5. PERGUNTAS DO GOOGLE']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 4 ? 'a' : 'b' }));
}
CARTAS(T(9, 6), [['🔎', 'tem procura?', W(9, 6, 'procura')], ['⭐', 'faço melhor?', W(9, 6, 'melhor')], ['🎯', 'combina comigo?', W(9, 6, 'combina')]], { titulo: '3 PERGUNTAS', bg: COR.cre });
F(T(9, 7), 'cofre', { txt: 'NADA DISSO CUSTA NADA', tt: W(9, 7, 'custa'), fs: 105, cor: 'v' });
F(T(9, 8), 'relogio', { txt: 'CUSTA O TEMPO PERDIDO', tt: W(9, 8, 'perde'), fs: 105, cor: 'r' });
F(T(9, 9), 'v36', { txt: 'NÃO É A QUE VOCÊ ACHA LEGAL', tt: W(9, 9, 'legal'), fs: 100 });
F(T(9, 10), 'v39', { txt: 'É A QUE ELES QUEREM, DO SEU JEITO', tt: W(9, 10, 'jeito'), fs: 90, cor: 'a' });
F(T(9, 11), 'v37', { txt: 'COMEÇA HOJE', tt: W(9, 11, 'hoje'), cor: 'a' });
NUM(T(9, 12), 15, { suf: ' MIN', lab: '→ 5 ideias anotadas', dc: 0.4, cor: 'v' });
F(T(9, 13), 'whatsapp', { txt: 'QUAL É O ASSUNTO DO SEU CANAL?', tt: W(9, 13, 'assunto'), fs: 95, cor: 'a' });
F(T(9, 14), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 14, 'leio'), cor: 'v' });
F(T(9, 15), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 15, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
