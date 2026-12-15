/* Provas de outros períodos (2023.2 a 2026.1), com resolução comentada. Mesma sintaxe de provas.js. */
(function(){
const P=window.PROVAS,find=id=>P.find(p=>p.id===id);
// ajusta as provas de 2025.2 já existentes
[['prova-manha','17/03/2026'],['prova-tarde','17/03/2026'],['reposicao-manha','19/03/2026 · reposição'],['reposicao-tarde','19/03/2026 · reposição']].forEach(([id,d])=>{const p=find(id);p.per='2025.2';p.sub='2025.2 · '+d});
find('simulado').per='treino';
const cp=o=>JSON.parse(JSON.stringify(o));
const VF='Em cada item, responda V (verdadeiro) ou F (falso), justificando a sua resposta:';

/* ---------- peças que se repetem ---------- */
const naoLinear=(l,p,e,def,ce,conta,cs)=>({l,p,e,cs:cs||['linear-ou-nao'],dica:'Procure o defeito: '+def+'. Depois dê um contraexemplo com números.',r:'FALSO. '+conta,
 s:[['Ache o defeito',ce,'T(0) = 0 só serve para descartar; aqui o problema é '+def+'.'],['Contraexemplo numérico',conta,'Para mostrar que NÃO é linear, um contraexemplo basta.'],['Conclua','Não preserva a soma ou o produto por escalar ⇒ não é linear. FALSO','']]});
const linear=(l,p,e,f,soma,esc,mat)=>({l,p,e,cs:['transformacao-linear','linear-ou-nao'],dica:'Só aparecem combinações das variáveis, sem constante nem produto: prove as duas condições.',r:'VERDADEIRO. Preserva soma e produto por escalar.',
 s:[['Vetores genéricos',f,''],['Soma',soma,''],['Produto por escalar',esc,''],['Conclua','VERDADEIRO.'+(mat?' (Atalho: '+mat+', e toda matriz dá uma TL.)':''),'Aula 20.']]});
const autovetorSim=(l,p,e,conta,lam)=>({l,p,e,cs:['autovalor-autovetor'],dica:'Aplique T no vetor e veja se o resultado é múltiplo dele.',r:'VERDADEIRO. '+conta+', com o vetor ≠ 0 (λ = '+lam+').',
 s:[['Aplique T',conta,'Basta uma conta: T(v) tem de ser λ·v.'],['Conclua','O vetor é não nulo e T(v) = '+lam+'·v ⇒ é autovetor, com autovalor '+lam+'. VERDADEIRO','']]});
const iso2=(o)=>({l:o.l,p:o.p,e:o.e,cs:['isomorfismo','determinante','matriz-inversa'],dica:'det da matriz ≠ 0. Para a inversa: T(a, b) = (x, y) e resolva (atalho do professor).',r:o.r,
 s:[['Matriz na base canônica','[T] = '+o.M+'   ·   det [T] = '+o.det,'det ≠ 0 ⇒ T é isomorfismo (aula 24).'],
 ['Atalho do professor (aula 22)',o.sis,'Troque as variáveis por (a, b) e iguale a (x, y).'],['Resolva',o.res,''],['Resposta',o.inv,'Igual a aplicar a matriz inversa em (x, y).'],['Confira',o.conf,'']]});
const cubo=(o)=>({l:'',p:'',e:'',cs:['polinomio-caracteristico','autoespaco','autovalor-autovetor'],dica:'p(t) sai da forma t³ − c. Fatore com a raiz real e veja o discriminante do resto.',r:o.r,
 s:[['Matriz na base canônica','[T]_α = '+o.M,''],['p(t)','tI − [T]_α = '+o.tI+'  ⇒  p(t) = '+o.p,o.pc],
 ['Fatore','p(t) = '+o.fat,'Diferença de cubos: t³ − c³ = (t − c)(t² + ct + c²).'],['Raízes reais','O fator de grau 2 tem Δ < 0 ⇒ único autovalor real: λ = '+o.lam+' (ma = 1)','As outras duas raízes são complexas.'],
 ['Autoespaço',o.sis+'  ⇒  V'+o.lam+' = ['+o.v+']',''],['Confira',o.conf,'Com raízes complexas, T NÃO é diagonalizável em ℝ.']]});
const autoQ=(o)=>({l:'',p:'',e:'',cs:['polinomio-caracteristico','autoespaco'].concat(o.cs||[]),dica:o.dica,r:o.r,s:o.s});

/* ---------- 2026.1 ---------- */
const rm=find('reposicao-manha');
const n26q2a=cp(rm.qs[1].it[0]);
P.push({id:'2026-1-manha',per:'2026.1',t:'Prova 3 · Manhã',sub:'2026.1 · 06/08/2026',img:'provas/2026-1-manha.jpg',cor:'var(--orange)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  {l:'a',p:'',e:'Se T: U → W é uma transformação linear sobrejetora, então dim(W) ≤ dim(U).',cs:['teorema-nucleo-imagem','injetora-sobrejetora'],dica:'Sobrejetora quer dizer Im(T) = W. Use o teorema do núcleo e da imagem.',r:'VERDADEIRO. dim W = dim Im(T) = dim U − dim N(T) ≤ dim U.',
   s:[['Sobrejetora','Im(T) = W  ⇒  dim Im(T) = dim W',''],['Teorema do núcleo e da imagem','dim U = dim N(T) + dim Im(T)  ⇒  dim W = dim U − dim N(T) ≤ dim U','dim N(T) ≥ 0.'],['Conclua','VERDADEIRO','Uma TL nunca "aumenta" a dimensão.']]},
  naoLinear('b','','A aplicação T: ℝ² → M2(ℝ), dada por T(x, y) = ⟦x x+y; y+1 0⟧, é uma transformação linear.','o "+1" (constante)','T(0, 0) = ⟦0 0; 1 0⟧ ≠ matriz nula','T(0, 0) = ⟦0 0; 1 0⟧ ≠ 0: toda TL leva 0 em 0.')]},
 {n:2,p:'2,0',e:'Considere a transformação linear T: ℝ³ → M2×2(ℝ) dada por T(x, y, z) = ⟦2x−y x+z; 0 −y−z⟧.',nota:'Mesma T da questão 2 da reposição da manhã de 2025.2.',it:[
  Object.assign(n26q2a,{p:'1,5'}),
  {l:'b',p:'0,5',e:'T é injetora? Justifique.',cs:['injetora-sobrejetora','nucleo'],dica:'Olhe o núcleo do item a.',r:'Sim. N(T) = {(0, 0, 0)}.',
   s:[['Use o item a','N(T) = {(0, 0, 0)}',''],['Conclua','Injetora ⇔ N(T) = {0}  ⇒  T é injetora','Propriedade 1 da aula 21. (Não é sobrejetora: dim Im = 3 < 4.)']]}]},
 {n:3,p:'3,5',e:'Sejam α = {(1, 1), (0, 2)} (base do ℝ²), γ = {(1, 0, 0), (0, 1, 1), (0, 0, 1)} (base do ℝ³) e β a base canônica do ℝ³. Considere as transformações lineares T: ℝ² → ℝ³ e S: ℝ³ → ℝ³ dadas por T(1, 1) = (1, 2, 3), T(0, 2) = (2, 0, 6) e [S]^β_γ = ⟦1 1 0; 0 2 −1; 1 1 1⟧.',it:[
  {l:'a',p:'1,5',e:'Determine T(x, y). T é sobrejetora? Justifique.',cs:['tl-pela-base','coordenadas','injetora-sobrejetora'],dica:'Escreva (x, y) na base α e use a linearidade.',r:'T(x, y) = (y, 2x, 3y). Não é sobrejetora: dim Im(T) ≤ 2 < 3.',
   s:[['Coordenadas em α','(x, y) = a(1, 1) + b(0, 2)  ⇒  a = x e a + 2b = y  ⇒  b = (y − x)/2',''],
   ['Linearidade','T(x, y) = x·(1, 2, 3) + ((y − x)/2)·(2, 0, 6)',''],['Simplifique','T(x, y) = (x + y − x, 2x, 3x + 3y − 3x) = (y, 2x, 3y)',''],
   ['Confira','T(1, 1) = (1, 2, 3) ✓   T(0, 2) = (2, 0, 6) ✓',''],
   ['Sobrejetora?','dim Im(T) ≤ dim ℝ² = 2 < 3  ⇒  NÃO','Exemplo: (1, 0, 0) ∉ Im(T), porque toda imagem tem 3ª coordenada = 3 × a 1ª.']]},
  {l:'b',p:'1,0',e:'A transformação S é isomorfismo? Justifique.',cs:['isomorfismo','determinante'],dica:'det [S]^β_γ.',r:'Sim. det [S]^β_γ = 2 ≠ 0.',
   s:[['Determinante pela 1ª linha','det ⟦1 1 0; 0 2 −1; 1 1 1⟧ = 1·(2 + 1) − 1·(0 + 1) + 0 = 2',''],['Conclua','det ≠ 0  ⇒  S é isomorfismo','Vale em quaisquer bases (aula 24).']]},
  {l:'c',p:'1,0',e:'Determine [T]^α_β e [S∘T]^α_γ.',cs:['matriz-de-t','composicao-por-matriz'],dica:'β é a canônica: as colunas de [T]^α_β são T(1, 1) e T(0, 2).',r:'[T]^α_β = ⟦1 2; 2 0; 3 6⟧ e [S∘T]^α_γ = ⟦3 2; 1 −6; 6 8⟧.',
   s:[['[T]^α_β','Colunas = T(1, 1) e T(0, 2) na canônica  ⇒  [T]^α_β = ⟦1 2; 2 0; 3 6⟧','Os valores dados já são nos vetores de α.'],
   ['Produto','[S∘T]^α_γ = [S]^β_γ·[T]^α_β = ⟦1 1 0; 0 2 −1; 1 1 1⟧·⟦1 2; 2 0; 3 6⟧ = ⟦3 2; 1 −6; 6 8⟧','Linha 2: 0 + 4 − 3 = 1 e 0 + 0 − 6 = −6.']]}]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, definido por T(x, y, z) = (x, 2y + z, x + y + 2z). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'A 1ª linha de tI − [T] tem dois zeros.',r:'p(t) = (t − 1)²(t − 3) = t³ − 5t² + 7t − 3. V₁ = [(0, −1, 1)], V₃ = [(0, 1, 1)]. (mg(1) = 1 < 2: não diagonaliza.)',
   s:[['Matriz','[T]_α = ⟦1 0 0; 0 2 1; 1 1 2⟧',''],['tI − [T]_α','⟦t−1 0 0; 0 t−2 −1; −1 −1 t−2⟧',''],
   ['Pela 1ª linha','p(t) = (t − 1)[(t − 2)² − 1] = (t − 1)(t − 1)(t − 3) = (t − 1)²(t − 3)','(t − 2)² − 1 = (t − 3)(t − 1).'],
   ['λ = 1 (ma = 2)','I − [T] = ⟦0 0 0; 0 −1 −1; −1 −1 −1⟧  ⇒  y = −z e x = 0  ⇒  V₁ = [(0, −1, 1)]','Só uma variável livre: mg(1) = 1.'],
   ['λ = 3','3I − [T] = ⟦2 0 0; 0 1 −1; −1 −1 1⟧  ⇒  x = 0 e y = z  ⇒  V₃ = [(0, 1, 1)]',''],
   ['Confira','T(0, −1, 1) = (0, −1, 1) ✓   T(0, 1, 1) = (0, 3, 3) = 3·(0, 1, 1) ✓','Bônus: mg(1) = 1 < 2 ⇒ não diagonaliza.']]})]}
]});
P.push({id:'2026-1-tarde',per:'2026.1',t:'Prova 3 · Tarde',sub:'2026.1 · 06/08/2026',img:'provas/2026-1-tarde.jpg',cor:'var(--purple)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  naoLinear('a','','A aplicação T: M2×2(ℝ) → ℝ², dada por T⟦a b; c d⟧ = (a² + b, 0), é uma transformação linear.','o a² (potência)','A 1ª coordenada tem a²','T(2·E11) = T⟦2 0; 0 0⟧ = (4, 0) ≠ (2, 0) = 2·T(E11)'),
  {l:'b',p:'',e:'Se T: U → W é uma transformação linear injetora, então dim(U) ≤ dim(W).',cs:['teorema-nucleo-imagem','injetora-sobrejetora'],dica:'Injetora: N(T) = {0}. Teorema do núcleo e da imagem.',r:'VERDADEIRO. dim U = dim Im(T) ≤ dim W.',
   s:[['Injetora','N(T) = {0}  ⇒  dim N(T) = 0',''],['Teorema','dim U = 0 + dim Im(T) e Im(T) ⊂ W  ⇒  dim U ≤ dim W',''],['Conclua','VERDADEIRO','']]}]},
 {n:2,p:'3,5',e:'Considere β a base canônica do ℝ², γ = {(1, 0, 0), (1, 0, 1), (0, 1, 2)} (base do ℝ³) e α a base canônica de M2×2(ℝ). Considere também F: M2×2(ℝ) → ℝ³ e T: ℝ³ → ℝ² dadas por F⟦x y; z t⟧ = (x − y + z, 2y − z + t, x + t) e [T]^γ_β = ⟦1 1 0; 0 1 −1⟧.',it:[
  {l:'a',p:'1,5',e:'Determine uma base para o núcleo de F e a dimensão da imagem de F.',cs:['nucleo','sistema-homogeneo','teorema-nucleo-imagem'],dica:'Use x = −t da 3ª equação.',r:'N(F) = [⟦−1 0; 1 1⟧], dim N = 1; dim Im(F) = 3.',
   s:[['Sistema','x − y + z = 0   ·   2y − z + t = 0   ·   x + t = 0',''],['Resolva','x = −t;  z = y − x = y + t;  2y − (y + t) + t = 0  ⇒  y = 0  ⇒  z = t',''],
   ['Núcleo','N(F) = {⟦−t 0; t t⟧} = [⟦−1 0; 1 1⟧]',''],['Dimensão da imagem','4 = 1 + dim Im(F)  ⇒  dim Im(F) = 3','Então F é sobrejetora.'],['Confira','F⟦−1 0; 1 1⟧ = (−1 + 1, −1 + 1, −1 + 1) = (0, 0, 0) ✓','']]},
  {l:'b',p:'1,0',e:'Determine T(x, y, z). T é sobrejetora? Justifique.',cs:['da-matriz-para-a-tl','coordenadas','injetora-sobrejetora'],dica:'Coordenadas de (x, y, z) em γ, multiplique pela matriz.',r:'T(x, y, z) = (x, −3y + z). É sobrejetora: posto 2 = dim ℝ².',
   s:[['Coordenadas em γ','(x, y, z) = a(1, 0, 0) + b(1, 0, 1) + c(0, 1, 2)  ⇒  c = y, b = z − 2y, a = x + 2y − z',''],
   ['Multiplique','⟦1 1 0; 0 1 −1⟧·(a, b, c) = (a + b, b − c) = (x, z − 3y)','β é a canônica: as coordenadas já são o vetor.'],['Resposta','T(x, y, z) = (x, −3y + z)',''],
   ['Sobrejetora?','posto ⟦1 1 0; 0 1 −1⟧ = 2 = dim ℝ²  ⇒  Im(T) = ℝ²  ⇒  SIM','']]},
  {l:'c',p:'1,0',e:'Determine [F]^α_γ e [T∘F]^α_β.',cs:['matriz-de-t','composicao-por-matriz','coordenadas'],dica:'[(p, q, r)]_γ = (p + 2q − r, r − 2q, q).',r:'[F]^α_γ = ⟦0 3 −1 1; 1 −4 2 −1; 0 2 −1 1⟧ e [T∘F]^α_β = ⟦1 −1 1 0; 1 −6 3 −2⟧.',
   s:[['Imagens da canônica','F(E11) = (1, 0, 1)   F(E12) = (−1, 2, 0)   F(E21) = (1, −1, 0)   F(E22) = (0, 1, 1)',''],
   ['Coordenadas em γ','(0, 1, 0), (3, −4, 2), (−1, 2, −1), (1, −1, 1)','Use [(p, q, r)]_γ = (p + 2q − r, r − 2q, q).'],
   ['Monte [F]^α_γ','⟦0 3 −1 1; 1 −4 2 −1; 0 2 −1 1⟧',''],
   ['Produto','[T∘F]^α_β = ⟦1 1 0; 0 1 −1⟧·[F]^α_γ = ⟦1 −1 1 0; 1 −6 3 −2⟧',''],
   ['Confira','T(F(E12)) = T(−1, 2, 0) = (−1, −6) ✓ (2ª coluna)','']]}]},
 {n:3,p:'2,0',e:'Considere T: ℝ² → ℝ² dada por T(x, y) = (x − 2y, −2x + y). Verifique que T é um isomorfismo e determine T⁻¹(x, y).',it:[
  iso2({l:'',p:'',e:'',M:'⟦1 −2; −2 1⟧',det:'1 − 4 = −3 ≠ 0',sis:'a − 2b = x   ·   −2a + b = y',res:'b = 2a + y  ⇒  a − 4a − 2y = x  ⇒  a = −(x + 2y)/3  e  b = −(2x + y)/3',
   inv:'T⁻¹(x, y) = (−(x + 2y)/3, −(2x + y)/3)',conf:'T(T⁻¹(x, y)): a − 2b = (−x − 2y + 4x + 2y)/3 = x ✓   −2a + b = (2x + 4y − 2x − y)/3 = y ✓',r:'det = −3 ≠ 0 ⇒ isomorfismo. T⁻¹(x, y) = (−(x + 2y)/3, −(2x + y)/3).'})]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, definido por T(x, y, z) = (3z, 9x, y). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  cubo({M:'⟦0 0 3; 9 0 0; 0 1 0⟧',tI:'⟦t 0 −3; −9 t 0; 0 −1 t⟧',p:'t·t² + (−3)·det⟦−9 t; 0 −1⟧ = t³ − 27',pc:'Expanda pela 1ª linha.',fat:'(t − 3)(t² + 3t + 9)',lam:'3',
   sis:'3I − [T] = ⟦3 0 −3; −9 3 0; 0 −1 3⟧  ⇒  x = z e y = 3z',v:'(1, 3, 1)',conf:'T(1, 3, 1) = (3, 9, 3) = 3·(1, 3, 1) ✓',r:'p(t) = t³ − 27 = (t − 3)(t² + 3t + 9). Único autovalor real: 3. V₃ = [(1, 3, 1)].'})]}
]});

