/* The cover photo starts behind a fogged window: wipe it with a finger or the mouse. Water runs down from a stroke, and once most of
   it is clear, or nobody touches it for a while, the rest fades. Once per page load. Up and down still scrolls the page. */
let fogged=false;
const fogUp=()=>{const box=$('cover'),img=box&&box.querySelector('.bgp');if(fogged||!img||RM.matches||!box.offsetWidth)return;fogged=true;
const W=box.offsetWidth,H=box.offsetHeight,d=Math.min(devicePixelRatio||1,1.5),c=document.createElement('canvas'),g=c.getContext('2d');
c.className='fog';c.setAttribute('aria-hidden','true');c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
const HAZE=ctry==='hk'?'rgba(214,220,230,.34)':'rgba(236,240,240,.5)';g.fillStyle='#dfe6e6';g.fillRect(0,0,W,H);box.append(c);
const steps=[];let touched=false,gone=false,idle,run=0,last=0;
/* the photo squeezed very small and stretched again is a cheap blur that every phone can do */
const paint=()=>{if(gone||touched)return;const k=Math.max(W/img.naturalWidth,H*1.08/img.naturalHeight)*1.06,w=img.naturalWidth*k,h=img.naturalHeight*k;let from=img;
 for(const n of[160,40,14,56]){const q=document.createElement('canvas');q.width=n;q.height=Math.max(1,Math.round(n*h/w));const x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(from,0,0,q.width,q.height);from=q}
 g.imageSmoothingQuality='high';g.globalCompositeOperation='source-over';g.drawImage(from,(W-w)/2,H/2-h/2,w,h);g.fillStyle=HAZE;g.fillRect(0,0,W,H);
 /* a few beads of water where the photo shows through */
 g.globalCompositeOperation='destination-out';for(let i=0;i<W*H/2600;i++){g.globalAlpha=.25+Math.random()*.5;g.beginPath();g.arc(Math.random()*W,Math.random()*H,.6+Math.random()*Math.random()*2.4,0,7);g.fill()}g.globalAlpha=1};
(img.complete&&img.naturalWidth?Promise.resolve():new Promise(r=>img.addEventListener('load',r,{once:true}))).then(paint).catch(()=>{});
const R=W>=900?52:36,brush=document.createElement('canvas');brush.width=brush.height=R*2;{const b=brush.getContext('2d'),q=b.createRadialGradient(R,R,0,R,R,R);q.addColorStop(0,'#000');q.addColorStop(.55,'rgba(0,0,0,.92)');q.addColorStop(.8,'rgba(0,0,0,.4)');q.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=q;b.fillRect(0,0,R*2,R*2)}
const GX=10,GY=8,clear=new Set();
const wipe=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/9));g.globalCompositeOperation='destination-out';
 for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;g.drawImage(brush,x-R,y-R);clear.add((x/W*GX|0)+','+(y/H*GY|0));
  if(Math.random()<.03&&steps.length<14)steps.push({x:x+(Math.random()-.5)*R,y:y+R*.6,s:1.6+Math.random()*1.8,v:8,left:50+Math.random()*150,p:Math.random()*7})}
 if(steps.length&&!run){last=performance.now();run=requestAnimationFrame(drip)}};
/* a drop gathers, runs, slows and runs again */
const drip=n=>{const dt=Math.min(.033,(n-last)/1000);last=n;g.globalCompositeOperation='destination-out';
 for(let i=steps.length;i--;){const q=steps[i];q.v+=((40+70*Math.max(0,Math.sin(n/420+q.p)))-q.v)*Math.min(1,dt*4);const y=q.y;q.y+=q.v*dt;q.left-=q.v*dt;const x=q.x+Math.sin(q.y/17+q.p)*1.6;
  g.lineCap='round';g.lineWidth=q.s*2;g.beginPath();g.moveTo(x,y);g.lineTo(x,q.y);g.stroke();if(q.left<=0||q.y>H)steps.splice(i,1)}
 run=steps.length&&!gone?requestAnimationFrame(drip):0};
const melt=()=>{if(gone)return;gone=true;clearTimeout(idle);c.classList.add('off');setTimeout(()=>c.remove(),900)};
const wait=ms=>{clearTimeout(idle);idle=setTimeout(melt,ms)};
const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};let was=null;
c.addEventListener('pointerdown',e=>{was=at(e);touched=true;wipe(...was,...was);wait(8000)});
c.addEventListener('pointermove',e=>{const p=at(e);if(was){touched=true;wipe(...was,...p);wait(8000);if(clear.size>GX*GY*.5)melt()}was=p});
for(const t of['pointerup','pointercancel','pointerleave'])c.addEventListener(t,e=>{if(e.pointerType!=='mouse'||t==='pointerleave')was=null});
/* one short stroke by itself shows that the glass can be wiped */
const op=document.documentElement.classList.contains('op');wait(op?17000:14000);
setTimeout(()=>{if(touched||gone||!c.isConnected)return;const t0=performance.now();let p=null;const go=n=>{if(touched||gone)return;const t=Math.min(1,Math.max(0,(n-t0)/620)),e=t*t*(3-2*t),x=W*(.16+.42*e),y=H*(.36-.09*Math.sin(e*Math.PI)-.04*e);if(p)wipe(...p,x,y);p=[x,y];if(t<1)requestAnimationFrame(go)};requestAnimationFrame(go)},op?3100:1100)};
