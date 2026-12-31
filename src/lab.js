/* ---- Photo preview lab: try X-S20 settings on a photo ----
   Base photo = correctly exposed at the scene's EV. Everything is an approximation drawn on a canvas. */
let LAB_up=()=>{};
const LAB=(()=>{
const EVS={biei:12.7,otaru:2.6,alley:3.5,inari:6,harbourphoto:2.7,monster:11.2,tram:7.9,chachaan:8,bus:9,terraces:12,thames:3.6,village:12,own:10};
const DOFK={biei:.25,otaru:.5,alley:.8,inari:.9,harbourphoto:.3,monster:.4,tram:.7,chachaan:1,bus:1,terraces:.6,thames:.3,village:.6,own:.8};
const APS=[2.8,3.2,3.5,4,4.5,5,5.6,6.4,7.1,8,9,10,11,13,14,16,18,20,22];
const SHS=[1/4000,1/3200,1/2500,1/2000,1/1600,1/1250,1/1000,1/800,1/640,1/500,1/400,1/320,1/250,1/200,1/160,1/125,1/100,1/80,1/60,1/50,1/40,1/30,1/25,1/20,1/15,1/13,1/10,1/8,1/6,1/5,1/4,.3,.4,.5,.6,.8,1,1.3,1.6,2,2.5,3.2,4,5,6.5,8,10,13,15,20,25,30];
const ISOS=['AUTO',160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800];
const FILMS={'PROVIA':{s:1,c:1},'Velvia':{s:1.35,c:1.15},'ASTIA':{s:1.1,c:.95,hi:[.02,0,-.01]},'CLASSIC CHROME':{s:.72,c:1.12,sh:[-.03,.01,.04],hi:[.03,.01,-.01]},'PRO Neg. Std':{s:.82,c:.9},'CLASSIC Neg.':{s:.85,c:1.14,sh:[-.04,.02,.04],hi:[.05,0,-.02]},'NOSTALGIC Neg.':{s:.92,c:.92,sh:[.01,0,.01],hi:[.06,.03,-.04],lift:.03},'ETERNA':{s:.62,c:.78,sh:[-.01,.01,.03],lift:.05},'REALA ACE':{s:1.03,c:1.03},'ACROS':{s:0,c:1.12,mono:1}};
const WBS={'DAYLIGHT':[1,1,1],'SHADE':[1.1,1,.88],'FLUORESCENT':[.96,1.04,1.06],'INCANDESCENT':[.74,.94,1.4]};
const D={ph:'village',mode:'A',ap:8,sh:1/125,iso:'AUTO',ev:0,zoom:16,hand:1,fx:.5,fy:.55,film:'PROVIA',wb:'DAYLIGHT',wr:0,wbb:0,hl:0,sd:0,col:0,cl:0,dr:100,gr:0,cce:0};
const PRE={
 memory:[L('Memory (your C1)','回憶（你的 C1）'),{film:'NOSTALGIC Neg.',wb:'DAYLIGHT',wr:2,wbb:-2,dr:400,hl:-1,sd:-1,col:-1,cl:-1,gr:1,cce:1}],
 neutral:[L('Neutral start','中性起點'),{film:'PROVIA',wb:'DAYLIGHT',wr:0,wbb:0,dr:100,hl:0,sd:0,col:0,cl:0,gr:0,cce:0}],
 chrome:[L('Street, Classic Chrome','街拍 Classic Chrome'),{film:'CLASSIC CHROME',wb:'DAYLIGHT',wr:0,wbb:0,dr:200,hl:0,sd:1,col:0,cl:0,gr:1,cce:2}],
 cinema:[L('Soft cinema, ETERNA','柔和電影 ETERNA'),{film:'ETERNA',wb:'DAYLIGHT',wr:1,wbb:-1,dr:400,hl:-1,sd:-1,col:0,cl:-1,gr:1,cce:0}],
 ...Object.fromEntries(Object.entries(RCP).map(([k,o])=>[k,[o.n,o.p]])),
 bw:[L('Black & white, ACROS','黑白 ACROS'),{film:'ACROS',wb:'DAYLIGHT',wr:0,wbb:0,dr:200,hl:1,sd:1,col:0,cl:1,gr:2,cce:0}]};
let S=Object.assign({},D,(()=>{try{return JSON.parse(ls.get('xs20-lab')||'{}')}catch(_){return{}}})());
if(S.ph==='own')S.ph='village';
if(!S.lens)S.lens=(typeof lens!=='undefined'?lens:'1650');
let tab='exp',cmp=false,own=null,srcImg=null,srcKey='',cache=null,noise=null,raf=0,root=null,out={};
const save=()=>{const o=Object.assign({},S);ls.set('xs20-lab',JSON.stringify(o))};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const near=(arr,v)=>arr.reduce((b,x)=>Math.abs(Math.log(x/v))<Math.abs(Math.log(b/v))?x:b,arr[0]);
const minAp=z=>S.lens==='50230'?4.5+2.2*(z-50)/180:2.8+2*(z-16)/34;
const ZR=()=>LENSES[S.lens].z;
const fmtS=t=>t<.3?'1/'+Math.round(1/t):(Math.round(t*10)/10)+'s';
const fmtEv=v=>{const s=v>0?'+':v<0?'−':'±',a=Math.abs(v),w=Math.floor(a+1e-6),f=Math.round((a-w)*3);return s+(w||f?((w?w:'')+(f===1?'⅓':f===2?'⅔':'')):'0')};
const ISONUM=ISOS.slice(1);
/* exposure solver */
const solve=()=>{const E=EVS[S.ph]??((typeof EVS_EXTRA!=='undefined'&&EVS_EXTRA[S.ph])||10),ma=minAp(S.zoom),auto=S.iso==='AUTO',lo={200:320,400:640}[S.dr]||160,/* DR200 and DR400 need a higher ISO */tgt=E-(S.mode==='M'?0:S.ev);
 const APok=APS.filter(a=>a>=ma-.05);let N=near(APok,Math.max(S.ap,ma)),t=S.sh,iso=auto?lo:S.iso;const evc=(N,t,i)=>Math.log2(N*N/t)-Math.log2(i/100);
 const tFor=(N,i)=>N*N/Math.pow(2,tgt+Math.log2(i/100)),nFor=(t,i)=>Math.sqrt(t*Math.pow(2,tgt+Math.log2(i/100)));
 if(S.mode==='P'){N=Math.max(ma,cl(Math.pow(2,(tgt-6)/4)*2.8,ma,11));N=near(APS.filter(a=>a>=ma-.05),N)}
 if(S.mode==='A'||S.mode==='P'){if(auto){iso=lo;const tmin=near(SHS,cl(1/(2*S.zoom),1/500,1/30));while(tFor(N,iso)>tmin&&iso<6400)iso=near(ISONUM,iso*1.26)}t=near(SHS,cl(tFor(N,iso),1/4000,30))}
 else if(S.mode==='S'){if(auto){iso=lo;while(nFor(t,iso)<ma&&iso<6400)iso=near(ISONUM,iso*1.26)}N=near(APS.filter(a=>a>=ma-.05),cl(nFor(t,iso),ma,22))}
 else if(auto){iso=near(ISONUM,cl(100*Math.pow(2,Math.log2(N*N/t)-tgt),lo,12800))}
 const d=E-evc(N,t,iso);return{N,t,iso,d,auto}};
/* source images */
const loadSrc=cb=>{const key=S.ph==='own'?'own':S.ph;if(srcKey===key&&srcImg)return cb();
 if(key==='own'&&own){srcImg=own;srcKey=key;cache=null;return cb()}
 const im=new Image();im.onload=()=>{srcImg=im;srcKey=key;cache=null;cb()};im.src='photos/'+(key==='own'?'village':key)+'.jpg'};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const blurC=(src,r)=>{const w=src.width,h=src.height,f=Math.max(1,r/1.6),a=mk(Math.max(1,Math.round(w/f)),Math.max(1,Math.round(h/f))),x=a.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,a.width,a.height);
 const b=mk(Math.max(1,Math.round(a.width/2)),Math.max(1,Math.round(a.height/2)));b.getContext('2d').drawImage(a,0,0,b.width,b.height);x.clearRect(0,0,a.width,a.height);x.drawImage(b,0,0,a.width,a.height);
 const o=mk(w,h),y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(a,0,0,w,h);return y.getImageData(0,0,w,h).data};
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const v=i/255;LIN[i]=v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}
const ENC=new Float32Array(4097);for(let i=0;i<=4096;i++){const v=i/4096;ENC[i]=v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055}
const enc=x=>ENC[Math.round(cl(x,0,1)*4096)];
const shoulder=(x,dr)=>{if(dr===100)return Math.min(x,1);const H=dr/100,k=dr===200?.5:.35,a=4.6*(1-k)/(H-k);return x<k?x:k+(1-k)*(1-Math.exp(-(x-k)/(1-k)*a))};
const render=()=>{raf=0;const cv=root&&root.querySelector('#lab-cv');if(!cv||!srcImg)return;
 const ex=solve();out=ex;paintInfo(ex);
 const iw=srcImg.naturalWidth||srcImg.width,ih=srcImg.naturalHeight||srcImg.height,cf=1+(S.zoom-ZR()[0])/(ZR()[1]-ZR()[0])*(S.lens==='50230'?1.5:1),sw=iw/cf,sh=ih/cf,sx=(iw-sw)/2,sy=(ih-sh)/2;
 const W=Math.min(760,Math.round(iw)),H=Math.round(W*sh/sw);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const ctx=cv.getContext('2d',{willReadFrequently:true});
 if(cmp){ctx.drawImage(srcImg,sx,sy,sw,sh,0,0,W,H);return}
 const eq=S.zoom*1.5,safe=8/eq,shake=S.hand?cl((ex.t/safe-1)*2.2,0,34):0;
 const R=cl(14*Math.pow(S.zoom/16,1.4)*2.8/ex.N*(DOFK[S.ph]??.7),0,30);
 const key=[srcKey,S.zoom,Math.round(shake*2),Math.round(R),S.fx.toFixed(2),S.fy.toFixed(2),S.cl!==0,W,H].join('|');
 if(!cache||cache.key!==key){const b=mk(W,H),bx=b.getContext('2d');bx.drawImage(srcImg,sx,sy,sw,sh,0,0,W,H);
  if(shake>.6){const n=10,a=b.cloneNode?mk(W,H):null,ax=a.getContext('2d');ax.drawImage(b,0,0);bx.clearRect(0,0,W,H);for(let i=0;i<n;i++){bx.globalAlpha=1/(i+1);const k=(i/(n-1)-.5)*shake;bx.drawImage(a,k,k*.45)}bx.globalAlpha=1}
  const A=bx.getImageData(0,0,W,H).data,B=R>1.2?blurC(b,R):null,C=S.cl!==0?blurC(b,9):null;
  let M=null;if(B){M=new Float32Array(W*H);const asp=W/H;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x/W-S.fx)*asp*.55,dy=(y/H-S.fy),dd=Math.sqrt(dx*dx+dy*dy);M[y*W+x]=cl((dd-.07)/.38,0,1)*cl(R/12,0,1)}}
  cache={key,A,B,C,M}}
 if(!noise||noise.length!==W*H){noise=new Float32Array(W*H);for(let i=0;i<W*H;i++)noise[i]=(Math.random()+Math.random()+Math.random()-1.5)}
 /* per-channel LUTs */
 const F=FILMS[S.film]||FILMS.PROVIA,g=Math.pow(2,ex.d),wb=WBS[S.wb]||WBS.DAYLIGHT,gc=[wb[0]*(1+.028*S.wr)*g,wb[1]*(1-.006*(S.wr+S.wbb))*g,wb[2]*(1+.028*S.wbb)*g];
 const lift=(F.lift||0)+0,shT=F.sh||[0,0,0],hiT=F.hi||[0,0,0],con=F.c,T=[0,1,2].map(c=>{const a=new Uint8ClampedArray(256);for(let i=0;i<256;i++){let v=enc(shoulder(LIN[i]*gc[c],S.dr));
  v=v*(1-lift)+lift;v=con>=1?v+(v*v*(3-2*v)-v)*(con-1)*2.2:.5+(v-.5)*con;
  v+=S.hl*.035*Math.pow(cl((v-.45)/.55,0,1),1.5);v-=S.sd*.035*Math.pow(cl((.55-v)/.55,0,1),1.5);
  v+=shT[c]*(1-v)*(1-v)+hiT[c]*v*v;a[i]=Math.round(cl(v,0,1)*255)}return a});
 const sat=F.mono?0:F.s*(1+S.col*.13),isoA=1.1*Math.sqrt(ex.iso/160)*(ex.iso>=1600?1.15:1),grA=[0,7,13][S.gr],cce=S.cce,clar=S.cl*.14,mono=!!F.mono;
 const id=ctx.createImageData(W,H),o=id.data,{A,B,C,M}=cache,n=W*H;
 for(let p=0,i=0;p<n;p++,i+=4){let r=A[i],gg=A[i+1],b=A[i+2];
  if(B){const m=M[p];if(m>0){r+=(B[i]-r)*m;gg+=(B[i+1]-gg)*m;b+=(B[i+2]-b)*m}}
  if(C){r+=(r-C[i])*clar;gg+=(gg-C[i+1])*clar;b+=(b-C[i+2])*clar;r=r<0?0:r>255?255:r;gg=gg<0?0:gg>255?255:gg;b=b<0?0:b>255?255:b}
  r=T[0][r|0];gg=T[1][gg|0];b=T[2][b|0];
  if(mono){const l=.34*r+.56*gg+.1*b;r=gg=b=l}else if(sat!==1){const l=.299*r+.587*gg+.114*b;r=l+(r-l)*sat;gg=l+(gg-l)*sat;b=l+(b-l)*sat}
  if(cce&&!mono){const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),ch=mx-mn;if(ch>80){const f=1-cce*.07*(ch-80)/175;r*=f;gg*=f;b*=f}}
  const nz=noise[p]*isoA+(grA?noise[(p*7+13)%n]*grA:0);o[i]=r+nz;o[i+1]=gg+nz;o[i+2]=b+nz;o[i+3]=255}
 ctx.putImageData(id,0,0)};
