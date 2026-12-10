/* Vídeo 20: o YouTube não sabe sobre o que é o seu vídeo (6 lugares pra colocar a palavra certa).
   Estilo dinâmico com MAIS ANIMAÇÃO (window.ANIMA = 2). Imagens em img/: ilustrações do Google Flow dos vídeos 10 (vNN) e 11 (nomes). */
const F = (t, n, o = {}) => FOTO(t, 'img/' + n + '.jpg', o);
const LUGAR = (b, n, nome, img, palavra) => {
  CANTO(T(b, 0), `lugar ${n}/6`);
  NUM(T(b, 0), n, { pre: 'LUGAR ', lab: nome, dc: 0.5, tr: 'flash', cor: 'a' });
  F(W(b, 0, palavra), img, { txt: nome.toUpperCase(), tt: W(b, 0, palavra) + 0.05, fs: 110, cor: 'a', tr: 'punch' });
};

/* ===== BLOCO 1: gancho ===== */
CARTAS(T(1, 0), [['🎥', 'grava', W(1, 0, 'grava')], ['✂️', 'edita', W(1, 0, 'edita')], ['🖼️', 'thumbnail', W(1, 0, 'thumbnail')], ['🚀', 'publica', W(1, 0, 'publica')]], { bg: COR.azu, tr: 'flash' });
F(T(1, 1), 'v38', { txt: 'E NINGUÉM ACHA NA BUSCA', tt: W(1, 1, 'busca'), fs: 105, cor: 'r' });
F(T(1, 2), 'v36', { txt: 'O PROBLEMA NÃO É O VÍDEO', tt: W(1, 2, 'video'), fs: 105 });
F(T(1, 3), 'v30', { txt: 'O YOUTUBE NÃO ENTENDEU', tt: W(1, 3, 'entendeu'), fs: 110, cor: 'a', kb: 'in' });
F(T(1, 4), 'v10', { txt: 'PENSA ASSIM', tt: W(1, 4, 'assim') });
F(T(1, 5), 'v32', { txt: 'ELE NÃO ASSISTE COMO GENTE', tt: W(1, 5, 'pessoa'), fs: 100 });
F(T(1, 6), 'v14', { txt: 'ELE JUNTA PISTAS 🔍', tt: W(1, 6, 'pistas'), cor: 'a' });
CARTAS(T(1, 7), [['✍️', 'o que está escrito', W(1, 7, 'escrito')], ['🗣️', 'o que você fala', W(1, 7, 'fala')], ['❤️', 'como reagem', W(1, 7, 'reagem')]], { titulo: 'AS PISTAS', bg: COR.roxo });
F(T(1, 8), 'v30', { txt: 'PISTAS CONFUSAS', tt: W(1, 8, 'confusas'), cor: 'r' });
F(T(1, 9), 'v09', { txt: 'O VÍDEO FICA PARADO', tt: W(1, 9, 'parado'), fs: 110, cor: 'r' });
F(T(1, 10), 'v37', { txt: 'DÁ PRA ARRUMAR EM MINUTOS', tt: W(1, 10, 'minutos'), fs: 100, cor: 'v' });
VS(T(1, 11), ['🔑', 'A PALAVRA CERTA'], ['📍', 'NOS LUGARES CERTOS'], W(1, 11, 'lugares'));
NUM(T(1, 12), 6, { suf: ' LUGARES', lab: 'do mais importante pro menos', tr: 'punch' });
F(T(1, 13), 'v19', { txt: 'E OS ERROS QUE ATRAPALHAM', tt: W(1, 13, 'contrario'), fs: 100, cor: 'r' });
F(T(1, 14), 'v36', { txt: 'O ÚLTIMO NÃO É O PRINCIPAL', tt: W(1, 14, 'principal'), fs: 100, cor: 'a' });
F(T(1, 15), 'v27', { txt: 'VALE PRA CANAL PEQUENO', tt: W(1, 15, 'pequeno'), fs: 105 });
F(T(1, 16), 'escadas', { txt: 'AINDA MAIS PRA ELE', tt: W(1, 16, 'empurrar'), fs: 110, cor: 'a', kb: 'in' });

