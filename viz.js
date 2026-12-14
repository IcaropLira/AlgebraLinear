/* Visuais interativos. Cada VIZ[tipo](el, cfg) desenha dentro de el. */
(function(){
var probe=null;var css=function(v){if(!probe){probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe)}probe.style.color='var('+v+')';return getComputedStyle(probe).color||'#222'};
function h(tag,attrs,html){var e=document.createElement(tag);if(attrs)for(var k in attrs){if(k==='class')e.className=attrs[k];else e.setAttribute(k,attrs[k])}if(html!=null)e.innerHTML=html;return e}
function fmt(x){if(Math.abs(x)<1e-9)return '0';if(Math.abs(x-Math.round(x))<1e-9)return ''+Math.round(x);var s=x.toFixed(2).replace(/0+$/,'').replace(/\.$/,'');return s.replace('-','−')}
function fN(x){return fmt(x)}

/* ---------- plano cartesiano em canvas ---------- */
function Plane(el,H,S){
 var c=h('canvas',{class:'cv'});c.style.height=H+'px';el.appendChild(c);var ctx=c.getContext('2d'),P={c:c,ctx:ctx,S:S||40};
 P.fit=function(){var d=window.devicePixelRatio||1;P.W=c.clientWidth;P.H=c.clientHeight;c.width=P.W*d;c.height=P.H*d;ctx.setTransform(d,0,0,d,0,0);P.ox=P.W/2;P.oy=P.H/2;P.rmin=Math.min(P.W,P.H)/P.S/2};
 P.X=function(p){return[P.ox+p[0]*P.S,P.oy-p[1]*P.S]};
 P.inv=function(x,y){return[(x-P.ox)/P.S,-(y-P.oy)/P.S]};
 P.line=function(p,q,col,w,dash){var a=P.X(p),b=P.X(q);ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.setLineDash([])};
 P.arrow=function(p,col,lab,from,w){from=from||[0,0];var a=P.X(from),b=P.X(p);ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=w||3.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();var an=Math.atan2(b[1]-a[1],b[0]-a[0]);if(Math.hypot(b[0]-a[0],b[1]-a[1])>4){ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(b[0]-12*Math.cos(an-0.45),b[1]-12*Math.sin(an-0.45));ctx.lineTo(b[0]-12*Math.cos(an+0.45),b[1]-12*Math.sin(an+0.45));ctx.closePath();ctx.fill()}if(lab)P.label(lab,p,col)};
 P.label=function(t,p,col,dx,dy){var b=P.X(p);ctx.font='700 15px "Patrick Hand",system-ui';ctx.lineWidth=4;ctx.strokeStyle=css('--card');ctx.strokeText(t,b[0]+(dx||7),b[1]+(dy||-7));ctx.fillStyle=col;ctx.fillText(t,b[0]+(dx||7),b[1]+(dy||-7))};
 P.dot=function(p,col,r){var b=P.X(p);ctx.fillStyle=col;ctx.beginPath();ctx.arc(b[0],b[1],r||5,0,7);ctx.fill()};
 P.poly=function(pts,fill){ctx.fillStyle=fill;ctx.beginPath();pts.forEach(function(p,i){var b=P.X(p);i?ctx.lineTo(b[0],b[1]):ctx.moveTo(b[0],b[1])});ctx.closePath();ctx.fill()};
 P.grid=function(){ctx.clearRect(0,0,P.W,P.H);var R=Math.ceil(Math.max(P.W,P.H)/P.S/2)+1,g=css('--grid'),ax=css('--axis');for(var i=-R;i<=R;i++){P.line([i,-R],[i,R],g,1);P.line([-R,i],[R,i],g,1)}P.line([-R,0],[R,0],ax,1.5);P.line([0,-R],[0,R],ax,1.5);P.R=R};
 P.drag=function(cb){var down=null;c.addEventListener('pointerdown',function(e){var r=c.getBoundingClientRect();down=1;c.setPointerCapture(e.pointerId);cb(P.inv(e.clientX-r.left,e.clientY-r.top),'down')});c.addEventListener('pointermove',function(e){if(!down)return;var r=c.getBoundingClientRect();cb(P.inv(e.clientX-r.left,e.clientY-r.top),'move')});c.addEventListener('pointerup',function(){down=null})};
 new ResizeObserver(function(){P.fit();if(P.draw)P.draw()}).observe(c);P.fit();return P}
function snap(p,s){s=s||0.5;return[Math.round(p[0]/s)*s,Math.round(p[1]/s)*s]}
function near(a,b,t){return Math.hypot(a[0]-b[0],a[1]-b[1])<(t||0.6)}

var VIZ={};
/* ---------- vetores no plano: combinação, gerado, LI, base, coordenadas, det ---------- */
VIZ.comb=function(el,cfg){
 var m=cfg.m,wrap=h('div',{class:'vz'}),side=h('div',{class:'side'}),box=h('div',{class:'stage'});wrap.appendChild(box);wrap.appendChild(side);el.appendChild(wrap);
 var v1=[2,1],v2=[-1,2],p=[3,1],a=1,b=1,target=[1,5],canon=false,showCan=false;
 if(m==='cl'){v1=[1,2];v2=[-1,1];a=1;b=1}
 if(m==='canon'){v1=[1,0];v2=[0,1];canon=true;p=[3,2]}
 if(m==='tlb'){v1=[-1,1];v2=[0,1];p=[2,1]}
 if(m==='det'){v1=[3,1];v2=[1,2]}
 var P=Plane(box,420,34),drag=null;
 var hint={cl:'Mexa nos controles a e b (ou arraste v1, v2). Desafio: chegue no ponto preto w = (1, 5).',ger:'Arraste as pontas de v1 e v2. A área colorida é tudo o que eles geram.',li:'Arraste v2. Quando ficar na mesma reta de v1, viram LD.',base:'A grade colorida é a "régua" da base β = {v1, v2}. Arraste o ponto p e as pontas de v1, v2.',canon:'Na base canônica a grade é a quadriculada normal: as coordenadas de p são as próprias entradas.',coord:'Arraste o ponto p: as coordenadas [p]β mudam; arraste v1, v2 para mudar a base.',mud:'Compare as duas "réguas": [p] na canônica e [p] na base β, ligadas pela matriz P.',det:'Arraste as colunas v1 e v2. A área do paralelogramo é |det|; a cor mostra o sinal.',tlb:'Base α = {(−1, 1), (0, 1)} da aula 20. Arraste p = (x, y) e veja os coeficientes e T(p).'}[m];
 side.innerHTML='<p class="hint">'+hint+'</p>'+(m==='cl'?'<label><span>a = <b id="av"></b></span><input type="range" id="ra" min="-3" max="3" step="0.5"></label><label><span>b = <b id="bv"></b></span><input type="range" id="rb" min="-3" max="3" step="0.5"></label><button type="button" class="btn" id="nt">Novo desafio</button>':'')+(m==='base'||m==='coord'||m==='mud'?'<label class="chk"><input type="checkbox" id="cn"> usar a base canônica</label>':'')+'<div class="out"></div>';
 var out=side.querySelector('.out');
 if(m==='cl'){var ra=side.querySelector('#ra'),rb=side.querySelector('#rb');ra.value=a;rb.value=b;ra.oninput=function(){a=+ra.value;draw()};rb.oninput=function(){b=+rb.value;draw()};side.querySelector('#nt').onclick=function(){var A=Math.round(Math.random()*4-2),B=Math.round(Math.random()*4-2);if(!A&&!B)A=1;target=[A*v1[0]+B*v2[0],A*v1[1]+B*v2[1]];draw()}}
 var cn=side.querySelector('#cn');if(cn)cn.onchange=function(){showCan=cn.checked;if(showCan){v1=[1,0];v2=[0,1]}else{v1=[2,1];v2=[-1,2]}draw()};
 var cols={v1:css('--coral'),v2:css('--blue'),p:css('--ink'),w:css('--purple'),g:css('--green')};
 function det(){return v1[0]*v2[1]-v1[1]*v2[0]}
 function coords(q){var d=det();if(Math.abs(d)<1e-9)return null;return[(q[0]*v2[1]-q[1]*v2[0])/d,(v1[0]*q[1]-v1[1]*q[0])/d]}
 function draw(){cols={v1:css('--coral'),v2:css('--blue'),p:css('--ink'),w:css('--purple'),g:css('--green')};P.grid();var ctx=P.ctx,d=det(),R=P.R,html='';
  if(m==='ger'||m==='li'){if(Math.abs(d)>1e-9){P.poly([[-R,-R],[R,-R],[R,R],[-R,R]],'rgba(46,196,120,.13)');html+='<div class="big ok">'+(m==='li'?'LI':'Geram o plano todo')+'</div><p>det = '+fmt(d)+' ≠ 0: um não é múltiplo do outro'+(m==='ger'?', então [v1, v2] = ℝ².':'. Só a combinação 0·v1 + 0·v2 dá o vetor nulo.')+'</p>'}else{var u=Math.hypot(v1[0],v1[1])>1e-9?v1:v2;if(Math.hypot(u[0],u[1])>1e-9){var n=Math.hypot(u[0],u[1]);P.line([-u[0]/n*30,-u[1]/n*30],[u[0]/n*30,u[1]/n*30],css('--green'),10)}html+='<div class="big bad">'+(m==='li'?'LD':'Só uma reta')+'</div><p>det = 0: v1 e v2 estão na mesma reta. '+(m==='li'?'Um é múltiplo do outro, então dá para zerar a combinação sem zerar os coeficientes.':'[v1, v2] é só essa reta: não geram ℝ².')+'</p>'}}
  if(m==='det'){P.poly([[0,0],v1,[v1[0]+v2[0],v1[1]+v2[1]],v2],Math.abs(d)<1e-9?'rgba(230,57,70,.25)':(d>0?'rgba(46,196,120,.25)':'rgba(255,138,31,.3)'));html+='<div class="big '+(Math.abs(d)<1e-9?'bad':'ok')+'">det = '+fmt(d)+'</div><p>Matriz com colunas v1, v2: linhas ('+fmt(v1[0])+', '+fmt(v2[0])+') e ('+fmt(v1[1])+', '+fmt(v2[1])+').</p><p>ad − bc = '+fmt(v1[0])+'·'+fmt(v2[1])+' − '+fmt(v2[0])+'·'+fmt(v1[1])+' = '+fmt(d)+'</p><p>'+(Math.abs(d)<1e-9?'Área 0: colunas LD, matriz <b>não</b> invertível, T não é isomorfismo.':(d>0?'Área '+fmt(d)+', mesma orientação (verde).':'Área '+fmt(-d)+', orientação invertida (laranja): a transformação "espelha".')+' Invertível.')+'</p>'}
  if(m==='base'||m==='canon'||m==='coord'||m==='mud'||m==='tlb'){if(Math.abs(d)>1e-9){for(var i=-12;i<=12;i++){P.line([i*v1[0]-12*v2[0],i*v1[1]-12*v2[1]],[i*v1[0]+12*v2[0],i*v1[1]+12*v2[1]],'rgba(240,80,80,.35)',1.2);P.line([i*v2[0]-12*v1[0],i*v2[1]-12*v1[1]],[i*v2[0]+12*v1[0],i*v2[1]+12*v1[1]],'rgba(47,140,255,.35)',1.2)}var k=coords(p);P.line([0,0],[k[0]*v1[0],k[0]*v1[1]],cols.v1,2,[6,5]);P.line([k[0]*v1[0],k[0]*v1[1]],p,cols.v2,2,[6,5]);P.dot(p,cols.p,6);P.label('p',p,cols.p);
   if(m==='tlb'){html+='<p>p = (x, y) = ('+fmt(p[0])+', '+fmt(p[1])+')</p><p class="eq">α = −x = <b>'+fmt(k[0])+'</b>, β = x + y = <b>'+fmt(k[1])+'</b></p><p>T(p) = α·T(v1) + β·T(v2) = '+fmt(k[0])+'·(3, 2, 1) + '+fmt(k[1])+'·(1, 1, 0)</p><p class="eq">T(p) = ('+fmt(3*k[0]+k[1])+', '+fmt(2*k[0]+k[1])+', '+fmt(k[0])+')</p><p>Pela fórmula (−2x + y, −x + y, −x): ('+fmt(-2*p[0]+p[1])+', '+fmt(-p[0]+p[1])+', '+fmt(-p[0])+') ✓</p>'}
   else{html+='<p>Na canônica: [p] = ('+fmt(p[0])+', '+fmt(p[1])+')</p><p class="eq">Na base β: [p]β = (<b style="color:'+cols.v1+'">'+fmt(k[0])+'</b>, <b style="color:'+cols.v2+'">'+fmt(k[1])+'</b>)</p><p>porque p = '+fmt(k[0])+'·v1 + '+fmt(k[1])+'·v2 — siga as setas tracejadas.</p>';
    if(m==='mud'||m==='base'){html+='<p>Matriz de mudança (colunas = vetores de β): linhas ('+fmt(v1[0])+', '+fmt(v2[0])+'), ('+fmt(v1[1])+', '+fmt(v2[1])+'). Ela leva [p]β em [p]; a inversa faz o caminho de volta.</p>'}
    if(m==='canon'||showCan)html+='<div class="big ok">Coordenadas = entradas</div>'}}
  else html+='<div class="big bad">Não é base</div><p>v1 e v2 estão na mesma reta (LD): não geram ℝ² e p não tem endereço.</p>'}
  if(m==='cl'){var w=[a*v1[0]+b*v2[0],a*v1[1]+b*v2[1]];P.dot(target,cols.p,7);P.label('w = ('+fmt(target[0])+', '+fmt(target[1])+')',target,cols.p,9,18);P.arrow([a*v1[0],a*v1[1]],cols.v1,'',null,3);P.arrow(w,cols.v2,'',[a*v1[0],a*v1[1]],3);P.arrow(w,cols.w,'a·v1 + b·v2',null,4.5);side.querySelector('#av').textContent=fmt(a);side.querySelector('#bv').textContent=fmt(b);
   var hit=near(w,target,0.01);html+='<p class="eq">'+fmt(a)+'·('+fmt(v1[0])+', '+fmt(v1[1])+') + '+fmt(b)+'·('+fmt(v2[0])+', '+fmt(v2[1])+') = ('+fmt(w[0])+', '+fmt(w[1])+')</p>'+(hit?'<div class="big ok">Acertou!</div><p>w = '+fmt(a)+'v1 + '+fmt(b)+'v2. No papel: sistema '+fmt(v1[0])+'a + '+fmt(v2[0])+'b = '+fmt(target[0])+', '+fmt(v1[1])+'a + '+fmt(v2[1])+'b = '+fmt(target[1])+'.</p>':'<p>Ainda não chegou em w. Ajuste a e b.</p>')}
  P.arrow(v1,cols.v1,m==='det'?'coluna 1':'v1');P.arrow(v2,cols.v2,m==='det'?'coluna 2':'v2');out.innerHTML=html}
 P.draw=draw;
 P.drag(function(q,t){q=snap(q,0.5);if(t==='down'){drag=near(q,v1)&&!canon&&m!=='tlb'?'v1':near(q,v2)&&!canon&&m!=='tlb'?'v2':(m==='cl'?null:'p');if(showCan&&drag!=='p')drag=null}if(m==='li'||m==='ger'||m==='det'){if(drag==='p')drag=near(q,v1,1.2)?'v1':'v2'}if(drag==='v1')v1=q;else if(drag==='v2')v2=q;else if(drag==='p')p=q;draw()});
 draw()};

/* ---------- transformação do plano ---------- */
var PRE=[['Aula 25 modelo: (−3x + 4y, −x + 2y)',[-3,4,-1,2]],['Aula 25 ex. 1: (−x + y, x − y)',[-1,1,1,-1]],['Aula 24 ex. 2: (3x + 4y, 2x + 3y)',[3,4,2,3]],['Aula 25: T(x + yt) = y + xt',[0,1,1,0]],['Expansão: (2x, 2y)',[2,0,0,2]],['Reflexão no eixo x: (x, −y)',[1,0,0,-1]],['Reflexão na origem: (−x, −y)',[-1,0,0,-1]],['Rotação de θ',null],['Cisalhamento: (x + y, y)',[1,1,0,1]],['Projeção no eixo x: (x, 0)',[1,0,0,0]],['Posto 1: (x + 2y, 2x + 4y)',[1,2,2,4]],['Aula 27 tipo: (2x + y, 2y)',[2,1,0,2]]];
function eig(A){var a=A[0],b=A[1],c=A[2],d=A[3],tr=a+d,de=a*d-b*c,D=tr*tr-4*de;if(D<-1e-9)return{tr:tr,de:de,ls:[]};D=Math.max(D,0);var ls=D<1e-9?[tr/2]:[(tr-Math.sqrt(D))/2,(tr+Math.sqrt(D))/2];
 return{tr:tr,de:de,ls:ls.map(function(l){var u;if(Math.abs(b)>1e-9)u=[b,l-a];else if(Math.abs(c)>1e-9)u=[l-d,c];else u=Math.abs(l-a)<1e-9?[1,0]:[0,1];if(Math.abs(b)<1e-9&&Math.abs(c)<1e-9&&Math.abs(a-d)<1e-9)u=null;return{l:l,u:u}})}}
function ap(m,p){return[m[0]*p[0]+m[1]*p[1],m[2]*p[0]+m[3]*p[1]]}
VIZ.tl=function(el,cfg){
 var m=cfg.m,wrap=h('div',{class:'vz'}),box=h('div',{class:'stage'}),side=h('div',{class:'side'});wrap.appendChild(box);wrap.appendChild(side);el.appendChild(wrap);
 var start={tl:8,plano:7,nuc:9,img:10,iso:2,auto:0,diag:0}[m];var A=PRE[start][1]||[1,0,0,1],th=60,v=[2,1],tA=1,eb=m==='diag',anim=null;
 side.innerHTML='<select id="pr">'+PRE.map(function(x,i){return'<option value="'+i+'">'+x[0]+'</option>'}).join('')+'</select><label id="thl">θ = <b id="thv"></b>°<input type="range" id="th" min="0" max="360" step="5" value="60"></label><div class="mx">[T] = <span class="br">(</span><span class="mg"><input id="a0"><input id="a1"><input id="a2"><input id="a3"></span><span class="br">)</span></div><div class="row"><button type="button" class="btn" id="an">▶ Animar</button>'+(m==='diag'||m==='auto'?'<label class="chk"><input type="checkbox" id="eb"'+(eb?' checked':'')+'> grade dos autovetores</label>':'')+'</div><div class="out"></div>';
 var sel=side.querySelector('#pr'),out=side.querySelector('.out'),ins=[0,1,2,3].map(function(i){return side.querySelector('#a'+i)});sel.value=start;
 function rot(){var t=th*Math.PI/180;return[Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)]}
 function setA(x){A=x.slice();ins.forEach(function(e,i){e.value=fmt(A[i])});side.querySelector('#thl').style.display=PRE[+sel.value][1]?'none':'block';side.querySelector('#thv').textContent=th;tA=1;draw()}
 sel.onchange=function(){var x=PRE[+sel.value][1];setA(x||rot())};side.querySelector('#th').oninput=function(){th=+this.value;setA(rot())};
 ins.forEach(function(e,i){e.oninput=function(){var x=parseFloat(e.value.replace('−','-'));if(!isNaN(x)){A[i]=x;tA=1;draw()}}});
 var ebx=side.querySelector('#eb');if(ebx)ebx.onchange=function(){eb=ebx.checked;draw()};
 side.querySelector('#an').onclick=function(){var t0=null;cancelAnimationFrame(anim);function st(ts){if(!t0)t0=ts;tA=Math.min(1,(ts-t0)/1600);tA=tA<.5?2*tA*tA:1-Math.pow(-2*tA+2,2)/2;draw();if((ts-t0)<1600)anim=requestAnimationFrame(st);else{tA=1;draw()}}anim=requestAnimationFrame(st)};
 var P=Plane(box,420,46);
 function draw(){var M=[1+(A[0]-1)*tA,A[1]*tA,A[2]*tA,1+(A[3]-1)*tA],e=eig(A),ctx=P.ctx,R=12,html='',blue=css('--blue'),pur=css('--purple'),red=css('--coral'),or=css('--orange'),gr=css('--green');P.grid();
  var basis=[[1,0],[0,1]];var E=e.ls.filter(function(x){return x.u});if(eb&&E.length===2)basis=[E[0].u,E[1].u].map(function(u){var n=Math.hypot(u[0],u[1]);return[u[0]/n,u[1]/n]});
  for(var i=-R;i<=R;i++){var a1=[i*basis[0][0]-R*basis[1][0],i*basis[0][1]-R*basis[1][1]],b1=[i*basis[0][0]+R*basis[1][0],i*basis[0][1]+R*basis[1][1]],a2=[i*basis[1][0]-R*basis[0][0],i*basis[1][1]-R*basis[0][1]],b2=[i*basis[1][0]+R*basis[0][0],i*basis[1][1]+R*basis[0][1]];P.line(ap(M,a1),ap(M,b1),'rgba(47,140,255,.35)',1.2);P.line(ap(M,a2),ap(M,b2),'rgba(47,140,255,.35)',1.2)}
  P.poly([[0,0],basis[0],[basis[0][0]+basis[1][0],basis[0][1]+basis[1][1]],basis[1]].map(function(q){return ap(M,q)}),'rgba(47,140,255,.22)');
  if(tA===1){E.forEach(function(x){var n=Math.hypot(x.u[0],x.u[1]),u=[x.u[0]/n*30,x.u[1]/n*30];P.line([-u[0],-u[1]],u,pur,2.5,[9,6]);P.label('λ = '+fmt(x.l),[x.u[0]/n*(P.rmin-1.2),x.u[1]/n*(P.rmin-1.2)],pur,-10,-10)});
   if(Math.abs(e.de)<1e-9&&A.some(function(x){return Math.abs(x)>1e-9})){var k=(Math.abs(A[0])+Math.abs(A[1])>1e-9)?[A[1],-A[0]]:[A[3],-A[2]],im=(Math.abs(A[0])+Math.abs(A[2])>1e-9)?[A[0],A[2]]:[A[1],A[3]];[[k,1],[im,0]].forEach(function(z){var d=z[0],n=Math.hypot(d[0],d[1]),u=[d[0]/n*30,d[1]/n*30];P.line([-u[0],-u[1]],u,red,z[1]?3:5,z[1]?[5,5]:[]);P.label(z[1]?'N(T)':'Im(T)',[d[0]/n*3.2,d[1]/n*3.2],red,8,z[1]?18:-8)})}}
  P.arrow(ap(M,[1,0]),blue,'T(e1)');P.arrow(ap(M,[0,1]),blue,'T(e2)');P.arrow(v,or,'v');P.arrow(ap(M,v),gr,'T(v)');
  var tv=ap(A,v),cr=v[0]*tv[1]-v[1]*tv[0],nv=Math.hypot(v[0],v[1]),nt=Math.hypot(tv[0],tv[1]),isE=nv>0&&(nt<1e-9||Math.abs(cr)/(nv*nt)<0.015);
  html+='<p class="eq">v = ('+fmt(v[0])+', '+fmt(v[1])+') → T(v) = ('+fmt(tv[0])+', '+fmt(tv[1])+')</p>';
  if(isE){var l=nt<1e-9?0:(tv[0]*v[0]+tv[1]*v[1])/(nv*nv);html+='<div class="big ok">v é autovetor! λ = '+fmt(l)+'</div>'}else if(m==='auto')html+='<p>Arraste v (laranja) até T(v) (verde) cair na mesma reta.</p>';
  html+='<p>det = '+fmt(e.de)+' · traço = '+fmt(e.tr)+'</p>';
  if(m==='nuc'||m==='img'||m==='iso'||m==='tl'||m==='plano')html+=Math.abs(e.de)>1e-9?'<p><b>N(T) = {0}</b>: injetora, sobrejetora, isomorfismo. O quadrado azul tem área |det| = '+fmt(Math.abs(e.de))+'.</p>':'<p><b style="color:'+red+'">det = 0</b>: o plano é esmagado numa reta (ou ponto). A reta tracejada é o núcleo (vai toda para 0); a cheia é a imagem. dim N + dim Im = 2.</p>';
  if(m==='auto'||m==='diag'||m==='plano'||m==='tl'){html+='<p>p(t) = t² − ('+fmt(e.tr)+')t + ('+fmt(e.de)+')</p>';html+=e.ls.length?'<p style="color:'+pur+'">Autovalores: '+e.ls.map(function(x){return fmt(x.l)}).join(' e ')+(e.ls.some(function(x){return!x.u})?' (todo vetor é autovetor)':'')+'</p>':'<p style="color:'+pur+'">Sem autovalor real: nenhuma reta fica parada.</p>'}
  if(m==='diag'){if(E.length===2)html+='<div class="big ok">Diagonaliza</div><p>Base de autovetores: ('+fmt(E[0].u[0])+', '+fmt(E[0].u[1])+') e ('+fmt(E[1].u[0])+', '+fmt(E[1].u[1])+'). Nela, [T]β = diag('+fmt(E[0].l)+', '+fmt(E[1].l)+'): marque "grade dos autovetores" e anime — os quadradinhos só esticam, não entortam.</p>';else html+='<div class="big bad">Não diagonaliza</div><p>'+(e.ls.length?'Só uma direção de autovetor: falta autovetor para formar base (mg < ma).':'Sem autovalores reais.')+'</p>'}
  out.innerHTML=html}
 P.draw=draw;P.drag(function(q){v=snap(q,0.25);draw()});setA(A)};