const go2=()=>{if(!raf)raf=requestAnimationFrame(()=>loadSrc(render))};
/* UI */
const rng=(k,lab,min,max,step,val,txt,dis)=>`<label class="lr${dis?' dis':''}"><span>${lab}</span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}"${dis?' disabled':''}><b data-v="${k}">${txt}</b></label>`;
const paintInfo=ex=>{if(!root)return;const q=s=>root.querySelector(s);
 q('#lab-ro').innerHTML=`<b>${S.mode}</b><span>f/${ex.N}</span><span>${fmtS(ex.t)}</span><span>ISO ${ex.iso}${ex.auto?'<small>A</small>':''}</span><span>${fmtEv(S.mode==='M'?0:S.ev)}</span>`;
 const dm=cl(ex.d,-3,3);q('#lab-mt i').style.left=(50+dm/6*100)+'%';
 const w=[];const eq=S.zoom*1.5,safe=8/eq;
 if(ex.d-(S.mode==='M'?0:S.ev)<-.6||(S.mode==='M'&&ex.d<-.6))w.push(L('Too dark: the camera ran out of range. Open the aperture, slow the shutter or raise ISO.','太暗：相機已到極限。開大光圈、放慢快門或提高 ISO。'));
 if(ex.d-(S.mode==='M'?0:S.ev)>.6||(S.mode==='M'&&ex.d>.6))w.push(L('Too bright: close the aperture, speed up the shutter or lower ISO.','太光：收細光圈、加快快門或降低 ISO。'));
 if(S.hand&&ex.t>safe)w.push(L('Hand-shake blur: rest the camera on something, turn on the 2-sec timer, or raise ISO.','手震模糊：把相機放穩、用 2 秒自拍，或提高 ISO。'));
 if(ex.iso>=3200)w.push(L('High ISO: visible noise. Fine at night; lower it in daylight.','高 ISO：可見雜訊。夜晚可以接受，日間請降低。'));
 q('#lab-w').innerHTML=w.map(x=>`<p>${t(x)}</p>`).join('');
 for(const k of ['ap','sh','iso']){const inp=q(`input[data-k="${k}"]`);if(!inp)continue;const arr=k==='ap'?APS:k==='sh'?SHS:ISOS,v=k==='ap'?ex.N:k==='sh'?ex.t:(S.iso==='AUTO'&&inp.disabled?ex.iso:S.iso);
  if(inp.disabled||k!=='iso'){const ix=arr.indexOf(v);if(ix>=0&&inp.disabled)inp.value=ix}
  q(`[data-v="${k}"]`).textContent=k==='ap'?'f/'+ex.N:k==='sh'?fmtS(ex.t):(S.iso==='AUTO'?'AUTO ('+ex.iso+')':S.iso)}
 q('#lab-rec').innerHTML=recipe(ex)};
