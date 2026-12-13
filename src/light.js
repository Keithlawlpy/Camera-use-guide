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
function lNext(e){if(lday!==0)return'';const n=new Date(),W=[[e.b1,e.g1,'blue'],[e.g1,e.g1e,'gold'],[e.g2,e.g2e,'gold'],[e.g2e,e.b2e,'blue']].filter(w=>w[0]&&w[1]);
const nm={gold:L('Golden hour','黃金時刻'),blue:L('Blue hour','藍調時刻')};
for(const [s,f,k] of W){if(n>=s&&n<f)return `<p class="lnow ${k}"><b>${t(nm[k])} ${t(L('now','進行中'))}</b> · ${t(L('until','直到'))} ${lFmt(f)} (${lDur(f-n)})</p>`;
if(n<s)return `<p class="lnow"><b>${t(nm[k])}</b> ${t(L('in','還有'))} ${lDur(s-n)} · ${lFmt(s)}</p>`}
return `<p class="lnow">${t(L('Good light is over for today. Check tomorrow.','今日的靚光已過。看看明天。'))}</p>`}
function lightCard(){return `<section class="light" id="light" aria-live="polite"></section>`}
function lightDraw(){const el=$('light');if(!el)return;const e=lEvents(),cs=LCITY[ctry]||LCITY.jp,c=lCity(),d=lDate();
const day=new Intl.DateTimeFormat(lang==='z'?'zh-Hant':'en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(d);
const band=(a,b,k)=>a&&b?`<i class="${k}" style="left:${(lPos(a)*100).toFixed(2)}%;width:${Math.max(0,(lPos(b)-lPos(a))*100).toFixed(2)}%"></i>`:'';
const nowx=lday===0?`<i class="nowm" style="left:${(lPos(new Date())*100).toFixed(2)}%"></i>`:'';
const row=(k,a,b,lab)=>`<li class="${k}"><span class="mono">${lFmt(a)}–${lFmt(b)}</span><b>${t(lab)}</b></li>`;
const iso=d.toISOString().slice(0,10);
el.innerHTML=`<div class="lh"><span class="mono">${t(L('Light planner','光線計劃'))} · ${t(L(c[0],c[1]))} · ${day}</span><h3>${t(L('When is the good light?','幾時有靚光？'))}</h3></div>
${lNext(e)}
<div class="lbar" aria-hidden="true">${band(e.b1,e.g1,'blue')}${band(e.g1,e.g1e,'gold')}${band(e.g1e,e.g2,'day')}${band(e.g2,e.g2e,'gold')}${band(e.g2e,e.b2e,'blue')}${nowx}</div>
<div class="lax mono" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
<ol class="lrows">${row('blue',e.b1,e.g1,L('Blue hour','藍調時刻'))}${row('gold',e.g1,e.g1e,L('Golden hour · sunrise '+lFmt(e.rise),'黃金時刻 · 日出 '+lFmt(e.rise)))}${row('gold',e.g2,e.g2e,L('Golden hour · sunset '+lFmt(e.set),'黃金時刻 · 日落 '+lFmt(e.set)))}${row('blue',e.g2e,e.b2e,L('Blue hour','藍調時刻'))}</ol>
<div class="lctl">${cs.length>1?`<div class="seg" role="group" aria-label="${t(L('City','城市'))}">${cs.map((x,i)=>`<button type="button" data-lc="${i}" aria-pressed="${i===lcity}">${t(L(x[0],x[1]))}</button>`).join('')}</div>`:''}
<div class="seg" role="group" aria-label="${t(L('Day','日子'))}"><button type="button" data-ld="0" aria-pressed="${lday===0}">${t(L('Today','今日'))}</button><button type="button" data-ld="1" aria-pressed="${lday===1}">${t(L('Tomorrow','明日'))}</button><label class="ldate"><span class="mono">${t(L('Trip day','旅程日'))}</span><input type="date" id="ldate" value="${iso}"></label></div></div>
<p class="sub">${t(L('Golden hour: soft warm side light, set WB to DAYLIGHT so the camera keeps the warmth.','黃金時刻：柔和暖色側光，白平衡設 DAYLIGHT，相機才不會把暖色抵銷。'))} <a href="#s-sun" data-go="sun">${t(L('Golden light scene ›','黃金光線場景 ›'))}</a><br>${t(L('Blue hour: deep blue sky with lights on, brace the camera or raise ISO.','藍調時刻：深藍天空加燈光，相機要靠穩或提高 ISO。'))} <a href="#s-night" data-go="night">${t(L('Night scene ›','夜景場景 ›'))}</a></p>`}
function lightClick(e){const a=e.target.closest('[data-lc],[data-ld]');if(!a||!a.closest('#light'))return false;
if(a.dataset.lc!=null){lcity=+a.dataset.lc;ls.set('xs20-lcity2',lcity)}else lday=+a.dataset.ld;lightDraw();return true}
document.addEventListener('change',e=>{if(e.target.id!=='ldate'||!e.target.value)return;const t0=new Date(lToday()+'T12:00:00Z'),t1=new Date(e.target.value+'T12:00:00Z');lday=Math.round((t1-t0)/864e5);lightDraw()});
