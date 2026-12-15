/* Aula de revisão (3ª unidade, 15/12/2026) + simulados no mesmo estilo.
   Itens podem ter: m = métodos [[nome, passos]], prof = aulas do professor, pv = vídeos da professora, sim = itens parecidos em provas, obs = observação */
window.PROFPL='PLZkV9wywqHyk_TP5pcrQsobY8G4do0OZa';
window.PROF={4:['J_3knDceGM8','Forma escada, posto e nulidade'],5:['TDdNrZQPcGU','Soluções de sistemas lineares'],7:['R9VwHF2uRiw','Método de Gauss'],8:['S7nWao1bgcA','Determinante'],9:['X6UgXDrN8hc','Matriz adjunta e matriz inversa'],11:['h_H7qdFlsK4','Procedimento para inversão de matrizes'],15:['jyC-fv14Qk8','Combinação linear e subespaço gerado'],16:['ZLv32K6qJ-g','Dependência e independência linear'],17:['Vn5UkV-D5kg','Base ordenada e dimensão'],18:['MakQXCWVA-U','Base e dimensão de subespaços'],19:['ZeeHU0iavAs','Coordenadas e matriz de mudança de base'],20:['qi3Q9sY654M','Transformações lineares'],21:['ufmUXMYuCEg','Núcleo e imagem de uma TL'],22:['xBhlNUhrqVA','Operações com TLs'],23:['cCMKAPmwt68','TLs e matrizes'],24:['qOU_3QNUau0','Composição, isomorfismos e matrizes semelhantes'],25:['xr4G_NSkMlk','Autovalores, autovetores e polinômio característico'],26:['bP2eUeUglhA','Autoespaço e base de autovetores'],27:['aGIlQFsxH0U','Polinômio minimal']};
/* aulas do professor por conceito do mapa */
window.PCON={'combinacao-linear':[15],'subespaco-gerado':[15],'li-ld':[16],'base':[17,18],'base-canonica':[17],'dimensao':[17,18],'coordenadas':[19],'mudanca-de-base':[19],'escalonamento-e-posto':[4,7],'sistema-homogeneo':[5,7],'determinante':[8],'matriz-inversa':[9,11],
 'transformacao-linear':[20],'linear-ou-nao':[20],'tl-pela-base':[20],'transformacoes-do-plano':[20],'nucleo':[21],'imagem':[21],'teorema-nucleo-imagem':[21],'injetora-sobrejetora':[21],'isomorfismo':[21,24],'soma-e-escalar':[22],'composicao':[22],'polinomio-de-operador':[22],
 'matriz-de-t':[23],'da-matriz-para-a-tl':[23],'coordenadas-de-tv':[23],'dimensoes-pela-matriz':[23],'composicao-por-matriz':[24],'semelhanca':[24],'autovalor-autovetor':[25],'polinomio-caracteristico':[25],'briot-ruffini':[25,26],'autoespaco':[26],'diagonalizacao':[26],'cayley-hamilton':[27],'polinomio-minimal':[27]};
