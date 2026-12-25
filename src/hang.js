/* The way back to keith's link tree: this site's paper strip hangs from the top edge of the opening screen.
   Push it up and a branch comes down to meet it; let go and it hangs there and the tree page opens. A tap or Enter does the same.
   The same file is used by the field guide and the plant notebook; HangBack(host, options) fills host, an empty box
   whose top edge is where the string comes from. Options: id, lang, color, big (lettering), w, h (paper size), rest (string length), right. */
function HangBack(host,o){
const HOME=o.home||'https://keithlawlpy.github.io/',PUSH=58; /* PUSH: how far a finger moves to reach the branch */
const {w,h,rest}=o,still=matchMedia('(prefers-reduced-motion: reduce)');
const TEXT={en:['Back to the tree','No internet right now'],zh:['掛回樹上','現在沒有網絡']};
/* same bark, leaves and snow as the tree page */
const LEAF=[['#fff'],['#f6c6cf','#fbe3e4','#e79aae'],['#4f8a45','#7fae55','#2f6a3c'],['#c9421f','#e07b2c','#e9b23c']];
const season=Math.floor(((new Date().getMonth()+1)%12)/3);

if(!document.getElementById('hb-css')){const st=document.createElement('style');st.id='hb-css';st.textContent=`
.hb{height:0;clip-path:inset(0 -100vw -700px -100vw);-webkit-user-select:none;user-select:none}
.hb[hidden]{display:none}
.hb canvas{position:absolute;top:0;pointer-events:none;will-change:transform}
.hb-a{position:absolute;left:0;top:0;color:#f7f1e3;text-decoration:none;transform-origin:50% 0;cursor:grab;
 touch-action:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;will-change:transform}
.hb-a:active{cursor:grabbing}
.hb-a:focus-visible{outline:0}.hb-a:focus-visible .hb-p{outline:3px solid #f7f1e3;outline-offset:3px}
.hb-a>svg{position:absolute;left:0;top:0;width:100%;height:44px;overflow:visible;fill:none;stroke:#f7f1e3;stroke-width:1.8;stroke-linecap:round;z-index:1;filter:drop-shadow(0 1px 1px rgba(10,20,30,.35))}
.hb-p{position:absolute;inset:22px 0 0;display:flex;justify-content:center;align-items:center;padding-top:20px;background:var(--hb-c) var(--hb-grain);filter:drop-shadow(0 4px 5px rgba(10,20,30,.4))}
.hb-p::before{content:"";position:absolute;left:50%;top:9px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:rgba(15,25,30,.55)}
.hb-p i{writing-mode:vertical-rl;font:400 var(--hb-fs)/1 var(--hb-strip);letter-spacing:.06em;white-space:nowrap}
.hb-tip{position:absolute;right:calc(100% + 10px);top:50%;padding:5px 10px;background:#f7f1e3;color:#1c1915;font-size:15px;line-height:1.4;letter-spacing:0;white-space:nowrap;opacity:0;transform:translateX(6px);transition:opacity .3s,transform .3s;pointer-events:none}
.hb.tip .hb-tip,.hb-a:focus-visible .hb-tip{opacity:1;transform:none}
@media(hover:hover){.hb-a:hover .hb-tip{opacity:1;transform:none}}
`;document.head.append(st)}
const grain="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='600'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.035 .6' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .85 0 0 0 .3 -.08'/%3E%3C/filter%3E%3Crect width='260' height='600' filter='url(%23n)'/%3E%3C/svg%3E\")";
host.classList.add('hb');
for(const [k,v] of Object.entries({'--hb-c':o.color,'--hb-grain':grain,'--hb-fs':o.size+'px'}))host.style.setProperty(k,v);
host.innerHTML=`<canvas aria-hidden="true"></canvas><a class="hb-a" draggable="false" href="${HOME}#back-${o.id}" style="width:${w}px;height:${h+22}px;margin-left:${-w/2}px"><svg aria-hidden="true"><path class="s" d="M${w/2} 2V-240"/><path d="M${w/2-1} 35C${w/2-6} 20 ${w/2-5} 8 ${w/2} 2C${w/2+5} 8 ${w/2+6} 20 ${w/2+1} 35"/></svg><span class="hb-p" aria-hidden="true"><i></i></span><span class="hb-tip" role="status"></span></a>`;
const cv=host.querySelector('canvas'),a=host.querySelector('a'),str=a.querySelector('.s'),paper=a.querySelector('.hb-p'),tip=a.querySelector('.hb-tip');
let lang='en';
const words=l=>{lang=l;tip.textContent=TEXT[l][0];a.setAttribute('aria-label',TEXT[l][0]);a.querySelector('i').textContent=o.big[l]};

/* ---------- the branch, waiting above the edge ---------- */
let W=0,vw=0,hx=0,hy=10;const BH=96;
const at=(P,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])};
function draw(){
 W=host.clientWidth;vw=document.documentElement.clientWidth;if(!W)return;
 hx=W-o.right-w/2;
 const past=vw-host.getBoundingClientRect().right,left=hx-190,cw=W+past-left,d=Math.min(devicePixelRatio||1,2),x=cv.getContext('2d');
 cv.width=cw*d;cv.height=BH*d;cv.style.cssText=`left:${left}px;width:${cw}px;height:${BH}px`;x.setTransform(d,0,0,d,0,0);
 let n=11;const r=()=>(n=Math.imul(n^n>>>15,2246822519)+0x6D2B79F5|0,((n^n>>>13)>>>0)/4294967296);
 const limb=(P,w0,w1,rough)=>{const L=[],R=[];for(let i=0;i<=30;i++){const t=i/30,[px,py]=at(P,t),[ax,ay]=at(P,Math.max(0,t-.01)),[bx,by]=at(P,Math.min(1,t+.01)),q=Math.hypot(bx-ax,by-ay)||1,
   m=(w0+(w1-w0)*Math.pow(t,.8))/2,nx=(ay-by)/q,ny=(bx-ax)/q,j=m*(1+(r()-.5)*rough),g=m*(1+(r()-.5)*rough);L.push([px+nx*j,py+ny*j]);R.unshift([px-nx*g,py-ny*g])}
  x.beginPath();for(const p of[...L,...R])x.lineTo(p[0],p[1]);x.fill()};
 const B=[[cw+10,30],[cw-(cw*.3),6],[cw*.42,34],[8,24]],caps=[[B,5]],tips=[];
 x.fillStyle='#26282a';limb(B,17,3,.2);
 const twig=(px,py,g,l,m,k)=>{const b=g+(r()-.5)*.8,ex=px+Math.cos(b)*l,ey=py+Math.sin(b)*l,P=[[px,py],[px+Math.cos(g)*l*.4,py+Math.sin(g)*l*.4],[ex-Math.cos(b)*l*.3,ey-Math.sin(b)*l*.3],[ex,ey]];
  limb(P,m,m*.45,.2);tips.push([ex,ey],at(P,.6));if(m>1.4)caps.push([P,m*.8]);if(k)for(let i=0;i<2;i++){const q=at(P,.45+r()*.55);twig(q[0],q[1],b+(i?.6:-.6)+(r()-.5)*.4,l*.65,m*.55,k-1)}};
 for(let i=0;i<4;i++){const p=at(B,.5+i*.14);twig(p[0],p[1],i%2?2.35:-2.5,18+r()*9,3.4,1)}
 if(season===0){x.fillStyle='#fff';for(const[P,m]of caps){const top=[];for(let i=0;i<=30;i++){const t=.02+i/30*.95,[px,py]=at(P,t),[qx,qy]=at(P,t+.01),flat=Math.abs(qx-px)/(Math.hypot(qx-px,qy-py)||1),end=Math.min(1,(30-i)/5),up=P===B?end*(8-6*Math.pow(i/30,.8))*.8:m*.4;top.push([px,py-up,m*end*flat*(.6+.4*Math.sin(i*.9+P[0][0]))])}
   x.beginPath();for(const p of top)x.lineTo(p[0],p[1]+1);for(const p of top.reverse())x.lineTo(p[0],p[1]-Math.max(0,p[2]));x.fill()}}
 else for(const[px,py]of tips)for(let i=0;i<4;i++){const g=r()*7,q=r()*9;leaf(x,px+Math.cos(g)*q,py+Math.sin(g)*q,(season===1?3.4:5)*(.7+r()*.6),r()*7,LEAF[season][r()*LEAF[season].length|0])}
 let bd=1e9;for(let t=0;t<=1;t+=.005){const p=at(B,t),e=Math.abs(p[0]+left-hx);if(e<bd){bd=e;hy=p[1]-10}}
 place();
}
function leaf(c,x,y,s,g,col){c.save();c.translate(x,y);c.rotate(g);c.fillStyle=col;c.beginPath();
 if(season===1)for(let i=0;i<5;i++){c.rotate(1.2566);c.moveTo(0,0);c.ellipse(0,-s*.62,s*.42,s*.62,0,0,7)}
 else if(season===3)for(let i=0;i<5;i++){const b=-1.57+(i-2)*.72,l=s*(i===2?1.35:i%4?1.15:.8);c.lineTo(Math.cos(b-.5)*s*.4,Math.sin(b-.5)*s*.4);c.lineTo(Math.cos(b)*l,Math.sin(b)*l);c.lineTo(Math.cos(b+.5)*s*.4,Math.sin(b+.5)*s*.4)}
 else c.ellipse(0,0,s*.5,s*1.1,0,0,7);
 c.fill();c.restore()}

