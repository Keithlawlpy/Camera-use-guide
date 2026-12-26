/* ---- "Set up once" card (top of Shoot) and "Before you put it away" card (bottom of Shoot) ---- */
const SETUP=[
 [L('Set up ISO AUTO1, 2 and 3','設定 ISO AUTO1、2、3'),L('MENU > SHOOTING SETTING > ISO. About 5 minutes, only once.','MENU > SHOOTING SETTING > ISO。約 5 分鐘，只需做一次。'),'basics:isoauto'],
 [L('Save the "Memory" look as C1','把「回憶」風格存成 C1'),L('IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > C1. Copy the 10 lines from the Look tab.','IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > C1。照抄「風格」頁的 10 行設定。'),'look:recipe'],
 [L('Turn the mode dial to C1','把模式轉盤轉到 C1'),L('Take one test photo of something warm, like a lamp. It should look softer than your phone\'s photo.','拍一張暖色的東西（例如一盞燈）試試，應該比手機拍的柔和。'),'']
];
const setupInner=()=>{
 const done=SETUP.filter((_,i)=>ticks['su'+i]).length,all=done===SETUP.length;
 return `<details class="setup fold"><summary><b>🛠️ ${t(all?L('Camera set up','相機已設定好'):L('Set up once, at home','在家先設定一次'))}</b><span class="cnt">${done} / ${SETUP.length}</span></summary>
<ul class="ck">${SETUP.map(([a,b,j],i)=>`<li><label><input type="checkbox" data-k="su${i}" ${ticks['su'+i]?'checked':''}><span>${t(a)}<small>${t(b)}</small></span></label>${j?`<button class="lnk" type="button" data-jump="${j}">${t(L('Show me how','看做法'))}</button>`:''}</li>`).join('')}</ul></details>`};
const setupCard=()=>`<section class="setupw rv" id="setup">${setupInner()}</section>`;
const RESET=[
 [L('In from the cold? Bag it first','由寒冷戶外入屋？先入袋'),L('Seal the camera in a zip bag while still outside, then leave it closed indoors for about an hour. The damp settles on the bag, not on the lens','還在戶外時就把相機放入密實袋封好，入屋後約一小時才打開。水氣會凝在袋上，而不是鏡頭上'),'bag'],
 [L('Exposure comp. back to 0','曝光補償調回 0'),L('Rear command dial','後撥盤')],
 [L('ISO back to AUTO1','ISO 調回 AUTO1'),L('ISO button','ISO 按鈕')],
 [L('IS MODE back on','IS MODE 重新開啟'),L('Only if you turned it off for a railing or tripod','只限你在欄杆或腳架上關掉了它')],
 [L('Mode dial back to C1','模式轉盤轉回 C1'),L('So tomorrow starts from your look','明天就由你的風格開始')],
 [L('Charge both batteries, copy the photos','兩粒電池充電，備份相片'),L('Tonight, not tomorrow morning','今晚做，不要等明早')]
];
const resetCard=()=>`<details class="reset fold"><summary>🌙 ${t(L('Before you put it away','收機之前'))}</summary>
<ol>${RESET.map(([a,b,c])=>`<li><b>${t(a)}</b><span>${t(b)}</span>${c?by(c):''}</li>`).join('')}</ol></details>`;
const jumpClick=e=>{const a=e.target.closest('[data-jump]');if(!a)return false;
 const [tab,id]=a.dataset.jump.split(':');go(tab);
 setTimeout(()=>{const el=$(id);if(el){el.scrollIntoView({block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600)}},120);return true};
