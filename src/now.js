/* ---- "Right now" card: pick the light and the subject, get 3 big settings ---- */
const NOWL=[['sun',L('Sun','晴')],['shade',L('Cloud / shade','陰 / 陰影')],['snow',L('Snow','雪')],['dusk',L('Dusk / night','黃昏 / 夜')],['indoor',L('Indoors','室內')]];
const NOWS=[['place',L('Place','景物')],['people',L('People','人物')],['move',L('Moving','移動')]];
let nowL=ls.get('xs20-nowl')||'sun',nowS=ls.get('xs20-nows')||'place';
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
  first=[L('Mode','模式'),'A · '+(tele?L('widest','最大光圈'):'f/2.8–4'),tele?L('Zoom in to 100mm+ and step back: soft background','拉到 100mm 以上再退後：背景柔化'):L('Aperture ring. Soft background, sharp face','光圈環。背景柔、人臉清')];
 }else{
  first=[L('Mode','模式'),'A · '+(dark?(tele?L('widest','最大光圈'):'f/2.8'):'f/8'),dark?L('Brace on a rail or wall','靠住欄杆或牆'):L('Sharp from near to far','由近到遠都清晰')];
 }
 return [first,[L('ISO','ISO'),iso,L('ISO button','ISO 按鈕')],[L('Exp. comp','曝光補償'),ec[0],ec[1]]];
};
const nowScene=()=>{const id=nowS==='move'?'move':nowS==='people'&&(nowL==='sun'||nowL==='shade')?'family':{sun:'sun',shade:'overcast',snow:'snow',dusk:'night',indoor:'indoor'}[nowL];return SCN[ctry].includes(id)?id:null};
const nowInner=()=>{const sc=nowScene(),o=sc&&S.find(x=>x.id===sc);
 return `<div class="now-h"><h3>${t(L('Right now','現在就拍'))}</h3><span class="tate" aria-hidden="true">即</span></div>
<div class="now-q">${t(L('Light','光線'))}</div><div class="now-c" role="group">${NOWL.map(([k,n])=>`<button type="button" data-nl="${k}" aria-pressed="${nowL===k}">${t(n)}</button>`).join('')}</div>
<div class="now-q">${t(L('Subject','主體'))}</div><div class="now-c" role="group">${NOWS.map(([k,n])=>`<button type="button" data-ns="${k}" aria-pressed="${nowS===k}">${t(n)}</button>`).join('')}</div>
<div class="now-set" aria-live="polite">${nowRows().map(([k,v,n])=>`<div><span class="k">${t(k)}</span><span class="v">${t(v)}</span><span class="n">${t(n)}</span></div>`).join('')}</div>
${o?`<button class="lnk now-go" type="button" data-go="${sc}">${t(L('More for','更多：'))} ${t(ov(o,'n'))} →</button>`:''}`};
const nowCard=()=>`<section class="now rv" id="now">${nowInner()}</section>`;
const nowClick=e=>{const a=e.target.closest('[data-nl],[data-ns]');if(!a)return false;
 if(a.dataset.nl){nowL=a.dataset.nl;ls.set('xs20-nowl',nowL)}else{nowS=a.dataset.ns;ls.set('xs20-nows',nowS)}
 const n=$('now');if(n)n.innerHTML=nowInner();return true};
