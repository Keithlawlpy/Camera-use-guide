/* The way back to keith's link tree: this site's paper strip has dropped into the snow (or leaves).
   Push it up onto the branch, tap it, or press Enter, and it hangs there and opens the tree page.
   The same file is used by the field guide and the plant notebook; HangBack(host, options) fills host. */
function HangBack(host,o){
const HOME=o.home||'https://keithlawlpy.github.io/',DROP=104; /* DROP: how far below the branch the strip lies */
const still=matchMedia('(prefers-reduced-motion: reduce)');
const TEXT={en:['Hang it back on the tree','Push the paper up, or tap it, to go back to keith’s home page.','No internet right now. The tree needs a connection.'],
 zh:['掛回樹上','把紙條向上推，或按一下，就會回到 keith 的主頁。','現在沒有網絡，要連線才可以回到樹上。']};
/* same sky, bark, leaves and ground as the tree page: [sky top, sky low, text, bark] by time of day */
const SKY=[['#e9b7a4','#f8e3c6','#33202a','#33242a'],['#8fbfd0','#d9e8e4','#14262e','#26282a'],['#5b4275','#b8697a','#fff3e2','#22172c'],['#142a4d','#3a5f86','#f3ecdc','#081226']];
const LEAF=[['#fff'],['#f6c6cf','#fbe3e4','#e79aae'],['#4f8a45','#7fae55','#2f6a3c'],['#c9421f','#e07b2c','#e9b23c']];
const GROUND=[['#f3eee9','#fbfcf8','#c9bfd0','#aebfd6'],['#b9c48f','#a9c480','#76785e','#3c5a52'],['#8fae6a','#7da65a','#5a6a4c','#254a42'],['#cfa868','#d0a75c','#8d6350','#4d4a4c']];
const now=new Date(),h=now.getHours(),time=h<5||h>=19?3:h<9?0:h<16?1:2,season=Math.floor(((now.getMonth()+1)%12)/3);
const [s1,s2,ink,bark]=SKY[time],ground=GROUND[season][time];

if(!document.getElementById('hb-css')){const st=document.createElement('style');st.id='hb-css';st.textContent=`
.hb{position:relative;height:calc(566px + var(--hb-foot,0px));overflow:hidden;color:var(--hb-ink);background:linear-gradient(var(--hb-s1),var(--hb-s2) 80%);
 -webkit-user-select:none;user-select:none}
.hb[hidden]{display:none}
.hb canvas{position:absolute;left:0;top:0;pointer-events:none}
.hb .hb-front{z-index:3}
.hb-zone{position:absolute;left:0;top:70px;width:1px;height:436px;pointer-events:none}
.hb-say{position:absolute;z-index:1;left:max(22px,calc(50% - 330px));top:236px;width:min(43%,300px)}
.hb-say b{display:block;font:400 clamp(27px,7.4vw,42px)/1.12 var(--hb-disp);text-wrap:balance}
.hb-say span{display:block;margin-top:10px;font-size:1rem;line-height:1.5}
.hb-a{position:absolute;z-index:2;left:0;top:0;width:118px;height:310px;margin-left:-59px;color:#f7f1e3;text-decoration:none;transform-origin:50% 0;
 cursor:grab;touch-action:pan-y;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;will-change:transform}
.hb.ready .hb-a{touch-action:none}
.hb-a:active{cursor:grabbing}
.hb-a:focus-visible{outline:0}.hb-a:focus-visible .hb-p{outline:3px solid var(--hb-ink);outline-offset:4px}
.hb-a>svg{position:absolute;left:0;top:0;width:118px;height:64px;overflow:visible;fill:none;stroke:#f7f1e3;stroke-width:2;stroke-linecap:round;z-index:1;transform-origin:59px 58px}
.hb-p{position:absolute;inset:40px 0 0;display:flex;flex-direction:column;align-items:center;padding:34px 8px 14px;background:var(--hb-c) var(--hb-grain);filter:drop-shadow(0 6px 6px rgba(10,20,30,.28))}
.hb-p::before{content:"";position:absolute;left:50%;top:12px;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:var(--hb-s1)}
.hb-p i{flex:1;display:flex;align-items:center;writing-mode:vertical-rl;font:400 37px/1 var(--hb-strip);letter-spacing:.06em;white-space:nowrap}
.hb-p svg{width:58px;height:50px;flex:none}
@media(min-width:760px){.hb-say{top:220px}}
`;document.head.append(st)}
const grain="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='600'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.035 .6' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .85 0 0 0 .3 -.08'/%3E%3C/filter%3E%3Crect width='260' height='600' filter='url(%23n)'/%3E%3C/svg%3E\")";
for(const [k,v] of Object.entries({'--hb-s1':s1,'--hb-s2':s2,'--hb-ink':ink,'--hb-c':o.color,'--hb-grain':grain}))host.style.setProperty(k,v);
host.classList.add('hb');
host.innerHTML=`<canvas aria-hidden="true"></canvas><div class="hb-zone"></div><p class="hb-say" style="margin:0"><b></b><span role="status"></span></p>
<a class="hb-a" draggable="false" href="${HOME}#back-${o.id}"><svg aria-hidden="true"><path d="M58 58C50 34 52 10 59 2C66 10 68 34 60 58"/></svg><span class="hb-p" aria-hidden="true"><i></i><svg viewBox="0 0 96 82">${o.art}</svg></span></a><canvas class="hb-front" aria-hidden="true"></canvas>`;
const [back,front]=host.querySelectorAll('canvas'),a=host.querySelector('a'),cord=a.querySelector('svg'),paper=a.querySelector('.hb-p'),say=host.querySelector('b'),sub=host.querySelector('.hb-say span');
let lang='en';
const words=l=>{lang=l;const T=TEXT[l];say.textContent=T[0];sub.textContent=T[1];a.setAttribute('aria-label',T[0]);a.querySelector('i').textContent=o.big[l]};

/* ---------- the branch and the ground ---------- */
let W=0,H=0,hx=0,hy=0;
const at=(P,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])};
function draw(){
 W=host.clientWidth;H=host.clientHeight;if(!W)return;
 const d=Math.min(devicePixelRatio||1,2),wide=W>=760,k=wide?1.3:1;
 for(const c of[back,front]){c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';c.getContext('2d').setTransform(d,0,0,d,0,0)}
 const x=back.getContext('2d'),f=front.getContext('2d');
 let n=11;const r=()=>(n=Math.imul(n^n>>>15,2246822519)+0x6D2B79F5|0,((n^n>>>13)>>>0)/4294967296);
 const limb=(P,w0,w1,rough)=>{const L=[],R=[];for(let i=0;i<=40;i++){const t=i/40,[px,py]=at(P,t),[ax,ay]=at(P,Math.max(0,t-.01)),[bx,by]=at(P,Math.min(1,t+.01)),q=Math.hypot(bx-ax,by-ay)||1,
   w=(w0+(w1-w0)*Math.pow(t,.8))/2,nx=(ay-by)/q,ny=(bx-ax)/q,j=w*(1+(r()-.5)*rough),g=w*(1+(r()-.5)*rough);L.push([px+nx*j,py+ny*j]);R.unshift([px-nx*g,py-ny*g])}
  x.beginPath();for(const p of[...L,...R])x.lineTo(p[0],p[1]);x.fill()};
 const right=W+30,left=wide?W*.5-360:-30,B=[[right,150],[right-(right-left)*.24,64],[left+(right-left)*.42,124],[left,88]];
 const caps=[[B,8*k]],tips=[];
 x.fillStyle=bark;limb(B,30*k,5*k,.2);
 const twig=(px,py,g,l,w,m)=>{const b=g+(r()-.5)*.9,ex=px+Math.cos(b)*l,ey=py+Math.sin(b)*l,P=[[px,py],[px+Math.cos(g)*l*.4,py+Math.sin(g)*l*.4],[ex-Math.cos(b)*l*.3,ey-Math.sin(b)*l*.3],[ex,ey]];
  limb(P,w,w*.45,.2);tips.push([ex,ey],at(P,.6));if(w>1.6)caps.push([P,w*.8]);if(m)for(let i=0;i<2;i++){const q=at(P,.45+r()*.55);twig(q[0],q[1],b+(i?.6:-.6)+(r()-.5)*.4,l*.68,w*.55,m-1)}};
 for(let i=0;i<8;i++){const p=at(B,.12+i*.112);twig(p[0],p[1],-1.95-r()*.7,(26+r()*16)*k,(6.5-i*.5)*k,2)}
 if(season===0){x.fillStyle=time===3?'#dbe5f1':'#fff';for(const[P,w]of caps){const top=[];for(let i=0;i<=40;i++){const t=.03+i/40*.95,[px,py]=at(P,t),[qx,qy]=at(P,t+.01),flat=Math.abs(qx-px)/(Math.hypot(qx-px,qy-py)||1),end=Math.min(1,(40-i)/5),up=P===B?end*(15-12*Math.pow(i/40,.8))*k*.72:w*.4;top.push([px,py-up,w*end*flat*(.55+.45*Math.sin(i*.9+P[0][0])*Math.sin(i*.37))])}
   x.beginPath();for(const p of top)x.lineTo(p[0],p[1]+1);for(const p of top.reverse())x.lineTo(p[0],p[1]-Math.max(0,p[2]));x.fill()}}
 else for(const[px,py]of tips)for(let i=0;i<4;i++){const g=r()*7,q=r()*13*k;leaf(x,px+Math.cos(g)*q,py+Math.sin(g)*q,(season===1?4:6)*k*(.7+r()*.6),r()*7,LEAF[season][r()*LEAF[season].length|0])}
 /* the torn paper edge along the top */
 const tear=[];for(let q=0;q<W+34;q+=22+r()*20)tear.push(`${q.toFixed(0)}px ${(2+r()*8).toFixed(1)}px`);host.style.clipPath=`polygon(${tear.join()},100% 100%,0 100%)`;
 /* where the strip hangs */
 hx=wide?W/2+210:W*.73;let bd=1e9;for(let t=0;t<=1;t+=.004){const p=at(B,t),e=Math.abs(p[0]-hx);if(e<bd){bd=e;hy=p[1]}}hy-=4;
 /* the ground: a far rise behind the strip, a near one over its foot */
 const g=hy+DROP+286;
 x.fillStyle=ground;x.globalAlpha=.5;x.beginPath();x.moveTo(0,g-34);x.bezierCurveTo(W*.25,g-76,W*.5,g-50,W*.66,g-8);x.bezierCurveTo(W*.8,g-44,W*.92,g-46,W,g-26);x.lineTo(W,H);x.lineTo(0,H);x.fill();x.globalAlpha=1;
 f.fillStyle=ground;f.beginPath();f.moveTo(0,g+14);f.bezierCurveTo(W*.3,g+26,W*.5,g+10,W*.62,g+4);f.bezierCurveTo(W*.72,g-6,W*.86,g-2,W,g-10);f.lineTo(W,H);f.lineTo(0,H);f.fill();
 if(season===3||season===1){const q=[];for(let i=0;i<26;i++)leaf(f,r()*W,g+22+r()*50,(season===1?4:6)*k,r()*7,LEAF[season][r()*LEAF[season].length|0])}
 place();
}
function leaf(c,x,y,s,g,col){c.save();c.translate(x,y);c.rotate(g);c.fillStyle=col;c.beginPath();
 if(season===1)for(let i=0;i<5;i++){c.rotate(1.2566);c.moveTo(0,0);c.ellipse(0,-s*.62,s*.42,s*.62,0,0,7)}
 else if(season===3)for(let i=0;i<5;i++){const b=-1.57+(i-2)*.72,l=s*(i===2?1.35:i%4?1.15:.8);c.lineTo(Math.cos(b-.5)*s*.4,Math.sin(b-.5)*s*.4);c.lineTo(Math.cos(b)*l,Math.sin(b)*l);c.lineTo(Math.cos(b+.5)*s*.4,Math.sin(b+.5)*s*.4)}
 else c.ellipse(0,0,s*.5,s*1.1,0,0,7);
 c.fill();c.restore()}

/* ---------- the strip: y is how far below the branch it is, x how far to the side, r its tilt ---------- */
const LIE=.085;let x=0,y=DROP,r=LIE,vx=0,vy=0,vr=0,held=false,hooked=false,going=false,run=0,last=0,aim=DROP;
const place=()=>{a.style.transform=`translate(${hx+x}px,${hy+y}px) rotate(${r}rad)`;const k=hooked?0:Math.min(1,Math.max(0,(y-14)/70));cord.style.transform=`rotate(${-k*62}deg) scaleY(${1-k*.35})`};
const wake=()=>{if(!run){last=performance.now();run=requestAnimationFrame(step)}};
function step(ts){
 const dt=Math.min(.033,Math.max(.001,(ts-last)/1000));last=ts;
 if(!held){
  vy+=((hooked?0:aim)-y)*(hooked?420:130)*dt-vy*(hooked?24:15)*dt;y+=vy*dt;
  vx+=-x*150*dt-vx*17*dt;x+=vx*dt;
  vr+=hooked?(-r*34-vr*1.6)*dt:((y>60?LIE:0)-r)*90*dt-vr*11*dt;r+=vr*dt;
  if(going&&!hooked&&y<10)hook();
 }
 place();
 run=held||hooked||going||Math.abs(vy)+Math.abs(vx)+Math.abs(vr)*40+Math.abs(aim-y)>.4?requestAnimationFrame(step):0;
}
function hook(){hooked=true;vr=x/40+(r<0?-1:1)*1.5;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}if(going)leave()}
function offline(){if(navigator.onLine!==false)return false;sub.textContent=TEXT[lang][2];return true}
/* once it hangs, let it swing for a moment, then open the tree. Where the browser can, the strip itself flies to its place there. */
function leave(){
 if(!still.matches&&'CSSViewTransitionRule' in window){const s=document.createElement('style');s.id='hb-vt';s.textContent='@view-transition{navigation:auto}';document.head.append(s);paper.style.viewTransitionName='hung'}
 setTimeout(()=>{location.href=a.href},still.matches?0:520)}