/* ---------- 2025.1 ---------- */
P.push({id:'2025-1-manha',per:'2025.1',t:'Prova 3 · Manhã',sub:'2025.1 · 23/09/2025',img:'provas/2025-1-manha.jpg',cor:'var(--green)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  naoLinear('a','1,0','S: ℝ³ → ℝ², definida por S(x, y, z) = (x, yz), é uma transformação linear.','o produto yz','A 2ª coordenada é yz','S(2·(0, 1, 1)) = S(0, 2, 2) = (0, 4) ≠ (0, 2) = 2·S(0, 1, 1)'),
  {l:'b',p:'1,0',e:'λ = 2 é autovalor do operador linear T: M2×2(ℝ) → M2×2(ℝ) definido por T(A) = Aᵗ.',cs:['autovalor-autovetor'],dica:'Suponha Aᵗ = 2A e transponha dos dois lados.',r:'FALSO. Aᵗ = 2A ⇒ A = 2Aᵗ = 4A ⇒ A = 0. Os autovalores da transposição são só 1 e −1.',
   s:[['Suponha','T(A) = 2A, isto é, Aᵗ = 2A',''],['Transponha','A = (Aᵗ)ᵗ = (2A)ᵗ = 2Aᵗ = 2·(2A) = 4A  ⇒  3A = 0  ⇒  A = 0','Mas autovetor nunca é a matriz nula.'],['Conclua','Não existe A ≠ 0 com T(A) = 2A. FALSO','Compare: na reposição de 2025.2, λ = 1 era verdadeiro (matrizes simétricas).']]}]},
 {n:2,p:'4,0',e:'Considere T: ℝ³ → M2×2(ℝ) e F: M2×2(ℝ) → ℝ² dadas por T(1, 0, 1) = ⟦2 0; 0 1⟧, T(0, 1, 0) = ⟦1 1; −1 0⟧, T(1, 0, 0) = ⟦0 −2; 2 1⟧ e F⟦x y; z t⟧ = (x + y + z, z − 2t). Sejam α = {(1, 0, 1), (0, 1, 0), (1, 0, 0)}, β a base canônica do M2×2(ℝ) e γ = {(1, 0), (2, 1)}.',it:[
  {l:'a',p:'1,0',e:'Determine T(x, y, z).',cs:['tl-pela-base','coordenadas'],dica:'Coordenadas de (x, y, z) em α.',r:'T(x, y, z) = ⟦y+2z −2x+y+2z; 2x−y−2z x⟧.',
   s:[['Coordenadas em α','(x, y, z) = a(1, 0, 1) + b(0, 1, 0) + c(1, 0, 0)  ⇒  b = y, a = z, c = x − z',''],
   ['Linearidade','T(x, y, z) = z⟦2 0; 0 1⟧ + y⟦1 1; −1 0⟧ + (x − z)⟦0 −2; 2 1⟧',''],
   ['Some entrada por entrada','T(x, y, z) = ⟦y+2z −2x+y+2z; 2x−y−2z x⟧',''],['Confira','T(1, 0, 0) = ⟦0 −2; 2 1⟧ ✓   T(1, 0, 1) = ⟦2 0; 0 1⟧ ✓','']]},
  {l:'b',p:'1,5',e:'Determine ker F e a dimensão da imagem de F.',cs:['nucleo','teorema-nucleo-imagem'],dica:'Duas equações, quatro incógnitas.',r:'ker F = [⟦−1 1; 0 0⟧, ⟦−2 0; 2 1⟧]; dim Im(F) = 2.',
   s:[['Sistema','x + y + z = 0   ·   z − 2t = 0',''],['Resolva','z = 2t  e  x = −y − 2t',''],['Variáveis em evidência','⟦−y−2t y; 2t t⟧ = y⟦−1 1; 0 0⟧ + t⟦−2 0; 2 1⟧','ker F = [esses dois], dim 2.'],['Imagem','dim Im(F) = 4 − 2 = 2','Logo Im(F) = ℝ².']]},
  {l:'c',p:'1,5',e:'Determine [T]^α_β e [F∘T]^α_γ.',cs:['matriz-de-t','composicao-por-matriz','coordenadas'],dica:'β é a canônica: as colunas de [T]^α_β são as entradas das matrizes dadas.',r:'[T]^α_β = ⟦2 1 0; 0 1 −2; 0 −1 2; 1 0 1⟧ e [F∘T]^α_γ = ⟦6 3 0; −2 −1 0⟧.',
   s:[['[T]^α_β','Coordenadas canônicas de T(1, 0, 1), T(0, 1, 0), T(1, 0, 0) nas colunas  ⇒  ⟦2 1 0; 0 1 −2; 0 −1 2; 1 0 1⟧','Lê-se cada matriz por linhas: (a, b, c, d).'],
   ['[F]^β_γ','F(E11) = (1, 0), F(E12) = (1, 0), F(E21) = (1, 1), F(E22) = (0, −2); em γ: [(p, q)]_γ = (p − 2q, q)  ⇒  ⟦1 1 −1 4; 0 0 1 −2⟧',''],
   ['Produto','[F∘T]^α_γ = [F]^β_γ·[T]^α_β = ⟦6 3 0; −2 −1 0⟧','Linha 1 × coluna 1: 2 + 0 + 0 + 4 = 6.'],['Confira','F(T(1, 0, 1)) = F⟦2 0; 0 1⟧ = (2, −2) = 6·(1, 0) − 2·(2, 1) ✓','']]}]},
 {n:3,p:'2,0',e:'Considere T: M2×1(ℝ) → ℝ², definida por T⟦x; y⟧ = (3x + 5y, x + 2y).',it:[
  {l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'det da matriz canônica.',r:'det ⟦3 5; 1 2⟧ = 1 ≠ 0 ⇒ isomorfismo.',s:[['Matriz','[T] = ⟦3 5; 1 2⟧',''],['Determinante','6 − 5 = 1 ≠ 0  ⇒  isomorfismo','']]},
  iso2({l:'b',p:'1,0',e:'Determine T⁻¹(x, y).',M:'⟦3 5; 1 2⟧',det:'1',sis:'3a + 5b = x   ·   a + 2b = y',res:'a = y − 2b  ⇒  3y − 6b + 5b = x  ⇒  b = −x + 3y  e  a = 2x − 5y',inv:'T⁻¹(x, y) = ⟦2x−5y; −x+3y⟧',conf:'3(2x − 5y) + 5(−x + 3y) = x ✓   (2x − 5y) + 2(−x + 3y) = y ✓',r:'T⁻¹(x, y) = ⟦2x−5y; −x+3y⟧.'})]},
 {n:4,p:'2,0',e:'Considere o operador linear T: ℝ³ → ℝ³, definido por T(x, y, z) = (x + y + z, −x + 2y, x + 2z). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'Expanda pela 3ª coluna e ponha (t − 2) em evidência.',r:'p(t) = (t − 1)(t − 2)² = t³ − 5t² + 8t − 4. V₁ = [(1, 1, −1)], V₂ = [(0, 1, −1)]. (mg(2) = 1 < 2: não diagonaliza.)',
   s:[['tI − [T]_α','⟦t−1 −1 −1; 1 t−2 0; −1 0 t−2⟧',''],
   ['Pela 3ª coluna','p(t) = (−1)·det⟦1 t−2; −1 0⟧ + (t − 2)·det⟦t−1 −1; 1 t−2⟧ = −(t − 2) + (t − 2)[(t − 1)(t − 2) + 1]','A 3ª coluna tem um zero.'],
   ['(t − 2) em evidência','p(t) = (t − 2)(t − 1)(t − 2) = (t − 1)(t − 2)²',''],
   ['λ = 1','I − [T] = ⟦0 −1 −1; 1 −1 0; −1 0 −1⟧  ⇒  y = −z e x = y  ⇒  V₁ = [(1, 1, −1)]',''],
   ['λ = 2 (ma = 2)','2I − [T] = ⟦1 −1 −1; 1 0 0; −1 0 0⟧  ⇒  x = 0 e z = −y  ⇒  V₂ = [(0, 1, −1)]','mg(2) = 1.'],
   ['Confira','T(1, 1, −1) = (1, 1, −1) ✓   T(0, 1, −1) = (0, 2, −2) = 2·(0, 1, −1) ✓','']]})]}
]});
P.push({id:'2025-1-tarde',per:'2025.1',t:'Prova 3 · Tarde',sub:'2025.1 · 23/09/2025',img:'provas/2025-1-tarde.jpg',cor:'var(--blue)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  linear('a','1,0','F: ℝ² → ℝ³, definida por F(x, y) = (x, x + y, 2y), é uma transformação linear.','u = (x, y), v = (x′, y′), k ∈ ℝ','F(u + v) = (x + x′, x + x′ + y + y′, 2y + 2y′) = F(u) + F(v)','F(ku) = (kx, kx + ky, 2ky) = k·F(u)','F(v) = ⟦1 0; 1 1; 0 2⟧·v'),
  autovetorSim('b','1,0','w = (1, −1, 1) é um autovetor do operador linear T(x, y, z) = (x + y + 3z, x + 4y, x + 2z).','T(1, −1, 1) = (1 − 1 + 3, 1 − 4, 1 + 2) = (3, −3, 3) = 3·(1, −1, 1)','3')]},
 {n:2,p:'4,0',e:'Considere T: M2×2(ℝ) → ℝ³ e S: ℝ³ → ℝ² dadas por T⟦x y; z t⟧ = (x + y + 2z, z − 3t, x + y + 6t) e [S]^β_γ = ⟦2 0 1; 0 1 −1⟧. Sejam α a base canônica do M2×2(ℝ), β = {(1, 0, 0), (0, 1, 1), (0, 0, 1)} e γ = {(1, 2), (0, 1)}.',it:[
  {l:'a',p:'1,5',e:'Determine as dimensões do núcleo e da imagem de T.',cs:['escalonamento-e-posto','teorema-nucleo-imagem','dimensoes-pela-matriz'],dica:'Compare a 3ª linha com L1 − 2L2.',r:'dim Im(T) = 2 e dim N(T) = 2.',
   s:[['Matriz canônica','⟦1 1 2 0; 0 0 1 −3; 1 1 0 6⟧',''],['Escalone','L3 − L1 = (0, 0, −2, 6) = −2·L2  ⇒  posto 2',''],['Dimensões','dim Im(T) = 2   ·   dim N(T) = 4 − 2 = 2','Bônus: N(T) = [⟦−1 1; 0 0⟧, ⟦−6 0; 3 1⟧].']]},
  {l:'b',p:'1,0',e:'Determine S(x, y, z).',cs:['coordenadas-de-tv','da-matriz-para-a-tl'],dica:'[(x, y, z)]_β = (x, y, z − y).',r:'S(x, y, z) = (2x − y + z, 4x + z).',
   s:[['Coordenadas em β','(x, y, z) = a(1, 0, 0) + b(0, 1, 1) + c(0, 0, 1)  ⇒  (x, y, z − y)',''],['Multiplique','⟦2 0 1; 0 1 −1⟧·(x, y, z − y) = (2x − y + z, 2y − z)',''],
   ['Monte com γ','S(x, y, z) = (2x − y + z)(1, 2) + (2y − z)(0, 1) = (2x − y + z, 4x + z)',''],['Confira','S(1, 0, 0) = (2, 4) = 2·(1, 2) + 0·(0, 1) ✓','']]},
  {l:'c',p:'1,5',e:'Determine [T]^α_β e [S∘T]^α_γ.',cs:['matriz-de-t','composicao-por-matriz'],dica:'Imagens da canônica escritas em β: (a, b, c) → (a, b, c − b).',r:'[T]^α_β = ⟦1 1 2 0; 0 0 1 −3; 1 1 −1 9⟧ e [S∘T]^α_γ = ⟦3 3 3 9; −1 −1 2 −12⟧.',
   s:[['Imagens da canônica','T(E11) = (1, 0, 1)   T(E12) = (1, 0, 1)   T(E21) = (2, 1, 0)   T(E22) = (0, −3, 6)',''],
   ['Coordenadas em β','(1, 0, 1), (1, 0, 1), (2, 1, −1), (0, −3, 9)',''],['[T]^α_β','⟦1 1 2 0; 0 0 1 −3; 1 1 −1 9⟧',''],
   ['Produto','[S∘T]^α_γ = ⟦2 0 1; 0 1 −1⟧·[T]^α_β = ⟦3 3 3 9; −1 −1 2 −12⟧','Linha 2, coluna 4: −3 − 9 = −12.']]}]},
 {n:3,p:'2,0',e:'Considere T: ℝ² → M2×1(ℝ), definida por T(x, y) = ⟦x+4y; 2x+7y⟧.',it:[
  {l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'det da matriz canônica.',r:'det ⟦1 4; 2 7⟧ = −1 ≠ 0 ⇒ isomorfismo.',s:[['Matriz','[T] = ⟦1 4; 2 7⟧',''],['Determinante','7 − 8 = −1 ≠ 0  ⇒  isomorfismo','']]},
  iso2({l:'b',p:'1,0',e:'Determine T⁻¹⟦x; y⟧.',M:'⟦1 4; 2 7⟧',det:'−1',sis:'a + 4b = x   ·   2a + 7b = y',res:'a = x − 4b  ⇒  2x − 8b + 7b = y  ⇒  b = 2x − y  e  a = −7x + 4y',inv:'T⁻¹⟦x; y⟧ = (−7x + 4y, 2x − y)',conf:'(−7x + 4y) + 4(2x − y) = x ✓   2(−7x + 4y) + 7(2x − y) = y ✓',r:'T⁻¹⟦x; y⟧ = (−7x + 4y, 2x − y).'})]},
 {n:4,p:'2,0',e:'Considere o operador linear T: ℝ³ → ℝ³, definido por T(x, y, z) = (x + 2y, 3y − z, z). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'A matriz é triangular.',r:'p(t) = (t − 1)²(t − 3). V₁ = [(1, 0, 0)], V₃ = [(1, 1, 0)]. (mg(1) = 1 < 2: não diagonaliza.)',
   s:[['Matriz triangular','[T]_α = ⟦1 2 0; 0 3 −1; 0 0 1⟧  ⇒  p(t) = (t − 1)(t − 3)(t − 1) = (t − 1)²(t − 3)','Triangular: det é o produto da diagonal.'],
   ['λ = 1 (ma = 2)','I − [T] = ⟦0 −2 0; 0 −2 1; 0 0 0⟧  ⇒  y = 0 e z = 0  ⇒  V₁ = [(1, 0, 0)]','mg(1) = 1.'],
   ['λ = 3','3I − [T] = ⟦2 −2 0; 0 0 1; 0 0 2⟧  ⇒  z = 0 e x = y  ⇒  V₃ = [(1, 1, 0)]',''],
   ['Confira','T(1, 1, 0) = (3, 3, 0) = 3·(1, 1, 0) ✓','']]})]}
]});