/* the look on screen is still exactly a saved recipe: the card then lists the recipe's own lines, including the ones this preview can't draw */
const rcpNow=()=>Object.values(RCP).find(o=>Object.entries(o.p).every(([k,v])=>S[k]===v));
const recipe=ex=>{const rc=rcpNow(),r=[
 [L('Mode dial','模式轉盤'),S.mode],
 [L('Lens','鏡頭'),LENSES[S.lens].n],
 [L('Aperture','光圈'),`f/${ex.N} · ${t(S.lens==='50230'?L('front command dial','前指令撥盤'):L('lens ring, A switch off','鏡頭光圈環，A 掣關'))}`],
 [L('Shutter','快門'),`${fmtS(ex.t)}${S.mode==='S'||S.mode==='M'?' · '+t(L('front dial','前轉盤')):' · '+t(L('auto','自動'))}`],
 [L('ISO','ISO'),S.iso==='AUTO'?'AUTO1 (≈'+ex.iso+')':String(S.iso)],
 [L('Exp. comp','曝光補償'),S.mode==='M'?'—':fmtEv(S.ev)+' · '+t(L('rear dial','後轉盤'))],
 [L('Zoom','焦距'),S.zoom+'mm'],
 ...(rc?[[L('Recipe','配方'),t(rc.n)],...rc.r.slice(0,-1).map(([k,v])=>[k,t(v)])]:[[L('Film simulation','菲林模擬'),S.film],
 [L('White balance','白平衡'),`${S.wb} · R${S.wr>=0?'+':''}${S.wr} B${S.wbb>=0?'+':''}${S.wbb}`],
 [L('Dynamic range','動態範圍'),'DR'+S.dr],
 [L('Tone curve','色調曲線'),`H${S.hl>=0?'+':''}${S.hl} S${S.sd>=0?'+':''}${S.sd}`],
 [L('Color','色彩'),(S.col>=0?'+':'')+S.col],[L('Clarity','清晰度'),(S.cl>=0?'+':'')+S.cl],
 [L('Grain effect','顆粒效果'),['OFF','WEAK · SMALL','STRONG · SMALL'][S.gr]],[L('Color chrome effect','色彩效果'),['OFF','WEAK','STRONG'][S.cce]]])];
 return `<dl>${r.map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="path">${t(L(`Save the look: MENU > IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > ${rc?'C2':'C1'}. Exposure (mode, aperture, shutter, ISO) is set on the dials each time.`,`儲存風格：MENU > IMAGE QUALITY SETTING > EDIT/SAVE CUSTOM SETTING > ${rc?'C2':'C1'}。曝光（模式、光圈、快門、ISO）每次用轉盤設定。`))}</p>`};