/* ---------- escalonamento passo a passo (frações) ---------- */
function g(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function R(n,d){d=d==null?1:d;if(d<0){n=-n;d=-d}var k=g(n,d);return[n/k,d/k]}
function sub(a,b){return R(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}function dv(a,b){return R(a[0]*b[1],a[1]*b[0])}
function fr(a){var s=a[1]===1?''+a[0]:a[0]+'/'+a[1];return s.replace('-','−')}
function frs(a){return fr(a)}
var ESC={posto:{t:'Matriz de T(x,y,z) = (x + 2y − z, y + z, x + y − 2z)',M:[[1,2,-1],[0,1,1],[1,1,-2]],cut:null,full:false},hom:{t:'Núcleo de T(x,y,z) = (x + y, y − z, x + z): sistema homogêneo',M:[[1,1,0],[0,1,-1],[1,0,1]],cut:null,full:true,hom:true},inv:{t:'Inversa de [T] de T(x,y,z) = (x + z, y, x − z) — escalone [A | I]',M:[[1,0,1,1,0,0],[0,1,0,0,1,0],[1,0,-1,0,0,1]],cut:3,full:true}};
function steps(M,ncol,full){var A=M.map(function(r){return r.map(function(x){return R(x)})}),out=[{A:A,t:'Matriz inicial.',hl:[]}],rows=A.length,r=0;
 function push(t,hl){out.push({A:A.map(function(x){return x.slice()}),t:t,hl:hl})}
 for(var c=0;c<ncol&&r<rows;c++){var k=-1;for(var i=r;i<rows;i++)if(A[i][c][0]!==0){k=i;break}if(k<0)continue;if(k!==r){var t=A[k];A[k]=A[r];A[r]=t;push('Troca L'+(r+1)+' ↔ L'+(k+1)+' para ter pivô na coluna '+(c+1)+'.',[r,k])}
  if(full&&!(A[r][c][0]===1&&A[r][c][1]===1)){var pv=A[r][c];A[r]=A[r].map(function(x){return dv(x,pv)});push('L'+(r+1)+' ← L'+(r+1)+' ÷ ('+fr(pv)+'): pivô vira 1.',[r])}
  for(i=0;i<rows;i++){if(i===r||A[i][c][0]===0)continue;if(!full&&i<r)continue;var f=dv(A[i][c],A[r][c]);A[i]=A[i].map(function(x,j){return sub(x,mul(f,A[r][j]))});var fs=fr(f);push('L'+(i+1)+' ← L'+(i+1)+(fs[0]==='−'?' + '+fs.slice(1):' − '+fs)+'·L'+(r+1)+': zera a coluna '+(c+1)+'.',[i])}r++}
 return{st:out,rank:r}}
VIZ.esc=function(el,cfg){var E=ESC[cfg.m],ncol=E.cut||E.M[0].length,S=steps(E.M,ncol,E.full),k=0,box=h('div',{class:'escb'});el.appendChild(box);
 function draw(){var s=S.st[k],html='<p class="hint">'+E.t+'</p><div class="mtx">'+s.A.map(function(row,i){return'<div class="mr'+(s.hl.indexOf(i)>=0?' hl':'')+'"><span class="ln">L'+(i+1)+'</span>'+row.map(function(x,j){return(E.cut&&j===E.cut?'<span class="bar"></span>':'')+'<span class="mc'+(x[0]===0?' z':'')+'">'+fr(x)+'</span>'}).join('')+'</div>'}).join('')+'</div><p class="eq">'+(k?'Passo '+k+': ':'')+s.t+'</p>';
  if(k===S.st.length-1){if(cfg.m==='posto')html+='<div class="big ok">Posto = '+S.rank+'</div><p>'+S.rank+' linhas não nulas ⇒ dim Im(T) = '+S.rank+' e dim N(T) = 3 − '+S.rank+' = '+(3-S.rank)+'.</p>';if(cfg.m==='hom')html+='<div class="big ok">N(T) = [(−1, 1, 1)]</div><p>Coluna 3 sem pivô ⇒ z livre. Lendo as linhas: x + z = 0 e y − z = 0 ⇒ (x, y, z) = z(−1, 1, 1). dim N(T) = 1.</p>';if(cfg.m==='inv')html+='<div class="big ok">Esquerda virou I</div><p>A parte da direita é A⁻¹: T⁻¹(x, y, z) = ((x + z)/2, y, (x − z)/2). Confira: A·A⁻¹ = I.</p>'}
  html+='<div class="row"><button type="button" class="btn ghost" id="pv">◀ Voltar</button><button type="button" class="btn" id="nx">Próximo passo ▶</button><span class="muted">'+k+' / '+(S.st.length-1)+'</span></div>';box.innerHTML=html;
  box.querySelector('#pv').onclick=function(){if(k>0){k--;draw()}};box.querySelector('#nx').onclick=function(){if(k<S.st.length-1){k++;draw()}};box.querySelector('#nx').disabled=k===S.st.length-1}draw()};

/* ---------- teorema do núcleo e da imagem: barras ---------- */
var NI=[['T(x, y) = x + y (aula 21, ex. 1)',2,1,1],['T(x, y, z) = (x, 2y, 0) (aula 21, ex. 2)',3,1,3],['T(x) = (x, 0) (aula 21, ex. 4)',1,0,2],['T(x, y, z) = (x − 2y, z, x + y) (aula 21, modelo)',3,0,3],['Aula 23, ex. 5 (ℝ² → ℝ³)',2,0,3],['T(x, y, z) = (x + y, y − z, x + z)',3,1,3]];
VIZ.nimg=function(el){var box=h('div',{class:'nib'});el.appendChild(box);var k=0;
 function draw(){var e=NI[k],V=e[1],N=e[2],I=V-N,W=e[3],u=100/Math.max(V,W),cell=function(n,cl,t){var s='';for(var i=0;i<n;i++)s+='<span class="cell '+cl+'" style="width:'+u+'%">'+t+'</span>';return s};
  box.innerHTML='<select id="ns">'+NI.map(function(x,i){return'<option value="'+i+'"'+(i===k?' selected':'')+'>'+x[0]+'</option>'}).join('')+'</select><p class="lbl">Domínio V (dim '+V+')</p><div class="bars">'+cell(N,'n','núcleo')+cell(I,'i','imagem')+'</div><p class="lbl">Contradomínio W (dim '+W+')</p><div class="bars">'+cell(I,'i','imagem')+cell(W-I,'f','fora da imagem')+'</div><p class="eq">dim V = dim N + dim Im ⇒ '+V+' = '+N+' + '+I+'</p><div class="tags"><span class="tag '+(N===0?'ok':'bad')+'">'+(N===0?'injetora':'não injetora')+'</span><span class="tag '+(I===W?'ok':'bad')+'">'+(I===W?'sobrejetora':'não sobrejetora')+'</span><span class="tag '+(N===0&&I===W?'ok':'bad')+'">'+(N===0&&I===W?'isomorfismo':'não é isomorfismo')+'</span></div>';
  box.querySelector('#ns').onchange=function(){k=+this.value;draw()}}draw()};

/* ---------- jogo: linear ou não ---------- */
var GAME=[['T(x, y) = (2x + y, x − 3y)',1,'Só combinações lineares de x e y.'],['T(x, y) = (x + 1, y)',0,'T(0, 0) = (1, 0) ≠ (0, 0).'],['T(u) = u²',0,'(u + v)² ≠ u² + v². E T(0) = 0 não salvou!'],['T(x, y) = (2x, 0, x + y)',1,'Exemplo 3 da aula 20: linear.'],['T(x, y, z) = (x + 1, y + z)',0,'Exemplo 4 da aula 20: T(0,0,0) = (1, 0).'],['T(x, y) = (xy, x)',0,'Produto de variáveis: T(2·(1,1)) = (4, 2) ≠ 2·T(1,1).'],['T(p) = p′ (derivada)',1,'Derivada da soma = soma das derivadas.'],['T(A) = det A (n ≥ 2)',0,'det(2A) = 2ⁿ det A.'],['T(A) = Aᵗ',1,'(A + B)ᵗ = Aᵗ + Bᵗ e (αA)ᵗ = αAᵗ.'],['T(x, y) = (|x|, y)',0,'T(−(1, 0)) = (1, 0) ≠ −T(1, 0).'],['T(x, y, z) = (x − 2y, z, x + y)',1,'Exemplo-modelo da aula 21.'],['T(x + yt) = y + xt',1,'Exemplo 4 da aula 25.']];
VIZ.game=function(el){var box=h('div',{class:'game'});el.appendChild(box);var k=0,sc=0,ans=false;
 function draw(){if(k>=GAME.length){box.innerHTML='<div class="big ok">'+sc+' de '+GAME.length+'</div><p>'+(sc===GAME.length?'Perfeito!':'Revise as que errou e tente de novo.')+'</p><button type="button" class="btn" id="rs">Jogar de novo</button>';box.querySelector('#rs').onclick=function(){k=0;sc=0;draw()};return}
  var q=GAME[k];box.innerHTML='<p class="muted">'+(k+1)+' de '+GAME.length+' · acertos: '+sc+'</p><div class="gq">'+q[0]+'</div><div class="row"><button type="button" class="btn big2" data-v="1">É linear</button><button type="button" class="btn big2 alt" data-v="0">Não é linear</button></div><div id="fb"></div>';
  box.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){if(ans)return;ans=true;var ok=+b.dataset.v===q[1];if(ok)sc++;box.querySelector('#fb').innerHTML='<div class="big '+(ok?'ok':'bad')+'">'+(ok?'Certo!':'Não…')+'</div><p>'+(q[1]?'É linear. ':'Não é linear. ')+q[2]+'</p><button type="button" class="btn" id="nx">Próxima ▶</button>';box.querySelector('#nx').onclick=function(){k++;ans=false;draw()}}})}draw()};

