'use strict';
/* ==========================================================================
   Math Practice Sheets — engine v3 for the single page (index.html).
   Data: curriculum-*.js files push themselves onto window.CURRICULUMS with a
   `grade` field (see curriculum-grade8.js header); any number of grades can
   be loaded and MIXED on one sheet (G7 reinforcement + G9 learning).
   Math renders as LaTeX via KaTeX \( … \); helpers emit plain-HTML fallbacks
   offline. Sheets are seedable: same seed → identical sheet (reprintable).
   Item marks: it.marks (default 2) drive [n marks] chips and the print Score.
   Styles: math.css (clients/math/docs/DESIGN.md v2.0).
   ========================================================================== */

/* ===== Seeded RNG (mulberry32); RNG is used by every helper below ===== */
let SEED=0,RNG=Math.random;
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ===== Core helpers (available inside every data expression) ===== */
const R=(a,b)=>Math.floor(RNG()*(b-a+1))+a,P=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b,N=x=>String(+x.toFixed(2)),sg=n=>n<0?`−${-n}`:`${n}`,sum=a=>a.reduce((x,y)=>x+y,0);
const usd=c=>'$'+(c/100).toFixed(2);
const until=(g,ok)=>{for(let i=0;i<500;i++){const x=g();if(ok(x))return x}return g()};
const TEX=()=>!!window.renderMathInElement;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fr=(n,d)=>TEX()?`\\(\\frac{${n}}{${d}}\\)`:`<span class="fr"><i>${n}</i><b>${d}</b></span>`;
const pw=(b,e)=>TEX()?`\\(${b}^{${e}}\\)`:`${b}<sup>${e}</sup>`;
const rt=(i,x)=>TEX()?(i==2?`\\(\\sqrt{${x}}\\)`:i==3?`\\(\\sqrt[3]{${x}}\\)`:x):(i==2?`√${x}`:`∛${x}`);
const fm=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d==1?`${n}`:fr(n,d)};
const mix=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d==1)return`${n}`;const w=Math.floor(n/d),r=n%d;return w?`${w}${fr(r,d)}`:fr(r,d)};
const pf=n=>{const f=[];for(let p=2;p*p<=n;p++)while(n%p==0){f.push(p);n/=p}if(n>1)f.push(n);return f};
const pfc=n=>{const c={};pf(n).forEach(x=>c[x]=(c[x]||0)+1);return c};
const pfStr=n=>Object.entries(pfc(n)).map(([p,e])=>e>1?pw(p,e):p).join(' × ');
const tbl=(xs,ys)=>`<table class="t"><tr><th>x</th>${xs.map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>y</th>${ys.map(y=>`<td>${y}</td>`).join('')}</tr></table>`;
const eq=(m,b)=>`y = ${m==1?'':m}x${b?(b>0?` + ${b}`:` − ${-b}`):''}`;
const tri=(a,b,c)=>`<br><svg class="tri" viewBox="-14 0 170 105" width="170"><polygon points="10,90 120,90 10,20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 80h10v10" fill="none" stroke="currentColor"/><text x="50" y="102" font-size="11" fill="currentColor">${a}</text><text x="-14" y="55" font-size="11" fill="currentColor">${b}</text><text x="72" y="45" font-size="11" fill="currentColor">${c}</text></svg>`;