/* ===== BLOCO 2: a palavra certa ===== */
CANTO(T(2, 0), 'a palavra');
F(T(2, 0), 'v14', { txt: 'PRIMEIRO: A PALAVRA', tt: W(2, 0, 'palavra'), fs: 110, tr: 'flash' });
F(T(2, 1), 'v36', { txt: 'OU MELHOR, A FRASE', tt: W(2, 1, 'frase'), cor: 'a' });
F(T(2, 2), 'v30', { txt: 'O QUE A PESSOA DIGITARIA', tt: W(2, 2, 'digitaria'), fs: 105, cor: 'a' });
F(T(2, 3), 'v19', { txt: 'O PRIMEIRO ERRO', tt: W(2, 3, 'erro'), cor: 'r' });
VS(T(2, 4), ['🙋', 'DO SEU JEITO'], ['🔍', 'DO JEITO QUE PROCURAM'], W(2, 4, 'procura'));
F(T(2, 5), 'v10', { txt: 'UM EXEMPLO', tt: W(2, 5, 'exemplo') });
F(T(2, 6), 'v12', { txt: '"MINHA ROTINA DE DOMINGO"', tt: W(2, 6, 'domingo'), fs: 100 });
F(T(2, 7), 'v38', { txt: 'NINGUÉM DIGITA ISSO', tt: W(2, 7, 'digita'), cor: 'r' });
CARTAS(T(2, 8), [['🔍', 'como organizar a semana', W(2, 8, 'semana')], ['🔍', 'rotina de domingo produtiva', W(2, 8, 'produtiva')]], { titulo: 'O QUE ELES DIGITAM', bg: COR.cre });
F(T(2, 9), 'v24', { txt: 'MESMO ASSUNTO', tt: W(2, 9, 'mesmo'), fs: 110 });
F(T(2, 10), 'v28', { txt: 'MUDA O JEITO DE DIZER', tt: W(2, 10, 'dizer'), fs: 105, cor: 'a' });
F(T(2, 11), 'v15', { txt: 'É ISSO QUE LIGA À BUSCA', tt: W(2, 11, 'busca'), fs: 100, cor: 'v' });
F(T(2, 12), 'v30', { txt: 'O QUE A BUSCA COMPLETA', tt: W(2, 12, 'completa'), fs: 105, cor: 'a', kb: 'in' });
F(T(2, 13), 'oceano', { txt: 'BUSCAS DE VERDADE', tt: W(2, 13, 'procuram'), fs: 110 });
NUM(T(2, 14), 1, { suf: ' FRASE', lab: 'principal por vídeo', dc: 0.4 });
F(T(2, 15), 'v37', { txt: 'UMA SÓ ☝️', tt: W(2, 15, 'uma'), cor: 'a' });
F(T(2, 16), 'v33', { txt: 'TUDO = NADA CLARO', tt: W(2, 16, 'nada'), fs: 110, cor: 'r' });
F(T(2, 17), 'v27', { txt: 'DO JEITO QUE A PESSOA FALA', tt: W(2, 17, 'fala'), fs: 100 });
F(T(2, 18), 'v04', { txt: 'INICIANTE NÃO USA TERMO TÉCNICO', tt: W(2, 18, 'tecnico'), fs: 90 });
F(T(2, 19), 'v20', { txt: 'ELE PROCURA O PROBLEMA', tt: W(2, 19, 'problema'), fs: 105, cor: 'a' });
VS(T(2, 20), ['✅', '"MEU VÍDEO NÃO TEM VIEW"'], ['❌', '"ALCANCE ORGÂNICO"'], W(2, 20, 'organico'));
F(T(2, 21), 'v37', { txt: 'AGORA, OS 6 LUGARES', tt: W(2, 21, 'lugares'), fs: 110, cor: 'a', tr: 'punch' });