/* ---------- composição: S∘T vs T∘S numa figura ---------- */
var TR={'Rotação de 90°':[0,-1,1,0],'Reflexão no eixo x':[1,0,0,-1],'Cisalhamento (x + y, y)':[1,1,0,1],'Expansão (2x, y)':[2,0,0,1]};
VIZ.comp=function(el){var wrap=h('div',{class:'vz'}),box=h('div',{class:'stage'}),side=h('div',{class:'side'});wrap.appendChild(box);wrap.appendChild(side);el.appendChild(wrap);
 var names=Object.keys(TR),sT=names[0],sS=names[1],order='ST',t=1,anim;
 side.innerHTML='<label>T (aplica primeiro em S∘T)<select id="tt">'+names.map(function(n){return'<option>'+n+'</option>'}).join('')+'</select></label><label>S<select id="ss">'+names.map(function(n){return'<option>'+n+'</option>'}).join('')+'</select></label><div class="row"><button type="button" class="btn" id="b1">▶ S∘T</button><button type="button" class="btn alt" id="b2">▶ T∘S</button></div><div class="out"></div>';
 side.querySelector('#tt').value=sT;side.querySelector('#ss').value=sS;
 function mm(A,B){return[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]}
 var F=[[0,0],[0,3],[2,3],[2,2.4],[0.6,2.4],[0.6,1.7],[1.6,1.7],[1.6,1.1],[0.6,1.1],[0.6,0]];
 var P=Plane(box,380,36);
 function lerp(A,s){return[1+(A[0]-1)*s,A[1]*s,A[2]*s,1+(A[3]-1)*s]}
 function draw(){P.grid();var T=TR[sT],S=TR[sS],first=order==='ST'?T:S,second=order==='ST'?S:T,M=t<=1?lerp(first,t):mm(lerp(second,t-1),first);
  P.poly(F,'rgba(140,140,140,.18)');P.poly(F.map(function(p){return ap(M,p)}),order==='ST'?'rgba(140,82,255,.55)':'rgba(255,138,31,.6)');
  var A=mm(S,T),B=mm(T,S),f=function(X){return'('+fmt(X[0])+', '+fmt(X[1])+'), ('+fmt(X[2])+', '+fmt(X[3])+')'};
  side.querySelector('.out').innerHTML='<p class="eq">[S∘T] = [S]·[T]: linhas '+f(A)+'</p><p class="eq">[T∘S] = [T]·[S]: linhas '+f(B)+'</p>'+(A.join()===B.join()?'<div class="big ok">Aqui deu igual</div><p>Coincidência dessas duas. Troque e veja que em geral muda.</p>':'<div class="big bad">S∘T ≠ T∘S</div><p>A ordem importa. Roxo: S∘T (primeiro T). Laranja: T∘S.</p>')}
 function run(o){order=o;var t0=null;cancelAnimationFrame(anim);function st(ts){if(!t0)t0=ts;t=Math.min(2,(ts-t0)/900);draw();if(t<2)anim=requestAnimationFrame(st)}anim=requestAnimationFrame(st)}
 side.querySelector('#tt').onchange=function(){sT=this.value;t=2;draw()};side.querySelector('#ss').onchange=function(){sS=this.value;t=2;draw()};side.querySelector('#b1').onclick=function(){run('ST')};side.querySelector('#b2').onclick=function(){run('TS')};
 P.draw=draw;t=2;draw()};