/* ---------- 2024.2 ---------- */
P.push({id:'2024-2-manha',per:'2024.2',t:'Prova 3 · Manhã',sub:'2024.2',img:'provas/2024-2-manha.jpg',cor:'var(--coral)',qs:[
 {n:1,p:'2,0',e:'Justifique se a aplicação S: ℝ² → ℝ³, definida por S(x, y) = (0, y − x, 3y), é uma transformação linear.',it:[
  linear('','','','u = (x, y), v = (x′, y′), k ∈ ℝ','S(u + v) = (0, y + y′ − x − x′, 3y + 3y′) = S(u) + S(v)','S(ku) = (0, ky − kx, 3ky) = k·S(u)','S(v) = ⟦0 0; −1 1; 0 3⟧·v')]},
 {n:2,p:'3,5',e:'Considere T: ℝ³ → M2(ℝ) e S: M2(ℝ) → ℝ² dadas por T(1, 0, 1) = ⟦1 0; 0 −1⟧, T(0, 1, 1) = ⟦0 2; 0 0⟧, T(0, 0, 1) = ⟦1 2; 0 −1⟧ e [S]^β_γ = ⟦2 3 0 0; −1 −3 1 4⟧, onde α = {(1, 0, 1), (0, 1, 1), (0, 0, 1)}, β é a base canônica do M2(ℝ) e γ = {(1, 1), (1, 2)}.',it:[
  {l:'a',p:'2,0',e:'Determine as dimensões do núcleo e da imagem de T.',cs:['imagem','teorema-nucleo-imagem','escalonamento-e-posto'],dica:'As imagens de uma base geram Im(T). Uma delas é soma das outras.',r:'dim Im(T) = 2 e dim N(T) = 1 (N(T) = [(1, 1, 1)]).',
   s:[['Geradores da imagem','Im(T) = [⟦1 0; 0 −1⟧, ⟦0 2; 0 0⟧, ⟦1 2; 0 −1⟧]','α é base do domínio.'],['Dependência','⟦1 2; 0 −1⟧ = ⟦1 0; 0 −1⟧ + ⟦0 2; 0 0⟧  ⇒  sobram 2 LI',''],
   ['Dimensões','dim Im(T) = 2   ·   dim N(T) = 3 − 2 = 1',''],['Bônus: o núcleo','T(1, 0, 1) + T(0, 1, 1) − T(0, 0, 1) = 0  ⇒  (1, 0, 1) + (0, 1, 1) − (0, 0, 1) = (1, 1, 1) ∈ N(T)','N(T) = [(1, 1, 1)].']]},
  {l:'b',p:'1,5',e:'Determine S⟦a b; c d⟧.',cs:['coordenadas-de-tv','da-matriz-para-a-tl'],dica:'β é a canônica: [M]_β = (a, b, c, d). Monte o resultado com γ.',r:'S⟦a b; c d⟧ = (a + c + 4d, −3b + 2c + 8d).',
   s:[['Multiplique','⟦2 3 0 0; −1 −3 1 4⟧·(a, b, c, d) = (2a + 3b, −a − 3b + c + 4d)','Coordenadas na base γ.'],
   ['Monte com γ','S(M) = (2a + 3b)(1, 1) + (−a − 3b + c + 4d)(1, 2)',''],['Simplifique','S⟦a b; c d⟧ = (a + c + 4d, −3b + 2c + 8d)',''],['Confira','S(E11) = (1, 0) = 2(1, 1) − 1(1, 2) ✓','']]}]},
 {n:3,p:'2,0',e:'Considere T: ℝ² → ℝ², T(x, y) = (3x + 2y, 2x + y).',it:[
  {l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'det.',r:'det ⟦3 2; 2 1⟧ = −1 ≠ 0.',s:[['Matriz','[T] = ⟦3 2; 2 1⟧',''],['Determinante','3 − 4 = −1 ≠ 0  ⇒  isomorfismo','']]},
  iso2({l:'b',p:'1,0',e:'Determine T⁻¹(x, y).',M:'⟦3 2; 2 1⟧',det:'−1',sis:'3a + 2b = x   ·   2a + b = y',res:'b = y − 2a  ⇒  3a + 2y − 4a = x  ⇒  a = −x + 2y  e  b = 2x − 3y',inv:'T⁻¹(x, y) = (−x + 2y, 2x − 3y)',conf:'3(−x + 2y) + 2(2x − 3y) = x ✓   2(−x + 2y) + (2x − 3y) = y ✓',r:'T⁻¹(x, y) = (−x + 2y, 2x − 3y).'})]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (z, y, x). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'Expanda pela linha do meio.',r:'p(t) = (t − 1)²(t + 1). V₁ = [(1, 0, 1), (0, 1, 0)], V₋₁ = [(1, 0, −1)]. (Diagonaliza.)',
   s:[['tI − [T]_α','⟦t 0 −1; 0 t−1 0; −1 0 t⟧',''],['Pela 2ª linha','p(t) = (t − 1)·det⟦t −1; −1 t⟧ = (t − 1)(t² − 1) = (t − 1)²(t + 1)',''],
   ['λ = 1 (ma = 2)','I − [T] = ⟦1 0 −1; 0 0 0; −1 0 1⟧  ⇒  x = z, y livre  ⇒  V₁ = [(1, 0, 1), (0, 1, 0)]','mg(1) = 2 = ma.'],
   ['λ = −1','−I − [T] = ⟦−1 0 −1; 0 −2 0; −1 0 −1⟧  ⇒  y = 0 e z = −x  ⇒  V₋₁ = [(1, 0, −1)]',''],
   ['Bônus','Soma das mg = 3 ⇒ diagonaliza: [T]_β = diag(1, 1, −1)','T troca x com z: é uma reflexão.']]})]}
]});
P.push({id:'2024-2-tarde',per:'2024.2',t:'Prova 3 · Tarde',sub:'2024.2',img:'provas/2024-2-tarde.jpg',cor:'var(--purple)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  naoLinear('a','','S: ℝ² → M2(ℝ), definida por S(x, y) = ⟦x 0; y² xy⟧, é uma transformação linear.','y² e xy','Aparecem y² e o produto xy','S(2·(1, 1)) = ⟦2 0; 4 4⟧ ≠ ⟦2 0; 2 2⟧ = 2·S(1, 1)'),
  autovetorSim('b','','u = (1, 1, 2) é um autovetor do operador linear T(x, y, z) = (x + y + z, 4x, 2y + 3z).','T(1, 1, 2) = (1 + 1 + 2, 4, 2 + 6) = (4, 4, 8) = 4·(1, 1, 2)','4')]},
 {n:2,p:'2,0',e:'Considere S: ℝ³ → M2(ℝ) definida por S(a, b, c) = ⟦3a−b 0; b+c 3a+c⟧.',it:[
  {l:'a',p:'1,5',e:'Determine o núcleo de S e a dimensão da imagem de S.',cs:['nucleo','teorema-nucleo-imagem'],dica:'Três equações, mas uma é consequência das outras.',r:'N(S) = [(1, 3, −3)]; dim Im(S) = 2.',
   s:[['Sistema','3a − b = 0   ·   b + c = 0   ·   3a + c = 0',''],['Resolva','b = 3a  e  c = −b = −3a  (a 3ª equação fica 3a − 3a = 0 ✓)','Uma variável livre.'],['Núcleo','N(S) = {(a, 3a, −3a)} = [(1, 3, −3)], dim 1',''],['Imagem','dim Im(S) = 3 − 1 = 2','']]},
  {l:'b',p:'0,5',e:'S é injetora? Justifique.',cs:['injetora-sobrejetora'],dica:'Núcleo.',r:'Não: N(S) ≠ {0}.',s:[['Conclua','(1, 3, −3) ≠ 0 está no núcleo  ⇒  NÃO é injetora','']]}]},
 {n:3,p:'3,5',e:'Considere as bases γ = {(1, 0, 1), (0, 1, 0), (0, 0, 1)} do ℝ³ e α = {(1, 0), (0, 1)} e β = {(1, 2), (0, 1)} do ℝ². Considere T: ℝ² → ℝ² e F: ℝ³ → ℝ² tais que [T]^α_β = ⟦0 1; −1 2⟧ e F(x, y, z) = (4x + y, x + z).',it:[
  {l:'a',p:'1,0',e:'Determine [F]^γ_α.',cs:['matriz-de-t'],dica:'α é a canônica: basta aplicar F nos vetores de γ.',r:'[F]^γ_α = ⟦4 1 0; 2 0 1⟧.',
   s:[['Aplique F em γ','F(1, 0, 1) = (4, 2)   F(0, 1, 0) = (1, 0)   F(0, 0, 1) = (0, 1)',''],['Monte em colunas','[F]^γ_α = ⟦4 1 0; 2 0 1⟧','Coordenadas na canônica = o próprio vetor.']]},
  {l:'b',p:'1,0',e:'Determine (T∘F)(x, y, z).',cs:['da-matriz-para-a-tl','composicao'],dica:'Ache T(x, y) lendo as colunas na base β.',r:'(T∘F)(x, y, z) = (x + z, −y + 4z).',
   s:[['Colunas de [T]^α_β','T(1, 0) = 0·(1, 2) − 1·(0, 1) = (0, −1)   ·   T(0, 1) = 1·(1, 2) + 2·(0, 1) = (1, 4)',''],['T(x, y)','T(x, y) = x(0, −1) + y(1, 4) = (y, −x + 4y)',''],
   ['Componha','(T∘F)(x, y, z) = T(4x + y, x + z) = (x + z, −4x − y + 4x + 4z) = (x + z, −y + 4z)','']]},
  {l:'c',p:'1,5',e:'Mostre que T é um isomorfismo e determine T⁻¹(x, y).',cs:['isomorfismo','determinante','matriz-inversa'],dica:'det [T]^α_β ≠ 0; depois use T(x, y) = (y, −x + 4y).',r:'det [T]^α_β = 1 ≠ 0. T⁻¹(x, y) = (4x − y, x).',
   s:[['Determinante','det ⟦0 1; −1 2⟧ = 0 + 1 = 1 ≠ 0  ⇒  isomorfismo','Vale em quaisquer bases.'],['Atalho','T(a, b) = (b, −a + 4b) = (x, y)  ⇒  b = x  e  a = 4x − y',''],
   ['Resposta','T⁻¹(x, y) = (4x − y, x)',''],['Confira','T(4x − y, x) = (x, −4x + y + 4x) = (x, y) ✓','']]}]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (3x + 2y, x + 2z, −y + 3z). Determine o polinômio característico, os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'Expanda pela 1ª linha e ponha (t − 3) em evidência.',r:'p(t) = t(t − 3)² = t³ − 6t² + 9t. V₀ = [(−2, 3, 1)], V₃ = [(−2, 0, 1)]. (mg(3) = 1 < 2: não diagonaliza.)',
   s:[['tI − [T]_α','⟦t−3 −2 0; −1 t −2; 0 1 t−3⟧',''],['Pela 1ª linha','p(t) = (t − 3)[t(t − 3) + 2] − (−2)·[−(t − 3)] = (t − 3)(t² − 3t + 2) − 2(t − 3)',''],
   ['(t − 3) em evidência','p(t) = (t − 3)(t² − 3t) = t(t − 3)²',''],
   ['λ = 0','[T]X = 0  ⇒  3x + 2y = 0, x + 2z = 0, −y + 3z = 0  ⇒  y = 3z, x = −2z  ⇒  V₀ = [(−2, 3, 1)]','λ = 0 ⇒ T não é injetora.'],
   ['λ = 3 (ma = 2)','3I − [T] = ⟦0 −2 0; −1 3 −2; 0 1 0⟧  ⇒  y = 0 e x = −2z  ⇒  V₃ = [(−2, 0, 1)]','mg(3) = 1.'],
   ['Confira','T(−2, 3, 1) = (0, 0, 0) ✓   T(−2, 0, 1) = (−6, 0, 3) = 3·(−2, 0, 1) ✓','']]})]}
]});