function goUp(){if(going)return;if(offline()){vy=-260;wake();return}going=true;if(still.matches){hooked=true;x=y=r=0;place();leave();return}if(hooked)leave();else{aim=-16;vy=-120}wake()}
function reset(){going=hooked=held=false;aim=y=DROP;x=vx=vy=vr=0;r=LIE;paper.style.viewTransitionName='';const s=document.getElementById('hb-vt');if(s)s.remove();words(lang);place()}

let id=null,sx=0,sy=0,x0=0,y0=0,lx=0,moved=false;
a.addEventListener('pointerdown',e=>{if(e.button||going||id!==null)return;id=e.pointerId;sx=lx=e.clientX;sy=e.clientY;x0=x;y0=y;moved=false});
addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;
 if(!moved){if(Math.hypot(dx,dy)<8)return;moved=held=true;vx=vy=0;try{a.setPointerCapture(id)}catch(_){}wake()}
 const ny=y0+dy,nx=x0+dx;
 if(!hooked&&ny<16&&Math.abs(nx)<56){hook();vr=0}
 else if(hooked&&(ny>44||Math.abs(nx)>90))hooked=false;
 if(hooked){x=0;y=Math.max(0,Math.min(8,ny*.2));r+=(Math.max(-.5,Math.min(.5,-nx/150))-r)*.4}
 else{x=Math.max(-hx+40,Math.min(W-hx-40,nx));y=Math.max(-24,Math.min(DROP+22,ny));r+=(Math.max(-.35,Math.min(.35,(lx-e.clientX)*.03))-r)*.25}
 lx=e.clientX});
const up=e=>{if(e.pointerId!==id)return;id=null;if(!moved)return;held=false;if(hooked&&e.type==='pointerup'){if(offline()){hooked=false}else{going=true;vr=r<0?1.6:-1.6;leave()}}else hooked=false;aim=DROP;wake()};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
a.addEventListener('dragstart',e=>e.preventDefault());
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(moved&&e.detail){moved=false;return}goUp()});
addEventListener('pageshow',e=>{if(e.persisted)reset()});

/* dragging starts only once branch and strip are both in view, so a thumb scrolling past never throws you out;
   the first time they are, the strip hops to show that it moves */
let hopped=false;
new IntersectionObserver(es=>{const on=es[es.length-1].intersectionRatio>.96;host.classList.toggle('ready',on);
 if(on&&!hopped&&!still.matches){hopped=true;setTimeout(()=>{if(!held&&!going){vy=-330;wake()}},700)}},{threshold:[0,.96,1]}).observe(host.querySelector('.hb-zone'));
new ResizeObserver(()=>{if(host.clientWidth!==W||host.clientHeight!==H)draw()}).observe(host);
words(o.lang);draw();
return{lang:words};
}
