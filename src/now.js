/* ---- "Right now" card: pick the light and the subject, get 3 big settings ---- */
const NOWL=[['sun',L('☀️ Sunny','☀️ 晴')],['shade',L('☁️ Cloudy','☁️ 陰')],['snow',L('❄️ Snow','❄️ 雪')],['dusk',L('🌙 Night','🌙 夜')],['indoor',L('🏠 Indoors','🏠 室內')]];
const NOWS=[['place',L('🏞️ A place','🏞️ 景物')],['people',L('🧑 People','🧑 人物')],['move',L('🏃 Something moving','🏃 移動中')]];
let nowL='',nowS=ls.get('xs20-nows')||'place',nowDark=false;
/* Night chooses itself once the sun is down in the chosen city, and the last daytime light comes back after sunrise. A tap counts for two hours. */
const nowSun=()=>{const [,,la,lo]=lCity(),n=new Date();return sunAlt(new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),12)),la,lo,n.getUTCHours()*60+n.getUTCMinutes())<-.833};
const nowAuto=()=>{const last=ls.get('xs20-nowl'),mine=last&&Date.now()-(+ls.get('xs20-nowat')||0)<72e5,day=ls.get('xs20-nowday')||'sun';
 nowDark=nowSun();nowL=mine?last:last==='indoor'?last:nowDark?'dusk':last&&last!=='dusk'?last:day};
