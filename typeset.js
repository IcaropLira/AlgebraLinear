/* Tipografia matemática: transforma a notação escrita em texto ([T]^α_β, [v]α, v1, a0, (t − λ1)^l1, E11, M2×2, P2, Vλ, T_A)
   em índices e expoentes de verdade, em qualquer texto da página, inclusive o que aparece depois (via MutationObserver). */
(function(){
let RX;
try{
 const NL='(?<![A-Za-zÀ-ÿ])',NLD='(?<![A-Za-zÀ-ÿ0-9])',G='[αβγ][′\']?';
 RX=new RegExp([
  `\\]\\^\\{?(?<su>${G})\\}?_\\{?(?<sb>${G})\\}?`,
  `\\]_?\\{?(?:(?<bg>${G})|(?<bw>can|nova|antiga)(?![A-Za-zÀ-ÿ]))\\}?`,
  `\\^\\{?(?<ex>[A-Za-z0-9]{1,3})\\}?`,
  `${NLD}E(?<ed>[1-4]{2})(?![0-9])`,
  `M(?<md>[0-9]×[0-9])`,
  `${NLD}P(?<pd>[0-9]|n)(?![A-Za-zÀ-ÿ0-9])`,
  `${NLD}V(?<vd>λ[0-9]?|[0-9])(?![0-9])`,
  `${NL}(?<dv>[vwaxyλlmcbe])(?<dd>[0-9]{1,2})(?![0-9])`,
  `${NL}(?<lv>[vwaxyλlm])(?<li>[ijkmnr])(?![A-Za-zÀ-ÿ0-9])`,
  `${NL}(?<tl>[A-Za-z])_(?<ts>[A-Za-z0-9]{1,2})(?![A-Za-z0-9])`
 ].join('|'),'g');
}catch(e){return}
const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const sb=x=>`<sub>${x}</sub>`,sp=x=>`<sup>${x}</sup>`;
const ex=x=>{const m=x.match(/^([A-Za-z])([0-9a-z])$/);return sp(m?m[1]+sb(m[2]):x)};
const conv=t=>esc(t).replace(RX,(...a)=>{const g=a[a.length-1];
 if(g.su)return `]<span class="ix"><span>${g.su}</span><span>${g.sb}</span></span>`;
 if(g.bg)return ']'+sb(g.bg);if(g.bw)return ']'+sb(g.bw);
 if(g.ex)return ex(g.ex);
 if(g.ed)return 'E'+sb(g.ed);if(g.md)return 'M'+sb(g.md);if(g.pd)return 'P'+sb(g.pd);if(g.vd)return 'V'+sb(g.vd);
 if(g.dv)return g.dv+sb(g.dd);if(g.lv)return g.lv+sb(g.li);if(g.tl)return g.tl+sb(g.ts);return a[0]});
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CANVAS|CODE|PRE|TITLE|NOSCRIPT)$/;
const bad=n=>{for(let e=n.parentNode;e&&e!==document.body;e=e.parentNode){if(e.nodeType!==1)continue;if(SKIP.test(e.nodeName)||e.namespaceURI==='http://www.w3.org/2000/svg'||(e.classList&&(e.classList.contains('ts')||e.classList.contains('katex')||e.classList.contains('notex'))))return true}return false};
function run(root){if(!root)return;
 if(root.nodeType===3){one(root);return}
 if(root.nodeType!==1||bad(root)||SKIP.test(root.nodeName)||root.namespaceURI==='http://www.w3.org/2000/svg')return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())L.push(n);L.forEach(one)}
function one(n){const t=n.nodeValue;if(!t||t.length<2||!n.parentNode)return;RX.lastIndex=0;if(!RX.test(t))return;if(bad(n))return;RX.lastIndex=0;
 const h=conv(t);if(h===esc(t))return;const s=document.createElement('span');s.className='ts';s.innerHTML=h;n.parentNode.replaceChild(s,n)}
let Q=new Set(),pend=false;
const flush=()=>{pend=false;const L=[...Q];Q.clear();L.forEach(x=>{if(x.isConnected)run(x)})};
new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData')Q.add(m.target);else m.addedNodes.forEach(x=>{if(!(x.classList&&x.classList.contains('ts')))Q.add(x)})});if(!pend&&Q.size){pend=true;requestAnimationFrame(flush)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
run(document.body);
window.TYPESET=run;
})();
