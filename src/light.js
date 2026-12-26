/* ---- Light planner: golden + blue hour for the chosen city and day (idea from PhotoPills). Offline, NOAA sun maths. ---- */
const LCITY={jp:[['Tokyo','東京',35.68,139.69],['Hokkaido','北海道',43.06,141.35],['Kyoto','京都',35.01,135.77]],hk:[['Hong Kong','香港',22.30,114.17]],uk:[['London','倫敦',51.51,-0.13],['Bristol','布里斯托',51.45,-2.59],['Wales','威爾斯',51.48,-3.18],['Edinburgh','愛丁堡',55.95,-3.19]]};
let lcity=+(ls.get('xs20-lcity2')||0),lday=0;
const lTZ=()=>(TZ[ctry]||TZ.jp)[0];
const lCity=()=>{const a=LCITY[ctry]||LCITY.jp;if(lcity>=a.length)lcity=0;return a[lcity]};
/* Y-M-D today in the city's own time zone */
function lToday(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:lTZ(),year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p}
function lDate(){const d=new Date(lToday()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+lday);return d}
/* minutes after 00:00 UTC on that date when the sun crosses altitude h (deg); am=true for morning */
function sunCross(d,lat,lon,h,am){const R=Math.PI/180,doy=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5;
const g=2*Math.PI/365*(doy-1);
const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
const c=(Math.sin(h*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec));if(c>1||c<-1)return null;
const H=Math.acos(c)/R,noon=720-4*lon-eq;return noon+(am?-4*H:4*H)}
function lEvents(){const [, ,lat,lon]=lCity(),d=lDate(),b=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate());
const at=(h,am)=>{const m=sunCross(d,lat,lon,h,am);return m==null?null:new Date(b+m*6e4)};
return{b1:at(-6,1),g1:at(-4,1),rise:at(-.833,1),g1e:at(6,1),g2:at(6,0),set:at(-.833,0),g2e:at(-4,0),b2e:at(-6,0)}}
const lFmt=x=>x?new Intl.DateTimeFormat('en-GB',{timeZone:lTZ(),hour:'2-digit',minute:'2-digit'}).format(x):'—';
/* fraction of the local day (0..1) for the timeline */
function lPos(x){if(!x)return 0;const p=new Intl.DateTimeFormat('en-GB',{timeZone:lTZ(),hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(x);const H=+p.find(q=>q.type==='hour').value,M=+p.find(q=>q.type==='minute').value;return (H*60+M)/1440}
const lDur=ms=>{const m=Math.round(ms/6e4);return m<60?`${m} min`:`${Math.floor(m/60)}h ${m%60}m`};
function sunPar(d){const doy=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5,g=2*Math.PI/365*(doy-1);
return{eq:229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g)),dec:0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g)}}
/* sun altitude (deg) at m minutes after 00:00 UTC of date d */
function sunAlt(d,lat,lon,m){const R=Math.PI/180,{eq,dec}=sunPar(d),H=(m-(720-4*lon-eq))/4;return Math.asin(Math.sin(lat*R)*Math.sin(dec)+Math.cos(lat*R)*Math.cos(dec)*Math.cos(H*R))/R}
const LNM={gold:L('Golden hour','黃金時刻'),blue:L('Blue hour','藍調時刻')};
/* the next good light, as {k, html, short} */
function lNext(e){const n=new Date(),W=[[e.b1,e.g1,'blue'],[e.g1,e.g1e,'gold'],[e.g2,e.g2e,'gold'],[e.g2e,e.b2e,'blue']].filter(w=>w[0]&&w[1]);
if(lday===0)for(const [s,f,k] of W){
 if(n>=s&&n<f)return{k,html:`<em>${t(LNM[k])}</em> ${t(L('now, until','進行中，直到'))} ${lFmt(f)}`,short:`${t(LNM[k])} ${t(L('now','進行中'))} · ${t(L('until','至'))} ${lFmt(f)}`};
 if(n<s)return{k,html:`<em>${t(LNM[k])}</em> ${t(L('in','還有'))} ${lDur(s-n)}`,short:`${t(LNM[k])} ${t(L('in','還有'))} ${lDur(s-n)} · ${lFmt(s)}`}}
if(lday!==0)return{k:'gold',html:`${t(L('Evening','黃昏'))} <em>${t(LNM.gold)}</em> ${lFmt(e.g2)}`,short:''};
return{k:'off',html:t(L('Good light is over for today.','今日的靚光已過。')),short:t(L('Good light is over. Tomorrow ','今日靚光已過。明日 '))+lFmt(new Date(+e.g1+864e5))}}
let lsel=null;/* minute of the local day picked on the curve; null = now */
function lightCard(){return `<section class="light" id="light"></section>`}
const LW=360,LH=176,LTOP=14,LBOT=146;
function lGeo(){const [, ,lat,lon]=lCity(),d=lDate(),b=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate());
let off=lPos(new Date(b))*1440;if(off>720)off-=1440;
const alt=m=>sunAlt(d,lat,lon,m-off);let mx=-90;for(let m=0;m<=1440;m+=10)mx=Math.max(mx,alt(m));
const top=Math.max(mx+4,12),bot=-30,sq=a=>a<-6?-6-22*(1-Math.exp((a+6)/22)):a,/* deep night is squeezed so the sun stays on the chart */y=a=>LTOP+(top-sq(a))/(top-bot)*(LBOT-LTOP);
return{alt,y,x:m=>m/1440*LW}}
function lPhase(a){return a>6?L('☀️ Daylight','☀️ 日光'):a>-4?L('🌅 Golden hour','🌅 黃金時刻'):a>-6?L('🌌 Blue hour','🌌 藍調時刻'):L('🌙 Night','🌙 夜晚')}
function lFmtM(m){m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function lSkySvg(){const G=lGeo(),{y,x,alt}=G;let p='';for(let m=0;m<=1440;m+=8)p+=(m?'L':'M')+x(m).toFixed(1)+' '+y(alt(m)).toFixed(1);
const band=(a,b,c)=>`<rect class="${c}" x="0" y="${y(b).toFixed(1)}" width="${LW}" height="${(y(a)-y(b)).toFixed(1)}"/>`;
const hz=y(0).toFixed(1);
return `<svg viewBox="0 0 ${LW} ${LH}" role="img" aria-label="${t(L('The sun\'s height through the day','太陽一日的高度'))}"><defs><clipPath id="lup"><rect x="0" y="0" width="${LW}" height="${hz}"/></clipPath></defs>
${band(-6,-4,'band-b')}${band(-4,6,'band-g')}
${[0,6,12,18,24].map(h=>`<line class="tick" x1="${x(h*60)}" x2="${x(h*60)}" y1="${LTOP-6}" y2="${LBOT+4}"/><text x="${x(h*60)}" y="${LH-8}" text-anchor="${h===0?'start':h===24?'end':'middle'}">${String(h).padStart(2,'0')}</text>`).join('')}
<line class="hz" x1="0" x2="${LW}" y1="${hz}" y2="${hz}"/>
<path class="curve-n" d="${p}"/><path class="curve" d="${p}" clip-path="url(#lup)"/>
${lday===0?`<line class="nowl" id="lnowl" x1="0" x2="0" y1="${LTOP-6}" y2="${LBOT+4}"/>`:''}
<g id="lsun"><circle class="sun-r" r="11"/><circle class="sun" r="5.5"/></g></svg>`}
let lShown=null,lRun=0;
function lMoveSun(m){lShown=m;const el=$('light');if(!el)return;const G=lGeo(),s=el.querySelector('#lsun');if(!s)return;const a=G.alt(m);
s.setAttribute('transform',`translate(${G.x(m).toFixed(1)} ${G.y(a).toFixed(1)})`);
const bk=el.closest('.blk');if(bk)bk.dataset.ph=a>6?'day':a>-4?'gold':a>-6?'blue':'night';
const r=el.querySelector('.sky-read');if(r)r.innerHTML=`<b>${lFmtM(m)}</b><span>${t(lPhase(a))}</span>`}
function lNowM(){return lPos(new Date())*1440}
function lightDraw(){const el=$('light');if(!el)return;const e=lEvents(),cs=LCITY[ctry]||LCITY.jp,c=lCity(),d=lDate();
const day=new Intl.DateTimeFormat(lang==='z'?'zh-Hant':'en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(d);
const row=(k,a,b,lab)=>`<li class="${k}"><span class="mono">${lFmt(a)}–${lFmt(b)}</span><b>${t(lab)}</b></li>`;
const iso=d.toISOString().slice(0,10),nx=lNext(e);
el.innerHTML=`<div class="lctl">${cs.length>1?`<div class="seg" role="group" aria-label="${t(L('City','城市'))}">${cs.map((x,i)=>`<button type="button" data-lc="${i}" aria-pressed="${i===lcity}">${t(L(x[0],x[1]))}</button>`).join('')}</div>`:''}
<div class="seg" role="group" aria-label="${t(L('Day','日子'))}"><button type="button" data-ld="0" aria-pressed="${lday===0}">${t(L('Today','今日'))}</button><button type="button" data-ld="1" aria-pressed="${lday===1}">${t(L('Tomorrow','明日'))}</button></div><label class="ldate"><span>${t(L('Trip day','旅程日'))}</span><input type="date" id="ldate" value="${iso}"></label></div><div class="ll"><p class="lab-k">${t(L(c[0],c[1]))} · ${day}</p><p class="lnow">${nx.html}</p>
<div class="sky" id="sky">${lSkySvg()}</div><div class="sky-read" aria-live="polite"></div>
<p class="note">👆 ${t(L('Drag the sun','拖動太陽'))}</p></div>
<div class="lright"><ol class="lrows">${row('blue',e.b1,e.g1,L('🌌 Blue','🌌 藍調'))}${row('gold',e.g1,e.g1e,L('🌅 Golden','🌅 黃金'))}${row('gold',e.g2,e.g2e,L('🌇 Golden','🌇 黃金'))}${row('blue',e.g2e,e.b2e,L('🌌 Blue','🌌 藍調'))}</ol>

</div>`;
const m0=lday===0?lNowM():(lsel??(lPos(e.g2)*1440||960));if(lday===0){const nl=el.querySelector('#lnowl');if(nl){const x=(lNowM()/1440*LW).toFixed(1);nl.setAttribute('x1',x);nl.setAttribute('x2',x)}}
lMoveSun(lsel??m0);if(el.classList.contains('on')||!document.documentElement.classList.contains('rvon'))el.querySelectorAll('.ink').forEach(x=>x.classList.add('on'));
const sky=el.querySelector('#sky');let drag=false;const pick=ev=>{const r=sky.getBoundingClientRect();const m=Math.max(0,Math.min(1440,(ev.clientX-r.left)/r.width*1440));lsel=m;lMoveSun(m)};
sky.addEventListener('pointerdown',ev=>{drag=true;lRun++;sky.classList.add('drag');sky.setPointerCapture(ev.pointerId);pick(ev)});
sky.addEventListener('pointermove',ev=>{if(drag)pick(ev)});
const drop=()=>{drag=false;sky.classList.remove('drag')};sky.addEventListener('pointerup',drop);sky.addEventListener('pointercancel',drop)}
function lightClick(e){const a=e.target.closest('[data-lc],[data-ld]');if(!a||!a.closest('#light'))return false;
if(a.dataset.lc!=null){lcity=+a.dataset.lc;ls.set('xs20-lcity2',lcity);nowAgain()}else lday=+a.dataset.ld;const m0=lShown;lsel=null;keep(lightDraw);const m1=lShown;
/* the sun glides along its curve from the old day or city to the new one */
if(!RM.matches&&m0!=null&&Math.abs(m1-m0)>2){const t0=performance.now(),id=++lRun;const f=n=>{if(id!==lRun)return;const k=Math.min(1,(n-t0)/280),e=k<.5?2*k*k:1-2*(1-k)*(1-k);lMoveSun(m0+(m1-m0)*e);if(k<1)requestAnimationFrame(f)};lMoveSun(m0);requestAnimationFrame(f)}
return true}
document.addEventListener('change',e=>{if(e.target.id!=='ldate'||!e.target.value)return;const t0=new Date(lToday()+'T12:00:00Z'),t1=new Date(e.target.value+'T12:00:00Z');lday=Math.round((t1-t0)/864e5);lsel=null;lightDraw()});