/* ===== BLOCO 3: lugar 1, título ===== */
LUGAR(3, 1, 'O título', 'v34', 'titulo');
F(T(3, 1), 'v15', { txt: 'O LUGAR MAIS FORTE', tt: W(3, 1, 'forte'), fs: 110, cor: 'a' });
F(T(3, 2), 'v10', { txt: 'A REGRA É SIMPLES', tt: W(3, 2, 'simples') });
F(T(3, 3), 'v37', { txt: 'A FRASE PERTO DO COMEÇO', tt: W(3, 3, 'comeco'), fs: 105, cor: 'v' });
F(T(3, 4), 'v19', { txt: 'NÃO É LISTA DE PALAVRAS', tt: W(3, 4, 'lista'), fs: 105, cor: 'r' });
F(T(3, 5), 'v34', { txt: 'TEM QUE DAR VONTADE DE CLICAR', tt: W(3, 5, 'clicar'), fs: 95, cor: 'a' });
F(T(3, 6), 'v24', { txt: 'COMPARA', tt: W(3, 6, 'compara') });
VS(T(3, 7), ['❌', 'ORGANIZAÇÃO, ROTINA, DOMINGO'], ['✅', 'COMO ORGANIZAR A SEMANA EM 30 MIN'], W(3, 8, 'trinta'));
F(T(3, 9), 'v39', { txt: 'BUSCA + RESULTADO CLARO', tt: W(3, 9, 'resultado'), fs: 105, cor: 'v' });
F(T(3, 10), 'v27', { txt: 'DOIS TRABALHOS DE UMA VEZ', tt: W(3, 10, 'trabalhos'), fs: 100 });
CARTAS(T(3, 11), [['🤖', 'pro YouTube: o assunto', W(3, 11, 'assunto')], ['🙋', 'pra pessoa: o que ganha', W(3, 11, 'ganha')]], { bg: COR.ver });
F(T(3, 12), 'v36', { txt: 'OUTRA COISA', tt: W(3, 12, 'coisa') });
F(T(3, 13), 'v04', { txt: 'NO CELULAR, TÍTULO LONGO É CORTADO ✂️', tt: W(3, 13, 'cortado'), fs: 85, cor: 'r' });
F(T(3, 14), 'v37', { txt: 'O IMPORTANTE NO COMEÇO', tt: W(3, 14, 'comeco'), fs: 105, cor: 'a' });
F(T(3, 15), 'v19', { txt: 'NUNCA PROMETE O QUE NÃO ENTREGA', tt: W(3, 15, 'entrega'), fs: 90, cor: 'r' });
F(T(3, 16), 'v28', { txt: 'CLICA, SAI, E O VÍDEO PERDE', tt: W(3, 16, 'busca'), fs: 95, cor: 'r' });

