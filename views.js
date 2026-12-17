/* Vistas extras: apostila, quadro, treino e provas */
(function(){
const A=()=>window.APP;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fmt=s=>{let h=esc(s);
 h=h.replace(/⟦([^⟧]+)⟧/g,(m,b)=>{const rows=b.split(';').map(r=>r.trim().split(/\s+/));const n=Math.max(...rows.map(r=>r.length));return `<span class="pm"><span class="pg" style="grid-template-columns:repeat(${n},auto)">${rows.map(r=>r.map(x=>`<span>${x}</span>`).join('')).join('')}</span></span>`});
 h=h.replace(/\]\^([αβγ])_([αβγ])/g,']<span class="ix"><span>$1</span><span>$2</span></span>');
 h=h.replace(/\]_([αβγ])/g,']<sub>$1</sub>');
 h=h.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');return h};
const go=id=>{const e=document.getElementById(id);if(e){e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});e.classList.add('flash');setTimeout(()=>e.classList.remove('flash'),1600)}};
const band=(t,sub,cor,extra)=>`<div class="band" style="--c:${cor}"><div class="in"><div style="flex:1 1 320px"><a class="back" href="#">← mapa</a><h1>${esc(t)}</h1></div>${sub?`<span class="badge">${esc(sub)}</span>`:''}${extra||''}</div></div>`;
const cchips=ids=>ids.filter(i=>A().byId[i]).map(i=>A().chip(A().byId[i])).join('');
let LS={};try{LS=JSON.parse(localStorage.getItem('al-treino')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('al-treino',JSON.stringify(LS))}catch(e){}};

/* ---------- mapas mentais e fluxograma (também usados dentro da apostila) ---------- */
const MM={
 tl:{t:'Transformações lineares',s:'aulas 20 a 24',c:'var(--blue)',b:[
  ['Definição (aula 20)','T(u+v) = T(u)+T(v), T(λu) = λT(u). T(0) = 0 só serve para descartar. Fica definida pelos valores numa base.',['transformacao-linear','linear-ou-nao','tl-pela-base'],'var(--green)'],
  ['Operações (aula 22)','T+S, αT e S∘T são lineares. Operador: Tⁿ e p(T) = a0I + a1T + … S∘T ≠ T∘S em geral.',['soma-e-escalar','composicao','polinomio-de-operador'],'var(--orange)'],
  ['Isomorfismo (aulas 21 e 24)','Bijetora; leva base em base. T iso ⇔ det [T] ≠ 0 (qualquer base). [T⁻¹]^β_α = ([T]^α_β)⁻¹.',['isomorfismo','injetora-sobrejetora','composicao-por-matriz'],'var(--yellow)'],
  ['Núcleo e imagem (aula 21)','N(T) = {v : T(v) = 0}, Im(T) = {T(v)}. dim V = dim N(T) + dim Im(T). Injetora ⇔ N(T) = {0}.',['nucleo','imagem','teorema-nucleo-imagem'],'var(--coral)'],
  ['Matriz [T]^α_β (aula 23)','Coluna j = [T(vj)] na base β. [T(v)]_β = [T]^α_β·[v]_α. dim Im = posto; dim N = colunas − posto.',['matriz-de-t','da-matriz-para-a-tl','coordenadas-de-tv','dimensoes-pela-matriz'],'var(--blue)'],
  ['Semelhança (aula 24)','B = P·A·P⁻¹. [T]_β = [I]^α_β·[T]_α·[I]^β_α. Mesmos det, traço, posto e p(t).',['semelhanca','mudanca-de-base'],'var(--purple)']]},
 auto:{t:'Autovalores e diagonalização',s:'aulas 25 a 27',c:'var(--purple)',b:[
  ['Autovalor e autovetor (25)','T(v) = λv com v ≠ 0. λ pode ser 0; v nunca é 0. T não tira v da sua reta.',['autovalor-autovetor'],'var(--green)'],
  ['Achar autovetores (25)','Resolva (λI − [T]_α)X = 0; v = x1v1 + … + xnvn, sem o vetor 0. Grau 3: divisores + Briot-Ruffini.',['sistema-homogeneo','briot-ruffini'],'var(--orange)'],
  ['Diagonalização (26)','Base de autovetores ⇔ Σ mg = n. n autovalores distintos ⇒ sim. [T]_β = diag(autovalores).',['diagonalizacao'],'var(--yellow)'],
  ['Polinômio característico (25)','p(t) = det(tI − [T]_α). Não depende da base. Autovalores = raízes de p(t).',['polinomio-caracteristico'],'var(--coral)'],
  ['Autoespaço (26)','Vλ = N(λI − [T]), inclui o 0. ma = expoente de (t − λ) em p; mg = dim Vλ ≤ ma.',['autoespaco'],'var(--blue)'],
  ['Polinômio minimal (27)','Cayley–Hamilton: p([T]) = 0. Mônico de menor grau que anula. Diagonaliza ⇔ sem raiz repetida.',['polinomio-minimal','cayley-hamilton'],'var(--purple)']]}};
const mindmap=k=>{const m=MM[k],cls=['l1','l2','l3','r1','r2','r3'];return `<div class="cmap mm"><svg aria-hidden="true"></svg><div class="cn" style="--c:${m.c}"><b>${esc(m.t)}</b><small>${esc(m.s)}</small></div>${m.b.map((b,i)=>`<div class="br ${cls[i]}" style="--b:${b[3]}"><span class="tab">${fmt(b[0])}</span>${fmt(b[1])}<span class="mini">${b[2].map(r=>`<a href="#${r}">${esc(A().byId[r].t)}</a>`).join('')}</span></div>`).join('')}</div>`};
const mmAll=()=>`<div class="mmall">${A().SECS.map(s=>`<div class="mms" style="--c:${s.c}"><b>${esc(s.t)}</b><span class="mini">${A().C.filter(c=>c.sec===s.id).map(c=>`<a href="#${c.id}">${esc(c.t)}</a>`).join('')}</span></div>`).join('')}<a class="mmgo" href="#">Abrir o mapa mental interativo →</a></div>`;
const fluxo=()=>`<div class="flow">
 <div class="fr"><div class="fn">Calcule p(t) = det(tI − [T]<sub>α</sub>) e fatore</div></div><div class="fa">↓</div>
 <div class="fr"><div class="fn dm">p(t) tem n raízes reais (contando repetições)?</div><div class="fbr no"><span>não</span>Não diagonaliza em ℝ</div></div><div class="fa">↓ <span>sim</span></div>
 <div class="fr"><div class="fn dm">As n raízes são distintas?</div><div class="fbr yes"><span>sim</span>Diagonaliza! (n autovalores distintos)</div></div><div class="fa">↓ <span>não</span></div>
 <div class="fr"><div class="fn">Para cada λ repetido: mg(λ) = n − posto(λI − [T]<sub>α</sub>)</div></div><div class="fa">↓</div>
 <div class="fr"><div class="fn dm">mg = ma em todos os autovalores?</div><div class="fbr no"><span>não</span>Não diagonaliza</div></div><div class="fa">↓ <span>sim</span></div>
 <div class="fr"><div class="fn ok"><b>Diagonaliza:</b> [T]<sub>β</sub> = diag(λ1, …, λn), β = autovetores (na mesma ordem)</div></div>
 <p class="fnote">Atalho da aula 27: se (t − λ1)…(t − λr), com os autovalores distintos sem repetir, anula [T]<sub>α</sub>, diagonaliza; senão, não. Nenhum sistema precisa ser resolvido.</p></div>`;