(function(){
const P=window.PROVAS;
const L={q1a:{prof:[21],pv:[20,21,22],sim:['2024-1-tarde-q1a','reposicao-tarde-q2b','2026-1-tarde-q1b','simulado-q1a','prova-manha-q2a','2025-1-manha-q2b']},
 q1b:{prof:[21],pv:[19,21,22],sim:['reposicao-tarde-q2b','prova-manha-q2b','prova-tarde-q2b','2026-1-manha-q1a','2025-1-manha-q2b','2026-1-tarde-q2b']},
 q2a:{prof:[21,4,7],pv:[20,4,25],sim:['prova-tarde-q2a','2025-1-tarde-q2a','2026-1-tarde-q2a','simulado-q2a','2025-1-manha-q2b']},
 q2b:{prof:[21,15,16],pv:[19,25,23],sim:['prova-manha-q2a','2024-1-tarde-q2a','reposicao-manha-q2a','2024-2-manha-q2a']},
 q3a:{prof:[24,8],pv:[21,2],sim:['reposicao-tarde-q3','2026-1-manha-q3b','prova-tarde-q3b','2025-1-manha-q3a']},
 q3b:{prof:[24,9,11],pv:[46],sim:['reposicao-tarde-q3','2026-1-tarde-q3','2024-1-tarde-q3c','2025-1-tarde-q3b','2023-2-manha-q3b']},
 q3c:{prof:[23,19],pv:[24,28],sim:['2024-1-manha-q3c','prova-tarde-q3c','2026-1-tarde-q2c','reposicao-tarde-q2c','2025-1-tarde-q2c','reposicao-manha-q3b']},
 q3d:{prof:[22,24],pv:[24],sim:['prova-manha-q3b','reposicao-manha-q3c','simulado-q3c']},
 q4:{prof:[25,26],pv:[29,33],sim:['reposicao-tarde-q4','prova-manha-q4','2024-2-manha-q4','2023-2-manha-q4','prova-tarde-q4']}};
const W=(o,k)=>Object.assign(o,L[k]);

P.push({id:'revisao',per:'revisão',t:'Aula de revisão',sub:'3ª unidade · 15/12/2026',cor:'var(--green)',
 tabs:[{k:'folha',t:'Folha (PDF)',imgs:['revisao/revisao-1.jpg'],pdf:'revisao/revisao.pdf'},
  {k:'res',t:'Resolução (PDF)',imgs:['revisao/revisao-resolucao-1.jpg','revisao/revisao-resolucao-2.jpg'],pdf:'revisao/revisao-resolucao.pdf'},
  {k:'notas',t:'Anotações da aula',imgs:[1,2,3,4,5].map(i=>'revisao/anotacoes-'+i+'.jpg'),cap:'Anotações do professor projetadas na aula (a última página do PDF original está em branco).'}],
 intro:'As 4 questões da aula de revisão, com as perguntas extras, no formato das provas. Em cada item: a resolução do professor comentada passo a passo, outras formas de resolver, os vídeos do professor e da professora, os conceitos no mapa e as questões de prova mais parecidas.',
 qs:[
 {n:1,p:'',e:'Considere a transformação linear T: M(2,2) → ℝ² dada por T⟦x y; z w⟧ = (x + w, y + z). Classifique em V ou F e justifique:',it:[
  W({l:'a',p:'',e:'T é injetora.',cs:['nucleo','injetora-sobrejetora','teorema-nucleo-imagem'],dica:'Calcule Ker(T): injetora ⇔ Ker(T) = {0}. Ou compare dim M(2,2) = 4 com dim ℝ² = 2.',
   r:'FALSO. Ker(T) = [⟦−1 0; 0 1⟧, ⟦0 −1; 1 0⟧], dim Ker(T) = 2 ⇒ Ker(T) ≠ {0}.',
   m:[['Como o professor fez: calculando o núcleo',[
    ['Definição de núcleo','⟦x y; z w⟧ ∈ Ker(T)  ⇔  T⟦x y; z w⟧ = (0, 0)  ⇔  (x + w, y + z) = (0, 0)','O professor começa sempre pela definição: núcleo = o que vai no zero.'],
    ['Sistema e matriz','x + w = 0   ·   y + z = 0   →   ⟦1 0 0 1 ⋮ 0; 0 1 1 0 ⋮ 0⟧','A matriz já está escalonada: 2 pivôs, 4 incógnitas ⇒ 2 variáveis livres (z e w).'],
    ['Isole as variáveis','x = −w   ·   y = −z',''],
    ['Substitua na matriz','⟦x y; z w⟧ = ⟦−w −z; z w⟧ = ⟦−w 0; 0 w⟧ + ⟦0 −z; z 0⟧ = w⟦−1 0; 0 1⟧ + z⟦0 −1; 1 0⟧','Truque do quadro: separe o que tem w do que tem z.'],
    ['Núcleo','Ker(T) = [⟦−1 0; 0 1⟧, ⟦0 −1; 1 0⟧]',''],
    ['Conclua','dim Ker(T) = 2  ⇒  Ker(T) ≠ {0}  ⇒  T não é injetora. Portanto, (a) é FALSA.','']]],
   ['Obs. do professor: teorema do núcleo e da imagem (por absurdo)',[
    ['Lembre o teorema','Se T: V → W é linear, então dim V = dim Ker(T) + dim Im(T)',''],
    ['Suponha que fosse injetora','dim Ker(T) = 0  ⇒  dim M(2,2) = 0 + dim Im(T)  ⇒  dim Im(T) = 4','dim M(2,2) = 4.'],
    ['Contradição','Im(T) é subespaço de ℝ²  ⇒  dim Im(T) ≤ dim ℝ² = 2. Absurdo!',''],
    ['Conclua','T não é injetora','Esse jeito não precisa de conta nenhuma.']]],
   ['Atalho: comparar dimensões',[
    ['Regra','T injetora  ⇒  dim(domínio) ≤ dim(contradomínio)','Caiu como V ou F na tarde de 2026.1.'],
    ['Aplique','dim M(2,2) = 4 > 2 = dim ℝ²  ⇒  T nunca pode ser injetora','Vale para QUALQUER TL de M(2,2) em ℝ².'],
    ['Pela matriz (aula 23)','[T] = ⟦1 0 0 1; 0 1 1 0⟧ tem 4 colunas e posto 2  ⇒  dim Ker(T) = 4 − 2 = 2','']]]]},'q1a'),
  W({l:'b',p:'',e:'T é sobrejetora.',cs:['imagem','injetora-sobrejetora','teorema-nucleo-imagem'],dica:'Escreva um elemento da imagem separando x, w, y e z.',
   r:'VERDADEIRO. Im(T) = [(1, 0), (0, 1)] = ℝ².',
   m:[['Como o professor fez: calculando a imagem',[
    ['Elemento da imagem','T⟦x y; z w⟧ = (x + w, y + z) = (x + w, 0) + (0, y + z)',''],
    ['Separe as variáveis','= (x, 0) + (w, 0) + (0, y) + (0, z) = x(1, 0) + w(1, 0) + y(0, 1) + z(0, 1)',''],
    ['Geradores','Im(T) = [(1, 0), (1, 0), (0, 1), (0, 1)] = [(1, 0), (0, 1)]','No quadro ele risca os repetidos: vetor repetido não acrescenta nada.'],
    ['Conclua','dim Im(T) = 2  ⇒  Im(T) = ℝ²  ⇒  T é sobrejetora. Portanto, (b) é VERDADEIRA.','Subespaço de ℝ² com dimensão 2 é o ℝ² inteiro.']]],
   ['Obs. do professor: usando o item (a)',[
    ['Do item (a)','dim Ker(T) = 2',''],
    ['Teorema do núcleo e da imagem','dim M(2,2) = dim Ker(T) + dim Im(T)  ⇒  4 = 2 + dim Im(T)  ⇒  dim Im(T) = 2',''],
    ['Conclua','Im(T) ⊂ ℝ² e dim Im(T) = 2  ⇒  Im(T) = ℝ²  ⇒  sobrejetora','']]],
   ['Outra forma: achar uma pré-imagem',[
    ['Dado qualquer (a, b) ∈ ℝ²','T⟦a b; 0 0⟧ = (a + 0, b + 0) = (a, b)','Sobrejetora = todo vetor do contradomínio é imagem de alguém.'],
    ['Conclua','Todo (a, b) tem pré-imagem  ⇒  T é sobrejetora','Pela matriz: posto [T] = 2 = nº de linhas.']]]]},'q1b')]},
 {n:2,p:'',e:'Considere a transformação linear T: ℝ⁴ → ℝ³ definida por T(x, y, z, t) = (x − y + z + t, x + 2z − t, x + y + 3z − 3t).',it:[
  W({l:'a',p:'',e:'Determine uma base para Ker(T).',cs:['nucleo','escalonamento-e-posto','sistema-homogeneo'],dica:'"Similar à questão 1 + algoritmo da eliminação": escalone o sistema T(x, y, z, t) = (0, 0, 0).',
   r:'Ker(T) = [(−2, −1, 1, 0), (1, 2, 0, 1)].',
   m:[['Como o professor indicou: sistema + eliminação',[
    ['Sistema','x − y + z + t = 0   ·   x + 2z − t = 0   ·   x + y + 3z − 3t = 0',''],
    ['Matriz','⟦1 −1 1 1; 1 0 2 −1; 1 1 3 −3⟧','Coeficientes de x, y, z, t.'],
    ['Escalone','L2 − L1 e L3 − L1:  ⟦1 −1 1 1; 0 1 1 −2; 0 2 2 −4⟧   ·   L3 − 2L2:  ⟦1 −1 1 1; 0 1 1 −2; 0 0 0 0⟧','A 3ª linha zera: posto 2.'],
    ['Volte','y = −z + 2t   ·   x = y − z − t = −2z + t','Variáveis livres: z e t.'],
    ['Variáveis em evidência','(x, y, z, t) = (−2z + t, −z + 2t, z, t) = z(−2, −1, 1, 0) + t(1, 2, 0, 1)',''],
    ['Base','Ker(T) = [(−2, −1, 1, 0), (1, 2, 0, 1)], dim Ker(T) = 2',''],
    ['Confira','T(−2, −1, 1, 0) = (−2 + 1 + 1, −2 + 2, −2 − 1 + 3) = (0, 0, 0) ✓   T(1, 2, 0, 1) = (0, 0, 0) ✓','']]],
   ['Pela forma escalonada reduzida',[
    ['Escalone até o fim','⟦1 −1 1 1; 1 0 2 −1; 1 1 3 −3⟧  ~  ⟦1 0 2 −1; 0 1 1 −2; 0 0 0 0⟧','Gauss-Jordan: zere também acima dos pivôs.'],
    ['Leia direto','x + 2z − t = 0 e y + z − 2t = 0  ⇒  x = −2z + t, y = −z + 2t','Cada coluna sem pivô (z e t) vira um vetor da base.'],
    ['Base','Ker(T) = [(−2, −1, 1, 0), (1, 2, 0, 1)]','dim Ker = colunas − posto = 4 − 2 = 2 (aula 23).']]]]},'q2a'),
  W({l:'b',p:'',e:'Determine uma base para Im(T).',cs:['imagem','subespaco-gerado','li-ld','dimensoes-pela-matriz'],dica:'Os geradores são T(e₁), …, T(e₄). Pelo item (a), dim Im(T) = 4 − 2 = 2.',
   r:'Im(T) = [(1, 1, 1), (−1, 0, 1)].',
   m:[['Como o professor fez: separar as variáveis',[
    ['Elemento da imagem','T(x, y, z, t) = x(1, 1, 1) + y(−1, 0, 1) + z(1, 2, 3) + t(1, −1, −3)','Mesma ideia da questão 1(b).'],
    ['Geradores','Im(T) = [(1, 1, 1), (−1, 0, 1), (1, 2, 3), (1, −1, −3)]',''],
    ['Tire os dependentes','(1, 2, 3) = 2(1, 1, 1) + (−1, 0, 1)   ·   (1, −1, −3) = −(1, 1, 1) − 2(−1, 0, 1)','Pelo teorema: dim Im(T) = 4 − 2 = 2, então só 2 sobrevivem.'],
    ['Base','Im(T) = [(1, 1, 1), (−1, 0, 1)]','Um não é múltiplo do outro: LI.']]],
   ['Forma escalonada (anotação do professor)',[
    ['Geradores nas LINHAS','⟦1 1 1; −1 0 1; 1 2 3; 1 −1 −3⟧',''],
    ['Escalone','⟦1 1 1; 0 1 2; 0 0 0; 0 0 0⟧','L2 + L1, L3 − L1, L4 − L1 e depois zere com a 2ª linha.'],
    ['Base','Im(T) = [(1, 1, 1), (0, 1, 2)]','Também vale: qualquer base com 2 vetores LI desse subespaço serve. (0, 1, 2) = (1, 1, 1) + (−1, 0, 1).']]],
   ['Pelo teorema do núcleo e da imagem',[
    ['Dimensão','dim Im(T) = dim ℝ⁴ − dim Ker(T) = 4 − 2 = 2',''],
    ['Escolha 2 geradores LI','T(e₁) = (1, 1, 1) e T(e₂) = (−1, 0, 1) não são múltiplos  ⇒  base','Com a dimensão conhecida, basta achar 2 LI entre os geradores.'],
    ['Bônus','dim Im(T) = 2 < 3  ⇒  T não é sobrejetora','']]]]},'q2b')]},
 {n:3,p:'',e:'Considere a transformação linear T: ℝ³ → ℝ³ dada por T(x, y, z) = (x − y, 2y, y + z).',it:[
  W({l:'a',p:'',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante','matriz-de-t'],dica:'Monte [T]_α na base canônica e calcule o determinante.',
   r:'det [T]_α = 2 ≠ 0 ⇒ T é isomorfismo.',
   m:[['Como o professor fez: determinante',[
    ['Imagens da canônica','T(1, 0, 0) = (1, 0, 0)   ·   T(0, 1, 0) = (−1, 2, 1)   ·   T(0, 0, 1) = (0, 0, 1)',''],
    ['Matriz','[T]^α_α = ⟦1 −1 0; 0 2 0; 0 1 1⟧','Imagens nas COLUNAS.'],
    ['Determinante pela 1ª coluna','det [T]_α = 1·det⟦2 0; 1 1⟧ = 1·(2 − 0) = 2 ≠ 0','A 1ª coluna tem dois zeros.'],
    ['Conclua','det [T]_α = 2 ≠ 0  ⇒  T é um isomorfismo','Aula 24: vale em qualquer base.']]],
   ['Pelo núcleo + "mesma dimensão" (anotação do professor)',[
    ['Núcleo','T(x, y, z) = (0, 0, 0)  ⇒  x − y = 0, 2y = 0, y + z = 0  ⇒  y = 0, x = 0, z = 0','Ker(T) = {0} ⇒ injetora.'],
    ['Mesma dimensão','T: ℝ³ → ℝ³: domínio e contradomínio com dim 3','Propriedade 3 da aula 21: injetora ⇔ sobrejetora.'],
    ['Conclua','Injetora e sobrejetora  ⇒  isomorfismo','']]]]},'q3a'),
  W({l:'b',p:'',e:'Determine uma expressão para T⁻¹.',cs:['matriz-inversa','isomorfismo','coordenadas-de-tv'],dica:'[T⁻¹(x, y, z)]_α = [T⁻¹]_α·[(x, y, z)]_α e [T⁻¹]_α = ([T]_α)⁻¹.',
   r:'T⁻¹(x, y, z) = (x + y/2, y/2, −y/2 + z).',
   m:[['Como o professor fez: inversa da matriz',[
    ['Fórmulas','[T⁻¹(x, y, z)]_α = [T⁻¹]^α_α·[(x, y, z)]_α   e   [T⁻¹]^α_α = ([T]^α_α)⁻¹','Aula 24.'],
    ['Inverta (cofatores ou operações elementares)','([T]_α)⁻¹ = ⟦1 1/2 0; 0 1/2 0; 0 −1/2 1⟧',''],
    ['Multiplique','⟦1 1/2 0; 0 1/2 0; 0 −1/2 1⟧·⟦x; y; z⟧ = ⟦x+y/2; y/2; −y/2+z⟧',''],
    ['Resposta','T⁻¹(x, y, z) = (x + y/2, y/2, −y/2 + z)','Na canônica, coordenadas = o próprio vetor.'],
    ['Confira','T(x + y/2, y/2, −y/2 + z) = (x + y/2 − y/2, y, y/2 − y/2 + z) = (x, y, z) ✓','']]],
   ['Gauss-Jordan: (A ⋮ I) → (I ⋮ A⁻¹)',[
    ['Monte','⟦1 −1 0 ⋮ 1 0 0; 0 2 0 ⋮ 0 1 0; 0 1 1 ⋮ 0 0 1⟧',''],
    ['L2 ÷ 2','⟦1 −1 0 ⋮ 1 0 0; 0 1 0 ⋮ 0 1/2 0; 0 1 1 ⋮ 0 0 1⟧',''],
    ['L1 + L2 e L3 − L2','⟦1 0 0 ⋮ 1 1/2 0; 0 1 0 ⋮ 0 1/2 0; 0 0 1 ⋮ 0 −1/2 1⟧','Do lado direito ficou ([T]_α)⁻¹.']]],
   ['Pela matriz adjunta (cofatores)',[
    ['Cofatores','C = ⟦2 0 0; 1 1 −1; 0 0 2⟧','Cᵢⱼ = (−1)^(i+j)·(menor).'],
    ['Adjunta = transposta','adj [T] = ⟦2 1 0; 0 1 0; 0 −1 2⟧',''],
    ['Divida pelo det','([T]_α)⁻¹ = (1/2)·adj = ⟦1 1/2 0; 0 1/2 0; 0 −1/2 1⟧','Aula 9 do professor.']]],
   ['Atalho do professor (aula 22): T(a, b, c) = (x, y, z)',[
    ['Iguale','(a − b, 2b, b + c) = (x, y, z)',''],
    ['Resolva','b = y/2   ·   a = x + b = x + y/2   ·   c = z − b = z − y/2',''],
    ['Resposta','T⁻¹(x, y, z) = (x + y/2, y/2, −y/2 + z)','Sem montar matriz nenhuma.']]]]},'q3b'),
  W({l:'c',p:'',e:'(Pergunta extra 1) Sejam β = {(0, 1, 0), (0, 0, 1), (1, 0, 0)} e γ = {(1, 1, 1), (0, 1, 1), (0, 0, 1)}. Calcule [T]^β_γ.',cs:['matriz-de-t','coordenadas','base'],dica:'Aplique T nos vetores de β e escreva cada resultado como combinação de γ.',
   r:'[T]^β_γ = ⟦−1 0 1; 3 0 −1; −1 1 0⟧.',
   obs:'Nas anotações da aula a 3ª linha saiu (1, −1, 0). O certo é (−1, 1, 0): −1·(1, 1, 1) + 3·(0, 1, 1) − 1·(0, 0, 1) = (−1, 2, 1) = T(0, 1, 0).',
   m:[['Como o professor fez: coeficientes em γ',[
    ['T nos vetores de β','T(0, 1, 0) = (−1, 2, 1)   ·   T(0, 0, 1) = (0, 0, 1)   ·   T(1, 0, 0) = (1, 0, 0)','Na ORDEM de β.'],
    ['1º vetor','(−1, 2, 1) = x(1, 1, 1) + y(0, 1, 1) + z(0, 0, 1)  ⇒  x = −1, x + y = 2 ⇒ y = 3, x + y + z = 1 ⇒ z = −1','Coluna 1: (−1, 3, −1).'],
    ['2º vetor','(0, 0, 1) = 0(1, 1, 1) + 0(0, 1, 1) + 1(0, 0, 1)','Coluna 2: (0, 0, 1).'],
    ['3º vetor','(1, 0, 0) = 1(1, 1, 1) − 1(0, 1, 1) + 0(0, 0, 1)','Coluna 3: (1, −1, 0).'],
    ['Monte (coordenadas nas COLUNAS)','[T]^β_γ = ⟦−1 0 1; 3 0 −1; −1 1 0⟧','A 3ª linha é (−1, 1, 0): confira montando o vetor.']]],
   ['Fórmula das coordenadas em γ',[
    ['Coordenadas genéricas','(a, b, c) = x(1, 1, 1) + y(0, 1, 1) + z(0, 0, 1)  ⇒  [(a, b, c)]_γ = (a, b − a, c − b)','Resolva uma vez e use para os três vetores.'],
    ['Aplique','(−1, 2, 1) → (−1, 3, −1)   ·   (0, 0, 1) → (0, 0, 1)   ·   (1, 0, 0) → (1, −1, 0)',''],
    ['Resultado','[T]^β_γ = ⟦−1 0 1; 3 0 −1; −1 1 0⟧','']]],
   ['Por mudança de base: [T]^β_γ = [I]^α_γ·[T]_α·[I]^β_α',[
    ['[I]^β_α','vetores de β nas colunas: ⟦0 0 1; 1 0 0; 0 1 0⟧','α é a canônica.'],
    ['[I]^α_γ','inversa de ⟦1 0 0; 1 1 0; 1 1 1⟧ = ⟦1 0 0; −1 1 0; 0 −1 1⟧',''],
    ['Produto','[T]_α·[I]^β_α = ⟦−1 0 1; 2 0 0; 1 1 0⟧  ⇒  [I]^α_γ·(…) = ⟦−1 0 1; 3 0 −1; −1 1 0⟧','Mesma resposta, mais contas: bom para conferir.']]]]},'q3c'),
  W({l:'d',p:'',e:'(Pergunta extra 2) Se α é a base canônica do ℝ³, determine [T²]^α_α.',cs:['composicao-por-matriz','polinomio-de-operador'],dica:'T² = T∘T, e a matriz da composta é o produto das matrizes.',
   r:'[T²]^α_α = ⟦1 −3 0; 0 4 0; 0 3 1⟧, isto é, T²(x, y, z) = (x − 3y, 4y, 3y + z).',
   m:[['Como o professor fez: produto de matrizes',[
    ['Composta','[T²]^α_α = [T∘T]^α_α = [T]^α_α·[T]^α_α','Aula 24.'],
    ['Multiplique','⟦1 −1 0; 0 2 0; 0 1 1⟧·⟦1 −1 0; 0 2 0; 0 1 1⟧ = ⟦1 −3 0; 0 4 0; 0 3 1⟧','Linha 1 × coluna 2: −1 − 2 + 0 = −3.']]],
   ['Pela fórmula: T²(v) = T(T(v))',[
    ['Aplique duas vezes','T²(x, y, z) = T(x − y, 2y, y + z) = ((x − y) − 2y, 2·2y, 2y + (y + z))',''],
    ['Simplifique','T²(x, y, z) = (x − 3y, 4y, 3y + z)',''],
    ['Matriz','colunas = T²(e₁), T²(e₂), T²(e₃)  ⇒  ⟦1 −3 0; 0 4 0; 0 3 1⟧','']]]]},'q3d')]},
 {n:4,p:'',e:'Considere o operador linear T: ℝ³ → ℝ³ dado por T(x, y, z) = (x + 2z, −x + z, x + y + 2z). Encontre uma base β de ℝ³ formada por autovetores de T. Além disso, calcule [T]^β_β.',it:[
  W({l:'',p:'',e:'',cs:['polinomio-caracteristico','autoespaco','diagonalizacao','autovalor-autovetor'],dica:'p(t) = det(tI₃ − [T]_α). Expanda pela 1ª linha e ponha (t − 1) em evidência.',
   r:'p(t) = (t − 1)(t + 1)(t − 3). V₋₁ = [(−1, −2, 1)], V₁ = [(−1, 1, 0)], V₃ = [(1, 0, 1)]. β = {(−1, −2, 1), (−1, 1, 0), (1, 0, 1)} e [T]^β_β = diag(−1, 1, 3).',
   obs:'Nas anotações o segundo vetor de β saiu (−1, 1, 2). O certo é (−1, 1, 0) (é o V₁ calculado logo antes): T(−1, 1, 0) = (−1, 1, 0).',
   m:[['Como o professor fez: cofatores + Bhaskara',[
    ['Matriz','T(1, 0, 0) = (1, −1, 1), T(0, 1, 0) = (0, 0, 1), T(0, 0, 1) = (2, 1, 2)  ⇒  [T]_α = ⟦1 0 2; −1 0 1; 1 1 2⟧',''],
    ['tI₃ − [T]_α','⟦t−1 0 −2; 1 t −1; −1 −1 t−2⟧',''],
    ['Pela 1ª linha','p(t) = (t − 1)·det⟦t −1; −1 t−2⟧ + (−2)·det⟦1 t; −1 −1⟧ = (t − 1)[t(t − 2) − 1] + (−2)(−1 + t)','O zero do meio economiza um termo.'],
    ['Ponha (t − 1) em evidência','p(t) = (t − 1)(t² − 2t − 1) − 2(t − 1) = (t − 1)(t² − 2t − 3)',''],
    ['Bhaskara','t = (2 ± √(4 + 12))/2 = (2 ± 4)/2  ⇒  t = 3 ou t = −1  ⇒  p(t) = (t − 1)(t + 1)(t − 3)',''],
    ['Autovalores','λ₁ = −1, λ₂ = 1, λ₃ = 3','Três distintos em ℝ³: já se sabe que diagonaliza.'],
    ['λ₁ = −1: sistema','(−I₃ − [T]_α)X = 0:  ⟦−2 0 −2; 1 −1 −1; −1 −1 −3⟧X = 0','Escrever X = [v]_α = (x, y, z).'],
    ['Escalone','L1 ↔ L2, L2 + 2L1, L3 + L1, L3 − L2:  ⟦1 −1 −1; 0 −2 −4; 0 0 0⟧','Igual ao quadro.'],
    ['Resolva','−2y − 4z = 0 ⇒ y = −2z   ·   x = y + z = −z  ⇒  V₋₁ = {(−z, −2z, z)} = [(−1, −2, 1)]','mg = 1 = dim V₋₁.'],
    ['Do mesmo jeito','λ = 1:  I − [T] = ⟦0 0 −2; 1 1 −1; −1 −1 −1⟧ ⇒ z = 0, x = −y ⇒ V₁ = [(−1, 1, 0)]   ·   λ = 3:  ⟦2 0 −2; 1 3 −1; −1 −1 1⟧ ⇒ x = z, y = 0 ⇒ V₃ = [(1, 0, 1)]',''],
    ['Base e matriz','mg(−1) + mg(1) + mg(3) = 3 = dim ℝ³  ⇒  β = {(−1, −2, 1), (−1, 1, 0), (1, 0, 1)} e [T]^β_β = ⟦−1 0 0; 0 1 0; 0 0 3⟧','A ordem da diagonal segue a ordem dos vetores em β.']]],
   ['p(t) por agrupamento (sem Bhaskara)',[
    ['Expanda','p(t) = (t − 1)(t² − 2t − 3) = t³ − 3t² − t + 3',''],
    ['Agrupe','t²(t − 3) − (t − 3) = (t − 3)(t² − 1) = (t − 3)(t − 1)(t + 1)','Quando os coeficientes "casam" de 2 em 2, agrupar é o mais rápido.'],
    ['Ou Briot-Ruffini','candidatos ±1, ±3: p(1) = 1 − 3 − 1 + 3 = 0  ⇒  1 | −3 | −1 | 3 → 1, −2, −3, 0  ⇒  t² − 2t − 3','Aula 26.']]],
   ['Conferência: traço, determinante e T(v) = λv',[
    ['Traço','tr [T] = 1 + 0 + 2 = 3 = (−1) + 1 + 3 ✓','A soma dos autovalores é o traço.'],
    ['Determinante','det [T] = −3 = (−1)·1·3 ✓','O produto dos autovalores é o det.'],
    ['Autovetores','T(−1, −2, 1) = (1, 2, −1) = −1·(−1, −2, 1) ✓   T(−1, 1, 0) = (−1, 1, 0) ✓   T(1, 0, 1) = (3, 0, 3) = 3·(1, 0, 1) ✓','30 segundos que salvam a questão.']]]]},'q4')]}
 ]});

/* ---------- simulados no estilo da revisão ---------- */
const sim1={id:'simulado-revisao-1',per:'treino',t:'Simulado de revisão 1',sub:'no estilo da aula de revisão',cor:'var(--blue)',
 tabs:[{k:'folha',t:'Folha + gabarito (PDF)',imgs:['revisao/simulado-revisao-1-1.jpg','revisao/simulado-revisao-1-2.jpg'],pdf:'revisao/simulado-revisao-1.pdf'}],
 intro:'Simulado inédito com a mesma estrutura da aula de revisão. Feito para treinar: não é prova oficial.',
 qs:[
 {n:1,p:'2,0',e:'Considere T: M(2,2) → ℝ² dada por T⟦x y; z w⟧ = (x − z, y + 2w). Classifique em V ou F e justifique:',it:[
  W({l:'a',p:'',e:'T é injetora.',cs:['nucleo','injetora-sobrejetora'],dica:'Calcule Ker(T).',r:'FALSO. Ker(T) = [⟦1 0; 1 0⟧, ⟦0 −2; 0 1⟧] ≠ {0}.',
   s:[['Sistema','x − z = 0 e y + 2w = 0  ⇒  x = z, y = −2w',''],['Variáveis em evidência','⟦z −2w; z w⟧ = z⟦1 0; 1 0⟧ + w⟦0 −2; 0 1⟧',''],['Conclua','dim Ker(T) = 2  ⇒  não é injetora. FALSO','Ou: dim M(2,2) = 4 > 2.']]},'q1a'),
  W({l:'b',p:'',e:'T é sobrejetora.',cs:['imagem','teorema-nucleo-imagem'],dica:'Separe as variáveis.',r:'VERDADEIRO. Im(T) = [(1, 0), (0, 1)] = ℝ².',
   s:[['Imagem','(x − z, y + 2w) = x(1, 0) − z(1, 0) + y(0, 1) + 2w(0, 1)  ⇒  Im(T) = [(1, 0), (0, 1)]',''],['Conclua','Im(T) = ℝ² ⇒ sobrejetora. VERDADEIRO','Ou pelo teorema: 4 − 2 = 2.']]},'q1b')]},
 {n:2,p:'2,0',e:'Considere T: ℝ⁴ → ℝ³, T(x, y, z, t) = (x + y − z + 2t, 2x + y + t, 3x + 2y − z + 3t).',it:[
  W({l:'a',p:'',e:'Determine uma base para Ker(T).',cs:['nucleo','escalonamento-e-posto'],dica:'A 3ª linha é a soma das duas primeiras.',r:'Ker(T) = [(−1, 2, 1, 0), (1, −3, 0, 1)].',
   s:[['Escalone','⟦1 1 −1 2; 2 1 0 1; 3 2 −1 3⟧  ~  ⟦1 0 1 −1; 0 1 −2 3; 0 0 0 0⟧',''],['Resolva','x = −z + t   ·   y = 2z − 3t',''],['Base','(x, y, z, t) = z(−1, 2, 1, 0) + t(1, −3, 0, 1)',''],['Confira','T(−1, 2, 1, 0) = (−1 + 2 − 1, −2 + 2, −3 + 4 − 1) = (0, 0, 0) ✓','']]},'q2a'),
  W({l:'b',p:'',e:'Determine uma base para Im(T).',cs:['imagem','teorema-nucleo-imagem'],dica:'dim Im = 4 − 2.',r:'Im(T) = [(1, 2, 3), (1, 1, 2)].',
   s:[['Dimensão','dim Im(T) = 4 − 2 = 2',''],['Dois geradores LI','T(e₁) = (1, 2, 3) e T(e₂) = (1, 1, 2) não são múltiplos  ⇒  base','']]},'q2b')]},
 {n:3,p:'3,5',e:'Considere T: ℝ³ → ℝ³, T(x, y, z) = (x + 2z, y, x + y + 3z).',it:[
  W({l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'Determinante.',r:'det [T]_α = 1 ≠ 0.',
   s:[['Matriz','[T]_α = ⟦1 0 2; 0 1 0; 1 1 3⟧',''],['Determinante','1·(3 − 0) − 0 + 2·(0 − 1) = 1 ≠ 0  ⇒  isomorfismo','']]},'q3a'),
  W({l:'b',p:'1,0',e:'Determine T⁻¹.',cs:['matriz-inversa'],dica:'Atalho: T(a, b, c) = (x, y, z).',r:'T⁻¹(x, y, z) = (3x + 2y − 2z, y, −x − y + z).',
   m:[['Atalho do professor',[['Iguale','a + 2c = x   ·   b = y   ·   a + b + 3c = z',''],['Resolva','b = y;  (a + 3c) − (a + 2c) = z − y − x ⇒ c = −x − y + z;  a = x − 2c = 3x + 2y − 2z',''],['Resposta','T⁻¹(x, y, z) = (3x + 2y − 2z, y, −x − y + z)','']]],
    ['Inversa da matriz',[['Inverta','([T]_α)⁻¹ = ⟦3 2 −2; 0 1 0; −1 −1 1⟧','det = 1: a inversa é a adjunta.'],['Multiplique','⟦3 2 −2; 0 1 0; −1 −1 1⟧·(x, y, z) = (3x + 2y − 2z, y, −x − y + z)','']]]]},'q3b'),
  W({l:'c',p:'1,0',e:'Sejam β = {(1, 0, 0), (0, 0, 1), (0, 1, 0)} e γ = {(1, 0, 0), (1, 1, 0), (1, 1, 1)}. Calcule [T]^β_γ.',cs:['matriz-de-t','coordenadas'],dica:'[(a, b, c)]_γ = (a − b, b − c, c).',r:'[T]^β_γ = ⟦1 2 −1; −1 −3 0; 1 3 1⟧.',
   s:[['T em β','T(1, 0, 0) = (1, 0, 1)   ·   T(0, 0, 1) = (2, 0, 3)   ·   T(0, 1, 0) = (0, 1, 1)',''],['Coordenadas em γ','[(a, b, c)]_γ = (a − b, b − c, c)  ⇒  (1, −1, 1), (2, −3, 3), (−1, 0, 1)',''],['Monte','[T]^β_γ = ⟦1 2 −1; −1 −3 0; 1 3 1⟧','']]},'q3c'),
  W({l:'d',p:'0,5',e:'Se α é a base canônica, determine [T²]^α_α.',cs:['composicao-por-matriz'],dica:'Produto de matrizes.',r:'[T²]_α = ⟦3 2 8; 0 1 0; 4 4 11⟧.',
   s:[['Produto','⟦1 0 2; 0 1 0; 1 1 3⟧·⟦1 0 2; 0 1 0; 1 1 3⟧ = ⟦3 2 8; 0 1 0; 4 4 11⟧','Linha 3 × coluna 3: 2 + 0 + 9 = 11.']]},'q3d')]},
 {n:4,p:'2,5',e:'Considere T: ℝ³ → ℝ³, T(x, y, z) = (−x + 2z, −3x + 2y + 3z, z). Encontre uma base β de autovetores e calcule [T]^β_β.',it:[
  W({l:'',p:'',e:'',cs:['polinomio-caracteristico','autoespaco','diagonalizacao'],dica:'A 3ª linha de tI − [T] tem dois zeros.',r:'p(t) = (t − 1)(t + 1)(t − 2). β = {(1, 1, 0), (1, 0, 1), (0, 1, 0)}, [T]^β_β = diag(−1, 1, 2).',
   s:[['tI − [T]_α','⟦t+1 0 −2; 3 t−2 −3; 0 0 t−1⟧',''],['Pela 3ª linha','p(t) = (t − 1)·det⟦t+1 0; 3 t−2⟧ = (t − 1)(t + 1)(t − 2)',''],
   ['λ = −1','⟦0 0 −2; 3 −3 −3; 0 0 −2⟧ ⇒ z = 0, x = y ⇒ V₋₁ = [(1, 1, 0)]',''],['λ = 1','⟦2 0 −2; 3 −1 −3; 0 0 0⟧ ⇒ x = z, y = 0 ⇒ V₁ = [(1, 0, 1)]',''],['λ = 2','⟦3 0 −2; 3 0 −3; 0 0 1⟧ ⇒ x = z = 0 ⇒ V₂ = [(0, 1, 0)]',''],
   ['Base e matriz','β = {(1, 1, 0), (1, 0, 1), (0, 1, 0)}  ⇒  [T]^β_β = ⟦−1 0 0; 0 1 0; 0 0 2⟧','Confira: tr = −1 + 2 + 1 = 2 = −1 + 1 + 2 ✓']]},'q4')]}
 ]};
const sim2={id:'simulado-revisao-2',per:'treino',t:'Simulado de revisão 2',sub:'no estilo da aula de revisão',cor:'var(--purple)',
 tabs:[{k:'folha',t:'Folha + gabarito (PDF)',imgs:['revisao/simulado-revisao-2-1.jpg','revisao/simulado-revisao-2-2.jpg'],pdf:'revisao/simulado-revisao-2.pdf'}],
 intro:'Segundo simulado inédito, com variações: agora T não é sobrejetora, o núcleo tem dimensão 1 e há um autovalor repetido. Feito para treinar: não é prova oficial.',
 qs:[
 {n:1,p:'2,0',e:'Considere T: M(2,2) → ℝ³ dada por T⟦x y; z w⟧ = (x + y, y − w, x + w). Classifique em V ou F e justifique:',it:[
  W({l:'a',p:'',e:'T é injetora.',cs:['injetora-sobrejetora','teorema-nucleo-imagem'],dica:'Compare as dimensões, ou ache uma matriz não nula no núcleo.',r:'FALSO. dim M(2,2) = 4 > 3; por exemplo T⟦0 0; 1 0⟧ = (0, 0, 0).',
   s:[['Dimensões','dim M(2,2) = 4 > 3 = dim ℝ³  ⇒  não pode ser injetora',''],['Exemplo concreto','z não aparece na fórmula: T⟦0 0; 1 0⟧ = (0, 0, 0)','Ker(T) = [⟦0 0; 1 0⟧, ⟦−1 1; 0 1⟧].']]},'q1a'),
  W({l:'b',p:'',e:'T é sobrejetora.',cs:['imagem','escalonamento-e-posto'],dica:'Escalone a matriz [T]: a 3ª linha é L1 − L2.',r:'FALSO. Im(T) = [(1, 0, 1), (1, 1, 0)], dim 2 < 3.',
   s:[['Geradores','(x + y, y − w, x + w) = x(1, 0, 1) + y(1, 1, 0) + w(0, −1, 1)',''],['Dependência','(0, −1, 1) = (1, 0, 1) − (1, 1, 0)  ⇒  dim Im(T) = 2',''],['Conclua','2 < 3  ⇒  não é sobrejetora. FALSO','Pegadinha: as duas são falsas!']]},'q1b')]},
 {n:2,p:'2,0',e:'Considere T: ℝ⁴ → ℝ³, T(x, y, z, t) = (x + y + t, y − z + 2t, x + 2z − t).',it:[
  W({l:'a',p:'',e:'Determine uma base para Ker(T).',cs:['nucleo','escalonamento-e-posto'],dica:'Escalone até a forma reduzida.',r:'Ker(T) = [(1, −2, 0, 1)].',
   s:[['Escalone','⟦1 1 0 1; 0 1 −1 2; 1 0 2 −1⟧  ~  ⟦1 0 0 −1; 0 1 0 2; 0 0 1 0⟧','Posto 3.'],['Resolva','x = t, y = −2t, z = 0','Uma variável livre.'],['Base','Ker(T) = [(1, −2, 0, 1)]','Confira: T(1, −2, 0, 1) = (0, 0, 0) ✓']]},'q2a'),
  W({l:'b',p:'',e:'Determine uma base para Im(T). T é sobrejetora?',cs:['imagem','teorema-nucleo-imagem'],dica:'dim Im = 4 − 1.',r:'dim Im(T) = 3 ⇒ Im(T) = ℝ³ (base canônica). É sobrejetora.',
   s:[['Dimensão','dim Im(T) = 4 − 1 = 3 = dim ℝ³',''],['Conclua','Im(T) = ℝ³, base {(1, 0, 0), (0, 1, 0), (0, 0, 1)}  ⇒  sobrejetora','Também serve {(1, 0, 1), (1, 1, 0), (0, −1, 2)}.']]},'q2b')]},
 {n:3,p:'3,5',e:'Considere T: ℝ³ → ℝ³, T(x, y, z) = (x, x + y, 2x + y + z).',it:[
  W({l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'Matriz triangular.',r:'det [T]_α = 1 ≠ 0.',
   s:[['Matriz','[T]_α = ⟦1 0 0; 1 1 0; 2 1 1⟧ (triangular)',''],['Determinante','produto da diagonal = 1 ≠ 0  ⇒  isomorfismo','']]},'q3a'),
  W({l:'b',p:'1,0',e:'Determine T⁻¹.',cs:['matriz-inversa'],dica:'Resolva de cima para baixo.',r:'T⁻¹(x, y, z) = (x, −x + y, −x − y + z).',
   s:[['Atalho','a = x   ·   a + b = y ⇒ b = y − x   ·   2a + b + c = z ⇒ c = z − 2x − (y − x) = −x − y + z',''],['Resposta','T⁻¹(x, y, z) = (x, −x + y, −x − y + z)','Confira: T(x, y − x, z − x − y) = (x, y, z) ✓']]},'q3b'),
  W({l:'c',p:'1,0',e:'Sejam β = {(0, 1, 0), (1, 0, 0), (0, 0, 1)} e γ = {(1, 1, 0), (0, 1, 1), (0, 0, 1)}. Calcule [T]^β_γ.',cs:['matriz-de-t','coordenadas'],dica:'[(a, b, c)]_γ = (a, b − a, c − b + a).',r:'[T]^β_γ = ⟦0 1 0; 1 0 0; 0 2 1⟧.',
   s:[['T em β','T(0, 1, 0) = (0, 1, 1)   ·   T(1, 0, 0) = (1, 1, 2)   ·   T(0, 0, 1) = (0, 0, 1)',''],['Coordenadas em γ','(0, 1, 1) → (0, 1, 0)   ·   (1, 1, 2) → (1, 0, 2)   ·   (0, 0, 1) → (0, 0, 1)','(1, 1, 2) = 1(1, 1, 0) + 0(0, 1, 1) + 2(0, 0, 1).'],['Monte','[T]^β_γ = ⟦0 1 0; 1 0 0; 0 2 1⟧','']]},'q3c'),
  W({l:'d',p:'0,5',e:'Determine [T²]^α_α.',cs:['composicao-por-matriz'],dica:'Produto.',r:'[T²]_α = ⟦1 0 0; 2 1 0; 5 2 1⟧.',
   s:[['Produto','⟦1 0 0; 1 1 0; 2 1 1⟧² = ⟦1 0 0; 2 1 0; 5 2 1⟧','Ou: T²(x, y, z) = (x, 2x + y, 5x + 2y + z).']]},'q3d')]},
 {n:4,p:'2,5',e:'Considere T: ℝ³ → ℝ³, T(x, y, z) = (x − 2y + 2z, −2x + y + 2z, −2x − 2y + 5z). Encontre uma base β de autovetores e calcule [T]^β_β.',it:[
  W({l:'',p:'',e:'',cs:['polinomio-caracteristico','briot-ruffini','autoespaco','diagonalizacao'],dica:'p(t) = t³ − 7t² + 15t − 9. Teste os divisores de 9.',r:'p(t) = (t − 1)(t − 3)². V₁ = [(1, 1, 1)], V₃ = [(−1, 1, 0), (1, 0, 1)]. β = {(1, 1, 1), (−1, 1, 0), (1, 0, 1)}, [T]^β_β = diag(1, 3, 3).',
   s:[['p(t)','det(tI − [T]) = t³ − 7t² + 15t − 9','Sem zeros na matriz: Sarrus ou cofatores com cuidado.'],['Briot-Ruffini','p(1) = 1 − 7 + 15 − 9 = 0  ⇒  1 | −7 | 15 | −9 → 1, −6, 9, 0  ⇒  t² − 6t + 9 = (t − 3)²',''],
   ['λ = 1','I − [T] = ⟦0 2 −2; 2 0 −2; 2 2 −4⟧ ⇒ y = z, x = z ⇒ V₁ = [(1, 1, 1)]',''],['λ = 3 (ma = 2)','3I − [T] = ⟦2 2 −2; 2 2 −2; 2 2 −2⟧ ⇒ x + y − z = 0 ⇒ V₃ = [(−1, 1, 0), (1, 0, 1)]','mg(3) = 2 = ma(3): diagonaliza mesmo com raiz repetida.'],
   ['Base e matriz','β = {(1, 1, 1), (−1, 1, 0), (1, 0, 1)}  ⇒  [T]^β_β = ⟦1 0 0; 0 3 0; 0 0 3⟧','Confira: tr = 1 + 1 + 5 = 7 = 1 + 3 + 3 ✓']]},'q4')]}
 ]};
// itens dos simulados apontam para os mesmos assuntos da revisão
P.push(sim1,sim2);
})();