/* ===== BLOCO 4: lugar 2, descrição ===== */
LUGAR(4, 2, 'O começo da descrição', 'v14', 'descricao');
F(T(4, 1), 'v09', { txt: 'DESCRIÇÃO VAZIA OU SÓ LINKS', tt: W(4, 1, 'links'), fs: 95, cor: 'r' });
F(T(4, 2), 'v30', { txt: 'O YOUTUBE LÊ A DESCRIÇÃO', tt: W(4, 2, 'le'), fs: 105, cor: 'a' });
F(T(4, 3), 'v15', { txt: 'AS PRIMEIRAS LINHAS APARECEM NA BUSCA', tt: W(4, 3, 'busca'), fs: 85 });
NUM(T(4, 4), 2, { suf: ' FRASES', lab: 'explicando o vídeo com a frase principal', dc: 0.4 });
F(T(4, 5), 'v12', { txt: '"NESTE VÍDEO EU MOSTRO COMO..."', tt: W(4, 5, 'mostro'), fs: 95, cor: 'a' });
F(T(4, 6), 'v27', { txt: 'SOA COMO GENTE FALANDO', tt: W(4, 6, 'gente'), fs: 105, cor: 'v' });
F(T(4, 7), 'v38', { txt: 'NADA DE REPETIR 10 VEZES', tt: W(4, 7, 'vezes'), fs: 105, cor: 'r' });
F(T(4, 8), 'v04', { txt: 'UMA PESSOA TAMBÉM LÊ', tt: W(4, 8, 'pessoa'), fs: 105 });
F(T(4, 9), 'v33', { txt: 'PALAVRA SOLTA = CANAL ESTRANHO', tt: W(4, 9, 'estranho'), fs: 95, cor: 'r' });
F(T(4, 10), 'v14', { txt: 'DEPOIS, UM RESUMO MAIOR', tt: W(4, 10, 'resumo'), fs: 105 });
F(T(4, 11), 'v30', { txt: 'PALAVRAS PARECIDAS AJUDAM', tt: W(4, 11, 'ajudam'), fs: 105, cor: 'a' });
CARTAS(T(4, 12), [['📅', 'agenda', W(4, 12, 'agenda')], ['✅', 'tarefas', W(4, 12, 'tarefas')], ['🗺️', 'planejamento', W(4, 12, 'planejamento')]], { titulo: 'MESMO ASSUNTO', bg: COR.cre });
F(T(4, 13), 'v16', { txt: 'LINKS E REDES LÁ PRA BAIXO 👇', tt: W(4, 13, 'baixo'), fs: 100 });

/* ===== BLOCO 5: lugar 3, a fala ===== */
LUGAR(5, 3, 'O que você fala', 'v10', 'fala');
F(T(5, 1), 'v10', { txt: 'A FALA VIRA TEXTO', tt: W(5, 1, 'texto'), fs: 110, cor: 'a' });
F(T(5, 2), 'fone', { txt: 'LEGENDAS AUTOMÁTICAS', tt: W(5, 2, 'legendas'), fs: 105 });
F(T(5, 3), 'v14', { txt: 'SUA VOZ É UMA PISTA 🗣️', tt: W(5, 3, 'pista'), fs: 105, cor: 'a' });
F(T(5, 4), 'v37', { txt: 'FALA A FRASE LOGO NO COMEÇO', tt: W(5, 4, 'comeco'), fs: 95, cor: 'v' });
F(T(5, 5), 'live', { txt: '"HOJE EU VOU TE MOSTRAR COMO..."', tt: W(5, 5, 'mostrar'), fs: 90 });
NUM(T(5, 6), 2, { suf: ' JEITOS', lab: 'de ajudar', dc: 0.4 });
F(T(5, 7), 'v24', { txt: 'O YOUTUBE OUVE O TEMA', tt: W(5, 7, 'tema'), fs: 105, cor: 'a' });
F(T(5, 8), 'v39', { txt: 'A PESSOA CONFIRMA E FICA', tt: W(5, 8, 'fica'), fs: 105, cor: 'v' });
F(T(5, 9), 'v36', { txt: 'DICA EXTRA', tt: W(5, 9, 'extra'), cor: 'a' });
F(T(5, 10), 'v15', { txt: 'CONFERE A LEGENDA NO STUDIO', tt: W(5, 10, 'studio'), fs: 100 });
F(T(5, 11), 'v19', { txt: 'SAIU ERRADA? CORRIGE', tt: W(5, 11, 'corrige'), fs: 110, cor: 'r' });
F(T(5, 12), 'v37', { txt: '2 MINUTOS, PISTA LIMPA', tt: W(5, 12, 'limpa'), fs: 105, cor: 'v' });
CARTAS(T(5, 13), [['📱', 'aplicativos', W(5, 13, 'aplicativos')], ['🏷️', 'marcas', W(5, 13, 'marcas')], ['🇺🇸', 'inglês', W(5, 13, 'ingles')]], { titulo: 'ONDE MAIS ERRA', bg: COR.verm });
F(T(5, 14), 'v33', { txt: 'ÀS VEZES ENTENDE TUDO TORTO', tt: W(5, 14, 'torto'), fs: 100 });
F(T(5, 15), 'fone', { txt: 'SÓ MÚSICA? PERDE A PISTA', tt: W(5, 15, 'pista'), fs: 105, cor: 'r' });
F(T(5, 16), 'v14', { txt: 'O RESTO TRABALHA MAIS', tt: W(5, 16, 'mais'), fs: 105 });

