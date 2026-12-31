const pic=(g,big)=>g.img?`<img src="${g.img}" alt="${t(g.n)}" loading="lazy" decoding="async">`:art(g.a);
const key=(g,ks)=>{for(const k of ks){const r=g.r.find(([a])=>a.e===k);if(r)return r[1]}return '—'};
let gf=null,gi=0;
const glist=()=>G.filter(g=>(g.l||'1650')===lens&&(gf==='all'||g.c===(gf||ctry)));
const renderPhotos=()=>{
const gl=glist(),f=gf||ctry;
$('v-photos').innerHTML=hd(t(L('Recreate this shot','照住拍')),t(L('Swipe through. Tap "How to take it" for the exact X-S20 settings and steps.','左右掃。按「點樣影」看 X-S20 設定和步驟。')),'作例')+
`<div class="chips" role="group">${[...Object.keys(CT),'all'].map(k=>`<button type="button" data-gf="${k}" aria-pressed="${k===f}">${k==='all'?t(L('All','全部')):t(CT[k].n)}</button>`).join('')}</div>
<div class="galnav"><div class="cnt" id="gcnt"></div><button class="bb" type="button" id="gprev" aria-label="Previous photo">‹</button><button class="bb" type="button" id="gnext" aria-label="Next photo">›</button></div>
<div class="prog"><i id="gprog"></i></div>
<div class="gal" id="gal">${gl.map((g,i)=>`<article class="gc"><div class="ph" role="button" tabindex="0" aria-label="${t(L('Flip for steps','翻轉看步驟'))}"><div class="fc"><div class="fr">${pic(g)}<span class="no">${KN[i]}</span><span class="fl">${t(L('Tap for steps','按一下看步驟'))}</span></div><div class="bk"><b>${t(L('Do this','咁樣做'))}</b><ol>${g.h.map(x=>`<li>${t(x)}</li>`).join('')}</ol><span class="fl">${t(L('Tap to turn back','再按翻回'))}</span></div></div></div><div class="bd"><span class="pl">${t(g.p)}</span><h4 aria-level="2">${t(g.n)}</h4><div class="kv"><div><small>${t(L('Lens','焦距'))}</small><b>${t(key(g,['Zoom']))}</b></div><div><small>${t(L('Aperture','光圈'))}</small><b>${g.r.some(([k])=>k.e==='Aperture')?t(key(g,['Aperture'])):t(L('auto','自動'))}</b></div><div><small>${t(L('Shutter','快門'))}</small><b>${g.r.some(([k])=>k.e==='Shutter')?t(key(g,['Shutter'])):t(L('auto','自動'))}</b></div><div><small>ISO</small><b>${t(key(g,['ISO']))}</b></div></div><button class="how" type="button" data-g="${g.id}">${t(L('How to take it','點樣影'))}</button></div></article>`).join('')}</div>`;
$('v-photos').insertAdjacentHTML('beforeend',insp(f));gi=0;galUpd();
const gal=$('gal');let tm,raf;const lean=()=>{raf=0;const gr=gal.getBoundingClientRect(),cx=gr.left+gr.width/2;for(const c of gal.children){const r=c.getBoundingClientRect();if(!r.width)continue;const d=Math.max(-1,Math.min(1,(r.left+r.width/2-cx)/r.width));c.style.transform=`rotate(${(d*2.2).toFixed(2)}deg) translateY(${(Math.abs(d)*8).toFixed(1)}px)`}};if(!matchMedia('(prefers-reduced-motion: reduce)').matches){gal.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(lean)},{passive:true});requestAnimationFrame(lean)}
gal.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const c=gal.querySelector('.gc');if(!c)return;const n=c.nextElementSibling;gi=Math.round(gal.scrollLeft/(n?n.offsetLeft-c.offsetLeft:c.offsetWidth));galUpd()},60)},{passive:true});
};
const galUpd=()=>{const n=glist().length;gi=Math.max(0,Math.min(gi,n-1));const c=$('gcnt');if(c)c.innerHTML=`${KN[gi]||gi+1} / ${KN[n-1]||n}<small>${gi+1} / ${n}</small>`;const p=$('gprog');if(p)p.style.width=((gi+1)/n*100)+'%';for(const [id,end] of [['gprev',gi===0],['gnext',gi>=n-1]]){const b=$(id);if(b)b.setAttribute('aria-disabled',end)}};
const galGo=d=>{const gal=$('gal'),cs=gal.querySelectorAll('.gc');gi=Math.max(0,Math.min(cs.length-1,gi+d));gal.scrollTo({left:cs[gi].offsetLeft-gal.firstElementChild.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});galUpd()};
const VB=[
[L('Shutter = double the frame rate','快門 = 幀率的兩倍'),L('25P → 1/50s, 50P → 1/100s. This gives motion the natural blur our eyes expect. Much faster looks jittery; slower smears.','25P → 1/50 秒，50P → 1/100 秒。動作有自然的模糊感。快太多會跳格，慢了會拖影。')],
[L('Match the local power','配合當地電力'),L('Lights pulse with the mains. 50Hz places (HK, UK, east Japan) → 25P/50P. 60Hz (west Japan) → 29.97P/59.94P. Otherwise lights flicker.','燈光隨電力閃動。50Hz 地方（香港、英國、東日本）→ 25P/50P；60Hz（西日本）→ 29.97P/59.94P，否則燈會閃。')],
[L('Stabiliser options','防震選項'),L('MOVIE SETTING > IS MODE: IBIS/OIS for most shots, IBIS/OIS + DIS when walking (slight crop). IS MODE BOOST ON only for still, non-panning shots.','MOVIE SETTING > IS MODE：一般用 IBIS/OIS；走動時用 IBIS/OIS + DIS（畫面稍裁）。只有固定不搖鏡時才開 IS MODE BOOST。')],
[L('See blown highlights','看過曝位置'),L('ZEBRA SETTING ON, ZEBRA LEVEL 95: stripes appear where whites are about to clip.','ZEBRA SETTING 開、ZEBRA LEVEL 95：快過曝的地方會出現斑紋。')],
[L('Sound','聲音'),L('AUDIO SETTING > WIND FILTER ON outdoors. Sound is half of a memory.','AUDIO SETTING > WIND FILTER 戶外開啟。聲音是回憶的一半。')],
[L('Keep the look simple','風格保持簡單'),L('Film simulations work in video too. Skip F-Log/HLG RECORDING for now: it needs colour grading afterwards.','菲林模擬在影片同樣有效。暫時不要用 F-Log/HLG RECORDING，它需要後期調色。')],
[L('Five clips tell the story','五段片講一個故事'),L('Where you are (wide), you (close-up), what you saw, one small detail, and one shot with the camera completely still. About 5 seconds each.','你在哪裏（闊景）、你自己（近鏡）、你看到甚麼、一個小細節，再加一個相機完全不動的鏡頭。每段約 5 秒。'),'clips']
];
const renderBasics=()=>{
const vb=`<h3 aria-level="2">${t(L('Video basics','影片基礎'))}</h3>${VB.map(([a,b,c])=>`<details class="fix"><summary>${t(a)}</summary><div>${t(b)}${c?by(c):''}</div></details>`).join('')}`;
$('v-basics').innerHTML=hd('🩹 '+t(L('Quick fixes','即時解決')),'','基本')+
(mode==='video'?vb:'')+
`${mode==='video'?`<h3 aria-level="2">${t(L('Photo quick fixes','相片即時解決'))}</h3>`:''}${FIX.map(([a,b,c])=>`<details class="fix"><summary>${t(a)}</summary><div>${t(b)}${c?by(c):''}</div></details>`).join('')}
<h3 aria-level="2">🔺 ${t(L('Exposure triangle','曝光三角'))}</h3>
<div class="tri">${TRI.map((r,i)=>`<div><svg viewBox="0 0 120 60" aria-hidden="true">${TRIART[i]}</svg><b>${t(r[0])}</b><span>${t(r[1])}</span><span>${t(r[2])}</span></div>`).join('')}</div>
<details class="fold"><summary>⏱️ ${t(L('Six shutter speeds are enough','六個快門速度就夠用'))}</summary><table class="six"><tbody>${SIX.map(([a,b])=>`<tr><td>${t(a)}</td><td class="mono">${b}</td></tr>`).join('')}</tbody></table><p class="note">${t(L('For street photos: turn the mode dial to S and pick one with the front dial.','街拍時：模式轉盤轉到 S，再用前撥盤揀一個。'))}</p>${by('six')}</details>
<h3 aria-level="2">🎚️ ${t(L('Try it: the exposure mixer','試試：曝光調音台'))}</h3>${mixer()}

<div class="grid2"><div>
<details class="fold"><summary>🎛️ ${t(L('Your controls','你的按鈕'))}</summary>
<table><tbody>${CTRL.map(([a,b])=>`<tr><td><b>${t(a)}</b><br>${t(b)}</td></tr>`).join('')}</tbody></table></details>
</div><div>
<details class="fold box" id="isoauto"><summary>⚙️ ${t(L('Set up ISO AUTO once','一次過設定 ISO AUTO'))}</summary>
<p class="path">MENU > SHOOTING SETTING > ISO</p>
<p>${t(L('Each of AUTO1, 2, 3 has DEFAULT SENSITIVITY, MAX. SENSITIVITY and MIN. SHUTTER SPEED. Suggested: AUTO1 max 800 · AUTO2 max 3200, min 1/125s · AUTO3 max 12800, min 1/30s. Then pick one with the ISO button.','AUTO1、2、3 各有 DEFAULT SENSITIVITY、MAX. SENSITIVITY、MIN. SHUTTER SPEED。建議：AUTO1 上限 800 · AUTO2 上限 3200、最慢 1/125 秒 · AUTO3 上限 12800、最慢 1/30 秒。之後用 ISO 按鈕揀其中一個。'))}</p></details>
<details class="fold box"><summary>🤚 ${t(L('Stabiliser','防震'))}</summary><p>${t(lens==='50230'?L('The XC50-230 has its own stabiliser (OIS, about 3.5 stops) and works together with the body\'s IBIS. Leave SHOOTING SETTING > IS MODE on. Still use 1/250s or faster at the long end: stabilisation can\'t stop a moving subject. On a railing or tripod, turn IS MODE off.','XC50-230 有自己的光學防震（OIS，約 3.5 級），會與機身 IBIS 一齊運作。SHOOTING SETTING > IS MODE 保持開啟。長焦端仍要用 1/250 秒或更快：防震救不了移動的主體。放在欄杆或腳架上時關掉 IS MODE。'):L('The XF16-50mm has no stabiliser; the X-S20 body does it for you. Leave SHOOTING SETTING > IS MODE on. On a railing or tripod for long exposures, turn it off.','XF16-50mm 沒有防震，由 X-S20 機身負責。SHOOTING SETTING > IS MODE 保持開啟；放在欄杆或腳架做長曝光時才關掉。'))}</p></details>
<details class="fold box"><summary>🔭 ${t(L('Your two lenses','你的兩支鏡'))}</summary><table class="lens2"><thead><tr><th></th><th>XF16-50</th><th>XC50-230</th></tr></thead><tbody>
<tr><td>${t(L('Feels like','等效'))}</td><td>24–75mm</td><td>76–350mm</td></tr>
<tr><td>${t(L('Brightest','最大光圈'))}</td><td>f/2.8–4.8</td><td>f/4.5–6.7</td></tr>
<tr><td>${t(L('Aperture set by','光圈設定'))}</td><td>${t(L('ring on lens (A switch off)','鏡頭光圈環（A 掣關）'))}</td><td>${t(L('front command dial (no ring)','前指令撥盤（沒有光圈環）'))}</td></tr>
<tr><td>${t(L('Stabiliser','防震'))}</td><td>${t(L('body IBIS only','只有機身 IBIS'))}</td><td>${t(L('lens OIS + body IBIS','鏡頭 OIS + 機身 IBIS'))}</td></tr>
<tr><td>${t(L('Weather sealed','防滴防塵'))}</td><td>${t(L('yes (WR, −10°C)','有（WR，−10°C）'))}</td><td>${t(L('no','沒有'))}</td></tr>
<tr><td>${t(L('Closest focus','最近對焦'))}</td><td>${t(L('very close','很近'))}</td><td>1.1m</td></tr>
<tr><td>${t(L('Filter','濾鏡'))}</td><td>58mm</td><td>${t(L('58mm (same UV fits)','58mm（同一塊 UV 用得）'))}</td></tr></tbody></table>
<p>${t(L('Rule of thumb: 16-50 for places and people near you; 50-230 for things far away, details, and candid people.','簡單規則：16-50 拍身邊的地方和人；50-230 拍遠處、細節和自然的人像。'))}</p></details>
</div></div>
`;
};
const renderFrame=()=>{
const keys=['thirds','empty','frame','lines','person','wait'];
$('v-frame').innerHTML=hd('🖼️ '+t(L('Composition','構圖')),'',t(L('構図','構圖')))+`
<h3 aria-level="2">📐 ${t(L('Try the grid on a real photo','在真相片上試網格'))}</h3>${gridTry()}
<div class="cards">${COMP.map(([a,b],i)=>`<div>${FPH[i]?`<div class="fph"><img src="photos/${FPH[i][0]}.jpg" alt="" loading="lazy" decoding="async">${dsvg(keys[i])}<small class="mono">${FPH[i][1]} / Unsplash</small></div>`:dsvg(keys[i])}<h4 aria-level="3">${t(a)}</h4><p>${t(b)}</p></div>`).join('')}</div>
<details class="fold"><summary>💡 ${t(L('Five more ideas','再多五個點子'))}</summary><ol class="ideas">${IDEAS.map(([a,b])=>`<li><b>${t(a)}</b><p>${t(b)}</p></li>`).join('')}</ol>${by('fuji','detail','belly')}</details>
<details class="fold"><summary>📏 ${t(L('Angles','角度'))}</summary>
<div class="grid2"><div class="angle">${ANGLE}</div><ol style="padding-left:1.3em;margin-top:0">${ANG.map(([a,b],i)=>`<li style="margin:8px 0"><b>${t(a)}</b>${i<3?'':` <span class="note">(${t(L('not drawn','未在圖中'))})</span>`}<br>${t(b)}</li>`).join('')}</ol></div></details>
<h3 aria-level="2">🔍 ${t(L('Focal length is a choice of distance','焦距其實是選擇距離'))}</h3>
<p>${t(L('16mm: stand close, the place surrounds the person, near things look big. 50mm: stand back, the background comes closer and simpler. Decide where to stand first, then zoom.','16mm：站近，環境包圍人物，近物顯得大。50mm：退後，背景被拉近、變簡潔。先決定站在哪，再變焦。'))}</p>
${mode==='video'?`<div class="box"><b>${t(L('For video','拍影片時'))}:</b> ${t(L('The same rules apply to each clip. Hold every composition still for 5–10 seconds; let movement happen inside the frame instead of moving the camera.','每段片同樣適用。每個構圖定住 5 至 10 秒；讓畫面內的事物移動，而不是移動相機。'))}</div>`:''}
<div class="try">🎯 ${t(L('Photograph one subject from five places: low, high, close at 16mm, far at 50mm, and through something. Keep the best one only.','同一主體由五個位置拍：低、高、16mm 近拍、50mm 遠拍、穿過某物拍。只保留最好的一張。'))}</div>`;
};
const renderLook=()=>{
$('v-look').innerHTML=hd('🎞️ '+t(L('Photos that feel like memories','像回憶<br>一樣的相片')),'','思出')+`<section class="easy"><span class="mono">${t(L('Simple start · no editing','簡單開始 · 不用修圖'))}</span><h3 aria-level="2">${t(L('Film look straight out of the camera','相機直出菲林感'))}</h3><ol>${EASY.map(([a,b],i)=>`<li><span class="n mono">0${i+1}</span><div><b>${t(a)}</b><p>${t(b)}</p></div></li>`).join('')}</ol><p class="sub">${t(L('Why Fuji is good at this: it treats each colour separately (a warm green and a cool green are handled differently), which is hard to copy in an editing app later.','點解富士做得好：每種顏色分開處理（暖綠和冷綠處理方法不同），之後用修圖 app 很難模仿。'))} <button type="button" class="lnk" data-jump="look:sims">${t(L('Which look when? ›','幾時用邊個風格？ ›'))}</button></p></section><div class="lab-intro"><b>${t(L('Try it before you shoot','拍之前先試'))}</b> ${t(L('Pick a photo, change the settings, see what happens. Then copy the card at the bottom onto your camera.','揀一張相，改設定，睇效果。然後照底部的設定卡在相機上設定。'))}</div>
<div class="lab" id="lab"></div>
${mode==='video'?`<div class="box"><b>${t(L('In video','影片模式'))}:</b> ${t(L('Film simulation, white balance and tone settings all apply to video. Grain effect does not, so the video look will be a little cleaner.','菲林模擬、白平衡和色調設定都適用於影片；顆粒效果則不適用，所以影片會乾淨一點。'))}</div>`:''}
<div class="grid2"><div>
<h3 aria-level="2">💡 ${t(L('Light comes first','光線最重要'))}</h3>
<p>${t(L('No setting beats warm, low, side light. Morning, late afternoon, window light, lamps. Look for it before touching menus.','任何設定都比不上溫暖、低角度、側面的光：清晨、黃昏、窗光、燈光。先找光，再碰選單。'))}</p>
<h3 aria-level="2">🎚️ ${t(L('The levers','控制桿'))}</h3>
${LEV.map(([a,b,c])=>`<details class="fix"><summary>${t(a)}</summary><div><p>${t(b)}</p><p class="path">${t(c)}</p></div></details>`).join('')}

</div><div>
<h3 aria-level="2" id="recipe">🧪 ${t(L('A starting "Memory" setting','起步「回憶」設定'))}</h3>
<p class="note">${t(L('Save: IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > C1','儲存：IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > C1'))}</p>
${rcpRows(REC)}
<h3 aria-level="2" id="more">🎨 ${t(L('Three more looks to copy','再抄三個風格'))}</h3>
<p class="note">${t(L('Save each one to C2, C3 or C4 the same way. Always copy the white balance shift: most of the colour comes from it.','用同樣方法存到 C2、C3 或 C4。白平衡微調一定要照抄：色調主要靠它。'))}</p>
${rcpList()}
<details class="fold"><summary>🎲 ${t(L("Can't choose? Take three at once",'揀不到？一次拍三款'))}</summary><p class="whyp">${t(L('Pick three film looks in SHOOTING SETTING > FILM SIMULATION BKT. Press the DRIVE button and choose film simulation bracketing. One press now saves the same photo in all three. Set DRIVE back to single afterwards.','在 SHOOTING SETTING > FILM SIMULATION BKT 揀三款菲林模擬，再按 DRIVE 按鈕選菲林模擬包圍。之後按一次快門，同一張相就有三款風格。用完把 DRIVE 調回單張。'))}</p>${by('bkt')}</details>

<h3 aria-level="2" id="sims">🎞️ ${t(L('Which film look when?','幾時用邊個菲林風格？'))}</h3>
<div class="sims" tabindex="0" role="group" aria-labelledby="sims">${SIMS.map(([a,b,c],i)=>`<div class="sim"><span class="mono">No.${String(i+1).padStart(2,'0')}</span><b>${a}</b>${c?`<span class="best mono">${t(c)}</span>`:''}<p>${t(b)}</p></div>`).join('')}</div>
</div></div>
<div class="try">🎯 ${t(L('Shoot FINE+RAW for a day. At night, use PLAYBACK > RAW CONVERSION in camera to make three versions of one photo: PROVIA neutral, PROVIA with only the WB shift, NOSTALGIC Neg. Which change mattered most?','用 FINE+RAW 拍一天。晚上用機內 PLAYBACK > RAW CONVERSION 把同一張相做三個版本：PROVIA 原色、PROVIA 只加白平衡微調、NOSTALGIC Neg.。哪個改變影響最大？'))}</div>`;
};
