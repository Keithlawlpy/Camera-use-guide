/* ---- Recipes and tips from photographers keith saved on Instagram, each with its creator ----
   Every setting is checked against the X-S20 manual. Rows are what the creator lists; p is the same look for the Look tab's preview. */
const IG={
 sol:['fujifilm.guide','reel/DhSdddjBWAH'],sauce:['fujid.ph','reel/DhG7A9xtM-q'],alpine:['clockwise_yvr','p/DgpYWkqGKYB'],
 storing:['jpeg.jaymes','reel/DhBnfYHSRQD'],drange:['mericpando','reel/DgruQedO7Mh'],focus:['marc_mesina','reel/Dg20rQvBoq6'],
 bkt:['cgst.reet_photography','reel/DhLZIu5KGvP'],six:['i.am.paul.photography','p/DfVhlN_DwxG'],
 fuji:['pat_kay','p/DhAWYaoEsrj'],detail:['dishank0050','p/DggvhbeG1m8'],belly:['dcard.tw','p/ChhVBtkOIVb'],
 bag:['real_photography_made_simple','reel/DhEeWAXskmX'],clips:['luismangubat_','reel/DhS4T9TSzpt']};
const by=(...ks)=>`<p class="by">${t(ks[0] in RCP?L('Recipe by','配方來自'):ks[1]?L('Ideas from','點子來自'):L('Tip from','貼士來自'))} ${ks.map(k=>`<a href="https://www.instagram.com/${IG[k][1]}/" target="_blank" rel="noopener">@${IG[k][0]}</a>`).join(' · ')}</p>`;
const RCP={
 sol:{n:L('Portra Sol Chrome','Portra Sol Chrome'),e:'☀️',s:L('Quiet colours with a golden cast. For daytime streets and family.','色彩安靜，帶金黃色調。適合日間街拍和家人。'),ph:'terraces',ev:1/3,
  r:[['FILM SIMULATION','CLASSIC CHROME'],['WHITE BALANCE',L('AUTO, R+2 B−6','AUTO，R+2 B−6')],['DYNAMIC RANGE','DR400 (ISO 640+)'],['TONE CURVE','H −2 · S −2'],['COLOR','+3'],['GRAIN EFFECT','OFF'],['COLOR CHROME EFFECT','STRONG'],['COLOR CHROME FX BLUE','OFF'],['SHARPNESS','−2'],['HIGH ISO NR','−4'],['CLARITY','−1'],[L('Exp. comp','曝光補償'),L('+⅓ to +1⅓','+⅓ 至 +1⅓')]],
  p:{film:'CLASSIC CHROME',wb:'DAYLIGHT',wr:2,wbb:-6,dr:400,hl:-2,sd:-2,col:3,cl:-1,gr:0,cce:2}},
 sauce:{n:L('Summer Sauce','Summer Sauce'),e:'🏮',s:L('Dreamy and warm. For Christmas markets at night, or hard summer sun.','夢幻而溫暖。適合夜晚聖誕市集，或猛烈的夏日陽光。'),ph:'tram',ev:1/3,
  r:[['FILM SIMULATION','CLASSIC CHROME'],['WHITE BALANCE',L('AUTO, R+3 B−6','AUTO，R+3 B−6')],['DYNAMIC RANGE','DR400 (ISO 640+)'],['TONE CURVE','H −2 · S −2'],['COLOR','+4'],['GRAIN EFFECT','WEAK · LARGE'],['COLOR CHROME EFFECT','STRONG'],['COLOR CHROME FX BLUE','STRONG'],['SHARPNESS','−1'],['HIGH ISO NR','−4'],['CLARITY','−5'],[L('Exp. comp','曝光補償'),L('0 to +1','0 至 +1')]],
  x:L('CLARITY −5 gives the glow, but the camera pauses to save after each photo.','CLARITY −5 帶來柔光感，但每拍一張相機都要停一停來儲存。'),
  p:{film:'CLASSIC CHROME',wb:'DAYLIGHT',wr:3,wbb:-6,dr:400,hl:-2,sd:-2,col:4,cl:-5,gr:1,cce:2}},
 alpine:{n:L('Clockwise Alpine','Clockwise Alpine'),e:'🏔️',s:L('Made for snow: soft whites, strong colours. For Hokkaido.','為雪景而設：白色柔和、色彩鮮明。去北海道就用它。'),ph:'biei',ev:1,
  r:[['FILM SIMULATION','CLASSIC Neg.'],['WHITE BALANCE',L('AUTO, R−1 B−3','AUTO，R−1 B−3')],['DYNAMIC RANGE','DR400 (ISO 640+)'],['TONE CURVE','H −1 · S −1.5'],['COLOR','+4'],['GRAIN EFFECT','WEAK · SMALL'],['COLOR CHROME EFFECT','STRONG'],['COLOR CHROME FX BLUE','WEAK'],['SHARPNESS','−2'],['HIGH ISO NR','−4'],['CLARITY','0'],[L('Exp. comp','曝光補償'),L('+⅔ to +1','+⅔ 至 +1')]],
  p:{film:'CLASSIC Neg.',wb:'DAYLIGHT',wr:-1,wbb:-3,dr:400,hl:-1,sd:-1.5,col:4,cl:0,gr:1,cce:2}}
};
const rcpRows=r=>`<div class="recipe">${r.map(([k,v])=>`<div><span class="k">${t(k)}</span><span class="v">${t(v)}</span></div>`).join('')}</div>`;
const rcpList=()=>Object.entries(RCP).map(([k,o])=>`<details class="fold rcp"><summary><span>${o.e} ${t(o.n)}<small>${t(o.s)}</small></span></summary>${rcpRows(o.r)}${o.x?`<p class="note">${t(o.x)}</p>`:''}<button class="lnk" type="button" data-rcp="${k}">${t(L('See it on a photo','在相片上看效果'))}</button>${by(k)}</details>`).join('');
FIX.push(
[L('The camera says STORING and makes you wait','相機顯示 STORING，要等一等'),L('The recipe uses CLARITY, which takes extra time to save. For children, trains or street moments, set <b>IMAGE QUALITY SETTING > CLARITY</b> to 0.','因為配方用了 CLARITY，儲存時間較長。拍小朋友、電車或街頭瞬間，先把 <b>IMAGE QUALITY SETTING > CLARITY</b> 調到 0。'),'storing'],
[L('Bright sky, black building','天空很亮、建築物黑成一片'),L('Set <b>IMAGE QUALITY SETTING > D RANGE PRIORITY</b> to WEAK (ISO 320 or higher), or STRONG (ISO 640 or higher) for even more shadow detail. It replaces your DYNAMIC RANGE and TONE CURVE settings, so turn it OFF again afterwards.','把 <b>IMAGE QUALITY SETTING > D RANGE PRIORITY</b> 設為 WEAK（ISO 320 以上）；想暗部更多細節就用 STRONG（ISO 640 以上）。它會取代你的 DYNAMIC RANGE 和 TONE CURVE 設定，拍完記得調回 OFF。'),'drange'],
[L('Focus jumps to the wrong thing','對焦跳到別的東西'),L('Photographing a place? Turn face and eye detection off in <b>AF/MF SETTING</b>, so a passer-by can\'t steal the focus. Turn it back on for family. Keep PRE-AF off as well: it refocuses all the time and uses up the battery.','拍景物時，在 <b>AF/MF SETTING</b> 關掉臉部／眼部偵測，路人就不會搶走焦點。拍家人時再開。PRE-AF 也保持關閉：它會不停對焦，又耗電。'),'focus']);
const SIX=[
[L('You are both moving','你和對方都在動'),'1/1000 · 1/500'],
[L('They move, you stand still','對方在動，你站定'),'1/250 · 1/125'],
[L('You want blur on purpose','刻意拍出動感模糊'),'1/30 · 1/15']];
const IDEAS=[
[L('Something huge behind someone small','大景物配小人物'),L('Put a person in front of Mt Fuji or a tower, inside its outline. The size difference tells the story.','讓人站在富士山或高塔前，人物落在它的輪廓之內。大小對比就是故事。'),'fuji'],
[L('One small spot of colour','一點小小的色彩'),L('A yellow flower, a red umbrella. One is enough in a quiet picture.','一朵黃花、一把紅傘。畫面安靜時，一點就夠。'),'fuji'],
[L('Catch the step','捕捉腳步'),L('When someone walks, press as one foot lifts. Drive CL gives you a few tries.','有人走路時，在一隻腳提起的一刻按快門。連拍 CL 可以多試幾張。'),'fuji'],
[L('Whole view first, then one detail','先拍全景，再拍一個細節'),L('Look inside the wide view for a window, a boat, a sign. Zoom in and take that too.','在闊景裏找一扇窗、一隻船、一塊招牌，拉近再拍一張。'),'detail'],
[L('Belly height for full-length photos','拍全身，相機放到肚的高度'),L('From above, legs look short. Lower the camera and keep the feet in the frame.','由上往下拍，腿會顯短。把相機放低，並把雙腳留在畫面內。'),'belly']];