const panel=()=>{const ex=solve(),A=S.mode==='A'||S.mode==='M',Sh=S.mode==='S'||S.mode==='M',P=S.mode==='P';
 if(tab==='exp')return `<div class="seg lab-ln" role="group" aria-label="Lens">${Object.keys(LENSES).map(k=>`<button type="button" data-llens="${k}" aria-pressed="${S.lens===k}">${LENSES[k].n}</button>`).join('')}</div><div class="seg lab-md" role="group">${['P','S','A','M'].map(m=>`<button type="button" data-lm="${m}" aria-pressed="${S.mode===m}">${m}</button>`).join('')}</div>
 <p class="lab-hint">${t({P:L('P: the camera picks aperture and shutter.','P：相機自動揀光圈和快門。'),S:L('S: you pick the shutter, the camera picks the aperture.','S：你揀快門，相機揀光圈。'),A:L('A: you pick the aperture, the camera picks the shutter.','A：你揀光圈，相機揀快門。'),M:L('M: you pick everything. Watch the meter.','M：全部自己揀，留意測光表。')}[S.mode])}</p>
 ${rng('ap',t(L('Aperture','光圈')),0,APS.length-1,1,APS.indexOf(ex.N),'f/'+ex.N,!A)}
 ${rng('sh',t(L('Shutter','快門')),0,SHS.length-1,1,SHS.indexOf(ex.t),fmtS(ex.t),!Sh)}
 ${rng('iso','ISO',0,ISOS.length-1,1,ISOS.indexOf(S.iso),S.iso==='AUTO'?'AUTO ('+ex.iso+')':S.iso,false)}
 ${rng('ev',t(L('Exp. comp','曝光補償')),-3,3,1/3,S.ev,fmtEv(S.ev),S.mode==='M')}
 ${rng('zoom',t(L('Zoom','焦距')),ZR()[0],ZR()[1],S.lens==='50230'?5:1,S.zoom,S.zoom+'mm',false)}
 <label class="lab-ck"><input type="checkbox" data-k="hand"${S.hand?' checked':''}> ${t(L('Handheld (untick = on a wall or tripod)','手持（取消 = 放在牆上或三腳架）'))}</label>`;
 if(tab==='col')return `<p class="lab-sub">${t(L('Film simulation','菲林模擬'))}</p><div class="chips lab-ch">${Object.keys(FILMS).map(f=>`<button type="button" data-lf="${f}" aria-pressed="${S.film===f}">${f}</button>`).join('')}</div>
 <p class="lab-sub">${t(L('White balance','白平衡'))}</p><div class="chips lab-ch">${Object.keys(WBS).map(w=>`<button type="button" data-lw="${w}" aria-pressed="${S.wb===w}">${w}</button>`).join('')}</div>
 ${rng('wr',t(L('WB shift R (warmer)','白平衡 R（暖）')),-9,9,1,S.wr,(S.wr>0?'+':'')+S.wr)}${rng('wbb',t(L('WB shift B (cooler)','白平衡 B（冷）')),-9,9,1,S.wbb,(S.wbb>0?'+':'')+S.wbb)}
 ${rng('col',t(L('Color','色彩')),-4,4,1,S.col,(S.col>0?'+':'')+S.col)}`;
 if(tab==='tone')return `${rng('hl',t(L('Highlight tone','亮部')),-2,4,.5,S.hl,(S.hl>0?'+':'')+S.hl)}${rng('sd',t(L('Shadow tone','暗部')),-2,4,.5,S.sd,(S.sd>0?'+':'')+S.sd)}
 <p class="lab-sub">${t(L('Dynamic range','動態範圍'))}</p><div class="seg">${[100,200,400].map(d=>`<button type="button" data-ld="${d}" aria-pressed="${S.dr===d}">DR${d}</button>`).join('')}</div>
 ${rng('cl',t(L('Clarity','清晰度')),-5,5,1,S.cl,(S.cl>0?'+':'')+S.cl)}`;
 return `<p class="lab-sub">${t(L('Grain effect','顆粒效果'))}</p><div class="seg">${['OFF','WEAK','STRONG'].map((x,i)=>`<button type="button" data-lg="${i}" aria-pressed="${S.gr===i}">${x}</button>`).join('')}</div>
 <p class="lab-sub">${t(L('Color chrome effect','色彩效果'))}</p><div class="seg">${['OFF','WEAK','STRONG'].map((x,i)=>`<button type="button" data-lc="${i}" aria-pressed="${S.cce===i}">${x}</button>`).join('')}</div>
 <p class="lab-hint">${t(L('Color chrome deepens very saturated colours (red lanterns, blue sky) so they keep detail.','色彩效果令非常鮮艷的顏色（紅燈籠、藍天）更深更有層次。'))}</p>`};