/* ---------- 2024.1 ---------- */
const tq2=find('prova-tarde').qs[1];
P.push({id:'2024-1-manha',per:'2024.1',t:'Prova 3 · Manhã',sub:'2024.1',img:'provas/2024-1-manha.jpg',cor:'var(--green)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  naoLinear('a','','F: M2×2(ℝ) → ℝ, definida por F(X) = det X, é uma transformação linear.','o determinante não é linear (é um produto de entradas)','det ⟦a b; c d⟧ = ad − bc tem produtos','F(2I) = det ⟦2 0; 0 2⟧ = 4 ≠ 2 = 2·F(I)',['linear-ou-nao','determinante']),
  {l:'b',p:'',e:'λ = 2 é um autovalor do operador linear T(x, y) = (x + 3y, −x + 4y).',cs:['polinomio-caracteristico','autovalor-autovetor'],dica:'Calcule p(2) = det(2I − [T]).',r:'FALSO. p(t) = t² − 5t + 7 e p(2) = 1 ≠ 0 (T não tem autovalor real nenhum).',
   s:[['Polinômio','p(t) = t² − (traço)t + det = t² − 5t + 7','traço = 1 + 4 = 5, det = 4 + 3 = 7.'],['Teste λ = 2','p(2) = 4 − 10 + 7 = 1 ≠ 0',''],['Conclua','2 não é autovalor. FALSO','Δ = 25 − 28 < 0: nem há autovalores reais.']]}]},
 Object.assign(cp(tq2),{n:2,p:'2,0',nota:'Mesma questão 2 da prova da tarde de 2025.2.',it:[Object.assign(cp(tq2.it[0]),{p:'1,5'}),cp(tq2.it[1])]}),
 {n:3,p:'3,5',e:'Considere as bases γ = canônica do ℝ⁴, α = {(1, 0), (0, 1)} e β = {(1, −1), (0, 1)} do ℝ². Considere T: ℝ² → ℝ² e F: ℝ² → ℝ⁴ tais que [T]^α_β = ⟦0 −1; −1 5⟧ e F(x, y) = (y, x − y, 4x − 3y, −2x).',it:[
  {l:'a',p:'1,0',e:'Determine T(x, y).',cs:['da-matriz-para-a-tl','coordenadas'],dica:'Leia as colunas e monte com β.',r:'T(x, y) = (−y, −x + 6y).',
   s:[['Colunas','T(1, 0) = 0·(1, −1) − 1·(0, 1) = (0, −1)   ·   T(0, 1) = −1·(1, −1) + 5·(0, 1) = (−1, 6)',''],['Linearidade (α é canônica)','T(x, y) = x(0, −1) + y(−1, 6) = (−y, −x + 6y)','']]},
  {l:'b',p:'1,5',e:'Mostre que T é um isomorfismo e determine T⁻¹(x, y).',cs:['isomorfismo','determinante','matriz-inversa'],dica:'det [T]^α_β; depois T(a, b) = (x, y).',r:'det = −1 ≠ 0. T⁻¹(x, y) = (−6x − y, −x).',
   s:[['Determinante','det ⟦0 −1; −1 5⟧ = 0 − 1 = −1 ≠ 0  ⇒  isomorfismo',''],['Atalho','T(a, b) = (−b, −a + 6b) = (x, y)  ⇒  b = −x  e  a = 6b − y = −6x − y',''],
   ['Resposta','T⁻¹(x, y) = (−6x − y, −x)',''],['Confira','T(−6x − y, −x) = (x, 6x + y − 6x) = (x, y) ✓','']]},
  {l:'c',p:'1,0',e:'Determine [F]^β_γ.',cs:['matriz-de-t'],dica:'Aplique F nos vetores de β; γ é a canônica.',r:'[F]^β_γ = ⟦−1 1; 2 −1; 7 −3; −2 0⟧.',
   s:[['Aplique F em β','F(1, −1) = (−1, 2, 7, −2)   F(0, 1) = (1, −1, −3, 0)',''],['Monte em colunas','[F]^β_γ = ⟦−1 1; 2 −1; 7 −3; −2 0⟧','γ canônica: coordenadas = o próprio vetor.']]}]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (8z, x, y). Determine o polinômio característico, o(s) autovalor(es) e o(s) autoespaço(s) de T.',it:[
  cubo({M:'⟦0 0 8; 1 0 0; 0 1 0⟧',tI:'⟦t 0 −8; −1 t 0; 0 −1 t⟧',p:'t·t² + (−8)·det⟦−1 t; 0 −1⟧ = t³ − 8',pc:'Expanda pela 1ª linha.',fat:'(t − 2)(t² + 2t + 4)',lam:'2',
   sis:'2I − [T] = ⟦2 0 −8; −1 2 0; 0 −1 2⟧  ⇒  x = 4z e y = 2z',v:'(4, 2, 1)',conf:'T(4, 2, 1) = (8, 4, 2) = 2·(4, 2, 1) ✓',r:'p(t) = t³ − 8 = (t − 2)(t² + 2t + 4). Único autovalor real: 2. V₂ = [(4, 2, 1)].'})]}
]});
P.push({id:'2024-1-tarde',per:'2024.1',t:'Prova 3 · Tarde',sub:'2024.1',img:'provas/2024-1-tarde.jpg',cor:'var(--orange)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  linear('a','','S: M2×2(ℝ) → ℝ², definida por S⟦x y; z w⟧ = (x + w, y + z), é uma transformação linear.','A = ⟦x y; z w⟧, B = ⟦x′ y′; z′ w′⟧, k ∈ ℝ','S(A + B) = (x + x′ + w + w′, y + y′ + z + z′) = S(A) + S(B)','S(kA) = (kx + kw, ky + kz) = k·S(A)',''),
  autovetorSim('b','','u = (1, 1, 1) é um autovetor do operador linear T(x, y, z) = (2x − 5y, x − 6y + 2z, −3z).','T(1, 1, 1) = (2 − 5, 1 − 6 + 2, −3) = (−3, −3, −3) = −3·(1, 1, 1)','−3')]},
 {n:2,p:'2,0',e:'Considere S: ℝ³ → M2×2(ℝ) definida por S(a, b, c) = ⟦a−b b+2c; a+2c 0⟧.',it:[
  {l:'a',p:'1,5',e:'Determine uma base da imagem de S e a dimensão do núcleo de S.',cs:['imagem','teorema-nucleo-imagem'],dica:'Separe a·(…) + b·(…) + c·(…).',r:'Base de Im(S): {⟦1 0; 1 0⟧, ⟦−1 1; 0 0⟧}; dim N(S) = 1.',
   s:[['Geradores','S(a, b, c) = a⟦1 0; 1 0⟧ + b⟦−1 1; 0 0⟧ + c⟦0 2; 2 0⟧',''],['Dependência','⟦0 2; 2 0⟧ = 2⟦1 0; 1 0⟧ + 2⟦−1 1; 0 0⟧','Sobram 2 LI.'],
   ['Base e dimensões','Im(S) = [⟦1 0; 1 0⟧, ⟦−1 1; 0 0⟧], dim 2  ⇒  dim N(S) = 3 − 2 = 1','Bônus: N(S) = [(−2, −2, 1)].']]},
  {l:'b',p:'0,5',e:'S é injetora? Justifique.',cs:['injetora-sobrejetora'],dica:'dim N(S).',r:'Não: dim N(S) = 1 (ex.: S(−2, −2, 1) = 0).',s:[['Conclua','dim N(S) = 1 ≠ 0  ⇒  NÃO é injetora','S(−2, −2, 1) = ⟦0 0; 0 0⟧.']]}]},
 {n:3,p:'3,5',e:'Considere as bases γ = canônica do ℝ³, α = {(1, 1), (0, 1)} e β = canônica do ℝ². Considere T: ℝ² → ℝ² e F: ℝ³ → ℝ² tais que T(x, y) = (2x + y, 3x + 2y) e [F]^γ_α = ⟦2 0 2; 0 −1 2⟧.',it:[
  {l:'a',p:'1,0',e:'Determine F(x, y, z).',cs:['coordenadas-de-tv','da-matriz-para-a-tl'],dica:'γ canônica: [v]_γ = (x, y, z). Monte com α.',r:'F(x, y, z) = (2x + 2z, 2x − y + 4z).',
   s:[['Multiplique','⟦2 0 2; 0 −1 2⟧·(x, y, z) = (2x + 2z, −y + 2z)','Coordenadas na base α.'],['Monte com α','F(x, y, z) = (2x + 2z)(1, 1) + (−y + 2z)(0, 1) = (2x + 2z, 2x − y + 4z)','']]},
  {l:'b',p:'1,0',e:'Determine [T]^α_β.',cs:['matriz-de-t'],dica:'β é a canônica: colunas = T(1, 1) e T(0, 1).',r:'[T]^α_β = ⟦3 1; 5 2⟧.',s:[['Aplique T em α','T(1, 1) = (3, 5)   T(0, 1) = (1, 2)',''],['Monte','[T]^α_β = ⟦3 1; 5 2⟧','']]},
  iso2({l:'c',p:'1,5',e:'Mostre que T é um isomorfismo e determine T⁻¹(x, y).',M:'⟦2 1; 3 2⟧',det:'4 − 3 = 1',sis:'2a + b = x   ·   3a + 2b = y',res:'b = x − 2a  ⇒  3a + 2x − 4a = y  ⇒  a = 2x − y  e  b = −3x + 2y',inv:'T⁻¹(x, y) = (2x − y, −3x + 2y)',conf:'2(2x − y) + (−3x + 2y) = x ✓   3(2x − y) + 2(−3x + 2y) = y ✓',r:'det = 1 ≠ 0. T⁻¹(x, y) = (2x − y, −3x + 2y).'})]},
 {n:4,p:'2,5',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (3y, 9z, x). Determine o polinômio característico, o(s) autovalor(es) e o(s) autoespaço(s) de T.',it:[
  cubo({M:'⟦0 3 0; 0 0 9; 1 0 0⟧',tI:'⟦t −3 0; 0 t −9; −1 0 t⟧',p:'t·t² − (−3)·det⟦0 −9; −1 t⟧ = t³ + 3·(−9) = t³ − 27',pc:'Expanda pela 1ª linha (cuidado com o sinal do cofator).',fat:'(t − 3)(t² + 3t + 9)',lam:'3',
   sis:'3I − [T] = ⟦3 −3 0; 0 3 −9; −1 0 3⟧  ⇒  x = y e y = 3z',v:'(3, 3, 1)',conf:'T(3, 3, 1) = (9, 9, 3) = 3·(3, 3, 1) ✓',r:'p(t) = t³ − 27 = (t − 3)(t² + 3t + 9). Único autovalor real: 3. V₃ = [(3, 3, 1)].'})]}
]});