function fracQ(d){
 const dens=[2,3,4,5,6,8,10,12],mixd=d==3,op=P(d==1?['+','−']:['+','−','×','÷']);
 const mk=()=>{const q=P(dens),n=R(1,q-1),w=mixd?R(1,4):0;return{n:w*q+n,d:q,disp:mixd?`${w}${fr(n,q)}`:fr(n,q)}};
 let A=mk(),B=mk();if(op=='−'&&A.n*B.d<B.n*A.d)[A,B]=[B,A];
 const s=[];let rn,rd;
 if(mixd)s.push(`Write as improper fractions: ${A.disp} = ${fr(A.n,A.d)} and ${B.disp} = ${fr(B.n,B.d)}`);
 if(op=='+'||op=='−'){const L=lcm(A.d,B.d),an=A.n*L/A.d,bn=B.n*L/B.d;s.push(`Common denominator is ${L}: ${fr(an,L)} ${op} ${fr(bn,L)}`);rn=op=='+'?an+bn:an-bn;rd=L;s.push(`${op=='+'?'Add':'Subtract'} the numerators: ${fr(rn,rd)}`)}
 else if(op=='×'){rn=A.n*B.n;rd=A.d*B.d;s.push(`Multiply numerators and denominators: ${fr(rn,rd)}`)}
 else{rn=A.n*B.d;rd=A.d*B.n;s.push(`Dividing = multiplying by the reciprocal: ${fr(A.n,A.d)} × ${fr(B.d,B.n)} = ${fr(rn,rd)}`)}
 s.push(`Simplify${rn>rd?' / write as a mixed number':''}: ${mix(rn,rd)}`);
 return{q:`Calculate: ${A.disp} ${op} ${B.disp}`,s,a:mix(rn,rd)};
}
function statsQ(){const n=R(5,7);let a=Array.from({length:n},()=>R(3,20));a[1]=a[0];a[n-1]+=(n-sum(a)%n)%n;const s=[...a].sort((x,y)=>x-y),t=sum(s),cn={};s.forEach(x=>cn[x]=(cn[x]||0)+1);const mx=Math.max(...Object.values(cn)),md=Object.keys(cn).filter(k=>cn[k]==mx),med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
 return{q:`Data set: ${a.join(', ')}. Find the mean, median, mode and range.`,s:[`Sorted: ${s.join(', ')}`,`Mean = ${fr(t,n)} = ${t/n}`,`Median = ${n%2?'the middle value':'the average of the two middle values'} = ${med}`,`Mode = most frequent = ${md.join(', ')}`,`Range = ${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}`],a:`Mean ${t/n}, median ${med}, mode ${md.join(', ')}, range ${s[n-1]-s[0]}`}}

/* ===== Template engine: {expr} inside q / s[] / a evaluates with item vars ===== */
let CATS=[],H={};
const ev=(e,S)=>new Function('H','S','with(H){with(S){return ('+e+')}}')(H,S);
const sub=(str,S)=>String(str).replace(/\{([^{}]+)\}/g,(m,e)=>{const r=ev(e,S);return Array.isArray(r)?r.join(', '):r});
function make(it,d){
 for(let tr=0;tr<300;tr++){const S={d};
  try{for(const k in it.v||{})S[k]=ev(it.v[k],S);
   if(it.ok&&!ev(it.ok,S))continue;
   if(it.r){const o=ev(it.r,S);o.marks=it.marks||o.marks||2;return o}
   return{q:sub(it.q,S),s:it.s.map(x=>sub(x,S)),a:sub(it.a,S),marks:it.marks||2};
  }catch(e){console.error('Bad template',it,e);return null}}
 return null}

/* ===== Catalog: multi-grade registry (latest load wins per grade) ===== */
function boot(){
 const raw=(window.CURRICULUMS||[]).concat(window.CURRICULUM?[window.CURRICULUM]:[]);
 const m=new Map();raw.forEach(c=>m.set(c.grade||0,c));
 CATS=[...m.values()].sort((a,b)=>a.grade-b.grade);
 H=CATS.reduce((acc,c)=>Object.assign(acc,c.helpers||{}),{fracQ,statsQ});
 document.getElementById('grd').innerHTML=CATS.map(c=>`<label class="grade-chip"><input type="checkbox" name="grd" value="${c.grade}" checked> Grade ${c.grade}</label>`).join('');
 document.getElementById('tps').innerHTML=CATS.map(c=>`<div class="tgroup"><h3>${esc(c.title)}</h3>${c.topics.map(t=>`<label><input type="checkbox" class="tp" value="${c.grade}:${t.id}" checked> ${esc(t.n)}</label>`).join('')}</div>`).join('');
 document.querySelectorAll('input[name=grd]').forEach(x=>x.addEventListener('change',()=>{document.querySelectorAll('.tgroup').forEach((g,i)=>g.style.display=CATS[i]&&CATS[i].grade===+x.value&&!x.checked?'none':'')}));
 if(!CATS.length){document.getElementById('out').innerHTML='<p>curriculum-grade8.js not found next to this file. Use “Load data file…”.</p>';return}
 const one=CATS.length===1;
 document.title=one?CATS[0].title:'BC Math – Mixed Grades';
 document.getElementById('title').textContent=(one?CATS[0].title:'BC Math')+' – Practice Generator';
 document.getElementById('ptitle').textContent=one?CATS[0].title+' Practice':'BC Math – Mixed Practice';
 document.getElementById('out').innerHTML='';}