const TABS=[['exp',L('Exposure','曝光')],['col',L('Colour','色彩')],['tone',L('Tone','色調')],['tex',L('Texture','質感')]];
const draw=()=>{if(!root)return;
 root.innerHTML=`<div class="lab-l"><div class="lab-pk" role="group" aria-label="Photo">${G.filter(g=>(g.l||'1650')===S.lens||g.id===S.ph).map(g=>`<button type="button" data-lp="${g.id}" aria-pressed="${S.ph===g.id}"><img src="${g.img}" alt="${t(g.n)}" loading="lazy"></button>`).join('')}<label class="lab-up${S.ph==='own'?' on':''}"><input type="file" accept="image/*"><span>＋<small>${t(L('Your photo','你的相'))}</small></span></label></div>
 <div class="lab-stage"><canvas id="lab-cv" aria-label="${t(L('Preview. Tap to set the focus point.','預覽。按一下設定對焦點。'))}"></canvas><span class="lab-af" style="left:${S.fx*100}%;top:${S.fy*100}%"></span><button type="button" class="lab-hold">${t(L('Hold: original','按住：原相'))}</button></div>
 <div class="lab-ro" id="lab-ro"></div><div class="lab-mt" id="lab-mt" aria-hidden="true"><span>−3</span><span>−2</span><span>−1</span><span>0</span><span>+1</span><span>+2</span><span>+3</span><i></i></div>
 <div class="lab-w" id="lab-w"></div></div><div class="lab-r">
 <div class="lab-pre"><span>${t(L('Start from','由此開始'))}</span>${Object.entries(PRE).map(([k,[n]])=>`<button type="button" class="chipb" data-lpre="${k}">${t(n)}</button>`).join('')}</div>
 <div class="lab-tabs" role="tablist">${TABS.map(([k,n])=>`<button type="button" role="tab" data-lt="${k}" aria-selected="${tab===k}">${t(n)}</button>`).join('')}</div>
 <div class="lab-pn">${panel()}</div>
 <div class="lab-rec"><h3 aria-level="2">${t(L('Set this on your camera','在相機上這樣設定'))}</h3><div id="lab-rec"></div></div>
 <p class="note">${t(L('A close imitation, not Fujifilm\'s exact processing. Background blur is guessed from where you tap, because a flat photo has no depth.','這是近似效果，並非富士的實際處理。背景模糊是按你點選的位置估算，因為平面相片沒有深度資料。'))}</p></div>`;
 go2()};