/* ---------- 2023.2 ---------- */
P.push({id:'2023-2-manha',per:'2023.2',t:'Prova 3 · Manhã',sub:'2023.2 · 09/05/2024',img:'provas/2023-2-manha.jpg',cor:'var(--blue)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  naoLinear('a','1,0','S: ℝ² → ℝ³, definida por T(x, y) = (x, 0, xy), é uma transformação linear.','o produto xy','A 3ª coordenada é xy','T(2·(1, 1)) = (2, 0, 4) ≠ (2, 0, 2) = 2·T(1, 1)'),
  autovetorSim('b','1,0','w = (−1, 3) é um autovetor do operador linear T(x, y) = (x + y, 6x).','T(−1, 3) = (−1 + 3, −6) = (2, −6) = −2·(−1, 3)','−2')]},
 {n:2,p:'4,0',e:'Considere T: ℝ³ → M2(ℝ) e S: M2(ℝ) → ℝ² dadas por T(1, 0, 1) = ⟦1 0; 0 −1⟧, T(1, 1, 0) = ⟦2 −1; 0 −1⟧, T(1, 0, 0) = ⟦1 −1; 0 0⟧ e [S]^β_γ = ⟦2 2 −1 −1; −1 −1 1 1⟧. Sejam α = {(1, 0, 1), (1, 1, 0), (1, 0, 0)}, β a base canônica do M2(ℝ) e γ = {(1, 1), (1, 2)}.',it:[
  {l:'a',p:'1,5',e:'Determine as dimensões do núcleo e da imagem de T.',cs:['imagem','teorema-nucleo-imagem'],dica:'Uma das imagens é a soma das outras duas.',r:'dim Im(T) = 2 e dim N(T) = 1 (N(T) = [(1, −1, 1)]).',
   s:[['Geradores','Im(T) = [⟦1 0; 0 −1⟧, ⟦2 −1; 0 −1⟧, ⟦1 −1; 0 0⟧]',''],['Dependência','⟦2 −1; 0 −1⟧ = ⟦1 0; 0 −1⟧ + ⟦1 −1; 0 0⟧  ⇒  sobram 2 LI',''],
   ['Dimensões','dim Im(T) = 2   ·   dim N(T) = 3 − 2 = 1',''],['Bônus: o núcleo','T(1, 1, 0) − T(1, 0, 1) − T(1, 0, 0) = 0  ⇒  (1, 1, 0) − (1, 0, 1) − (1, 0, 0) = (−1, 1, −1) ∈ N(T)','']]},
  {l:'b',p:'1,0',e:'Determine S⟦a b; c d⟧.',cs:['coordenadas-de-tv','da-matriz-para-a-tl'],dica:'Multiplique e monte com γ.',r:'S⟦a b; c d⟧ = (a + b, c + d).',
   s:[['Multiplique','⟦2 2 −1 −1; −1 −1 1 1⟧·(a, b, c, d) = (2a + 2b − c − d, −a − b + c + d)',''],['Monte com γ','S(M) = (2a + 2b − c − d)(1, 1) + (−a − b + c + d)(1, 2) = (a + b, c + d)','Simplifica bastante!']]},
  {l:'c',p:'1,5',e:'Determine [T]^α_β e [S∘T]^α_γ.',cs:['matriz-de-t','composicao-por-matriz'],dica:'β canônica: entradas das matrizes nas colunas.',r:'[T]^α_β = ⟦1 2 1; 0 −1 −1; 0 0 0; −1 −1 0⟧ e [S∘T]^α_γ = ⟦3 3 0; −2 −2 0⟧.',
   s:[['[T]^α_β','⟦1 2 1; 0 −1 −1; 0 0 0; −1 −1 0⟧','Cada matriz dada vira uma coluna (lida por linhas).'],['Produto','[S∘T]^α_γ = ⟦2 2 −1 −1; −1 −1 1 1⟧·[T]^α_β = ⟦3 3 0; −2 −2 0⟧','Linha 1 × coluna 1: 2 + 0 + 0 + 1 = 3.'],
   ['Confira','S(T(1, 0, 1)) = S⟦1 0; 0 −1⟧ = (1, −1) = 3(1, 1) − 2(1, 2) ✓','']]}]},
 {n:3,p:'2,0',e:'Considere T: ℝ² → ℝ², T(x, y) = (3x − 5y, x − 2y).',it:[
  {l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'det.',r:'det ⟦3 −5; 1 −2⟧ = −1 ≠ 0.',s:[['Matriz','[T] = ⟦3 −5; 1 −2⟧',''],['Determinante','−6 + 5 = −1 ≠ 0  ⇒  isomorfismo','']]},
  iso2({l:'b',p:'1,0',e:'Determine T⁻¹(x, y).',M:'⟦3 −5; 1 −2⟧',det:'−1',sis:'3a − 5b = x   ·   a − 2b = y',res:'a = y + 2b  ⇒  3y + 6b − 5b = x  ⇒  b = x − 3y  e  a = 2x − 5y',inv:'T⁻¹(x, y) = (2x − 5y, x − 3y)',conf:'3(2x − 5y) − 5(x − 3y) = x ✓   (2x − 5y) − 2(x − 3y) = y ✓',r:'T⁻¹(x, y) = (2x − 5y, x − 3y).'})]},
 {n:4,p:'2,0',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (3x − y, −x + 3y, 2x − 2y + 2z). Determine os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'A 3ª coluna de tI − [T] tem dois zeros.',r:'p(t) = (t − 2)²(t − 4). V₂ = [(1, 1, 0), (0, 0, 1)], V₄ = [(1, −1, 2)]. (Diagonaliza.)',
   s:[['tI − [T]_α','⟦t−3 1 0; 1 t−3 0; −2 2 t−2⟧',''],['Pela 3ª coluna','p(t) = (t − 2)[(t − 3)² − 1] = (t − 2)(t − 2)(t − 4) = (t − 2)²(t − 4)',''],
   ['λ = 2 (ma = 2)','2I − [T] = ⟦−1 1 0; 1 −1 0; −2 2 0⟧  ⇒  x = y, z livre  ⇒  V₂ = [(1, 1, 0), (0, 0, 1)]','mg(2) = 2.'],
   ['λ = 4','4I − [T] = ⟦1 1 0; 1 1 0; −2 2 2⟧  ⇒  y = −x e z = 2x  ⇒  V₄ = [(1, −1, 2)]',''],
   ['Confira','T(1, −1, 2) = (4, −4, 8) = 4·(1, −1, 2) ✓','Bônus: soma das mg = 3 ⇒ diagonaliza.']]})]}
]});
P.push({id:'2023-2-reposicao',per:'2023.2',t:'Reposição · Manhã',sub:'2023.2 · 14/05/2024',img:'provas/2023-2-reposicao.jpg',cor:'var(--coral)',qs:[
 {n:1,p:'2,0',e:VF,it:[
  linear('a','1,0','S: ℝ² → ℝ³, definida por S(x, y) = (0, x, 2x − y), é uma transformação linear.','u = (x, y), v = (x′, y′), k ∈ ℝ','S(u + v) = (0, x + x′, 2x + 2x′ − y − y′) = S(u) + S(v)','S(ku) = (0, kx, 2kx − ky) = k·S(u)','S(v) = ⟦0 0; 1 0; 2 −1⟧·v'),
  {l:'b',p:'1,0',e:'λ = 2 é autovalor do operador linear T(x, y, z) = (x + y + z, x + 2y, 3z).',cs:['autovalor-autovetor','sistema-homogeneo'],dica:'Resolva (2I − [T])X = 0.',r:'FALSO. O sistema (2I − [T])X = 0 só tem a solução nula.',
   s:[['Sistema','2I − [T] = ⟦1 −1 −1; −1 0 0; 0 0 −1⟧  ⇒  x − y − z = 0, −x = 0, −z = 0',''],['Resolva','x = 0, z = 0  ⇒  y = 0','Só a solução trivial.'],['Conclua','Não há v ≠ 0 com T(v) = 2v. FALSO','Os autovalores são 3 e (3 ± √5)/2.']]}]},
 {n:2,p:'4,0',e:'Considere T: ℝ² → M2(ℝ) e S: M2(ℝ) → ℝ³ dadas por T(1, 1) = ⟦1 2; 1 0⟧, T(0, −1) = ⟦−1 −2; 0 −1⟧ e [S]^β_γ = ⟦0 0 1 1; 0 1 0 0; 1 −1 −1 −1⟧. Sejam α = {(1, 1), (0, −1)}, β a base canônica do M2(ℝ) e γ = {(1, 0, 1), (1, 1, 0), (1, 0, 0)}.',it:[
  {l:'a',p:'1,5',e:'Determine as dimensões do núcleo e da imagem de S.',cs:['dimensoes-pela-matriz','escalonamento-e-posto'],dica:'Posto de [S]^β_γ.',r:'dim Im(S) = 3 e dim N(S) = 1 (N(S) = [⟦0 0; −1 1⟧]).',
   s:[['Posto','As 3 linhas de [S]^β_γ são LI  ⇒  posto 3','Escalone: a 2ª e a 1ª já têm pivôs em colunas diferentes da 3ª.'],['Dimensões','dim Im(S) = 3   ·   dim N(S) = 4 − 3 = 1','Colunas − posto.'],['Bônus','S⟦0 0; −1 1⟧ = 0','']]},
  {l:'b',p:'1,0',e:'Determine T(x, y).',cs:['tl-pela-base','coordenadas'],dica:'(x, y) = x(1, 1) + (x − y)(0, −1).',r:'T(x, y) = ⟦y 2y; x −x+y⟧.',
   s:[['Coordenadas em α','(x, y) = a(1, 1) + b(0, −1)  ⇒  a = x e b = x − y',''],['Linearidade','T(x, y) = x⟦1 2; 1 0⟧ + (x − y)⟦−1 −2; 0 −1⟧ = ⟦y 2y; x −x+y⟧',''],['Confira','T(1, 1) = ⟦1 2; 1 0⟧ ✓','']]},
  {l:'c',p:'1,5',e:'Determine [T]^α_β e [S∘T]^α_γ.',cs:['matriz-de-t','composicao-por-matriz'],dica:'β canônica: as matrizes dadas viram colunas.',r:'[T]^α_β = ⟦1 −1; 2 −2; 1 0; 0 −1⟧ e [S∘T]^α_γ = ⟦1 −1; 2 −2; −2 2⟧.',
   s:[['[T]^α_β','⟦1 −1; 2 −2; 1 0; 0 −1⟧',''],['Produto','[S∘T]^α_γ = [S]^β_γ·[T]^α_β = ⟦1 −1; 2 −2; −2 2⟧','Linha 3, coluna 1: 1 − 2 − 1 − 0 = −2.']]}]},
 {n:3,p:'2,0',e:'Considere T: ℝ² → ℝ², T(x, y) = (x − 4y, 2x − 7y).',it:[
  {l:'a',p:'1,0',e:'Mostre que T é um isomorfismo.',cs:['isomorfismo','determinante'],dica:'det.',r:'det ⟦1 −4; 2 −7⟧ = 1 ≠ 0.',s:[['Matriz','[T] = ⟦1 −4; 2 −7⟧',''],['Determinante','−7 + 8 = 1 ≠ 0  ⇒  isomorfismo','']]},
  iso2({l:'b',p:'1,0',e:'Determine T⁻¹(x, y).',M:'⟦1 −4; 2 −7⟧',det:'1',sis:'a − 4b = x   ·   2a − 7b = y',res:'a = x + 4b  ⇒  2x + 8b − 7b = y  ⇒  b = −2x + y  e  a = −7x + 4y',inv:'T⁻¹(x, y) = (−7x + 4y, −2x + y)',conf:'(−7x + 4y) − 4(−2x + y) = x ✓   2(−7x + 4y) − 7(−2x + y) = y ✓',r:'T⁻¹(x, y) = (−7x + 4y, −2x + y).'})]},
 {n:4,p:'2,0',e:'Considere o operador linear T: ℝ³ → ℝ³, T(x, y, z) = (3x + y, x − z, y + 3z). Determine os autovalores e os autoespaços de T.',it:[
  autoQ({cs:['diagonalizacao'],dica:'Expanda pela 1ª linha e ponha (t − 3) em evidência.',r:'p(t) = t(t − 3)². V₀ = [(1, −3, 1)], V₃ = [(1, 0, 1)]. (mg(3) = 1 < 2: não diagonaliza.)',
   s:[['tI − [T]_α','⟦t−3 −1 0; −1 t 1; 0 −1 t−3⟧',''],['Pela 1ª linha','p(t) = (t − 3)[t(t − 3) + 1] − (t − 3) = (t − 3)(t² − 3t) = t(t − 3)²',''],
   ['λ = 0','[T]X = 0  ⇒  y = −3x e z = x  ⇒  V₀ = [(1, −3, 1)]',''],['λ = 3 (ma = 2)','3I − [T] = ⟦0 −1 0; −1 3 1; 0 −1 0⟧  ⇒  y = 0 e z = x  ⇒  V₃ = [(1, 0, 1)]','mg(3) = 1.'],
   ['Confira','T(1, −3, 1) = (0, 0, 0) ✓   T(1, 0, 1) = (3, 0, 3) ✓','']]})]}
]});

/* ordem: mais recente primeiro, simulado no fim */
const ORD=['2026.1','2025.2','2025.1','2024.2','2024.1','2023.2','treino'];
const sim=P.filter(p=>p.per==='treino');
const rest=P.filter(p=>p.per!=='treino').sort((a,b)=>ORD.indexOf(a.per)-ORD.indexOf(b.per));
P.length=0;rest.concat(sim).forEach(p=>P.push(p));
})();