/* ---------- polinômio característico: gráfico ---------- */
var PM=[['Aula 25 modelo: (−3x + 4y, −x + 2y)',[[-3,4],[-1,2]]],['Aula 25 ex. 2 / aula 26 ex. 2',[[7,1,-2],[-3,3,6],[2,2,2]]],['Aula 26 ex. 3: (4x + 2y, −x + y, y + 2z)',[[4,2,0],[-1,1,0],[0,1,2]]],['Aula 27 ex. 2: (2x + z, 3y + z, 3z)',[[2,0,1],[0,3,1],[0,0,3]]],['Aula 25 P1: [[0,1],[1,0]]',[[0,1],[1,0]]],['Rotação de 90°: sem raiz real',[[0,-1],[1,0]]]];
function cp(A){if(A.length===2)return[1,-(A[0][0]+A[1][1]),A[0][0]*A[1][1]-A[0][1]*A[1][0]];var tr=A[0][0]+A[1][1]+A[2][2],d2=function(a,b,c,d){return a*d-b*c},m2=d2(A[0][0],A[0][1],A[1][0],A[1][1])+d2(A[0][0],A[0][2],A[2][0],A[2][2])+d2(A[1][1],A[1][2],A[2][1],A[2][2]),de=A[0][0]*d2(A[1][1],A[1][2],A[2][1],A[2][2])-A[0][1]*d2(A[1][0],A[1][2],A[2][0],A[2][2])+A[0][2]*d2(A[1][0],A[1][1],A[2][0],A[2][1]);return[1,-tr,m2,-de]}
function pv(p,x){return p.reduce(function(s,c){return s*x+c},0)}
function pstr(p){var d=p.length-1,s='';p.forEach(function(c,i){if(!c)return;var e=d-i,a=Math.abs(c),cs=(e>0&&a===1)?'':fmt(a),term=cs+(e>0?'t'+(e>1?['','','²','³'][e]:''):'');s+=(s===''?(c<0?'−':''):(c<0?' − ':' + '))+term});return s||'0'}
VIZ.poly=function(el){var wrap=h('div',{class:'vz'}),box=h('div',{class:'stage'}),side=h('div',{class:'side'});wrap.appendChild(box);wrap.appendChild(side);el.appendChild(wrap);var k=0;
 side.innerHTML='<select id="ps">'+PM.map(function(x,i){return'<option value="'+i+'">'+x[0]+'</option>'}).join('')+'</select><div class="out"></div>';
 var c=h('canvas',{class:'cv'});c.style.height='360px';box.appendChild(c);var ctx=c.getContext('2d');
 function draw(){var d=window.devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);
  var A=PM[k][1],p=cp(A),roots=[];for(var r=-12;r<=12;r++)if(Math.abs(pv(p,r))<1e-9)roots.push(r);
  var lo=Math.min.apply(null,roots.concat([-3]))-1.5,hi=Math.max.apply(null,roots.concat([3]))+1.5,ys=[];for(var i=0;i<=200;i++){var x=lo+(hi-lo)*i/200;ys.push(pv(p,x))}var ymax=Math.max(4,Math.min(60,Math.max.apply(null,ys.map(Math.abs))*0.6));
  var X=function(x){return 30+(x-lo)/(hi-lo)*(W-50)},Y=function(y){return H/2-y/ymax*(H/2-20)};
  ctx.strokeStyle=css('--grid');ctx.lineWidth=1;for(var gx=Math.ceil(lo);gx<=hi;gx++){ctx.beginPath();ctx.moveTo(X(gx),10);ctx.lineTo(X(gx),H-10);ctx.stroke();ctx.fillStyle=css('--muted');ctx.font='12px system-ui';ctx.fillText(gx,X(gx)+2,H/2+14)}
  ctx.strokeStyle=css('--axis');ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(10,Y(0));ctx.lineTo(W-10,Y(0));ctx.stroke();
  ctx.strokeStyle=css('--purple');ctx.lineWidth=3.5;ctx.beginPath();for(i=0;i<=200;i++){var xx=lo+(hi-lo)*i/200,yy=Math.max(-ymax*1.2,Math.min(ymax*1.2,pv(p,xx)));i?ctx.lineTo(X(xx),Y(yy)):ctx.moveTo(X(xx),Y(yy))}ctx.stroke();
  var dist=[],ma={};roots.forEach(function(r){var q=p.slice(),m=0;while(q.length>1&&Math.abs(pv(q,r))<1e-9){var nq=[],s=0;for(var j=0;j<q.length-1;j++){s=s*r+q[j];nq.push(s)}q=nq;m++}ma[r]=m;dist.push(r)});
  dist.forEach(function(r){ctx.fillStyle=css('--coral');ctx.beginPath();ctx.arc(X(r),Y(0),7,0,7);ctx.fill();ctx.font='700 15px "Patrick Hand",system-ui';ctx.fillStyle=css('--ink');ctx.fillText('λ = '+r+(ma[r]>1?' (dupla: encosta e volta)':''),X(r)-20,Y(0)-14)});
  var fac=dist.map(function(r){return(r===0?'t':(r<0?'(t + '+(-r)+')':'(t − '+r+')'))+(ma[r]>1?(ma[r]===2?'²':'³'):'')}).join('');var tot=dist.reduce(function(s,r){return s+ma[r]},0);if(tot<A.length)fac+='(resto sem raiz real)';
  side.querySelector('.out').innerHTML='<p>[T] tem linhas '+A.map(function(r){return'('+r.map(fmt).join(', ')+')'}).join(', ')+'.</p><p class="eq">p(t) = det(tI − [T]) = '+pstr(p)+'</p><p class="eq">= '+(fac||pstr(p))+'</p>'+(dist.length?'<p>Autovalores: '+dist.map(function(r){return r+' (ma = '+ma[r]+')'}).join(', ')+'.</p>':'<div class="big bad">Sem raiz real</div><p>O gráfico não toca o eixo: nenhum autovalor real.</p>')}
 side.querySelector('#ps').onchange=function(){k=+this.value;draw()};new ResizeObserver(draw).observe(c);draw()};