/* ---------- the strip: f is 1 at rest and 0 on the branch, r its tilt, b how far down the branch has come ---------- */
let f=1,vf=0,r=0,vr=0,b=0,held=false,hooked=false,going=false,aim=1,run=0,last=0;
const place=()=>{a.style.transform=`translate(${hx}px,${hy+(rest-hy)*f}px) rotate(${r}rad)`;cv.style.transform=`translateY(${(b-1)*BH}px)`;str.style.opacity=hooked?0:1};
const wake=()=>{if(!run){last=performance.now();run=requestAnimationFrame(step)}};
function step(ts){
 const dt=Math.min(.033,Math.max(.001,(ts-last)/1000));last=ts;
 if(!held){vf+=(((hooked?0:aim)-f)*(hooked?420:150)-vf*(hooked?24:11))*dt;f+=vf*dt;vr+=(-r*(hooked?40:30)-vr*1.5)*dt;r+=vr*dt;if(going&&!hooked&&f<.08)hook()}
 const down=going||hooked?1:held?Math.min(1,Math.max(0,(1-f)*1.5)):0;b+=(down-b)*Math.min(1,dt*16);
 place();
 run=held||hooked||going||Math.abs(vf)*20+Math.abs(vr)+Math.abs(r)>.02||Math.abs(aim-f)>.01||b>.005?requestAnimationFrame(step):0;
}
function hook(){hooked=true;vr+=r<0?-1.5:1.5;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}if(going)leave()}
function offline(){if(navigator.onLine!==false)return false;tip.textContent=TEXT[lang][1];host.classList.add('tip');setTimeout(()=>{host.classList.remove('tip');words(lang)},2600);return true}
/* once it hangs, let it swing for a moment, then open the tree. Where the browser can, the strip itself flies to its place there. */
function leave(){
 if(!still.matches&&'CSSViewTransitionRule' in window){const s=document.createElement('style');s.id='hb-vt';s.textContent='@view-transition{navigation:auto}';document.head.append(s);paper.style.viewTransitionName='hung'}
 setTimeout(()=>{location.href=a.href},still.matches?0:480)}
