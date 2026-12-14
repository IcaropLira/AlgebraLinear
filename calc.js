(function(){
function g(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function R(n,d){d=d===undefined?1:d;if(d<0){n=-n;d=-d}var k=g(n,d);return [n/k,d/k]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return R(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}
function dv(a,b){return R(a[0]*b[1],a[1]*b[0])}
function isz(a){return a[0]===0}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}
function fs(a){return a[1]===1?''+a[0]:a[0]+'/'+a[1]}
function det2(a,b,c,d){return sub(mul(a,d),mul(b,c))}
function charpoly(A){var n=A.length;if(n===2){var tr=add(A[0][0],A[1][1]);return [R(1),R(-tr[0],tr[1]),det2(A[0][0],A[0][1],A[1][0],A[1][1])]}
var tr=add(add(A[0][0],A[1][1]),A[2][2]);
var m2=add(add(det2(A[0][0],A[0][1],A[1][0],A[1][1]),det2(A[0][0],A[0][2],A[2][0],A[2][2])),det2(A[1][1],A[1][2],A[2][1],A[2][2]));
var d=sub(add(mul(A[0][0],det2(A[1][1],A[1][2],A[2][1],A[2][2])),mul(A[0][2],det2(A[1][0],A[1][1],A[2][0],A[2][1]))),mul(A[0][1],det2(A[1][0],A[1][2],A[2][0],A[2][2])));
return [R(1),R(-tr[0],tr[1]),m2,R(-d[0],d[1])]}
function ev(p,r){var s=R(0);for(var i=0;i<p.length;i++)s=add(mul(s,r),p[i]);return s}
function defl(p,r){var q=[],s=R(0);for(var i=0;i<p.length-1;i++){s=add(mul(s,r),p[i]);q.push(s)}return q}
function divs(k){k=Math.abs(k);var o=[];for(var i=1;i<=k;i++)if(k%i===0)o.push(i);return o}
function roots(p){var rs=[],q=p.slice();var guard=0;
while(q.length>1&&guard++<10){if(isz(q[q.length-1])){rs.push(R(0));q=defl(q,R(0));continue}
var L=1;q.forEach(function(c){L=L*c[1]/g(L,c[1])});var ints=q.map(function(c){return c[0]*(L/c[1])});
var f=null;divs(ints[ints.length-1]).forEach(function(pp){divs(ints[0]).forEach(function(qq){[1,-1].forEach(function(sg){var r=R(sg*pp,qq);if(!f&&isz(ev(q,r)))f=r})})});
if(!f)break;rs.push(f);q=defl(q,f)}
return {rs:rs,rest:q}}
function rref(M){M=M.map(function(r){return r.slice()});var rows=M.length,cols=M[0].length,piv=[],r=0;
for(var c=0;c<cols&&r<rows;c++){var k=-1;for(var i=r;i<rows;i++)if(!isz(M[i][c])){k=i;break}if(k<0)continue;var t=M[k];M[k]=M[r];M[r]=t;
var pv=M[r][c];M[r]=M[r].map(function(x){return dv(x,pv)});for(var i2=0;i2<rows;i2++)if(i2!==r&&!isz(M[i2][c])){var f=M[i2][c];M[i2]=M[i2].map(function(x,j){return sub(x,mul(f,M[r][j]))})}piv.push(c);r++}
return {M:M,piv:piv}}
function nullb(M){var o=rref(M),n=M[0].length,free=[];for(var c=0;c<n;c++)if(o.piv.indexOf(c)<0)free.push(c);
return free.map(function(fc){var v=[];for(var j=0;j<n;j++)v.push(R(j===fc?1:0));o.piv.forEach(function(pc,i){v[pc]=R(-o.M[i][fc][0],o.M[i][fc][1])});
var L=1;v.forEach(function(x){L=L*x[1]/g(L,x[1])});var w=v.map(function(x){return x[0]*(L/x[1])});var G=0;w.forEach(function(x){G=g(G,x)});return w.map(function(x){return x/G})})}
function I(n){var o=[];for(var i=0;i<n;i++){o.push([]);for(var j=0;j<n;j++)o[i].push(R(i===j?1:0))}return o}
function mm(A,B){var n=A.length;return A.map(function(r,i){return B[0].map(function(_,j){var s=R(0);for(var k=0;k<n;k++)s=add(s,mul(A[i][k],B[k][j]));return s})})}
function shift(A,l){return A.map(function(r,i){return r.map(function(x,j){return i===j?sub(x,l):x})})}
function lshift(A,l){return A.map(function(r,i){return r.map(function(x,j){return i===j?sub(l,x):R(-x[0],x[1])})})}
function iszM(A){return A.every(function(r){return r.every(isz)})}
var SUP={'2':'²','3':'³'};
function pstr(p){var d=p.length-1,s='';p.forEach(function(c,i){if(isz(c))return;var e=d-i,neg=c[0]<0,a=R(Math.abs(c[0]),c[1]);var cs=(e>0&&a[0]===1&&a[1]===1)?'':fs(a);var term=cs+(e>0?'t'+(e>1?SUP[e]:''):'');s+=(s===''?(neg?'−':''):(neg?' − ':' + '))+term});return s||'0'}
function fac(r){return isz(r)?'t':(r[0]<0?'(t + '+fs(R(-r[0],r[1]))+')':'(t − '+fs(r)+')')}
function analyze(A){var n=A.length,out=[];var p=charpoly(A);out.push('1) p(t) = det(tI − [T]) = '+pstr(p));
var o=roots(p);var ds=[],ma=[];o.rs.forEach(function(r){var k=-1;ds.forEach(function(x,i){if(eq(x,r))k=i});if(k<0){ds.push(r);ma.push(1)}else ma[k]++});
var fact=ds.map(function(r,i){return fac(r)+(ma[i]>1?SUP[ma[i]]:'')}).join('');var rest=o.rest,cpx=false,irr=[];
if(rest.length===3){var a=rest[0][0]/rest[0][1],b=rest[1][0]/rest[1][1],c=rest[2][0]/rest[2][1],D=b*b-4*a*c;fact+='('+pstr(rest)+')';if(D<0)cpx=true;else irr=[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)]}
out.push('2) Fatorado: p(t) = '+fact);
var ev2=ds.map(function(r,i){return fs(r)+' (ma = '+ma[i]+')'});irr.forEach(function(x){ev2.push('≈ '+x.toFixed(3)+' (ma = 1, irracional)')});
out.push('3) Autovalores reais: '+(ev2.length?ev2.join(', '):'nenhum')+(cpx?' — sobram raízes complexas':''));
var ok=!cpx,smg=irr.length;
ds.forEach(function(r,i){var M=lshift(A,r),rk=rref(M).piv.length,mg=n-rk;smg+=mg;if(mg<ma[i])ok=false;var B=nullb(M);
out.push('4) λ = '+fs(r)+': posto(λI − [T]) = '+rk+' ⇒ mg = '+n+' − '+rk+' = '+mg+(mg<ma[i]?' < ma = '+ma[i]+' ✗':' = ma ✓')+'. Base de Vλ: {'+B.map(function(v){return '('+v.join(', ')+')'}).join(', ')+'}')});
if(irr.length)out.push('   (autovalores irracionais: mg = ma = 1; resolva (λI − [T])v = 0 à mão)');
out.push('5) Soma das mg = '+smg+(cpx?' (há raízes complexas)':'')+' e n = '+n+' ⇒ '+(ok&&smg===n?'DIAGONALIZÁVEL':'NÃO diagonalizável'));
if(ok&&smg===n){var dg=[];ds.forEach(function(r,i){for(var k=0;k<ma[i];k++)dg.push(fs(r))});irr.forEach(function(x){dg.push('≈'+x.toFixed(3))});out.push('   D = diag('+dg.join(', ')+'), P = autovetores nas colunas, na mesma ordem')}
var combos=[[]];ds.forEach(function(r,i){var nc=[];combos.forEach(function(c){for(var l=1;l<=ma[i];l++)nc.push(c.concat([l]))});combos=nc});
combos.sort(function(x,y){return x.reduce(function(s,v){return s+v},0)-y.reduce(function(s,v){return s+v},0)});var tests=[],found=null;
combos.forEach(function(c){if(found)return;var P=I(n);ds.forEach(function(r,i){for(var k=0;k<c[i];k++)P=mm(P,shift(A,r))});
if(rest.length===3){var Q=mm(A,A).map(function(row,i){return row.map(function(x,j){var y=add(x,mul(dv(rest[1],rest[0]),A[i][j]));return i===j?add(y,dv(rest[2],rest[0])):y})});P=mm(P,Q)}
var name=ds.map(function(r,i){return fac(r)+(c[i]>1?SUP[c[i]]:'')}).join('')+(rest.length===3?'('+pstr(rest.map(function(x){return dv(x,rest[0])}))+')':'');var z=iszM(P);tests.push(name+(z?' anula ✓':' não anula ✗'));if(z)found=name});
out.push('6) Minimal (testando do menor grau): '+tests.join('; ')+' ⇒ m(t) = '+found);
return out}


var CEX={'A25 modelo':[[-3,4],[-1,2]],'A25/26 ex.2':[[7,1,-2],[-3,3,6],[2,2,2]],'A26 ex.3':[[4,2,0],[-1,1,0],[0,1,2]],'A27 ex.2':[[2,0,1],[0,3,1],[0,0,3]],'A25 P1':[[0,1],[1,0]],'A24 ex.2':[[3,4],[2,3]],'Prova manhã Q4':[[2,0,0],[1,0,2],[-1,2,0]],'Prova tarde Q4':[[4,1,0],[1,4,-5],[0,0,3]],'Reposição tarde Q4':[[1,2,1],[-1,3,1],[0,2,2]],'Simulado Q4':[[3,0,0],[2,1,0],[-1,2,1]]};
window.VIZ.calc=function(el,cfg){var h=window.VZU.h,box=h('div',{class:'calc'});el.appendChild(box);var n=2;
 box.innerHTML='<div class="row"><b>Matriz [T]α</b><button type="button" class="btn ghost" id="c2">2×2</button><button type="button" class="btn ghost" id="c3">3×3</button></div><div id="cg" class="cg"></div><div class="row wrap" id="cx"></div><button type="button" class="btn" id="cgo">Calcular passo a passo</button><ol class="cout" id="co"></ol>';
 function grid(m){if(m)n=m.length;var s='';for(var i=0;i<n;i++){for(var j=0;j<n;j++)s+='<input id="m'+i+j+'" value="'+(m?m[i][j]:(i===j?1:0))+'">'}var g=box.querySelector('#cg');g.style.gridTemplateColumns='repeat('+n+',64px)';g.innerHTML=s;box.querySelector('#co').innerHTML=''}
 function pr(s){s=(s||'0').trim().replace('−','-');var p=s.split('/');var a=parseInt(p[0],10),b=p.length>1?parseInt(p[1],10):1;if(isNaN(a)||isNaN(b)||b===0)throw new Error('Entrada inválida: '+s);return R(a,b)}
 function run(){var o=box.querySelector('#co');o.innerHTML='';try{var A=[];for(var i=0;i<n;i++){A.push([]);for(var j=0;j<n;j++)A[i].push(pr(box.querySelector('#m'+i+j).value))}analyze(A).forEach(function(l){var li=document.createElement('li');li.textContent=l.replace(/^\d\)\s*/,'').replace(/^\s+/,'');if(/DIAGONALIZÁVEL|anula ✓ ⇒/.test(l))li.className='hl';o.appendChild(li)})}catch(e){o.textContent=e.message}}
 box.querySelector('#c2').onclick=function(){n=2;grid()};box.querySelector('#c3').onclick=function(){n=3;grid()};box.querySelector('#cgo').onclick=run;
 var cx=box.querySelector('#cx');Object.keys(CEX).forEach(function(k){var b=document.createElement('button');b.type='button';b.className='chipb';b.textContent=k;b.onclick=function(){grid(CEX[k]);run()};cx.appendChild(b)});
 var st=(cfg&&cfg.ex&&CEX[cfg.ex])||CEX['A25 modelo'];grid(st);run()};

})();
