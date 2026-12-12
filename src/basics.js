const FIX=[
[L('Photo too dark or too bright','相片太暗或太光'),L('In P, S or A: turn the <b>rear command dial</b> (exposure compensation). + is brighter. Check the histogram with DISP/BACK.','P、S、A 模式：轉<b>後指令撥盤</b>（曝光補償），+ 較亮。按 DISP/BACK 看直方圖。')],
[L('Everything is blurry','整張相都模糊'),L('Shutter too slow for your hands. Look at the shutter number; if it\'s slower than 1/30s, raise MIN. SHUTTER SPEED in your ISO AUTO, or brace against something.','快門太慢，手震了。看快門數字，慢過 1/30 秒就提高 ISO AUTO 的最慢快門，或靠住東西拍。')],
[L('Person blurry, background sharp','人物模糊、背景清晰'),L('Either they moved (faster shutter, 1/250s+) or focus missed (single point on the eye, or turn on FACE/EYE detection).','不是他們動了（加快快門至 1/250 秒以上），就是對焦失誤（單點對準眼睛，或開臉部／眼部偵測）。')],
[L('Colours suddenly look strange','顏色突然變得奇怪'),L('You probably bumped the <b>Fn dial</b> (top left). By default it changes FILM SIMULATION. Check the icon on screen.','多數是碰到左上的 <b>Fn 撥盤</b>，預設是轉換 FILM SIMULATION。看看螢幕上的圖示。')],
[L('Aperture won\'t change','光圈調不到'),L('The lens has an aperture ring and an aperture switch. With the switch on A, use the front command dial; otherwise turn the ring. Also: maximum aperture shrinks as you zoom (f/2.8 → f/4.8).','鏡頭有光圈環和光圈切換掣。切換掣在 A 時，用前指令撥盤；否則轉光圈環。另外，變焦時最大光圈會變細（f/2.8 → f/4.8）。')],
[L('Battery dying fast in the cold','天冷電池很快沒電'),L('Normal below 0°C. Swap to the warm spare from your inside pocket; the cold one recovers when warmed.','0°C 以下是正常的。換上放在內袋保暖的後備電池；凍了的電池回暖後會恢復。')]
];
const TRI=[
[L('Aperture (f-number)','光圈（f 值）'),L('Smaller number = more light','數字細 = 光多'),L('Less in focus front-to-back (more blur)','前後清晰範圍變淺（背景更矇）')],
[L('Shutter speed','快門速度'),L('Slower = more light','越慢 = 光越多'),L('Motion blur and hand shake','動態模糊、手震')],
[L('ISO','ISO'),L('Higher = brighter','越高 = 越亮'),L('More noise / grain, less detail','噪點／顆粒增加，細節減少')]
];
const CTRL=[
[L('Front command dial','前指令撥盤'),L('S: shutter speed · A/M: aperture (when lens switch is on A) · P: program shift','S：快門 · A/M：光圈（鏡頭切換掣在 A 時）· P：程式偏移')],
[L('Rear command dial','後指令撥盤'),L('P/S/A: exposure compensation · M: shutter speed','P/S/A：曝光補償 · M：快門')],
[L('Fn dial (top left)','Fn 撥盤（左上）'),L('FILM SIMULATION by default','預設：FILM SIMULATION')],
[L('ISO button (top)','ISO 按鈕（頂部）'),L('Pick AUTO1/2/3 or a fixed ISO','選 AUTO1/2/3 或固定 ISO')],
[L('Fn button by the viewfinder','觀景器旁 Fn 按鈕'),L('White balance by default','預設：白平衡')],
[L('Q button','Q 按鈕'),L('Quick menu: most settings in one screen','快速選單：一個畫面改大部分設定')],
[L('AE-L / AF-ON','AE-L／AF-ON'),L('Lock exposure / focus without the shutter','鎖定曝光／不經快門對焦')],
[L('Long-press DISP/BACK','長按 DISP/BACK'),L('Reassign what the Fn buttons do','重新設定 Fn 按鈕功能')]
];
const QZ=[
{q:L('You\'re at 50mm at night and photos are noisy. What\'s the simplest fix?','晚上用 50mm，相片噪點多。最簡單的解決方法是？'),o:[L('Zoom to 16mm and walk closer','退到 16mm，走近一點'),L('Raise ISO','提高 ISO'),L('Use f/8','用 f/8')],a:0,w:L('At 16mm the lens opens to f/2.8, letting in over twice the light of f/4.8 at 50mm, so the camera needs less ISO.','16mm 時光圈可開到 f/2.8，光量是 50mm f/4.8 的兩倍多，相機就不用那麼高 ISO。')},
{q:L('Your snow photo looks grey. Which way do you turn exposure compensation?','雪景相片灰灰的，曝光補償應該向哪邊調？'),o:[L('Minus','減'),L('Plus','加'),L('Leave it, change white balance','不用改，改白平衡')],a:1,w:L('The meter darkens bright scenes toward grey. Plus tells it the scene really is bright.','測光會把明亮場景拉向灰色。加曝光是告訴它這場景本來就亮。')},
{q:L('Kids are running at a festival. Which mode puts the most important setting in your hands?','小朋友在祭典跑來跑去，哪個模式讓你控制最重要的設定？'),o:[L('A, f/2.8','A 模式 f/2.8'),L('S, 1/500s','S 模式 1/500 秒'),L('M, ISO 160','M 模式 ISO 160')],a:1,w:L('Freezing movement depends on shutter speed. S lets you fix it while the camera manages the rest.','凝住動作靠快門速度。S 模式讓你固定它，其他交給相機。')}
];