const allT=v=>document.querySelectorAll('.tp').forEach(c=>c.checked=!!v);

/* ===== Generate: seedable, marks-summed, grade-tagged ===== */
function gen(){
 let s=parseInt(document.getElementById('seed').value,10);
 if(!(s>=0&&s<1e6))s=Math.floor(Math.random()*1e6);
 SEED=s;RNG=mulberry(s);document.getElementById('seed').value=String(s).padStart(6,'0');
 const grades=new Set([...document.querySelectorAll('input[name=grd]:checked')].map(x=>x.value));
 const ids=[...document.querySelectorAll('.tp:checked')].map(x=>x.value).filter(v=>grades.has(v.split(':')[0]));
 const cnt=Math.max(1,Math.min(30,+document.getElementById('cnt').value||5)),lv=+document.getElementById('lv').value;
 const multi=grades.size>1;let n=0,mk=0,h='';
 ids.forEach(key=>{const [g,id]=key.split(':'),c=CATS.find(x=>String(x.grade)===g);if(!c)return;
  const t=c.topics.find(x=>x.id==id),all=c.items.filter(i=>i.t==id),seen=new Set();
  h+=`<h2>${multi?`<span class="gt">Gr ${esc(g)}</span>`:''}${esc(t.n)}</h2>`;let local=0;
  for(let i=0,tr=0;i<cnt&&tr<80;tr++){const d=lv||R(1,3);let pool=all.filter(x=>(x.lv||1)<=d&&d<=(x.mx||3));if(!pool.length)pool=all;
   const o=make(P(pool),d);if(!o||seen.has(o.q))continue;seen.add(o.q);i++;n++;local++;mk+=o.marks;
   h+=`<div class="qa"><div class="q"><b>${n}.</b> ${o.q}<span class="marks">[${o.marks} mark${o.marks>1?'s':''}]</span></div><div class="space"></div><div class="sol"><b>Step by step</b><ol>${o.s.map(x=>`<li>${x}</li>`).join('')}</ol><b>Answer:</b> ${o.a}</div></div>`}
  if(!local)h+='<p class="note">No items for this topic at the selected level.</p>'});
 document.getElementById('out').innerHTML=h||'<p>Pick at least one topic.</p>';
 renderMath(document.getElementById('out'));
 document.getElementById('ptot').textContent=mk;}
function renderMath(el){
 if(window.renderMathInElement)renderMathInElement(el,{delimiters:[{left:'\\(',right:'\\)',display:false}],ignoredTags:['script','noscript','style','textarea','pre','code','svg'],throwOnError:false})}
function toggleAns(){const b=document.body.classList.toggle('show'),x=document.getElementById('ansbtn');x.setAttribute('aria-pressed',b);x.textContent=b?'Hide answers':'Show answers'}

/* ===== Theme: auto (system) | light | dark — print is always light (math.css) ===== */
const thmSet=t=>{if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;try{localStorage.setItem('mw-theme',t)}catch(e){}};
(()=>{let v;try{v=localStorage.getItem('mw-theme')}catch(e){}v=v||'auto';
 document.querySelectorAll('input[name=thm]').forEach(x=>{x.checked=x.value===v;x.addEventListener('change',()=>{if(x.checked)thmSet(x.value)})})})();

/* ===== Print: questions-only or answer key; both paginate per topic ===== */
function pr(k){if(!document.getElementById('out').children.length)gen();document.body.classList.toggle('key',!!k);window.print()}
window.onafterprint=()=>document.body.classList.remove('key');

/* ===== Data file loading: appends a grade; same grade replaces ===== */
document.getElementById('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{new Function(r.result)();boot()}catch(x){alert('Could not load data file: '+x.message)}};r.readAsText(f)};
boot();
/* deep links: index.html?seed=123456&gen=1 reproduces an exact sheet (waits for KaTeX) */
(()=>{const q=new URLSearchParams(location.search);if(q.get('seed')!==null)document.getElementById('seed').value=q.get('seed');const g=q.get('gen');if(g!=='1'&&g!=='')return;
 const run=()=>{if(CATS.length)gen()};
 if(window.renderMathInElement||document.readyState==='complete')run();else window.addEventListener('load',run,{once:true})})();