/* ---------- Briot-Ruffini animado ---------- */
VIZ.ruf=function(el){var box=h('div',{class:'ruf'});el.appendChild(box);var co=[1,-7,16,-12],r=2,k=0;
 function draw(){var b=[co[0]];for(var i=1;i<co.length;i++)b.push(b[i-1]*r+co[i]);var shown=Math.min(k,co.length);
  var cand=[];var t=Math.abs(co[co.length-1]);for(var d=1;d<=t;d++)if(t%d===0){cand.push(d);cand.push(-d)}
  box.innerHTML='<div class="row"><label>Coeficientes <input id="cf" value="'+co.join(', ')+'"></label><label>Raiz r <input id="rr" value="'+r+'" style="width:70px"></label></div><p class="muted">Candidatos (divisores de '+fmt(co[co.length-1])+'): '+cand.map(function(x){var v=pv(co,x);return'<button type="button" class="chipb'+(v===0?' hit':'')+'" data-r="'+x+'">'+fmt(x)+(v===0?' ✓':'')+'</button>'}).join(' ')+'</p>'+
   '<table class="rt"><tr><td class="rr">'+fmt(r)+'</td>'+co.map(function(c){return'<td>'+fmt(c)+'</td>'}).join('')+'</tr><tr><td></td>'+co.map(function(c,i){return'<td class="m">'+(i>0&&i<shown?fmt(b[i-1]*r):'')+'</td>'}).join('')+'</tr><tr class="res"><td></td>'+co.map(function(c,i){return'<td class="'+(i<shown?'on':'')+(i===co.length-1&&i<shown?(b[i]===0?' zero':' nz'):'')+'">'+(i<shown?fmt(b[i]):'')+'</td>'}).join('')+'</tr></table>'+
   '<p class="eq">'+(k===0?'Clique em "Próximo" para descer o 1º coeficiente.':k===1?'Desce o '+fmt(co[0])+'.':k<=co.length?'Multiplica '+fmt(b[k-2])+' por r = '+fmt(r)+' (dá '+fmt(b[k-2]*r)+') e soma com '+fmt(co[k-1])+': '+fmt(b[k-1])+'.':'')+'</p>'+
   (shown===co.length?(b[b.length-1]===0?'<div class="big ok">Resto 0: r = '+fmt(r)+' é raiz</div><p>p(t) = (t '+(r<0?'+ '+fmt(-r):'− '+fmt(r))+')·('+pstr(b.slice(0,-1))+')</p>':'<div class="big bad">Resto '+fmt(b[b.length-1])+' ≠ 0</div><p>'+fmt(r)+' não é raiz. Teste outro candidato.</p>'):'')+
   '<div class="row"><button type="button" class="btn ghost" id="rz">Recomeçar</button><button type="button" class="btn" id="rn">Próximo ▶</button></div>';
  box.querySelector('#rn').onclick=function(){if(k<co.length){k++;draw()}};box.querySelector('#rz').onclick=function(){k=0;draw()};
  box.querySelector('#cf').onchange=function(){var x=this.value.replace(/−/g,'-').split(/[,; ]+/).map(Number).filter(function(z){return!isNaN(z)});if(x.length>=2){co=x;k=0;draw()}};
  box.querySelector('#rr').onchange=function(){var x=+this.value.replace('−','-');if(!isNaN(x)){r=x;k=0;draw()}};
  box.querySelectorAll('[data-r]').forEach(function(bt){bt.onclick=function(){r=+bt.dataset.r;k=0;draw()}})}draw()};