const redrawPanel=()=>{const p=root.querySelector('.lab-pn');keep(()=>{p.innerHTML=panel()});for(const b of root.querySelectorAll('[data-lt]'))b.setAttribute('aria-selected',b.dataset.lt===tab)};
const fromCard=g=>{const v=k=>{const r=g.r.find(([a])=>a.e===k);return r?t(r[1]):null};const o={ph:g.id,fx:.5,fy:.55,ev:0};
 const m=v('Mode');if(m&&/^[PSAM]$/.test(m))o.mode=m;const ap=v('Aperture');const am=ap&&ap.match(/f\/(\d+(\.\d)?)/);if(am)o.ap=near(APS,+am[1]);
 const sh=v('Shutter');const sm=sh&&sh.match(/1\/(\d+)s|(\d+)(?:–\d+)?s/);if(sm)o.sh=near(SHS,sm[1]?1/+sm[1]:+sm[2]);
 const is=v('ISO');if(is){const n=parseInt(is);o.iso=isNaN(n)?'AUTO':near(ISONUM,n)}
 const ev=v('Exp. comp');if(ev){const mm=ev.replace('−','-').match(/^([+-]?)(\d*)([⅓⅔]?)/);if(mm){let x=(+mm[2]||0)+(mm[3]==='⅓'?1/3:mm[3]==='⅔'?2/3:0);if(mm[1]==='-')x=-x;o.ev=Math.round(x*3)/3}}
 const z=v('Zoom');if(z){const zz=parseInt(z);if(zz>=16&&zz<50&&g.l!=='50230'){o.zoom=zz;o.lens='1650'}else if(zz>=50&&zz<=230&&g.l==='50230'){o.zoom=Math.round(zz/5)*5;o.lens='50230'}else if(g.l){o.lens=g.l;o.zoom=g.l==='50230'?100:16}}
 const lk=v('Look');if(lk){const f=Object.keys(FILMS).find(k=>lk.toUpperCase().startsWith(k.toUpperCase().slice(0,8)));if(f)o.film=f}
 const wb=v('White bal.');if(wb){const w=Object.keys(WBS).find(k=>wb.toUpperCase().startsWith(k.slice(0,5)));if(w)o.wb=w}
 Object.assign(S,o);save()};
