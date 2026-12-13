const LEV=[
[L('White balance shift','白平衡微調'),L('Choose a WB, press MENU/OK, then move toward R (red) and away from B (blue). Warmer = nostalgic. Start R+2, B−2.','選好白平衡後按 MENU/OK，向 R（紅）移、遠離 B（藍）。越暖越懷舊。由 R+2、B−2 開始。'),'IMAGE QUALITY SETTING > WHITE BALANCE'],
[L('Highlights & shadows','亮部與暗部'),L('Lower both (−1 to −2) and the picture gets softer, like an old print where nothing is harsh.','兩者調低（−1 至 −2），畫面變柔，像舊相片沒有刺眼的對比。'),'TONE CURVE (−2 to +4)'],
[L('Colour','色彩'),L('−1 or −2 quiets the colours so they feel remembered, not advertised.','−1 或 −2 令顏色變淡，像回憶而不是廣告。'),'COLOR (−4 to +4)'],
[L('Dynamic range','動態範圍'),L('DR200 or DR400 keeps bright skies and snow from turning pure white. Needs ISO 320 / 640 or higher.','DR200 或 DR400 防止天空和雪變死白。需要 ISO 320／640 或以上。'),'DYNAMIC RANGE'],
[L('Grain','顆粒'),L('WEAK + SMALL adds subtle film texture. STRONG can look fake on small screens.','WEAK + SMALL 加入細緻菲林質感。STRONG 在小螢幕上可能顯得假。'),'GRAIN EFFECT'],
[L('Clarity & sharpness','清晰度與銳利度'),L('−1 to −2 softens the crisp "digital" edge. Clarity slows the camera slightly after each shot.','−1 至 −2 柔化「數碼感」的銳利邊緣。清晰度會令每張相處理時間稍長。'),'CLARITY · SHARPNESS'],
[L('Exposure','曝光'),L('+⅓ to +⅔ often reads "faded and airy". Underexposure reads "moody". Both can be memories.','+⅓ 至 +⅔ 有「褪色、通透」感；曝光不足則有「沉鬱」感。兩者都可以是回憶。'),L('Rear command dial','後指令撥盤')]
];
const SIMS=[
['NOSTALGIC Neg.',L('Low contrast, rich warm colour, amber highlights. Reads like an old family album straight away.','低對比、色彩濃而暖、亮部帶琥珀色。一拍就像舊家庭相簿。'),L('Memories · family · warm light','回憶 · 家人 · 暖光')],
['CLASSIC CHROME',L('Fuji\'s most popular look: muted, soft, documentary colour, like a printed magazine. Calms down bright, busy scenes.','富士最受歡迎的風格：低飽和、柔和、紀實色調，像印刷雜誌。令鮮艷繁忙的畫面安靜下來。'),L('Snow · city neon · streets','雪地 · 城市霓虹 · 街拍')],
['CLASSIC Neg.',L('More colour and contrast, extra punch in reds and blues. Lifts flat, dull places; lovely on warm scenes. Skin can look less flattering.','色彩和對比較強，紅藍特別飽和。令平淡場景有生氣；拍暖色場景很美。膚色未必最討好。'),L('Grey days · warm scenes · snapshots','陰天 · 暖色場景 · 生活隨拍')],
['PRO Neg. Std',L('Made for studios, so it is neutral and gentle with a hint of film green. Holds up in dim light without crushing the shadows. Good base for your own WB shift.','原為影樓設計，中性柔和，帶一點菲林青綠。光線暗時暗部也不易死黑。是自己調白平衡的好基礎。'),L('Dim light · people · your own tweaks','暗光 · 人像 · 自己微調')],
['ETERNA',L('Cinema film: calm, neutral colour and very wide dynamic range. Looks finished straight out, yet still easy to adjust later.','電影菲林：色彩平靜中性，動態範圍很闊。直出已經好看，之後要調也容易。'),L('Video · high-contrast light','拍片 · 強烈光暗')],
['REALA ACE',L('Newer look (firmware 3.00): true-to-life colour with gentle, film-like tones.','較新的風格（韌體 3.00）：顏色真實，色調柔和似菲林。'),L('Everyday · when unsure','日常 · 不知揀乜時')],
['PROVIA/STANDARD',L('The neutral default. Use it to learn: every change you make with the levers above is then yours.','中性預設。用它來學習：用上面的參數做的每個改變都是你自己的。'),L('Learning · neutral','學習 · 中性')],
['VELVIA/VIVID',L('Very strong contrast and saturation. Bold for landscapes and sunsets, often too loud for a soft, nostalgic feel.','對比和飽和度極高。拍風景日落很搶眼，但對柔和懷舊風格通常太艷。'),L('Big landscapes · use sparingly','壯麗風景 · 少用')]
];
const EASY=[
[L('Turn the mode dial to P','模式轉盤轉到 P'),L('P works like auto: the camera picks shutter and aperture, and your film settings stay on. Set ISO to AUTO.','P 就像自動：相機自己揀快門和光圈，你的菲林設定照樣生效。ISO 設 AUTO。')],
[L('Pick one film look','揀一個菲林風格'),L('Use the Q menu (or the Fn dial if you set it to film simulation). Start with NOSTALGIC Neg. or CLASSIC CHROME and keep it for a whole day.','用 Q 選單（或已設成菲林模擬的 Fn 轉盤）。由 NOSTALGIC Neg. 或 CLASSIC CHROME 開始，用足一整天。')],
[L('Get the brightness right','亮度要拍啱'),L('A film look only works straight out of camera if the exposure is right. Too dark or bright? Turn the exposure comp dial before you shoot.','只要曝光準確，菲林風格就可以直出。太暗或太光？拍之前轉曝光補償。')],
[L('Shoot JPEG FINE','用 JPEG FINE 拍'),L('JPEG is the finished photo with the look baked in. Add RAW (FINE+RAW) only if you might want to fix a shot later.','JPEG 就是已套用風格的完成品。只有想之後修相時，才加 RAW（FINE+RAW）。')]
];

const REC=[['FILM SIMULATION','NOSTALGIC Neg.'],['WHITE BALANCE',L('AUTO, R+2 B−2','AUTO，R+2 B−2')],['DYNAMIC RANGE','DR400 (ISO 640+)'],['TONE CURVE','H −1 · S −1'],['COLOR','−1'],['GRAIN EFFECT','WEAK · SMALL'],['COLOR CHROME EFFECT','WEAK'],['CLARITY','−1'],['SHARPNESS','−1'],['IMAGE QUALITY','FINE+RAW']];
