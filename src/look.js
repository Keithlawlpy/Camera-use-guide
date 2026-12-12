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
['NOSTALGIC Neg.',L('Amber-tinted highlights, soft shadows. Closest to "old family album" straight away.','亮部帶琥珀色，暗部柔和。最接近「舊家庭相簿」。')],
['CLASSIC Neg.',L('Punchier contrast, cooler shadows, slightly green-cyan. Snapshot-film feel; tame with Highlights −1.','對比較強，暗部偏冷，帶點青綠。像即影即有菲林；可用亮部 −1 收斂。')],
['CLASSIC CHROME',L('Muted, documentary colours. Good for streets; add warm WB shift for nostalgia.','低飽和、紀實色調。適合街拍；加暖色白平衡微調更懷舊。')],
['PRO Neg. Std',L('Very soft and gentle, flattering skin. Good base for family.','非常柔和，膚色好看。拍家人的好基礎。')],
['PROVIA/STANDARD',L('Neutral. Use it to learn: every change you make with the levers above is then yours.','中性。用它來學習：用上面的參數做的每個改變都是你自己的。')]
];
const REC=[['FILM SIMULATION','NOSTALGIC Neg.'],['WHITE BALANCE',L('AUTO, R+2 B−2','AUTO，R+2 B−2')],['DYNAMIC RANGE','DR400 (ISO 640+)'],['TONE CURVE','H −1 · S −1'],['COLOR','−1'],['GRAIN EFFECT','WEAK · SMALL'],['COLOR CHROME EFFECT','WEAK'],['CLARITY','−1'],['SHARPNESS','−1'],['IMAGE QUALITY','FINE+RAW']];