const mount=el=>{root=el;draw();
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const v=+e.target.value;
  if(k==='ap')S.ap=APS[v];else if(k==='sh')S.sh=SHS[v];else if(k==='iso')S.iso=ISOS[v];else if(k==='hand')S.hand=e.target.checked?1:0;else S[k]=v;
  if(k==='ev')S.ev=Math.round(v*3)/3;
  const lab=el.querySelector(`[data-v="${k}"]`);if(lab&&!['ap','sh','iso'].includes(k))lab.textContent=k==='ev'?fmtEv(S.ev):k==='zoom'?S.zoom+'mm':((S[k]>0?'+':'')+S[k]);
  save();go2()});
 el.addEventListener('change',e=>{if(e.target.type==='file'&&e.target.files[0]){const u=URL.createObjectURL(e.target.files[0]),im=new Image(),up=e.target.closest('.lab-up'),sm=up.querySelector('small');e.target.value='';
   up.classList.remove('no');up.setAttribute('aria-busy','true');sm.textContent=t(L('Your photo','你的相'));
   im.onload=()=>{own=im;S.ph='own';srcKey='';draw()};
   im.onerror=()=>{up.removeAttribute('aria-busy');up.classList.add('no');sm.textContent=t(L('Can\'t open','打不開'))};im.src=u}
  else if(e.target.dataset.k==='hand'){S.hand=e.target.checked?1:0;save();go2()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.lp){Object.assign(S,{ph:d.lp,fx:.5,fy:.55});save();
   /* only the picture changes: the row of photos stays where it was scrolled to */
   for(const x of el.querySelectorAll('[data-lp]'))x.setAttribute('aria-pressed',x===b);el.querySelector('.lab-up').classList.remove('on');const af=el.querySelector('.lab-af');af.style.left='50%';af.style.top='55%';go2();return}
  if(d.lm){S.mode=d.lm;if(S.mode!=='M'&&S.iso!=='AUTO'){}save();redrawPanel();go2();return}
  if(d.llens){S.lens=d.llens;S.zoom=ZR()[0];save();keep(draw);return}
  if(d.lt){tab=d.lt;redrawPanel();return}
  if(d.lf){S.film=d.lf;save();redrawPanel();go2();return}
  if(d.lw){S.wb=d.lw;save();redrawPanel();go2();return}
  if(d.ld){S.dr=+d.ld;save();redrawPanel();go2();return}
  if(d.lg){S.gr=+d.lg;save();redrawPanel();go2();return}
  if(d.lc){S.cce=+d.lc;save();redrawPanel();go2();return}
  if(d.lpre){Object.assign(S,PRE[d.lpre][1]);save();redrawPanel();go2();return}});
 const hold=el.querySelector('.lab-hold');
 el.addEventListener('pointerdown',e=>{if(e.target.closest('.lab-hold')){cmp=true;e.target.closest('.lab-hold').classList.add('on');go2()}});
 const up=()=>{if(cmp){cmp=false;const h=el.querySelector('.lab-hold');if(h)h.classList.remove('on');go2()}};
 if(!mount.w){mount.w=1;addEventListener('pointerup',()=>LAB._up());addEventListener('pointercancel',()=>LAB._up())}
 LAB_up=up;
 el.addEventListener('pointerup',e=>{const cv=e.target.closest('#lab-cv');if(!cv)return;const r=cv.getBoundingClientRect();S.fx=cl((e.clientX-r.left)/r.width,0,1);S.fy=cl((e.clientY-r.top)/r.height,0,1);const af=el.querySelector('.lab-af');af.style.left=S.fx*100+'%';af.style.top=S.fy*100+'%';af.classList.remove('pop');void af.offsetWidth;af.classList.add('pop');save();go2()})};
return {_up:()=>LAB_up(),mount,look:k=>{if(S.ph!=='own'){const g=G.find(x=>x.id===RCP[k].ph);if(g)fromCard(g)}Object.assign(S,RCP[k].p,{ev:RCP[k].ev,iso:'AUTO'});tab='col';save();if(root&&root.isConnected)draw()},pick:id=>{const g=G.find(x=>x.id===id);if(g){fromCard(g);if(root&&root.isConnected)draw()}},state:()=>S,solve};
})();