/* ===== BLOCO 6: lugar 4, capítulos ===== */
LUGAR(6, 4, 'Os capítulos', 'v15', 'capitulos');
F(T(6, 1), 'v15', { txt: 'AS PARTES NA BARRA DO VÍDEO', tt: W(6, 1, 'barra'), fs: 100 });
F(T(6, 2), 'v14', { txt: 'OS TEMPOS NA DESCRIÇÃO', tt: W(6, 2, 'descricao'), fs: 105, cor: 'a' });
TEXTO(T(6, 3), [['0:00', W(6, 3, 'zero'), 'a'], ['INTRODUÇÃO', W(6, 3, 'primeira')]], { bg: COR.esc, fs: 170 });
TEXTO(T(6, 4), [['1:20', W(6, 4, 'tempo'), 'a'], ['PARTE', W(6, 4, 'parte')], ['SEGUINTE', W(6, 4, 'seguinte')]], { bg: COR.esc, fs: 150 });
CARTAS(T(6, 5), [['3️⃣', 'pelo menos 3 capítulos', W(6, 5, 'tres')], ['⏱️', '10 segundos cada', W(6, 5, 'segundos')]], { titulo: 'AS REGRAS', bg: COR.azu });
F(T(6, 6), 'v30', { txt: 'MAIS TEXTO PRO YOUTUBE LER', tt: W(6, 6, 'texto'), fs: 100, cor: 'a' });
F(T(6, 7), 'v27', { txt: 'NOMES CLAROS', tt: W(6, 7, 'claros'), cor: 'v' });
VS(T(6, 8), ['❌', '"PARTE 2"'], ['✅', '"COMO MONTAR A LISTA DA SEMANA"'], W(6, 9, 'lista'));
F(T(6, 10), 'v39', { txt: 'E TEM UM BÔNUS 🎁', tt: W(6, 10, 'bonus'), cor: 'a' });
F(T(6, 11), 'v37', { txt: 'PULA EM VEZ DE SAIR', tt: W(6, 11, 'sair'), fs: 110, cor: 'v' });
F(T(6, 12), 'v30', { txt: 'CAPÍTULOS NA BUSCA', tt: W(6, 12, 'busca'), fs: 110, cor: 'a', kb: 'in' });
F(T(6, 13), 'v28', { txt: 'UMA PORTA DE ENTRADA 🚪', tt: W(6, 13, 'porta'), fs: 105 });
F(T(6, 14), 'v26', { txt: 'O VÍDEO PARECE ORGANIZADO', tt: W(6, 14, 'organizado'), fs: 100 });
F(T(6, 15), 'v39', { txt: 'VALE A PENA FICAR', tt: W(6, 15, 'ficar'), cor: 'v' });