const nowWhy=()=>nowDark&&nowL==='dusk'?` <span>${t(L('the sun is down in '+lCity()[0],lCity()[1]+'已日落'))}</span>`:'';
const nowRows=()=>{
 const tele=lens==='50230',vid=mode==='video',dark=nowL==='dusk'||nowL==='indoor';
 // ISO: matches the AUTO1/2/3 set-up on the Basics tab (max 800 / 3200 / 12800)
 const iso=nowL==='dusk'||(nowL==='indoor'&&nowS==='move')?'AUTO3':nowL==='indoor'||(nowL==='shade'&&(nowS==='move'||tele))?'AUTO2':'AUTO1';
 const ec={sun:nowS==='people'?['0',L('+⅔ if their back is to the sun','如果背向太陽 +⅔')]:['0',L('−⅓ if the sky is very bright','天空很亮時 −⅓')],
  shade:['+⅓',L('Grey light often comes out dull','陰天光線容易拍得暗淡')],
  snow:['+1',L('Up to +1⅔ if snow looks grey','雪看起來灰就加到 +1⅔')],
  dusk:nowS==='place'?['−⅔',L('Keeps night dark and lights unblown','保持夜色，燈光不過曝')]:['0',L('−⅓ to −⅔ for neon','霓虹燈下 −⅓ 至 −⅔')],
  indoor:['0',L('+⅓ by a bright window','近光猛窗邊 +⅓')]}[nowL];
 let first;
 if(vid){
  first=[L('Shutter','快門'),'1/50',L('Double your frame rate (25P). West Japan 30P: 1/60','快門 = 兩倍幀率（25P）。西日本 30P：1/60')];
 }else if(nowS==='move'){
  first=[L('Mode','模式'),'S · '+(dark?'1/250':'1/500'),dark?L('Front dial. Freezes walking people in low light','前撥盤。暗光下凝住行人'):L('Front dial. Freezes kids, trams, trains','前撥盤。凝住小朋友、電車、火車')];
 }else if(nowS==='people'){
  first=[L('Mode','模式'),'A · '+(tele?t(L('widest','最大光圈')):'f/2.8–4'),tele?L('Zoom in to 100mm+ and step back: soft background','拉到 100mm 以上再退後：背景柔化'):L('Aperture ring. Soft background, sharp face','光圈環。背景柔、人臉清')];
 }else{
  first=[L('Mode','模式'),'A · '+(dark?(tele?t(L('widest','最大光圈')):'f/2.8'):'f/8'),dark?L('Brace on a rail or wall','靠住欄杆或牆'):L('Sharp from near to far','由近到遠都清晰')];
 }
 return [first,[L('ISO','ISO'),iso,L('ISO button','ISO 按鈕')],[L('Exp. comp','曝光補償'),ec[0],ec[1]]];
};
const nowScene=()=>{const id=nowS==='move'?'move':nowS==='people'&&(nowL==='sun'||nowL==='shade')?'family':{sun:'sun',shade:'overcast',snow:'snow',dusk:'night',indoor:'indoor'}[nowL];return SCN[ctry].includes(id)?id:null};
const BRUSH='<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 8.5C14 6.2 27 9.6 41 7.4S70 5.6 84 7.2 96 6 99 5.2"/></svg>';
const nowEv=v=>{const m=String(v).replace('−','-').match(/^([+-]?)(\d*)([⅓⅔]?)/);if(!m)return 0;let x=(+m[2]||0)+(m[3]==='⅓'?1/3:m[3]==='⅔'?2/3:0);return m[1]==='-'?-x:x};
const nowVf=()=>{const rows=nowRows(),ev=nowEv(t(rows[2][1]));
 return `<div class="vf-row">${rows.map(([k,v,n])=>{const p=t(v).split(' · ');return `<div><span class="k">${t(k)}</span><span class="v">${p.length>1?`<small>${p[0]}</small>${p[1]}`:p[0]}</span></div>`}).join('')}</div>
<div class="scale" aria-hidden="true">${['−3','−2','−1','0','+1','+2','+3'].map(x=>`<span>${x}</span>`).join('')}<i style="left:${(50+ev/6*100).toFixed(1)}%"></i></div>`};
const nowGo=()=>{const sc=nowScene(),o=sc&&S.find(x=>x.id===sc);return o?`<button class="now-go" type="button" data-go="${sc}">${t(L('More for','更多：'))} ${t(ov(o,'n'))} ›</button>`:''};
const nowInner=()=>`
<div class="vfw"><p class="glab">📷 ${t(L('Your settings','你的設定'))}<span id="nowwhy">${nowWhy()}</span></p><div class="vf" id="vf" aria-live="polite">${nowVf()}</div></div>
<div class="words"><span class="q">${t(L('Right now, the light is','此刻，光線是'))}</span><div class="wd" role="group" aria-label="${t(L('Light','光線'))}">${NOWL.map(([k,n],i)=>`${i?'<span class="sep" aria-hidden="true">·</span>':''}<button type="button" data-nl="${k}" aria-pressed="${nowL===k}">${t(n)}${BRUSH}</button>`).join('')}</div>
<span class="q">${t(L('and I am photographing','我想拍'))}</span><div class="wd" role="group" aria-label="${t(L('Subject','主體'))}">${NOWS.map(([k,n],i)=>`${i?'<span class="sep" aria-hidden="true">·</span>':''}<button type="button" data-ns="${k}" aria-pressed="${nowS===k}">${t(n)}${BRUSH}</button>`).join('')}</div><div id="nowgo">${nowGo()}</div></div>`;
const nowCard=()=>(nowAuto(),`<section class="today" id="now">${nowInner()}</section>`);
/* another city, or the page opened again after sunset */
const nowAgain=()=>{const c=$('now'),l=nowL,d=nowDark;if(!c)return;nowAuto();if(l!==nowL||d!==nowDark)c.innerHTML=nowInner()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)nowAgain()});
const nowClick=e=>{const a=e.target.closest('[data-nl],[data-ns]');if(!a)return false;
 if(a.dataset.nl){nowL=a.dataset.nl;ls.set('xs20-nowl',nowL);ls.set('xs20-nowat',Date.now());if(nowL!=='dusk'&&nowL!=='indoor')ls.set('xs20-nowday',nowL)}else{nowS=a.dataset.ns;ls.set('xs20-nows',nowS)}
 for(const b of a.parentNode.querySelectorAll('button'))b.setAttribute('aria-pressed',b===a);
 const v=$('vf');if(v){const was=[...v.querySelectorAll('.v')].map(x=>x.textContent),at=v.querySelector('.scale i').style.left;v.innerHTML=nowVf();
  v.querySelectorAll('.v').forEach((x,i)=>x.classList.toggle('ch',x.textContent!==was[i]));
  /* the needle starts from where it was and swings to the new value */
  const n=v.querySelector('.scale i'),to=n.style.left;if(at!==to){n.style.left=at;void n.offsetWidth;n.style.left=to}}const g=$('nowgo');if(g)g.innerHTML=nowGo();const y=$('nowwhy');if(y)y.innerHTML=nowWhy();return true};
