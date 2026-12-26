/* ---- Mockup B pieces for every tab: scrolling band, exposure mixer, grid try-on, pack route, scene progress ---- */
const band=words=>`<div class="band" aria-hidden="true"><div>${[0,1].map(()=>`<span>${words.map(([j,e,z])=>`${j} <em>●</em> ${lang==='z'?z:e} <em>●</em>`).join(' ')}</span>`).join('')}</div></div>`;

/* Basics: three sliders, one picture. Each stop away from f/8 · 1/125 · ISO 400 changes brightness. */
const MXA=[2.8,4,5.6,8,11,16],MXS=['1/1000','1/500','1/250','1/125','1/60','1/30','1/15','1/8','1/4'],MXI=[160,200,400,800,1600,3200,6400,12800];
let mx={a:3,s:3,i:2};
const mixer=()=>`<div class="mixer" id="mixer"><div class="mx-pic"><svg viewBox="0 0 320 200" aria-hidden="true">
<defs><filter id="mxb"><feGaussianBlur id="mxbg" stdDeviation="0"/></filter><filter id="mxm"><feGaussianBlur id="mxmv" stdDeviation="0 0"/></filter>
<pattern id="mxn" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="none"/><circle cx="1" cy="2" r=".8" fill="#fff"/><circle cx="4" cy="5" r=".7" fill="#000"/><circle cx="5" cy="1" r=".6" fill="#fff"/></pattern></defs>
<g id="mxall"><g filter="url(#mxb)"><rect width="320" height="200" fill="#9fb6c8"/><rect y="120" width="320" height="80" fill="#e8ecef"/>${[30,62,94,230,262,294].map((x,i)=>`<path d="M${x} 125 l-14 0 l14 -${40+i%3*12} l14 ${40+i%3*12}z" fill="#2f4a3c"/>`).join('')}<circle cx="250" cy="44" r="16" fill="#fff6d8"/></g>
<g filter="url(#mxm)"><circle cx="160" cy="92" r="13" fill="#2a1f1a"/><path d="M144 108h32l6 52h-44z" fill="#c13b22"/><rect x="146" y="160" width="10" height="26" fill="#2a1f1a"/><rect x="164" y="160" width="10" height="26" fill="#2a1f1a"/></g></g>
<rect id="mxnoise" width="320" height="200" fill="url(#mxn)" opacity="0"/></svg><span class="mono mx-tag" id="mxtag"></span></div>
<div class="mx-ax">${[['a',L('Aperture','光圈'),L('More blur','背景更朦'),L('All sharp','全部清楚'),MXA.length],['s',L('Shutter','快門'),L('Freeze','凝住'),L('Motion blur','動態模糊'),MXS.length],['i',L('ISO','ISO'),L('Clean','乾淨'),L('Grainy','顆粒多'),MXI.length]].map(([k,n,a,b,len])=>`<div class="ax"><div class="row"><b>${t(n)}</b><span class="mono" id="mxv-${k}"></span></div><input type="range" min="0" max="${len-1}" step="1" value="${mx[k]}" data-mx="${k}" aria-label="${t(n)}"><div class="ends mono"><span>${t(a)}</span><span>${t(b)}</span></div></div>`).join('')}</div>
<p class="mx-say" id="mxsay" aria-live="polite"></p></div>`;
const mixDraw=()=>{const el=$('mixer');if(!el)return;
 const ev=(mx.a-3)*-1+(mx.s-3)+(mx.i-2);/* stops brighter (+) or darker (−) than the middle */
 const b=Math.min(2.4,Math.max(.15,Math.pow(2,ev*.45)));
 $('mxall').style.filter=`brightness(${b.toFixed(2)})`;
 $('mxbg').setAttribute('stdDeviation',Math.max(0,(3-mx.a)*1.6).toFixed(1));
 $('mxmv').setAttribute('stdDeviation',`${Math.max(0,(mx.s-4)*2.2).toFixed(1)} 0`);
 $('mxnoise').setAttribute('opacity',Math.max(0,(mx.i-3)*.09).toFixed(2));
 $('mxv-a').textContent='f/'+MXA[mx.a];$('mxv-s').textContent=MXS[mx.s]+'s';$('mxv-i').textContent='ISO '+MXI[mx.i];
 const r=Math.round(ev);$('mxtag').textContent=r===0?t(L('Just right','剛好')):(r>0?'+':'−')+Math.abs(r)+' '+t(L(Math.abs(r)===1?'stop':'stops','級'));
 const tg=$('mxtag'),hit=r===0&&tg.classList.contains('off');tg.classList.toggle('off',r!==0);tg.classList.toggle('hit',hit||(r===0&&tg.classList.contains('hit')));
 $('mxsay').textContent=r===0?t(L('Balanced. Now each slider trades one look for another: move one, then fix the brightness with another.','平衡了。每條滑桿都是取捨：移動一條，再用另一條補回亮度。')):r>0?t(L('Too bright. Close the aperture, use a faster shutter or a lower ISO.','太亮。收細光圈、用較快的快門或降低 ISO。')):t(L('Too dark. Open the aperture, slow the shutter or raise ISO: each has a side effect.','太暗。開大光圈、放慢快門或提高 ISO：每個都有副作用。'))};