/* ---------- calculadora (p, ma, mg, minimal) ---------- */
window.VIZ=VIZ;window.VZU={h:h,fmt:fmt};
})();
/* ---------- operações com matrizes animadas (produto, soma, montar colunas) ---------- */
(function(){var h=window.VZU.h,fmt=window.VZU.fmt;
var MO={
 tvb:{k:'mul',A:[[1,-1],[0,1],[-2,3]],B:[[2],[-3]],an:'[T]^α_β',bn:'[(2,−3)]α',t:'Aula 23, ex. 5: [T(2,−3)]β = [T]^α_β·[(2,−3)]α',end:'Coordenadas (5, −3, −13) na base β ⇒ T(2, −3) = 5(1,0,1) − 3(−2,0,1) − 13(0,1,0) = (11, −13, 2).'},
 compm:{k:'mul',A:[[0,1,-1],[0,0,0]],B:[[1,0],[1,-1],[0,1]],an:'[S]^β_γ',bn:'[T]^α_β',t:'Aula 24, ex. 1: [S∘T] = [S]·[T] (S à esquerda)',end:'[S∘T]^α_γ tem linhas (1, −2) e (0, 0). det = 0 ⇒ S∘T não é isomorfismo.'},
 polop:{k:'mul',A:[[0,0,0],[1,0,0],[0,1,0]],B:[[0,0,0],[1,0,0],[0,1,0]],an:'[T]',bn:'[T]',t:'Aula 22: T(x,y,z) = (0, x, y). Primeiro [T²] = [T]·[T]',end:'[T²] tem linhas (0,0,0), (0,0,0), (1,0,0), ou seja T²(x,y,z) = (0, 0, x). Então p(T) = 2I + T + T² tem linhas (2,0,0), (1,2,0), (1,1,2): p(T)(x,y,z) = (2x, x + 2y, x + y + 2z).'},
 ops:{k:'add',A:[[1,-2,0],[0,0,1],[1,1,0]],B:[[1,0,0],[0,2,0],[0,0,0]],an:'[T]',bn:'[T′]',t:'Aula 22, ex. 1: [T + T′] = [T] + [T′] (entrada por entrada)',end:'T + T′ tem linhas (2,−2,0), (0,2,1), (1,1,0): (T + T′)(x,y,z) = (2x − 2y, 2y + z, x + y).'},
 matT:{k:'cols',C:[[3,-1],[11,-8],[5,-3]],t:'Aula 23, ex. 2: α = {(1,1,1), (1,1,0), (1,0,0)}, β = {(1,3), (1,4)}',cap:['T(1,1,1) = (2, 5) = 3·(1,3) − 1·(1,4)','T(1,1,0) = (3, 1) = 11·(1,3) − 8·(1,4)','T(1,0,0) = (2, 3) = 5·(1,3) − 3·(1,4)'],end:'Cada T(vj) escrito em β vira a COLUNA j de [T]^α_β.'},
 matTL:{k:'cols',C:[[0,-1,-1],[2,0,3]],t:'Aula 23, ex. 4: lendo as colunas com β = {(0,3,0), (−1,0,0), (0,1,1)}',cap:['coluna 1 ⇒ T(1,1) = 0(0,3,0) − 1(−1,0,0) − 1(0,1,1) = (1, −1, −1)','coluna 2 ⇒ T(0,1) = 2(0,3,0) + 0(−1,0,0) + 3(0,1,1) = (0, 9, 3)'],end:'Com T na base α = {(1,1), (0,1)}: T(x, y) = x(1,−1,−1) + (y − x)(0,9,3) = (x, −10x + 9y, −4x + 3y).'}
};
function mat(M,cls){return'<div class="mtx">'+M.map(function(r,i){return'<div class="mr">'+r.map(function(x,j){var c=cls?cls(i,j):'';return'<span class="mc '+c+'">'+(x===null?'·':fmt(x))+'</span>'}).join('')+'</div>'}).join('')+'</div>'}
window.VIZ.mops=function(el,cfg){var o=MO[cfg.m],box=h('div',{class:'escb'});el.appendChild(box);var frames=[];
 if(o.k==='mul'){var n=o.A.length,p=o.B[0].length,R=o.A.map(function(){return Array(p).fill(null)});for(var i=0;i<n;i++)for(var j=0;j<p;j++){var s=0,terms=[];for(var k=0;k<o.B.length;k++){s+=o.A[i][k]*o.B[k][j];terms.push(fmt(o.A[i][k])+'·'+fmt(o.B[k][j]))}R[i][j]=s;frames.push({i:i,j:j,R:R.map(function(r){return r.slice()}),txt:'Linha '+(i+1)+' de '+o.an+' × coluna '+(j+1)+' de '+o.bn+': '+terms.join(' + ')+' = '+fmt(s)})}}
 if(o.k==='add'){var R2=o.A.map(function(r){return r.map(function(){return null})});o.A.forEach(function(r,i){r.forEach(function(x,j){R2[i][j]=x+o.B[i][j]});frames.push({i:i,R:R2.map(function(r){return r.slice()}),txt:'Linha '+(i+1)+': '+o.A[i].map(function(x,j){return fmt(x)+' + '+fmt(o.B[i][j])}).join(', ')})})}
 if(o.k==='cols'){var rows=o.C[0].length,R3=[];for(var a=0;a<rows;a++)R3.push(o.C.map(function(){return null}));o.C.forEach(function(col,j){col.forEach(function(x,i){R3[i][j]=x});frames.push({j:j,R:R3.map(function(r){return r.slice()}),txt:o.cap[j]})})}
 var k=0;function draw(){var f=frames[k-1],html='<p class="hint">'+o.t+'</p><div class="row" style="align-items:center">';
  if(o.k==='mul'){html+='<div><small class="muted">'+o.an+'</small>'+mat(o.A,function(i){return f&&i===f.i?'on2':''})+'</div><b style="font-size:26px">·</b><div><small class="muted">'+o.bn+'</small>'+mat(o.B,function(i,j){return f&&j===f.j?'on2':''})+'</div><b style="font-size:26px">=</b><div><small class="muted">resultado</small>'+mat(f?f.R:o.A.map(function(){return o.B[0].map(function(){return null})}),function(i,j){return f&&i===f.i&&j===f.j?'on3':''})+'</div>'}
  if(o.k==='add'){html+='<div><small class="muted">'+o.an+'</small>'+mat(o.A,function(i){return f&&i===f.i?'on2':''})+'</div><b style="font-size:26px">+</b><div><small class="muted">'+o.bn+'</small>'+mat(o.B,function(i){return f&&i===f.i?'on2':''})+'</div><b style="font-size:26px">=</b><div><small class="muted">soma</small>'+mat(f?f.R:o.A.map(function(r){return r.map(function(){return null})}),function(i){return f&&i===f.i?'on3':''})+'</div>'}
  if(o.k==='cols'){html+='<div><small class="muted">[T]^α_β</small>'+mat(f?f.R:frames[0].R.map(function(r){return r.map(function(){return null})}),function(i,j){return f&&j===f.j?'on3':''})+'</div>'}
  html+='</div><p class="eq">'+(f?f.txt:'Clique em "Próximo" para começar.')+'</p>'+(k===frames.length?'<div class="big ok">Pronto</div><p>'+o.end+'</p>':'')+'<div class="row"><button type="button" class="btn ghost" id="pv">◀ Voltar</button><button type="button" class="btn" id="nx">Próximo ▶</button><button type="button" class="btn alt" id="al">Tudo</button><span class="muted">'+k+' / '+frames.length+'</span></div>';
  box.innerHTML=html;box.querySelector('#pv').onclick=function(){if(k>0){k--;draw()}};box.querySelector('#nx').onclick=function(){if(k<frames.length){k++;draw()}};box.querySelector('#al').onclick=function(){k=frames.length;draw()};box.querySelector('#nx').disabled=k===frames.length}
 draw()}})();