/* ===== BLOCO 7: lugar 5, playlists ===== */
LUGAR(7, 5, 'As playlists', 'v12', 'playlists');
F(T(7, 1), 'v12', { txt: 'PLAYLIST TEM TÍTULO E DESCRIÇÃO', tt: W(7, 1, 'descricao'), fs: 90 });
F(T(7, 2), 'v30', { txt: 'E APARECE NA BUSCA', tt: W(7, 2, 'busca'), fs: 110, cor: 'a' });
F(T(7, 3), 'v26', { txt: 'MESMO ASSUNTO, UMA PLAYLIST', tt: W(7, 3, 'playlist'), fs: 100 });
VS(T(7, 4), ['❌', '"VÍDEOS NOVOS"'], ['✅', '"ORGANIZAÇÃO E ROTINA, DO ZERO"'], W(7, 5, 'zero'));
F(T(7, 6), 'equipe', { txt: 'OS VÍDEOS SÃO PARENTES', tt: W(7, 6, 'parentes'), fs: 105, cor: 'a' });
F(T(7, 7), 'v28', { txt: 'FICA MAIS FÁCIL SUGERIR O PRÓXIMO', tt: W(7, 7, 'sugerir'), fs: 90, cor: 'v' });
F(T(7, 8), 'marcas', { txt: 'CANAL ORGANIZADO', tt: W(7, 8, 'organizado'), fs: 110 });
F(T(7, 9), 'v27', { txt: 'VÁRIOS VÍDEOS, NÃO UM POR ACASO', tt: W(7, 9, 'acaso'), fs: 90 });
NUM(T(7, 10), 5, { suf: ' MIN', lab: 'uma vez por assunto', dc: 0.4, cor: 'v' });
F(T(7, 11), 'v37', { txt: 'VÍDEO NOVO? ENTRA NA PLAYLIST', tt: W(7, 11, 'playlist'), fs: 95 });
F(T(7, 12), 'v08', { txt: 'FICA MAIS FORTE COM O TEMPO 🌳', tt: W(7, 12, 'forte'), fs: 95, cor: 'a', kb: 'in' });

/* ===== BLOCO 8: lugar 6, tags + erros ===== */
LUGAR(8, 6, 'As tags', 'v36', 'tags');
F(T(8, 1), 'v35', { txt: '"TAG É O SEGREDO"?', tt: W(8, 1, 'segredo'), fs: 110 });
F(T(8, 2), 'v23', { txt: 'MEIA HORA ESCOLHENDO TAG', tt: W(8, 2, 'tag'), fs: 105, cor: 'r' });
F(T(8, 3), 'v31', { txt: 'O PRÓPRIO YOUTUBE: PAPEL PEQUENO', tt: W(8, 3, 'pequeno'), fs: 90, cor: 'a' });
F(T(8, 4), 'v14', { txt: 'SERVE PRA PALAVRA ESCRITA ERRADO', tt: W(8, 4, 'errado'), fs: 90 });
F(T(8, 5), 'v16', { txt: 'NOME DE APP DE CADA JEITO', tt: W(8, 5, 'jeito'), fs: 100 });
F(T(8, 6), 'v27', { txt: 'A FRASE + POUCAS VARIAÇÕES', tt: W(8, 6, 'variacoes'), fs: 100, cor: 'a' });
NUM(T(8, 7), 5, { suf: ' MIN', lab: 'no máximo, e segue a vida', dc: 0.4, cor: 'v' });
F(T(8, 8), 'v19', { txt: 'OS ERROS', tt: W(8, 8, 'erros'), cor: 'r', tr: 'flash' });
F(T(8, 9), 'v33', { txt: 'ERRO 1: REPETIR A MESMA PALAVRA', tt: W(8, 9, 'repetida'), fs: 90, cor: 'r' });
F(T(8, 10), 'v31', { txt: 'CONTRA AS REGRAS', tt: W(8, 10, 'regras'), fs: 110, cor: 'r' });
F(T(8, 11), 'v22', { txt: 'ERRO 2: CARONA EM CANAL FAMOSO', tt: W(8, 11, 'carona'), fs: 90, cor: 'r' });
F(T(8, 12), 'v38', { txt: 'QUEM CLICA SAI NA HORA', tt: W(8, 12, 'hora'), fs: 105 });
VS(T(8, 13), ['🏷️', 'UMA PALAVRA NO TÍTULO'], ['🎬', 'OUTRO ASSUNTO NO VÍDEO'], W(8, 13, 'video'));
F(T(8, 14), 'v28', { txt: 'PIOR DO QUE NADA', tt: W(8, 14, 'nada'), fs: 110, cor: 'r' });
F(T(8, 15), 'v28', { txt: 'A PALAVRA LEVA ATÉ O VÍDEO', tt: W(8, 15, 'video'), fs: 100, cor: 'a' });
F(T(8, 16), 'v34', { txt: 'O VÍDEO FAZ FICAR', tt: W(8, 16, 'fica'), fs: 110, cor: 'v' });
F(T(8, 17), 'v10', { txt: 'A ORDEM É ESSA', tt: W(8, 17, 'ordem') });
TEXTO(T(8, 18), [['1.', W(8, 18, 'primeiro'), 'a'], ['VÍDEO', W(8, 18, 'video')], ['QUE', W(8, 18, 'que')], ['ENTREGA', W(8, 18, 'entrega'), 'v']], { bg: COR.esc, fs: 150 });
TEXTO(T(8, 19), [['2.', W(8, 19, 'depois'), 'a'], ['PALAVRAS', W(8, 19, 'palavras')], ['CERTAS', W(8, 19, 'certas'), 'v']], { bg: COR.esc, fs: 150 });