function goUp(){if(going)return;if(offline()){vf=2;wake();return}going=true;if(still.matches){leave();return}aim=0;vf=3;wake()}
function reset(){going=hooked=held=false;aim=f=1;vf=r=vr=b=0;paper.style.viewTransitionName='';const s=document.getElementById('hb-vt');if(s)s.remove();host.classList.remove('tip');words(lang);place()}

let id=null,sx=0,sy=0,lx=0,t0=0,moved=false;
a.addEventListener('pointerdown',e=>{if(e.button||going||id!==null)return;id=e.pointerId;sx=lx=e.clientX;sy=e.clientY;t0=e.timeStamp;moved=false});
addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;
 if(!moved){if(Math.hypot(dx,dy)<8)return;moved=held=true;vf=0;host.classList.add('tip');try{a.setPointerCapture(id)}catch(_){}wake()}
 const nf=1+dy/PUSH;
 if(!hooked&&nf<.1)hook();else if(hooked&&nf>.5)hooked=false;
 f=hooked?Math.max(0,Math.min(.1,nf*.2)):nf>1?1+Math.min(.45,(nf-1)*.3):nf;
 const to=Math.max(-.6,Math.min(.6,-dx/(rest+h)));vr=vr*.5+(to-r)*8;r=to;lx=e.clientX});
const up=e=>{if(e.pointerId!==id)return;id=null;if(!moved)return;held=false;host.classList.remove('tip');
 const flick=e.pointerType!=='mouse'&&(e.timeStamp-t0<220||sy-e.clientY>PUSH*2.2); /* a quick or long swipe is someone scrolling, so scroll */
 if(hooked&&e.type==='pointerup'&&!flick&&!offline()){going=true;leave()}
 else{hooked=false;if(flick&&e.clientY<sy)scrollBy({top:(sy-e.clientY)*3,behavior:still.matches?'auto':'smooth'})}
 vr=Math.max(-4,Math.min(4,vr));if(still.matches){f=1;r=vr=vf=0}wake()};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
a.addEventListener('dragstart',e=>e.preventDefault());
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(moved&&e.detail){moved=false;return}goUp()});
a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!held&&!going&&!still.matches){vr+=.5;wake()}});
addEventListener('pageshow',e=>{if(e.persisted)reset()});

/* on the first visit it swings and says where it goes, once */
let told=null;try{told=localStorage.getItem('hb-told')}catch(_){}
setTimeout(()=>{if(host.hidden||held||going)return;if(!still.matches){vr+=1.1;wake()}
 if(!told){host.classList.add('tip');setTimeout(()=>{if(!held)host.classList.remove('tip')},4200);try{localStorage.setItem('hb-told','1')}catch(_){}}},o.wait||1200);
new ResizeObserver(()=>{if(host.clientWidth!==W||document.documentElement.clientWidth!==vw)draw()}).observe(host);
words(o.lang);draw();
return{lang:words};
}