function drawMaps(root){root.querySelectorAll('.cmap.mm').forEach(box=>{const f=()=>{const svg=box.querySelector('svg');if(!svg||getComputedStyle(svg).display==='none')return;const B=box.getBoundingClientRect(),cn=box.querySelector('.cn').getBoundingClientRect();let h='';box.querySelectorAll('.br').forEach(b=>{const r=b.getBoundingClientRect(),left=r.left>cn.right-1;const x1=(left?cn.right:cn.left)-B.left,y1=cn.top+cn.height/2-B.top,x2=(left?r.left:r.right)-B.left,y2=r.top+r.height/2-B.top,mx=(x1+x2)/2;h+=`<path d="M${x1} ${y1} C${mx} ${y1},${mx} ${y2},${x2} ${y2}" fill="none" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="6" fill="${b.style.getPropertyValue('--b')}" stroke="var(--line)" stroke-width="2.5"/>`});svg.innerHTML=h};const ro=new ResizeObserver(f);ro.observe(box);RO.push(ro)})}
let RO=[];

/* ---------- KaTeX (opcional) ---------- */
let KT=0;function katex(cb){if(window.katex)return cb();if(KT)return;KT=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css';document.head.appendChild(l);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js';s.onload=cb;document.head.appendChild(s)}
const SUBM={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','a':'ₐ','e':'ₑ','i':'ᵢ','j':'ⱼ','k':'ₖ','m':'ₘ','n':'ₙ','r':'ᵣ','t':'ₜ','x':'ₓ','×':'ₓ','β':'ᵦ','γ':'ᵧ',' ':''};
const subU=x=>[...x].every(c=>c in SUBM)?[...x].map(c=>SUBM[c]).join(''):'_'+x;
const texPlain=t=>t.replace(/_\{([^{}]*)\}/g,(m,b)=>/^\s*(\\(alpha|beta|gamma|text\{can\})|\\alpha')/.test(b)?m:subU(b.replace(/\\times/g,'×').replace(/\s+/g,''))).replace(/\\times/g,'×').replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g,(m,b)=>'⟦'+b.trim().split('\\\\').map(r=>r.split('&').map(x=>x.trim().replace(/\s+/g,'')).join(' ')).join('; ')+'⟧').replace(/\\(qquad|quad|,|;|!)/g,'  ').replace(/\\text\{([^}]*)\}/g,'$1').replace(/\\operatorname\{([^}]*)\}/g,'$1').replace(/\\(Big|big)[|]/g,'|').replace(/\\(Big|big)/g,'').replace(/\\dim/g,'dim').replace(/\\det/g,'det').replace(/\\circ/g,'∘').replace(/\\cdots/g,'⋯').replace(/\\lambda/g,'λ').replace(/\\alpha/g,'α').replace(/\\beta/g,'β').replace(/\\gamma/g,'γ').replace(/\\neq/g,'≠').replace(/\\iff|\\Longleftrightarrow/g,'⇔').replace(/\\Longrightarrow/g,'⇒').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,'($1)/($2)').replace(/\^\{-1\}/g,'⁻¹').replace(/\^\{k\}|\^k/g,'ᵏ').replace(/\^2/g,'²').replace(/_\{([^}]*)\}/g,'_$1').replace(/\^\{([^}]*)\}/g,'^$1').replace(/[{}]/g,'').replace(/\\/g,'');
function renderTex(root){const list=root.querySelectorAll('.tex');list.forEach(d=>{d.innerHTML=fmt(texPlain(APOST.tex[+d.dataset.i]))});katex(()=>{list.forEach(d=>{try{window.katex.render(APOST.tex[+d.dataset.i],d,{displayMode:true,throwOnError:false})}catch(e){}})})}

/* ---------- APOSTILA ---------- */
function apostila(el){el.innerHTML=band('Apostila completa','3º estágio · aulas 20 a 27','var(--green)')+
 `<p class="lead">Todo o texto de estudo, aula por aula, com os exemplos do professor, receitas de prova e exercícios com gabarito. As linhas <b>🎨 Veja visualmente</b> abrem a explicação interativa de cada conceito.</p>
 <nav class="jump" aria-label="Seções da apostila">${APOST.toc.map((t,i)=>`<button type="button" data-go="ap-${i}">${esc(t.replace(/ — .*/,''))}</button>`).join('')}</nav>
 <article class="ap">${APOST.html}</article>`;
 const ap=el.querySelector('.ap');
 ap.querySelectorAll('.emb').forEach(d=>{const k=d.dataset.emb;d.className='box emb';d.innerHTML=k==='fluxo'?'<h2>Roteiro de diagonalização</h2>'+fluxo():k==='mm-tl'?'<h2>Mapa mental · aulas 20 a 24</h2>'+mindmap('tl'):'<h2>Mapa mental do 3º estágio</h2>'+mmAll()});
 ap.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
 renderTex(ap);drawMaps(el)}

/* ---------- QUADRO ---------- */
const AULAS=[
 [20,'Transformações lineares','T(u+v) = T(u)+T(v), T(λu) = λT(u)','48 min',2,['T(u) = 2u é linear. Toda TL ℝ → ℝ é T(u) = αu, com α = T(1)','T(u) = u² NÃO é linear: (u+v)² ≠ u² + v²','T(x, y) = (2x, 0, x + y) é linear (prova completa)','T(x, y, z) = (x + 1, y + z): T(0) = (1, 0) ≠ 0 ⇒ não é linear','T_A(v) = A·v: toda matriz dá uma TL. No plano: expansão, reflexões, rotação θ, cisalhamento','T(1, 0) = (2, −1, 0), T(0, 1) = (0, 0, 1) ⇒ T(x, y) = (2x, −x, y)','T(−1, 1) = (3, 2, 1), T(0, 1) = (1, 1, 0) ⇒ T(x, y) = (−2x + y, −x + y, −x)']],
 [21,'Núcleo e imagem','dim V = dim N + dim Im','47 min',3,['T(x, y) = x + y: N = [(1, −1)], Im = ℝ; 1 + 1 = 2','T(x, y, z) = (x, 2y, 0): Im = [(1, 0, 0), (0, 2, 0)], N = [(0, 0, 1)]','5 propriedades: injetora ⇔ N = {0}; teorema N + Im; dims iguais ⇒ inj ⇔ sobre; iso leva base em base; inversa é iso','T(x) = (x, 0): injetora, não sobrejetora ((0, 1) ∉ Im)','MODELO: T = (x − 2y, z, x + y) é iso; T⁻¹ = ((x + 2z)/3, (z − x)/3, y)']],
 [22,'Operações com TLs','soma, composição, p(T)','47 min',4,['T = (x − 2y, z, x + y), T′ = (x, 2y, 0): T + T′ = (2x − 2y, 2y + z, x + y); 5T; −2T′','T(x) = (0, x, 0), S = (x − 2y, z, x + y): S∘T(x) = (−2x, 0, x)','p(t) = 2 + t + t², T = (0, x, y): p(T) = (2x, x + 2y, x + y + 2z)','T = (2x, 4x − y, 2x + 3y − z): T⁻¹ = (x/2, 2x − y, 7x − 3y − z); T² = (4x, 4x + y, 14x − 6y + z)']],
 [23,'TLs e matrizes','coluna j = [T(vj)] na base β','53 min',5,['Matriz → TL em P2: T_A(x + yt + zt²) = (x − 4y + 8z, 3x − 2y + 3z)','TL → matriz: α = {(1,1,1), (1,1,0), (1,0,0)}, β = {(1,3), (1,4)} ⇒ ⟦3 11 5; −1 −8 −3⟧','Trocou a base, trocou a matriz: não mude a base nem a ordem','[I]^α_β é a matriz de mudança de base','Lendo as colunas: T(x, y) = (x, −10x + 9y, −4x + 3y)','Sem a fórmula: T(2, −3) = (11, −13, 2); posto 2 ⇒ dim Im 2, dim ker 0']],
 [24,'Composição e isomorfismo','[S∘T] = [S][T]; B = P·A·P⁻¹','42 min',6,['[S∘T] = [S][T] ⇒ (S∘T)(x, y) = (2x − 2y, 0); det 0 ⇒ não é iso','[T] = ⟦3 4; 2 3⟧: det 1 ⇒ iso; T⁻¹ = (3x − 4y, −2x + 3y)','Semelhantes: B = P·A·P⁻¹ com P = ⟦1 2; 3 4⟧','[T]_β = [I]^α_β·[T]_α·[I]^β_α (3×3) ⇒ ⟦−1 0 0; 0 2 2; 0 0 0⟧','T = (x − 2y, z, x + y), β = {(1,1,1), (1,1,0), (1,0,0)}: P = [I]^α_β e [T]_β = P[T]_αP⁻¹']],
 [25,'Autovalores','p(t) = det(tI − [T]_α)','1h16',7,['T = (−x + y, x − y): (−3, 3) tem λ = −2; (1, 1) tem λ = 0; (1, 2) não; (0, 0) nunca','Candidatos −2, 0, ½, 6 em p = t³ − 12t² + 36t ⇒ autovalores 0 e 6','MODELO: T = (−3x + 4y, −x + 2y): p = (t + 2)(t − 1); autovetores (4y, y) e (y, y)','Em P1: T(x + yt) = y + xt: λ = ±1; −y + yt e y + yt','Grau 3: p = t(t − 6)²; λ = 0: z(½, −3/2, 1); λ = 6: y(−1, 1, 0) + z(2, 0, 1)']],
 [26,'Diagonalização','Vλ, ma, mg; Σ mg = n','56 min',8,['Modelo da 25: V₋₂ = [(4, 1)], V₁ = [(1, 1)]; ma = mg = 1','p = t(t − 6)²: mg(6) = 2 = ma ⇒ diagonaliza; [T]_β = diag(0, 6, 6)','T = (4x + 2y, −x + y, y + 2z): p = (t − 2)²(t − 3) (Briot-Ruffini); mg(2) = 1 < 2 ⇒ NÃO diagonaliza']],
 [27,'Polinômio minimal','sem raiz repetida ⇔ diagonaliza','51 min',9,['t² − 9 anula A = ⟦−1 2; 4 1⟧: A² = 9I','T = (2x + z, 3y + z, 3z): (t − 2)(t − 3) não anula ⇒ m = p ⇒ NÃO diagonaliza','ℝ⁴: p = (t − 3)²(t + 1)²; (A − 3I)(A + I) = 0 ⇒ m = t² − 2t − 3 ⇒ diagonaliza','ℝ⁵: p = (t − 4)⁵; m = (t − 4)³ ⇒ NÃO diagonaliza']]];
function quadro(el){const rot=['-1.4deg','1deg','-.6deg','1.4deg','-1deg','.7deg'];
 el.innerHTML=band('Quadro do 3º estágio','as 8 aulas lado a lado','var(--blue)')+
 `<p class="lead">As 8 aulas em ordem: <b style="color:var(--blue)">azul</b> = transformações lineares (20–24), <b style="color:var(--purple)">roxo</b> = autovalores e diagonalização (25–27). Nos post-its, todos os exemplos que o professor resolveu nos vídeos.</p>
 <nav class="jump"><button type="button" data-go="q-aulas">Aulas</button><button type="button" data-go="q-mapas">Mapas mentais</button><button type="button" data-go="q-fluxo">Roteiro de diagonalização</button><a class="jl" href="#treino">Treino interativo →</a></nav>
 <section class="box" id="q-aulas"><h2>As aulas e os exemplos do professor</h2><div class="lanes">${AULAS.map(a=>{const cor=a[0]<25?'var(--blue)':'var(--purple)';return `<div class="lane" style="--c:${cor}"><button type="button" class="lh" data-ap="ap-${a[4]}"><b>Aula ${a[0]}</b><span>${esc(a[1])}</span><small>${fmt(a[2])}</small><i>${esc(a[3])} · abrir na apostila</i></button>${a[5].map((t,i)=>`<div class="pit" style="--rt:${rot[i%6]}">${fmt(t)}</div>`).join('')}</div>`}).join('')}</div></section>
 <section class="box" id="q-mapas"><h2>Mapas mentais</h2>${mindmap('tl')}<div style="height:30px"></div>${mindmap('auto')}</section>
 <section class="box" id="q-fluxo"><h2>Roteiro: diagonaliza ou não?</h2>${fluxo()}</section>`;
 el.querySelectorAll('.lh').forEach(b=>b.onclick=()=>{window.__goto=b.dataset.ap;location.hash='apostila'});
 drawMaps(el)}

/* ---------- TREINO ---------- */
function treino(el){el.innerHTML=band('Treino interativo','calculadora · flashcards · quiz · passo a passo','var(--orange)')+
 `<nav class="jump"><button type="button" data-go="t-calc">Calculadora</button><button type="button" data-go="t-viz">Visualizador 2D</button><button type="button" data-go="t-fc">Flashcards</button><button type="button" data-go="t-quiz">Quiz</button><button type="button" data-go="t-pp">Passo a passo</button><button type="button" data-go="t-game">Linear ou não?</button></nav>
 <section class="box" id="t-calc"><h2>Calculadora de autovalores e diagonalização</h2><p class="hint">Digite a matriz (ou toque num exemplo do professor ou de prova) e veja p(t), autovalores, ma, mg, autoespaços, se diagonaliza e o minimal.</p><div id="tc"></div></section>
 <section class="box" id="t-viz"><h2>Visualizador 2D: o que a matriz faz com o plano</h2><div id="tv"></div></section>
 <div class="two"><section class="box" id="t-fc"><h2>Flashcards</h2><div id="tf"></div></section><section class="box quiz" id="t-quiz"><h2>Quiz no estilo do professor</h2><div id="tq"></div></section></div>
 <section class="box" id="t-pp"><h2>Passo a passo dos exemplos-modelo</h2><div id="tp"></div></section>
 <section class="box" id="t-game"><h2>Linear ou não?</h2><div id="tg"></div></section>`;
 try{VIZ.calc(el.querySelector('#tc'),{ex:'Prova manhã Q4'})}catch(e){}
 try{VIZ.tl(el.querySelector('#tv'),{t:'tl',m:'diag'})}catch(e){}
 try{VIZ.game(el.querySelector('#tg'))}catch(e){}
 // flashcards
 const tf=el.querySelector('#tf');let known=LS.known||[],order=FLASH.map((_,i)=>i),pos=0,open=false;
 const pend=()=>order.filter(i=>!known.includes(i));
 const fdraw=()=>{const p=pend();if(!p.length){tf.innerHTML=`<div class="fc done"><b>Você marcou os ${FLASH.length} cartões como sabidos!</b></div><div class="row"><button type="button" class="btn ghost" id="frs">Zerar e treinar de novo</button></div>`;tf.querySelector('#frs').onclick=()=>{known=[];LS.known=known;save();fdraw()};return}
  const i=p[pos%p.length];tf.innerHTML=`<p class="muted">Sei ${known.length} de ${FLASH.length} · toque no cartão para virar</p><button type="button" class="fc${open?' open':''}" id="fcard"><span class="fq">${fmt(FLASH[i][0])}</span>${open?`<span class="fa2">${fmt(FLASH[i][1])}</span>`:'<span class="ft">ver resposta</span>'}</button><div class="row"><button type="button" class="btn ghost" id="fno">Ainda não sei</button><button type="button" class="btn" id="fyes">Já sei ✓</button><button type="button" class="btn alt" id="fsh">Embaralhar</button></div>`;
  tf.querySelector('#fcard').onclick=()=>{open=!open;fdraw()};tf.querySelector('#fno').onclick=()=>{pos++;open=false;fdraw()};tf.querySelector('#fyes').onclick=()=>{known.push(i);LS.known=known;save();open=false;fdraw()};
  tf.querySelector('#fsh').onclick=()=>{for(let a=order.length-1;a>0;a--){const b=Math.floor(Math.random()*(a+1));[order[a],order[b]]=[order[b],order[a]]}pos=0;open=false;fdraw()}};fdraw();
 // quiz
 const tq=el.querySelector('#tq');let qi=0,sc=0,done=false;
 const qdraw=()=>{const best=LS.best||0;if(qi>=QUIZ.length){if(sc>best){LS.best=sc;save()}tq.innerHTML=`<p class="qq">Fim! Você acertou ${sc} de ${QUIZ.length}.</p><p class="muted">Recorde: ${Math.max(sc,best)}/${QUIZ.length}</p><button type="button" class="btn" id="qr">Recomeçar</button>`;tq.querySelector('#qr').onclick=()=>{qi=0;sc=0;qdraw()};return}
  const q=QUIZ[qi];done=false;tq.innerHTML=`<div class="qbar"><i style="width:${qi/QUIZ.length*100}%"></i></div><p class="muted">Questão ${qi+1} de ${QUIZ.length} · acertos ${sc} · recorde ${best}</p><p class="qq">${fmt(q[0])}</p><div class="opts">${q[1].map((o,k)=>`<button type="button" class="op" data-k="${k}">${fmt(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button type="button" class="btn" id="qn" disabled>Próxima ▶</button>`;
  tq.querySelectorAll('.op').forEach(b=>b.onclick=()=>{if(done)return;done=true;const k=+b.dataset.k;tq.querySelectorAll('.op').forEach(o=>{o.disabled=true;if(+o.dataset.k===q[2])o.classList.add('right')});if(k===q[2])sc++;else b.classList.add('wrong');tq.querySelector('.fb').innerHTML=(k===q[2]?'<b>Isso!</b> ':'<b>Quase.</b> ')+fmt(q[3]);tq.querySelector('#qn').disabled=false});
  tq.querySelector('#qn').onclick=()=>{qi++;qdraw()}};qdraw();
 // passo a passo
 const tp=el.querySelector('#tp'),names=Object.keys(STEPS);let cur=names[0],k=1;
 const pdraw=()=>{const L=STEPS[cur];tp.innerHTML=`<div class="row"><label class="sel">Exemplo <select id="psel">${names.map(n=>`<option${n===cur?' selected':''}>${esc(n)}</option>`).join('')}</select></label></div><div class="exs">${L.slice(0,k).map((t,i)=>`<div class="st${i?'':' q'}">${fmt(t)}</div>`).join('')}</div><div class="row"><button type="button" class="btn ghost" id="pb"${k<=1?' disabled':''}>◀</button><button type="button" class="btn" id="pn"${k>=L.length?' disabled':''}>Mostrar próximo passo ▶</button><span class="muted">${k-1} de ${L.length-1} passos</span></div>`;
  tp.querySelector('#psel').onchange=e=>{cur=e.target.value;k=1;pdraw()};tp.querySelector('#pn').onclick=()=>{k++;pdraw()};tp.querySelector('#pb').onclick=()=>{k--;pdraw()}};pdraw()}


/* ---------- LISTAS ---------- */
const GR={'Idêntica':3,'Mesma T':3,'Mesmo tipo':2,'Parecida':1},GW={3:3,2:2,1:1};
const LISTS=()=>PROVAS.filter(p=>p.per==='lista');
const bestRank=()=>{const rows=[];LISTS().forEach(p=>p.qs.forEach(q=>{const pairs=[];q.it.forEach(it=>(it.rv||[]).forEach(([rid,g])=>{const f=findItem(rid);if(f)pairs.push({it,rid,g,f})}));if(!pairs.length)return;
  const best={};pairs.forEach(o=>{best[o.it.l||'_']=Math.max(best[o.it.l||'_']||0,GR[o.g])});const sc=Object.values(best).reduce((a,b)=>a+b,0)+(pairs.some(o=>GR[o.g]===3)?2:0);rows.push({p,q,pairs,sc})}));
 return rows.sort((a,b)=>b.sc-a.sc||Math.max(...b.pairs.map(o=>GR[o.g]))-Math.max(...a.pairs.map(o=>GR[o.g])))};
const rvLabel=f=>`${f[1].n}${f[2].l?'('+f[2].l+')':''}`;
function listasIdx(el){const L=LISTS(),R=bestRank(),mx=R[0]?R[0].sc:1,nq=L.reduce((s,p)=>s+p.qs.length,0),ni=L.reduce((s,p)=>s+p.qs.reduce((t,q)=>t+q.it.length,0),0);
 const rev=PROVAS.find(p=>p.id==='revisao');
 const row=(r,i)=>{const cs=[...new Set(r.q.it.flatMap(it=>it.cs))].slice(0,4);return `<li class="rk${i<3?' top':''}" style="--c:${r.p.cor}"><span class="rn">${i+1}º</span><div class="rb"><div class="rh"><a href="#${r.p.id}" class="pli0" data-p="${r.p.id}" data-i="${itemId(r.p,r.q,r.q.it[0])}"><b>${esc(r.p.t)} · Questão ${r.q.n}</b><small>${esc(r.p.sub)}</small></a><span class="rs"><i style="width:${Math.round(100*r.sc/mx)}%"></i></span><b class="rp">${r.pairs.some(o=>GR[o.g]===3)?'★':''}</b></div>
  <div class="rpairs">${r.pairs.map(o=>`<button type="button" class="pli rvchip g${GR[o.g]}" data-p="${r.p.id}" data-i="${itemId(r.p,r.q,o.it)}"><b>Questão ${r.q.n}${o.it.l?' '+o.it.l+')':''}</b><span>≈ revisão ${rvLabel(o.f)} · ${esc(o.g)}</span></button>`).join('')}</div>
  <div class="rcs">${cs.map(k=>`<a href="#${k}">${esc(A().byId[k].t)}</a>`).join('')}</div></div></li>`};
 const byRev=rev?rev.qs.flatMap(q=>q.it.map(it=>[q,it])).map(([q,it])=>{const rid=itemId(rev,q,it),M=[];L.forEach(p=>p.qs.forEach(q2=>q2.it.forEach(it2=>(it2.rv||[]).forEach(([r2,g])=>{if(r2===rid)M.push([p,q2,it2,g])}))));M.sort((a,b)=>GR[b[3]]-GR[a[3]]);return[q,it,rid,M]}):[];
 el.innerHTML=band('Listas de exercícios',`${L.length} listas · ${nq} questões · ${ni} itens resolvidos`,'var(--blue)')+
 `<p class="lead">As listas 5, 6 e 7 completas, com a folha original em PDF e cada item resolvido passo a passo: primeiro do jeito do professor (★) e, nas abas ao lado, outras formas de resolver. Todas as respostas batem com o gabarito oficial.</p>
 <div class="pcards">${L.map(p=>`<a class="pcard" href="#${p.id}" style="--c:${p.cor}"><span class="pt">${esc(p.t)}</span><span class="ps">${esc(p.sub)}</span><span class="pn">${p.qs.length} questões · ${p.qs.reduce((s,q)=>s+q.it.length,0)} itens resolvidos</span><span class="pgo">Abrir →</span></a>`).join('')}</div>
 <section class="box rank" id="melhores"><h2>As melhores da lista para a revisão</h2><p class="hint">As questões das listas mais parecidas com a aula de revisão, em ordem. <b>Idêntica</b> = mesma transformação e mesma pergunta; <b>Mesma T</b> = mesma transformação com outra pergunta; <b>Mesmo tipo</b> = mesma técnica com outros números; <b>Parecida</b> = conteúdo próximo. ★ = tem item idêntico ou com a mesma T. Toque num item para abrir a resolução.</p>
 <ol class="rkl">${R.slice(0,10).map(row).join('')}</ol>${R.length>10?`<details class="rkmore"><summary>Ver todas (${R.length} questões)</summary><ol class="rkl" start="11">${R.slice(10).map((r,i)=>row(r,i+10)).join('')}</ol></details>`:''}</section>
 <section class="box" id="por-questao"><h2>Por questão da revisão</h2><p class="hint">Para treinar cada item da revisão, faça estas questões das listas (da mais parecida para a menos).</p>
 <div class="bytab">${byRev.map(([q,it,rid,M])=>`<div class="byr"><button type="button" class="pli" data-p="revisao" data-i="${rid}" style="--c:var(--green)"><b>Revisão ${q.n}${it.l?'('+it.l+')':''}</b><span>${esc((it.e||q.e).replace(/⟦[^⟧]*⟧/g,'[matriz]').slice(0,70))}…</span></button><div class="pl2">${M.length?M.map(([p,q2,it2,g])=>`<button type="button" class="pli rvchip g${GR[g]}" data-p="${p.id}" data-i="${itemId(p,q2,it2)}"><b>${esc(p.t)} · ${q2.n}${it2.l?' '+it2.l+')':''}</b><span>${esc(g)}</span></button>`).join(''):'<span class="muted">Nenhuma questão das listas cobre este item.</span>'}</div></div>`).join('')}</div></section>`;VIEWS.bindProvaLinks(el)}
const listBox=()=>{const R=bestRank().slice(0,6);if(!R.length)return'';return `<section class="box" id="daslistas"><h2>As melhores da lista</h2><p class="hint">As questões das listas 5, 6 e 7 mais parecidas com esta revisão. A lista completa, separada por item da revisão, está na aba Listas.</p><div class="pl2">${R.map(r=>{const top=r.pairs.slice().sort((a,b)=>GR[b.g]-GR[a.g])[0];return `<button type="button" class="pli rvchip g${GR[top.g]}" data-p="${r.p.id}" data-i="${itemId(r.p,r.q,top.it)}"><b>${esc(r.p.t)} · Questão ${r.q.n}</b><span>≈ revisão ${rvLabel(top.f)} · ${esc(top.g)}</span></button>`}).join('')}</div><p class="row"><button type="button" class="btn" id="golistas">Ver todas as melhores da lista ▶</button></p></section>`};

/* ---------- SLIDES ---------- */
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const sblock=b=>{if(b.startsWith('= '))return `<div class="seq">${fmt(b.slice(2))}</div>`;if(b.startsWith('- '))return `<li>${fmt(b.slice(2))}</li>`;if(b.startsWith('! '))return `<div class="sbox">${fmt(b.slice(2))}</div>`;if(b.startsWith('> '))return `<p class="snote">${fmt(b.slice(2))}</p>`;return `<p>${fmt(b)}</p>`};
const sbody=bs=>{let h='',ul=false;bs.forEach(b=>{const li=b.startsWith('- ');if(li&&!ul){h+='<ul>';ul=true}if(!li&&ul){h+='</ul>';ul=false}h+=sblock(b)});return h+(ul?'</ul>':'')};
function slides(el){const S=window.SLIDES||[];const cur=+(sessionStorage.getItem('al-slide')||(S[0]&&S[0].aula)||20);
 const tot=S.reduce((a,x)=>a+x.s.length,0);
 el.innerHTML=band('Slides do professor',`${S.length} aulas · ${tot} slides transcritos`,'var(--purple)')+
 `<p class="lead">Os slides das videoaulas do professor (aulas 20 a 27), transcritos e organizados no mesmo formato: definições, propriedades e todos os exemplos, com as contas conferidas. Cada slide tem um link para o trecho do vídeo em que ele aparece.</p>
 <div class="stabs" role="tablist">${S.map(x=>`<button type="button" data-a="${x.aula}"${x.aula===cur?' class="on"':''}><b>Aula ${x.aula}</b><span>${esc(x.t)}</span></button>`).join('')}</div><div id="sdeck"></div>`;
 const deck=el.querySelector('#sdeck');
 const draw=a=>{const x=S.find(y=>y.aula===a)||S[0];if(!x){deck.innerHTML='<p class="lead">Os slides estão sendo transcritos e aparecem aqui em breve.</p>';return}sessionStorage.setItem('al-slide',x.aula);
  el.querySelectorAll('.stabs button').forEach(b=>b.classList.toggle('on',+b.dataset.a===x.aula));
  deck.innerHTML=`<div class="shead"><h2>Aula ${x.aula} · ${esc(x.t)}</h2><a class="btn" href="https://www.youtube.com/watch?v=${x.vid}&list=${PROFPL}" target="_blank" rel="noopener">Assistir a aula ↗</a>${x.cs?`<div class="rcs">${x.cs.map(k=>A().byId[k]?`<a href="#${k}">${esc(A().byId[k].t)}</a>`:'').join('')}</div>`:''}</div>
  <div class="slist">${x.s.map((sl,i)=>`<article class="slide k-${sl.k||'p'}" id="sl-${x.aula}-${i+1}"><header><span>${esc(sl.h)}</span><small>${i+1}/${x.s.length}</small></header><div class="sbody">${sbody(sl.b)}</div><footer><span>Aula ${x.aula}</span><span>Álgebra Linear I</span>${sl.tm!=null?`<a href="https://www.youtube.com/watch?v=${x.vid}&t=${Math.floor(sl.tm)}s" target="_blank" rel="noopener">▶ ${mmss(sl.tm)} no vídeo</a>`:''}</footer></article>`).join('')}</div>`};
 el.querySelectorAll('.stabs button').forEach(b=>b.onclick=()=>draw(+b.dataset.a));draw(cur)}

/* ---------- MAPA MENTAL DA REVISÃO ---------- */
function roteiro(el){const R=window.ROTEIRO;if(!R){el.innerHTML='';return}const rev=PROVAS.find(p=>p.id==='revisao');const n=R.ramos.length;
 const pos=R.ramos.map((r,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return[50+37*Math.cos(a),50+38*Math.sin(a)]});
 const listFor=r=>{const M=[];LISTS().forEach(p=>p.qs.forEach(q=>q.it.forEach(it=>(it.rv||[]).forEach(([rid,g])=>{if(r.rev.includes(rid))M.push([p,q,it,g])}))));const seen=new Set();return M.sort((a,b)=>GR[b[3]]-GR[a[3]]).filter(([p,q,it])=>{const k=itemId(p,q,it);if(seen.has(k))return false;seen.add(k);return true}).slice(0,8)};
 const aulaLink=a=>window.PROF&&PROF[a]?`<a class="vchip prof" href="https://www.youtube.com/watch?v=${PROF[a][0]}&list=${PROFPL}" target="_blank" rel="noopener">▶ Aula ${a} · ${esc(PROF[a][1].replace(/^.*Aula \d+:\s*/,''))}</a>`:'';
 el.innerHTML=band('Mapa mental da revisão','7 tipos de questão · o que fazer em cada um','var(--green)','<a class="back alt" href="#revisao">aula de revisão</a>')+
 `<p class="lead">Um roteiro para resolver cada questão da revisão: como saber se T é injetora, sobrejetora ou isomorfismo, como achar as bases do núcleo e da imagem, a inversa, a matriz numa base β e γ, a composição e a base de autovetores. Toque num ramo para ver o passo a passo com o exemplo da revisão.</p>
 <div class="rmap" id="rmap"><svg class="rmlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pos.map(([x,y],i)=>`<line x1="50" y1="50" x2="${x}" y2="${y}" style="stroke:${R.ramos[i].cor}"/>`).join('')}</svg>
 <div class="rmc"><b>${esc(R.centro)}</b><span>${esc(R.sub)}</span></div>
 ${R.ramos.map((r,i)=>`<button type="button" class="rmn" data-g="${r.id}" style="--c:${r.cor};left:${pos[i][0]}%;top:${pos[i][1]}%"><b>${fmt(r.curto)}</b><span>${fmt(r.chave)}</span></button>`).join('')}</div>
 <section class="box" id="rm-rec"><h2>Como reconhecer a questão</h2><div class="rmrec">${R.reconhecer.map(([f,id])=>{const r=R.ramos.find(x=>x.id===id);return `<button type="button" class="rmr" data-g="${id}" style="--c:${r.cor}"><span>${fmt(f)}</span><b>→ ${fmt(r.curto)}</b></button>`}).join('')}</div></section>
 ${R.ramos.map((r,i)=>{const L=listFor(r);return `<section class="box rmcard" id="rm-${r.id}" style="--c:${r.cor}"><div class="rmh"><span class="rmi">${i+1}</span><h2>${fmt(r.t)}</h2></div>
  <p class="rmq"><b>Quando cai:</b> ${fmt(r.quando)}</p>
  <div class="rmgrid"><div><h3>Passo a passo</h3><ol class="rmsteps">${r.passos.map(x=>`<li>${fmt(x)}</li>`).join('')}</ol></div>
  <div><h3>Atalhos e pegadinhas</h3><ul class="rmtips">${r.atalhos.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div></div>
  <div class="rmex"><h3>Na revisão · ${esc(r.ex.t)}</h3><div class="sbody">${sbody(r.ex.b)}</div></div>
  <div class="rmlinks"><div><span class="ixl">Resolução completa:</span><div class="pl2">${r.rev.map(rid=>{const f=findItem(rid);return f?`<button type="button" class="pli" data-p="revisao" data-i="${rid}" style="--c:var(--green)"><b>Revisão ${rvLabel(f)}</b><span>passo a passo e outros métodos</span></button>`:''}).join('')}</div></div>
  ${L.length?`<div><span class="ixl">Treinar nas listas:</span><div class="pl2">${L.map(([p,q,it,g])=>`<button type="button" class="pli rvchip g${GR[g]}" data-p="${p.id}" data-i="${itemId(p,q,it)}"><b>${esc(p.t)} · ${q.n}${it.l?' '+it.l+')':''}</b><span>${esc(g)}</span></button>`).join('')}</div></div>`:''}
  <div><span class="ixl">No mapa:</span><div class="rcs">${r.cs.map(k=>A().byId[k]?`<a href="#${k}">${esc(A().byId[k].t)}</a>`:'').join('')}</div></div>
  <div><span class="ixl">Vídeos do professor:</span><div class="vchips">${r.aulas.map(aulaLink).join('')}</div></div></div>
  <p class="row"><a class="btn alt" href="#roteiro" data-top="1">▲ voltar ao mapa</a></p></section>`}).join('')}`;
 const go=id=>{const t=el.querySelector('#rm-'+id);if(!t)return;t.scrollIntoView({behavior:'smooth',block:'start'});t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')};
 el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>go(b.dataset.g));
 el.querySelectorAll('[data-top]').forEach(a=>a.onclick=e=>{e.preventDefault();el.querySelector('#rmap').scrollIntoView({behavior:'smooth',block:'center'})});
 VIEWS.bindProvaLinks(el)}
/* ---------- PROVAS ---------- */
const offi=()=>PROVAS.filter(p=>p.img&&p.per!=='treino'&&p.per!=='revisão');
function provasIdx(el){const cnt={};offi().forEach(p=>p.qs.forEach(q=>q.it.forEach(it=>it.cs.forEach(c=>cnt[c]=(cnt[c]||0)+1))));
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,14),mx=top[0][1];
 el.innerHTML=band('Provas do 3º estágio',`${offi().length} provas de 2023.2 a 2026.1 · com resolução comentada`,'var(--coral)')+
 `<p class="lead">Todas as provas do 3º estágio que temos, de 2023.2 a 2026.1, com a folha original, as questões destacadas e a resolução passo a passo comentada. No fim, um simulado inédito no mesmo estilo.</p>
 ${[...new Set(PROVAS.filter(p=>p.per!=='lista').map(p=>p.per))].sort((a,b)=>(a==='revisão'?-1:0)-(b==='revisão'?-1:0)).map(per=>`<h2 class="perh">${per==='treino'?'Para treinar':per==='revisão'?'Aula de revisão':'Período '+esc(per)}</h2><div class="pcards">${PROVAS.filter(p=>p.per===per).map(p=>`<a class="pcard" href="#${p.id}" style="--c:${p.cor}"><span class="pt">${esc(p.t)}</span><span class="ps">${esc(p.sub)}</span><span class="pn">${p.qs.length} questões · ${p.qs.reduce((s,q)=>s+q.it.length,0)} itens resolvidos</span><span class="pgo">Abrir →</span></a>`).join('')}</div>`).join('')}
 <section class="box"><h2>Raio-x: o que mais caiu</h2><p class="hint">Quantos itens das ${offi().length} provas usam cada conceito. Toque para estudar o conceito.</p><div class="xr">${top.map(([c,n])=>{const s=A().sec(A().byId[c].sec);return `<a class="xb" href="#${c}"><span class="xl">${esc(A().byId[c].t)}</span><span class="xt"><i style="width:${n/mx*100}%;background:${s.c}"></i></span><b>${n}</b></a>`}).join('')}</div></section>
 <section class="box"><h2>O formato que se repete</h2><ul class="rep">
 <li><b>Questão 1 (2 pontos):</b> V ou F. Quase sempre um item de "é linear?" (o defeito costuma ser um produto como xy, yz, a², y² ou uma constante, como em y + 1) e um de autovalor/autovetor (aplicar T no vetor ou testar p(λ) = 0).</li>
 <li><b>Núcleo e imagem</b> com M2×2: base de um, dimensão do outro pelo teorema do núcleo e da imagem, e "é injetora/sobrejetora?".</li>
 <li><b>Matriz em bases não canônicas:</b> achar T(x, y) a partir de [T]^β_γ, montar [T]^α_β e a composta [S∘T]^α_γ pelo produto.</li>
 <li><b>Isomorfismo 2×2:</b> det ≠ 0 e T⁻¹ pelo atalho do professor (caiu em 2023.2, 2024.1, 2024.2, 2025.1 e 2026.1).</li>
 <li><b>Última questão:</b> polinômio característico, autovalores e autoespaços em ℝ³. Três vezes caiu o tipo p(t) = t³ − c (T(x, y, z) = (8z, x, y), (3y, 9z, x) e (3z, 9x, y)), com um único autovalor real.</li>
 <li><b>Repetições exatas:</b> a questão 2 da manhã de 2024.1 voltou na tarde de 2025.2; a T(x, y, z) = ${fmt("⟦2x−y x+z; 0 −y−z⟧")} da reposição de 2025.2 voltou na manhã de 2026.1; o "λ ⇒ λ² para T∘T" caiu duas vezes em 2025.2; e a transposição T(A) = Aᵗ caiu em 2025.1 (λ = 2, falso) e em 2025.2 (λ = 1, verdadeiro).</ul></section>`}
const itemId=(p,q,it)=>`${p.id}-q${q.n}${it.l||''}`;
const ytP=n=>PROF[n]?`<a class="vchip prof" href="https://www.youtube.com/watch?v=${PROF[n][0]}&list=${PROFPL}&index=${n}" target="_blank" rel="noopener"><i>▶</i><span><b>Professor · aula ${n}</b>${esc(PROF[n][1])}</span></a>`:'';
const ytF=n=>VID[n]?`<a class="vchip profa" href="https://www.youtube.com/watch?v=${VID[n][0]}&list=${PL}&index=${n}" target="_blank" rel="noopener"><i>▶</i><span><b>Professora · vídeo ${n}</b>${esc(VID[n][1])}</span></a>`:'';
const findItem=iid=>{for(const p of PROVAS)for(const q of p.qs)for(const it of q.it)if(itemId(p,q,it)===iid)return[p,q,it];return null};
const plabel=p=>p.per==='treino'||p.per==='lista'?p.t:p.per==='revisão'?'Revisão':p.per+' · '+p.t.replace('Prova 3 · ','');
const stepsHTML=st=>`<div class="meth"><ol class="steps">${st.map((s,i)=>`<li class="stp"${i?' hidden':''}><div class="sh2">${fmt(s[0])}</div><div class="sm">${fmt(s[1])}</div>${s[2]?`<div class="sc">${fmt(s[2])}</div>`:''}</li>`).join('')}</ol><div class="row"><button type="button" class="btn" data-a="next">Próximo passo ▶</button><button type="button" class="btn ghost" data-a="all">Mostrar tudo</button><span class="muted cnt"></span></div></div>`;
const solHTML=it=>{const M=it.m||[['Resolução',it.s]];return `<div class="sol" hidden>${M.length>1?`<div class="mtabs" role="tablist">${M.map((m,i)=>`<button type="button" class="mt${i?'':' on'}" data-a="mt" data-k="${i}">${i===0&&it.m?'★ ':''}${esc(m[0])}</button>`).join('')}</div>`:''}${M.map((m,i)=>`<div class="mwrap"${i?' hidden':''}>${stepsHTML(m[1])}</div>`).join('')}</div>`};
let RM=null;const revmap=()=>{if(RM)return RM;RM={};PROVAS.forEach(p=>p.qs.forEach(q=>q.it.forEach(it=>(it.sim||[]).forEach(s=>{(RM[s]=RM[s]||[]).push(itemId(p,q,it))}))));return RM};
const extrasHTML=(it,iid)=>{const pr=(it.prof||[]).map(ytP).join(''),pv=(it.pv||[]).map(ytF).join(''),sm=(it.sim||[]).concat(revmap()[iid]||[]).filter((v,i,a)=>a.indexOf(v)===i&&v!==iid).map(findItem).filter(Boolean);
 if(!pr&&!pv&&!sm.length)return'';
 return `<details class="iext"><summary>${pr||pv?'Para estudar esta questão':'Questões parecidas'}${sm.length?` · ${sm.length} parecidas`:''}</summary>${pr||pv?`<p class="ixh">Vídeos que explicam o conteúdo</p><div class="vchips">${pr}${pv}</div>`:''}${sm.length?`<p class="ixh">Questões parecidas (provas, revisão, simulados e listas)</p><div class="pl2">${sm.map(([p2,q2,it2])=>`<button type="button" class="pli" data-p="${p2.id}" data-i="${itemId(p2,q2,it2)}" style="--c:${p2.cor}"><b>${esc(plabel(p2))}</b><span>Questão ${q2.n}${it2.l?' '+it2.l+')':''}</span></button>`).join('')}</div>`:''}</details>`};
const simRank=p=>{if(p.per==='lista')return'';const mine=[];p.qs.forEach(q=>q.it.forEach(it=>mine.push([q,it])));if(!mine.some(([q,it])=>it.sim&&it.sim.length))return'';
 const vec=ps=>{const v={};ps.qs.forEach(q=>q.it.forEach(it=>it.cs.forEach(c=>v[c]=(v[c]||0)+1)));return v};
 const cos=(a,b)=>{let d=0,na=0,nb=0;for(const k in a){na+=a[k]*a[k];if(b[k])d+=a[k]*b[k]}for(const k in b)nb+=b[k]*b[k];return na&&nb?d/Math.sqrt(na*nb):0};
 const V=vec(p),tot=mine.length;
 const wt=(q,it)=>it.p?parseFloat(it.p.replace(',','.')):q.n===4?2.5:it.l==='d'?0.5:1,TW=mine.reduce((s,[q,it])=>s+wt(q,it),0);
 const R=offi().map(x=>{const pairs=[];let ws=0;mine.forEach(([q,it])=>{let best=0;(it.sim||[]).forEach((sid,k)=>{const f=findItem(sid);if(f&&f[0]===x){pairs.push([q,it,f[1],f[2]]);best=Math.max(best,[1,.85,.7,.6,.5,.45][k]||.4)}});ws+=best*wt(q,it)});
  const hit=new Set(pairs.map(r=>r[1])).size,c=cos(V,vec(x)),sc=Math.round(100*(0.7*ws/TW+0.3*c));
  const shared=Object.keys(V).filter(k=>vec(x)[k]).sort((a,b)=>V[b]-V[a]).slice(0,5);return{x,pairs,hit,sc,shared}}).sort((a,b)=>b.sc-a.sc||b.hit-a.hit);
 const row=(r,i)=>`<li class="rk${i<3?' top':''}" style="--c:${r.x.cor}"><span class="rn">${i+1}º</span><div class="rb"><div class="rh"><a href="#${r.x.id}"><b>${esc(plabel(r.x))}</b><small>${esc(r.x.sub)}</small></a><span class="rs"><i style="width:${r.sc}%"></i></span><b class="rp">${r.sc}%</b></div>
  ${r.pairs.length?`<div class="rpairs">${r.pairs.map(([q,it,q2,it2])=>`<button type="button" class="pli" data-p="${r.x.id}" data-i="${itemId(r.x,q2,it2)}" style="--c:${r.x.cor}"><b>Questão ${q2.n}${it2.l?' '+it2.l+')':''}</b><span>≈ ${p.per==='revisão'?'revisão':'simulado'} ${q.n}${it.l?'('+it.l+')':''}</span></button>`).join('')}</div>`:'<p class="muted">Nenhuma questão igual; parecida só nos conceitos.</p>'}
  <div class="rcs">${r.shared.map(k=>`<a href="#${k}">${esc(A().byId[k].t)}</a>`).join('')}</div></div></li>`;
 return `<section class="box rank" id="ranking"><h2>Provas mais parecidas com ${p.per==='revisão'?'esta revisão':'este simulado'}</h2><p class="hint">Ranking das ${R.length} provas anteriores. A nota junta as questões correspondentes, pesadas pela pontuação típica de cada item e pelo quanto a questão é parecida (70%), com o quanto os conceitos cobrados coincidem (30%). Toque numa questão para abrir a resolução.</p>
 <ol class="rkl">${R.slice(0,5).map(row).join('')}</ol>${R.length>5?`<details class="rkmore"><summary>Ver o ranking completo (${R.length} provas)</summary><ol class="rkl" start="6">${R.slice(5).map((r,i)=>row(r,i+5)).join('')}</ol></details>`:''}</section>`};
function prova(el,id){const p=PROVAS.find(x=>x.id===id),isL=p.per==='lista',G=PROVAS.filter(x=>(x.per==='lista')===isL),ix=G.indexOf(p),prev=G[ix-1],next=G[ix+1];
 const tabs=(p.img?[{k:'folha',t:'Folha da prova',imgs:[p.img]}]:[]).concat(p.tabs||[]);
 el.innerHTML=band(p.t,p.sub,p.cor,isL?'<a class="back alt" href="#listas">todas as listas</a>':'<a class="back alt" href="#provas">todas as provas</a>')+
 (p.intro?`<p class="lead">${esc(p.intro)}</p>`:'')+
 `<div class="ptabs" role="tablist">${tabs.length?`<button type="button" class="on" data-tab="qs">Questões e resolução</button>${tabs.map(t=>`<button type="button" data-tab="${t.k}">${esc(t.t)}</button>`).join('')}`:''}<button type="button" class="ghost2" id="openall">Abrir todas as resoluções</button></div>
 ${tabs.map(t=>`<section class="folha" id="tab-${t.k}" data-tabsec hidden>${t.pdf?`<p class="row"><a class="btn" href="${t.pdf}" target="_blank" rel="noopener">Abrir o PDF ↗</a></p>`:''}${t.cap?`<p class="muted">${esc(t.cap)}</p>`:''}${t.imgs.map((s,i)=>`<figure class="paper"><img src="${s}" alt="${esc(t.t)} · página ${i+1}" loading="lazy"></figure>`).join('<div style="height:26px"></div>')}${p.img?`<p class="muted"><a href="${p.img}" target="_blank" rel="noopener">Abrir a imagem em tamanho real ↗</a></p>`:''}</section>`).join('')}
 ${!p.img&&p.per==='treino'?'<p class="note2">Simulado criado para treino, no formato das provas: não é prova oficial.</p>':''}
 <div id="tab-qs" data-tabsec>${p.id==='revisao'?'<a class="rmbanner" href="#roteiro"><b>🧠 Mapa mental da revisão</b><span>O que fazer em cada tipo de questão: injetora, sobrejetora, isomorfismo, bases do núcleo e da imagem, T⁻¹, [T]^β_γ, T ∘ T e base de autovetores.</span><i>Abrir →</i></a>':''}${simRank(p)}${p.id==='revisao'?listBox():''}${p.qs.map(q=>`<section class="qcard" style="--c:${p.cor}"><div class="qh"><span class="qn">${q.n}</span>${q.p?`<span class="qp">${q.p} pontos</span>`:''}</div><div class="qe">${fmt(q.e)}</div>${q.nota?`<p class="qnota">${esc(q.nota)}</p>`:''}
  ${q.it.map(it=>{const iid=itemId(p,q,it);return `<div class="item" id="${iid}">${it.e?`<div class="ih">${it.l?`<span class="il">${it.l})</span>`:''}${it.p?`<span class="ipt">${it.p} pt</span>`:''}<div class="ie">${fmt(it.e)}</div></div>`:''}
   ${it.rv?`<div class="rvb">${it.rv.map(([rid,g])=>{const f=findItem(rid);return f?`<button type="button" class="pli rvchip g${GR[g]}" data-p="${f[0].id}" data-i="${rid}"><b>≈ Revisão ${f[1].n}${f[2].l?'('+f[2].l+')':''}</b><span>${esc(g)}</span></button>`:''}).join('')}</div>`:''}
   <div class="ics"><span class="ixl">No mapa:</span>${cchips(it.cs)}</div>
   <div class="row ibtn"><button type="button" class="btn ghost" data-a="dica">Dica</button><button type="button" class="btn alt" data-a="resp">Resposta</button><button type="button" class="btn" data-a="pp">Resolução passo a passo${it.m&&it.m.length>1?` · ${it.m.length} jeitos`:''}</button></div>
   <div class="dica" hidden>${fmt(it.dica)}</div><div class="resp" hidden><b>Resposta:</b> ${fmt(it.r)}</div>${it.obs?`<p class="obs">${fmt(it.obs)}</p>`:''}
   ${solHTML(it)}${extrasHTML(it,iid)}</div>`}).join('')}</section>`).join('')}</div>
 <nav class="nav2">${prev?`<a href="#${prev.id}"><small>◀ anterior</small><b>${esc(prev.t)}</b></a>`:(isL?'<a href="#listas"><small>◀ voltar</small><b>Todas as listas</b></a>':'<a href="#provas"><small>◀ voltar</small><b>Todas as provas</b></a>')}${next?`<a href="#${next.id}" style="text-align:right"><small>próxima ▶</small><b>${esc(next.t)}</b></a>`:''}</nav>`;
 el.querySelectorAll('.ptabs [data-tab]').forEach(b=>b.onclick=()=>{el.querySelectorAll('.ptabs [data-tab]').forEach(x=>x.classList.toggle('on',x===b));el.querySelectorAll('[data-tabsec]').forEach(s=>s.hidden=s.id!=='tab-'+b.dataset.tab)});
 const upd=m=>{const st=[...m.querySelectorAll('.stp')],v=st.filter(x=>!x.hidden).length;m.querySelector('.cnt').textContent=v+' de '+st.length+' passos';m.querySelector('[data-a=next]').disabled=v>=st.length;m.querySelector('[data-a=all]').disabled=v>=st.length};
 el.querySelectorAll('.meth').forEach(upd);
 VIEWS.bindProvaLinks(el);const gl=el.querySelector('#golistas');if(gl)gl.onclick=()=>{window.__goto='melhores';location.hash='listas'};
 el.querySelectorAll('.item').forEach(it=>{const sol=it.querySelector('.sol');it.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,m=b.closest('.meth');
  if(a==='dica')it.querySelector('.dica').hidden=!it.querySelector('.dica').hidden;
  if(a==='resp')it.querySelector('.resp').hidden=!it.querySelector('.resp').hidden;
  if(a==='pp'){sol.hidden=!sol.hidden;b.classList.toggle('on',!sol.hidden)}
  if(a==='mt'){sol.querySelectorAll('.mt').forEach(x=>x.classList.toggle('on',x===b));sol.querySelectorAll('.mwrap').forEach((w,i)=>w.hidden=i!==+b.dataset.k)}
  if(a==='next'&&m){const n=m.querySelector('.stp[hidden]');if(n){n.hidden=false;n.classList.add('pop')}upd(m)}
  if(a==='all'&&m){m.querySelectorAll('.stp').forEach(x=>x.hidden=false);upd(m)}})});
 el.querySelector('#openall').onclick=e=>{const open=e.target.dataset.o!=='1';e.target.dataset.o=open?'1':'';e.target.textContent=open?'Fechar todas as resoluções':'Abrir todas as resoluções';el.querySelectorAll('.item').forEach(it=>{it.querySelector('.resp').hidden=!open;const sol=it.querySelector('.sol');sol.hidden=!open;sol.querySelectorAll('.meth').forEach(m=>{m.querySelectorAll('.stp').forEach((x,i)=>x.hidden=open?false:i>0);upd(m)})})}}

const R={apostila:apostila,quadro:quadro,treino:treino,provas:provasIdx,listas:listasIdx,slides:slides,roteiro:roteiro};
window.VIEWS={
 isProva:h=>PROVAS.some(p=>p.id===h),
 has:h=>!!R[h]||PROVAS.some(p=>p.id===h),
 render(h,el){RO.forEach(r=>r.disconnect());RO=[];const p=PROVAS.find(x=>x.id===h);
  document.documentElement.style.setProperty('--c',p?p.cor:({apostila:'var(--green)',quadro:'var(--blue)',treino:'var(--orange)',provas:'var(--coral)',listas:'var(--blue)',slides:'var(--purple)',roteiro:'var(--green)'})[h]);
  document.title=(p?p.t:({apostila:'Apostila',quadro:'Quadro',treino:'Treino',provas:'Provas',listas:'Listas',slides:'Slides do professor',roteiro:'Mapa mental da revisão'})[h])+' · Álgebra Linear I';
  if(p)prova(el,h);else R[h](el);
  el.querySelectorAll('.jump [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));window.scrollTo(0,0);
  if(window.__goto){const g=window.__goto;window.__goto=null;setTimeout(()=>go(g),80)}},
 provasFor(cid){const L=[],LL=[];PROVAS.forEach(p=>p.qs.forEach(q=>q.it.forEach(it=>{if(it.cs.includes(cid))(p.per==='lista'?LL:L).push([p,q,it])})));if(!L.length&&!LL.length)return'';const btn=([p,q,it])=>`<button type="button" class="pli" data-p="${p.id}" data-i="${itemId(p,q,it)}" style="--c:${p.cor}"><b>${esc(plabel(p))}</b><span>Questão ${q.n}${it.l?' '+it.l+')':''}</span></button>`;
  if(!L.length)return `<section class="box" id="s-prova"><h2>Nas listas</h2><p class="hint">Questões das listas que usam este conceito, com resolução passo a passo:</p><div class="pl2">${LL.map(btn).join('')}</div></section>`;
  return `<section class="box" id="s-prova"><h2>Caiu na prova</h2><p class="hint">Itens que usam este conceito, com resolução passo a passo:</p><div class="pl2">${L.map(btn).join('')}</div>${LL.length?`<details class="iext"><summary>Nas listas · ${LL.length} itens</summary><div class="pl2">${LL.map(btn).join('')}</div></details>`:''}</section>`},
 bindProvaLinks(root){root.querySelectorAll('.pli').forEach(b=>b.onclick=()=>{window.__goto=b.dataset.i;location.hash=b.dataset.p})},
 fmt
};
})();