/* ===== BLOCO 9: checklist e fechamento ===== */
CANTO(T(9, 0), 'checklist');
NUM(T(9, 0), 5, { suf: ' MINUTOS', lab: 'o checklist antes de publicar', tr: 'flash', cor: 'a' });
{ const L = [[1, 'v30', '1. FRASE DA BUSCA'], [2, 'v34', '2. NO COMEÇO DO TÍTULO'], [3, 'v14', '3. 2 LINHAS DA DESCRIÇÃO'], [4, 'v10', '4. FALADA + LEGENDA'], [5, 'v15', '5. CAPÍTULOS + PLAYLIST'], [6, 'v36', '6. POUCAS TAGS']];
  L.forEach(([f, im, txt], i) => F(T(9, f), im, { txt, tt: T(9, f) + 0.05, fs: 100, tr: i % 2 ? 'whipL' : 'whipR', treme: false, cor: i === 5 ? 'a' : 'b' }));
}
F(T(9, 7), 'v38', { txt: 'NÃO GARANTE QUE EXPLODE', tt: W(9, 7, 'explodir'), fs: 100 });
F(T(9, 8), 'v30', { txt: 'MAS O YOUTUBE ENTENDE', tt: W(9, 8, 'entender'), fs: 105, cor: 'a' });
F(T(9, 9), 'v28', { txt: 'CHEGA NA PESSOA CERTA', tt: W(9, 9, 'certa'), fs: 105, cor: 'v' });
F(T(9, 10), 'v15', { txt: 'CONFERE O ÚLTIMO VÍDEO HOJE', tt: W(9, 10, 'hoje'), fs: 100, cor: 'a' });
F(T(9, 11), 'v37', { txt: 'SEM GRAVAR NADA NOVO', tt: W(9, 11, 'gravar'), fs: 105 });
CARTAS(T(9, 12), [['🏷️', 'título', W(9, 12, 'titulo')], ['📝', 'descrição', W(9, 12, 'descricao')], ['📑', 'capítulos', W(9, 12, 'capitulos')], ['💬', 'legenda', W(9, 12, 'legenda')]], { titulo: 'DÁ PRA MUDAR DEPOIS', bg: COR.ver });
F(T(9, 13), 'v00', { txt: 'TUDO NO YOUTUBE STUDIO', tt: W(9, 13, 'studio'), fs: 105 });
F(T(9, 14), 'whatsapp', { txt: 'QUAL FRASE ACHA SEU CANAL?', tt: W(9, 14, 'canal'), fs: 100, cor: 'a' });
F(T(9, 15), 'v39', { txt: 'EU LEIO TODOS', tt: W(9, 15, 'leio'), cor: 'v' });
F(T(9, 16), 'v34', { txt: 'INSCREVA-SE', tt: W(9, 16, 'inscreve'), cor: 'a', tr: 'flash' });

fechar();