/* Frame: try the grid on a real photo */
let gridMode='thirds';
const gridTry=()=>`<div class="gtry"><div class="gtry-ph"><img src="photos/${COV[ctry]}.jpg" alt="" loading="lazy"><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true" id="gsvg"></svg></div>
<div class="seg" role="group">${[['thirds',L('Thirds','三分法')],['lines',L('Leading lines','引導線')],['center',L('Centre','置中')],['none',L('Off','關')]].map(([k,n])=>`<button type="button" data-grid="${k}" aria-pressed="${gridMode===k}">${t(n)}</button>`).join('')}</div></div>`;
const gridDraw=()=>{const s=$('gsvg');if(!s)return;const c='stroke="#fff" stroke-width="1.2" vector-effect="non-scaling-stroke"';
 s.innerHTML=gridMode==='thirds'?`<g ${c} stroke-dasharray="4 4"><line x1="100" y1="0" x2="100" y2="200"/><line x1="200" y1="0" x2="200" y2="200"/><line x1="0" y1="66.7" x2="300" y2="66.7"/><line x1="0" y1="133.3" x2="300" y2="133.3"/></g>${[[100,66.7],[200,66.7],[100,133.3],[200,133.3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#c13b22" stroke-width="2"/>`).join('')}`
 :gridMode==='lines'?`<g ${c}><line x1="0" y1="200" x2="150" y2="110"/><line x1="300" y1="200" x2="150" y2="110"/></g><circle cx="150" cy="110" r="6" fill="#c13b22"/>`
 :gridMode==='center'?`<g ${c}><line x1="150" y1="0" x2="150" y2="200"/><line x1="0" y1="100" x2="300" y2="100"/></g><rect x="110" y="70" width="80" height="60" fill="none" stroke="#c13b22" stroke-width="2"/>`:'';
 document.querySelectorAll('[data-grid]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.grid===gridMode))};

/* Pack: the route from home to the field, filling as you tick */
const packRoute=()=>`<div class="proute"><div class="row"><span class="mono" id="prt"></span><span class="mono" id="prp"></span></div><div class="pbar"><i id="prb"></i></div><div class="pstops mono">${[L('Home','家'),L('Bag','袋'),L('Out','出發'),L('Snow','雪地'),L('Back','回程')].map(x=>`<span>${t(x)}</span>`).join('')}</div></div>`;
const packDraw=()=>{const el=$('prb');if(!el)return;const all=[...document.querySelectorAll('#v-pack .ck input')],n=all.filter(x=>x.checked).length,p=all.length?Math.round(n/all.length*100):0;
 el.style.width=p+'%';$('prt').textContent=t(L('Ready','準備好'))+` ${n} / ${all.length}`;$('prp').textContent=p+'%';
 document.querySelectorAll('.pstops span').forEach((s,i)=>s.classList.toggle('on',p>=i*25))};

/* Scene: stop n of N, like a player */
const sceneProg=(i,n)=>`<div class="sprog"><span class="mono">${t(L('Scene','場景'))} ${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}</span><div class="pbar"><i style="width:${((i+1)/n*100).toFixed(1)}%"></i></div></div>`;

const bxClick=e=>{const g=e.target.closest('[data-grid]');if(g){gridMode=g.dataset.grid;gridDraw();return true}return false};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.mx;if(!k)return;mx[k]=+e.target.value;mixDraw()});
