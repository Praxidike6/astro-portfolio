

const $=id=>document.getElementById(id);
const W=480,H=270,K=.6,s=1.5,M=$('oa-canvas').getContext('2d');
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const bgc=mk(),B=bgc.getContext('2d'),spc=mk(),S=spc.getContext('2d',{willReadFrequently:true}),oc=mk(),O=oc.getContext('2d');
const DK='#14101e',SK='#ffb890',SKs='#d88c68',SKh='#ffd8b8';
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
/* background helpers work on a 320x180 grid, scaled x1.5 with consistent rounding */
const b=(x,y,w,h,f,o)=>{const x0=Math.round(x*s),y0=Math.round(y*s),x1=Math.round((x+w)*s),y1=Math.round((y+h)*s);if(o){B.fillStyle=DK;B.fillRect(x0-1,y0-1,x1-x0+2,y1-y0+2)}B.fillStyle=f;B.fillRect(x0,y0,x1-x0,y1-y0)};
const ol=(x,y,w,h,f)=>b(x,y,w,h,f,1);
/* wall, chair rail, panels */
b(0,0,320,132,'#9ad8c6');b(0,98,320,34,'#6fb4a2');b(0,96,320,3,'#f0e8d8');b(0,99,320,2,'#4e9686');
for(let x=6;x<320;x+=26)b(x,102,1,27,'#5aa090');
b(0,129,320,3,'#f0e8d8');b(0,131,320,1,'#c8bca8');
/* monitor glow (dither) */
for(let y=34;y<111;y++)for(let x=182;x<306;x++){const dx=Math.max(197-x,x-292,0),dy=Math.max(45-y,y-102,0);if(Math.hypot(dx,dy)<14&&(x+y)%2==0&&y<98)b(x,y,1,1,'#c8f6ea')}
/* floor tiles with highlights */
for(let r=0;r<4;r++)for(let x=-16;x<320;x+=16){const o=((x/16+r)&1),y=132+r*12;b(x,y,16,12,o?'#5878c0':'#4868a8');b(x,y,16,1,o?'#7898e0':'#6888c8');b(x,y,1,12,o?'#6888d0':'#5878b8')}
/* rug */
ol(122,138,168,32,'#e8c870');b(125,141,162,26,'#b03c50');for(let x=130;x<284;x+=12){b(x,152,4,4,'#e8c870');b(x+2,147,1,1,'#e8c870');b(x+2,159,1,1,'#e8c870')}
/* window with skyline */
ol(32,22,60,54,'#fff');b(34,24,56,50,'#7cc0f8');b(34,24,56,14,'#98d4fc');b(76,28,8,8,'#fff4a0');
[[34,60,9,14],[44,54,8,20],[53,62,8,12],[62,50,9,24],[72,58,8,16],[81,64,9,10]].forEach(a=>{b(a[0],a[1],a[2],a[3],'#4868a8');for(let y=a[1]+3;y<a[1]+a[3]-2;y+=4)b(a[0]+2,y,2,2,'#f8e878')});
b(38,30,12,3,'#fff');b(42,28,7,2,'#fff');b(60,24,2,50,'#fff');b(34,48,56,2,'#fff');
/* poster, certificate, shelf, clock */
ol(116,28,28,37,'#fff');b(126,34,8,12,'#e85838');b(124,36,12,8,'#e85838');b(120,52,20,3,DK);b(120,57,14,2,'#4868a8');
ol(298,28,18,24,'#f8f0d8');b(301,32,12,2,DK);b(301,36,12,1,'#a09880');b(301,39,10,1,'#a09880');b(305,44,5,6,'#e85838');
ol(150,36,40,3,'#c88a48');b(152,26,4,10,'#e85838');b(157,24,4,12,'#4868a8');b(162,27,3,9,'#f0c040');b(166,25,4,11,'#38a058');b(171,28,3,8,'#c060d0');
b(177,28,9,4,'#f0d060');b(180,32,3,2,'#c09030');b(178,34,7,2,'#c09030');
ol(160,48,14,14,'#fff');b(166,50,1,6,DK);b(166,55,4,1,DK);
/* plant */
[[107,112,4,22],[102,120,5,14],[111,120,5,14],[99,126,3,8],[116,126,3,8]].forEach(a=>b(a[0],a[1],a[2],a[3],'#38a058',1));
[[107,112,4,22],[102,120,5,14],[111,120,5,14],[99,126,3,8],[116,126,3,8]].forEach(a=>{b(a[0],a[1],a[2],a[3],'#38a058');b(a[0],a[1],1,a[3],'#70d890')});
ol(102,136,14,12,'#c07038');b(110,136,6,12,'#904820');b(99,133,20,3,'#d88848');
/* desk, PC tower, monitor */
ol(236,120,4,30,'#7a4a20');ol(308,120,4,30,'#7a4a20');
ol(250,122,20,28,'#384050');b(252,124,16,1,'#586078');b(256,127,2,2,'#70f0d0');for(let y=132;y<146;y+=3)b(253,y,14,1,'#202838');
ol(172,111,144,5,'#c88a48');b(172,111,144,1,'#f0b868');ol(172,116,144,4,'#9a6430');
ol(241,102,8,8,'#384050');ol(232,109,26,2,'#384050');
ol(197,45,95,57,'#384050');b(198,46,93,1,'#586078');b(201,48,87,50,'#0c1428');b(201,48,87,5,'#1c2c50');b(243,100,2,1,'#60f090');
b(203,50,2,2,'#ff6060');b(207,50,2,2,'#ffd060');b(211,50,2,2,'#60e080');b(218,50,22,2,'#3a4a78');
ol(293,60,5,5,'#f8e060');
/* desk items */
ol(188,108,42,3,'#d8dce8');for(let x=190;x<228;x+=3)b(x,109,2,1,'#8890a8');
ol(178,106,8,5,'#404858');ol(181,92,2,14,'#404858');ol(177,88,11,5,'#f0c040');
ol(302,105,6,6,'#fff');b(308,106,2,3,'#fff');b(303,106,4,1,'#8b5a2b');
ol(262,106,16,5,'#4868a8');b(262,107,16,1,'#f0e8d8');
/* chair */
ol(144,93,6,38,'#e85838');b(148,93,2,38,'#a83018');b(145,96,1,32,'#ff9060');
ol(147,129,34,5,'#e85838');b(147,132,34,2,'#a83018');
ol(162,134,4,11,'#404858');ol(152,144,24,3,'#404858');ol(153,147,4,3,DK);ol(171,147,4,3,DK);
/* ---- code on the monitor ---- */
const CODE=['import { useEffect } from "react";','','// build things people love','export function Portfolio() {','  const stack = ["React", "Node"];','','  useEffect(() => {','    ship("pixel-perfect sites");','  }, []);','','  return <Hero stack={stack} />;','}','','export default Portfolio;'].join('\n');
const RE=/(\/\/.*$|"[^"]*"|\b(?:import|from|export|default|function|const|return)\b|\b\d+\b|\b[A-Z]\w*\b)/;
const col=q=>/^\/\//.test(q)?'#6878a0':/^"/.test(q)?'#a0e068':/^(import|from|export|default|function|const|return)$/.test(q)?'#c888f0':/^\d+$/.test(q)?'#f89060':/^[A-Z]/.test(q)?'#78a8ff':'#d0d8f0';
function screen(n,tt){
 const lines=(n>=0?CODE.slice(0,n):'').split('\n').slice(-8);
 lines.forEach((ln,i)=>{let x=320;const y=86+i*8;R(M,308,y,5,3,'#3a4a78');
  ln.split(RE).forEach(p=>{if(!p)return;if(p.trim())R(M,x,y,Math.min(p.length*3,424-x),3,col(p));x+=p.length*3});
  if(i===lines.length-1&&((tt*4)|0)%2===0)R(M,Math.min(x,420),y-1,3,6,'#70f0d0')});
}
/* ---- maths ---- */
const WALK=2.6,SIT=1,TYPE=5,TURN=.9,LOOP=WALK+SIT+TYPE+TURN+3.2,L=50,A=42;
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,rad=d=>d*Math.PI/180,lerp=(a,b,t)=>a+(b-a)*t;
const lerp2=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
const rot=(p,d)=>{const c=Math.cos(rad(d)),s=Math.sin(rad(d));return[p[0]*c-p[1]*s,p[0]*s+p[1]*c]};
/* ---- sprites (old units, scaled by K) ---- */
function seg(a,b,w,c){S.beginPath();S.moveTo(a[0],a[1]);S.lineTo(b[0],b[1]);S.lineWidth=w;S.strokeStyle=c;S.lineCap='round';S.stroke()}
function limb(a,b,w,base,shade,hl){seg(a,b,w+5,DK);seg(a,b,w,shade);seg([a[0]-3,a[1]-3],[b[0]-3,b[1]-3],w-5,base);seg([a[0]-5,a[1]-5],[b[0]-5,b[1]-5],2.5,hl)}
function shoe(p){S.fillStyle=DK;S.fillRect(p[0]-7,p[1]-12,30,23);S.fillStyle='#e8e8f8';S.fillRect(p[0]-4,p[1]-9,19,6);
 S.fillStyle='#f4f4ff';S.fillRect(p[0]-4,p[1]-2,24,9);S.fillStyle='#c0c4e0';S.fillRect(p[0]+14,p[1]-2,6,9);S.fillStyle='#e04030';S.fillRect(p[0]-4,p[1]+5,24,4);
 S.fillStyle='#8890b8';[2,7,12].forEach(o=>S.fillRect(p[0]+o,p[1]-1,3,3))}
function leg(h,th,sh,pants,shade,hl){const k=[h[0]+Math.sin(rad(th))*L,h[1]+Math.cos(rad(th))*L],a=[k[0]+Math.sin(rad(sh))*L,k[1]+Math.cos(rad(sh))*L];limb(h,k,20,pants,shade,hl);limb(k,a,17,pants,shade,hl);
 S.fillStyle=hl;S.beginPath();S.arc(k[0]-4,k[1]-4,4,0,7);S.fill();seg(lerp2(k,a,.86),a,19,shade);shoe(a)}
function ik(s,t){const dx=t[0]-s[0],dy=t[1]-s[1],d=Math.min(Math.hypot(dx,dy),2*A-.5),a=Math.atan2(dy,dx),b=Math.acos(d/(2*A));return[[s[0]+A*Math.cos(a+b),s[1]+A*Math.sin(a+b)],[s[0]+d*Math.cos(a),s[1]+d*Math.sin(a)]]}
function arm(s,u,sit,tgt,watch){const e1=[s[0]+Math.sin(rad(u))*A,s[1]+Math.cos(rad(u))*A],f=u+24,h1=[e1[0]+Math.sin(rad(f))*A,e1[1]+Math.cos(rad(f))*A],r=ik(s,tgt),e=lerp2(e1,r[0],sit),h=lerp2(h1,r[1],sit),m=lerp2(s,e,.62);
 limb(m,e,14,SK,SKs,SKh);limb(e,h,12,SK,SKs,SKh);
 if(watch){const q=lerp2(e,h,.78);S.fillStyle=DK;S.beginPath();S.arc(q[0]-2,q[1]-2,8,0,7);S.fill();S.fillStyle='#48d0e0';S.beginPath();S.arc(q[0]-2,q[1]-2,5,0,7);S.fill()}
 S.fillStyle=DK;S.beginPath();S.arc(h[0]-1,h[1]-1,10,0,7);S.fill();S.fillStyle=SK;S.beginPath();S.arc(h[0]-2,h[1]-2,7.5,0,7);S.fill();
 S.fillStyle=SKs;[-4,0,4].forEach(o=>S.fillRect(h[0]+3,h[1]-4+o,5,2));
 limb(s,m,17,'#2850b0','#183070','#5880e0');seg(lerp2(s,m,.8),m,17,'#183070')}
function body(hip,lean,nod,st){
 S.save();S.translate(hip[0],hip[1]);S.rotate(rad(lean));
 const T=()=>{S.beginPath();S.moveTo(-24,2);S.lineTo(-26,-64);S.quadraticCurveTo(-27,-92,-4,-94);S.lineTo(8,-94);S.quadraticCurveTo(30,-92,26,-64);S.lineTo(24,2);S.closePath()};
 S.fillStyle=DK;S.fillRect(-7,-112,26,24);S.fillStyle=SKs;S.fillRect(-4,-110,20,22);
 T();S.lineWidth=5;S.lineJoin='round';S.strokeStyle=DK;S.stroke();S.fillStyle='#2850b0';S.fill();
 S.save();T();S.clip();S.fillStyle='#183070';S.fillRect(10,-96,20,100);S.fillStyle='#5880e0';S.fillRect(-28,-96,6,100);
 S.strokeStyle='#183070';S.lineWidth=2.5;S.beginPath();S.moveTo(-14,-30);S.quadraticCurveTo(-4,-24,6,-30);S.moveTo(-18,-46);S.quadraticCurveTo(-8,-40,0,-46);S.moveTo(2,-66);S.quadraticCurveTo(14,-54,26,-62);S.stroke();
 S.fillStyle=DK;S.fillRect(-28,-9,60,12);S.fillStyle='#8a5028';S.fillRect(-28,-7,60,8);S.fillStyle='#f0d060';S.fillRect(2,-8,10,10);S.fillStyle=DK;S.fillRect(5,-5,4,4);S.restore();
 S.beginPath();S.moveTo(-7,-95);S.lineTo(17,-95);S.lineTo(5,-76);S.closePath();S.lineWidth=4;S.strokeStyle=DK;S.stroke();S.fillStyle=SK;S.fill();
 S.strokeStyle='#183070';S.lineWidth=3;S.beginPath();S.moveTo(-7,-95);S.lineTo(5,-76);S.lineTo(17,-95);S.stroke();
 S.translate(6,-128);S.rotate(rad(nod));
 (st==2?[-28,28]:st==1?[-24]:[-16]).forEach(ex=>{S.fillStyle=DK;S.beginPath();S.ellipse(ex,5,10,13,0,0,7);S.fill();S.fillStyle=SKs;S.beginPath();S.ellipse(ex,5,6,9,0,0,7);S.fill();S.fillStyle='#b8704c';S.fillRect(ex-2,2,3,7)});
 S.lineWidth=5;S.strokeStyle=DK;S.beginPath();S.ellipse(0,0,29,35,0,0,7);S.stroke();S.fillStyle=SKs;S.fill();
 S.save();S.beginPath();S.ellipse(0,0,29,35,0,0,7);S.clip();S.fillStyle=SK;S.beginPath();S.ellipse(-5,-4,29,35,0,0,7);S.fill();S.fillStyle=SKh;S.beginPath();S.ellipse(6,10,7,5,0,0,7);S.fill();S.restore();
 const HR=()=>{S.beginPath();S.moveTo(-31,4);S.bezierCurveTo(-38,-30,-14,-48,10,-43);S.bezierCurveTo(22,-41,29,-33,29,-24);S.bezierCurveTo(22,-26,15,-26,10,-22);S.bezierCurveTo(0,-18,-12,-18,-20,-6);S.bezierCurveTo(-22,-2,-26,4,-31,4);S.closePath()};
 S.beginPath();S.moveTo(2,-42);S.bezierCurveTo(4,-60,18,-64,22,-52);S.bezierCurveTo(16,-54,12,-48,14,-42);S.closePath();S.lineWidth=5;S.strokeStyle=DK;S.stroke();S.fillStyle='#e0b868';S.fill();
 HR();S.lineWidth=5;S.strokeStyle=DK;S.stroke();S.fillStyle='#d0a048';S.fill();
 S.save();HR();S.clip();S.fillStyle='#ecc878';S.beginPath();S.ellipse(-4,-10,34,30,0,0,7);S.fill();S.restore();
 S.lineWidth=2;S.strokeStyle='#b08838';S.beginPath();S.moveTo(-28,-4);S.bezierCurveTo(-26,-18,-18,-26,-8,-30);S.moveTo(-14,-14);S.bezierCurveTo(-10,-20,-4,-24,2,-26);S.stroke();
 S.strokeStyle='#fff0b8';S.lineWidth=2.5;S.beginPath();S.moveTo(-20,-27);S.bezierCurveTo(-6,-39,8,-37,20,-31);S.moveTo(-24,-18);S.bezierCurveTo(-12,-32,0,-32,10,-28);S.moveTo(8,-50);S.bezierCurveTo(10,-56,16,-58,18,-54);S.stroke();
 S.restore();
}
function process(){
 const id=S.getImageData(0,0,W,H),d=id.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0}else{d[i+3]=255;d[i]=Math.min(255,Math.round(d[i]/36.43)*36);d[i+1]=Math.min(255,Math.round(d[i+1]/36.43)*36);d[i+2]=Math.min(255,Math.round(d[i+2]/36.43)*36)}}
 O.putImageData(id,0,0);M.drawImage(oc,0,0)}
function face(cx,cy,blink,st){
 if(st>0)return front(cx+(st==1?5:0),cy,blink);
 const P=(x,y,w,h,c)=>R(M,cx+x,cy+y,w,h,c);
 P(6,-13,8,1,'#e8a07c');P(8,-16,6,1,'#e8a07c');P(6,5,4,2,SKh);
 P(7,-8,3,2,'#a07040');P(10,-9,6,2,'#a07040');
 if(blink){P(8,-3,7,1,'#a06848')}else{P(8,-5,7,1,'#a06848');P(8,-4,7,4,'#fff');P(11,-4,4,4,'#5890d0');P(12,-3,2,2,'#101828');P(11,-4,1,1,'#fff');P(8,0,7,1,SKs)}
 P(2,-4,4,1,'#c08868');P(1,-2,5,1,'#c08868');P(2,0,4,1,'#c08868');
 P(16,-2,6,10,DK);P(16,-1,5,8,SK);P(16,6,5,2,SKs);P(18,6,2,1,'#a06048');
 P(8,11,1,1,'#a04040');P(9,12,7,1,'#a04040');P(16,11,1,1,'#a04040');P(10,13,5,1,'#e89078');P(3,8,1,5,SKs);P(4,12,1,2,SKs)}
function front(cx,cy,blink){
 const P=(x,y,w,h,c)=>R(M,cx+x,cy+y,w,h,c);
 P(-7,-13,14,1,'#e8a07c');P(-5,-16,10,1,'#e8a07c');
 P(-11,-9,7,2,'#a07040');P(4,-9,7,2,'#a07040');P(-10,-5,7,1,'#a06848');P(3,-5,7,1,'#a06848');
 if(blink){P(-10,-3,7,1,'#a06848');P(3,-3,7,1,'#a06848')}else{[-10,3].forEach(x=>{P(x,-4,7,4,'#fff');P(x+2,-4,4,4,'#5890d0');P(x+3,-3,2,2,'#101828');P(x+2,-4,1,1,'#fff');P(x,0,7,1,SKs)})}
 P(-16,-4,3,1,'#c08868');P(-17,-2,3,1,'#c08868');P(13,-4,3,1,'#c08868');P(14,-2,3,1,'#c08868');
 P(-1,-1,1,7,SKh);P(-3,0,1,6,SKs);P(-4,6,8,2,SKs);P(-3,7,2,1,'#a06048');P(1,7,2,1,'#a06048');
 P(-9,4,3,2,SKh);P(6,4,3,2,SKh);P(-10,6,1,4,SKs);P(9,6,1,4,SKs);
 P(-8,8,1,1,'#a04040');P(7,8,1,1,'#a04040');P(-7,9,14,1,'#a04040');P(-6,10,12,2,'#fff');P(-5,12,10,1,'#c06050');P(-6,12,1,1,'#a04040');P(5,12,1,1,'#a04040');P(-4,13,8,1,SKs)}
/* ---- frame ---- */
function frame(t,now){
 const w=Math.min(t/WALK,1),sit=ease(Math.min(Math.max((t-WALK)/SIT,0),1)),tt=Math.max(t-WALK-SIT,0),ta=sit>=1?Math.min(tt/.4,1)*Math.max(0,Math.min(1,1-(tt-TYPE)/.3)):0,tr=Math.min(Math.max((tt-TYPE-.1)/(TURN-.1),0),1),st=tr<.2?0:tr<.6?1:2,tc=Math.min(tt,TYPE);
 const x=-60+470*Math.sin(w*Math.PI/2),ph=x/17,amp=1-sit;
 const hip=[x,269+sit*49-amp*Math.abs(Math.sin(ph))*3];
 const lg=(f,tg)=>{const th=28*Math.sin(f)*amp,sh=th-(6+34*Math.max(0,Math.cos(f)))*amp;return[lerp(th,tg,sit),lerp(sh,0,sit)]};
 const a=lg(ph,90),b2=lg(ph+Math.PI,86);
 const lean=sit*6+amp*2+Math.sin(tt*2.2)*1.2*ta,nod=sit*4+Math.sin(tt*7)*2*ta-tr*6;
 const sN=rot([-2,-80],lean),sF=rot([4,-80],lean),w2=36*tt;
 const tN=[484+4*Math.sin(w2*.6)*ta,270-6*Math.max(0,Math.sin(w2))*ta],tF=[494+4*Math.sin(w2*.5+1)*ta,270-6*Math.max(0,Math.sin(w2+2.4))*ta];
 M.drawImage(bgc,0,0);screen(tt>0?Math.floor(tc*45)%(CODE.length+25):-1,tt);
 if(ta>0)for(let i=0;i<4;i++)R(M,282+((Math.random()*56)|0),163+((Math.random()*3)|0),2,1,'#70f0d0');
 const sp=((now/260)|0)%6;R(M,456,152-sp,2,2,'#e8f4ff');R(M,459,150-((sp+3)%6),2,2,'#cfe4f8');
 M.fillStyle='#283878';M.beginPath();M.ellipse(x*K+sit*12,225,24,4,0,0,7);M.fill();
 S.setTransform(1,0,0,1,0,0);S.clearRect(0,0,W,H);S.setTransform(K,0,0,K,0,0);
 leg(hip,b2[0],b2[1],'#2c3040','#1c2030','#4c5470');
 arm([hip[0]+sF[0],hip[1]+sF[1]],26*Math.sin(ph)*amp,sit,tF,false);
 body(hip,lean,nod,st);
 leg(hip,a[0],a[1],'#4c5470','#2c3040','#7c88b0');
 arm([hip[0]+sN[0],hip[1]+sN[1]],-26*Math.sin(ph)*amp,sit,tN,true);
 process();
 const hc=rot([6,-128],lean);face(Math.round((hip[0]+hc[0])*K),Math.round((hip[1]+hc[1])*K),(now/1000)%4.2>4.05,st);
 $('oa-canvas').style.opacity=t<.4?t/.4:t>LOOP-.6?Math.max(0,(LOOP-t)/.6):1;
}
// Pause outside the viewport and respect motion preferences as they change.
const canvas = $('oa-canvas');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let start = performance.now(), elapsed = 0, raf = 0, visible = false;
function stop() {
  if (!raf) return;
  cancelAnimationFrame(raf);
  raf = 0;
  elapsed = performance.now() - start;
}
function tick(now) {
  frame(((now - start) / 1000) % LOOP, now);
  raf = requestAnimationFrame(tick);
}
function play() {
  if (raf || !visible || motion.matches || document.hidden) return;
  start = performance.now() - elapsed;
  raf = requestAnimationFrame(tick);
}
function applyMotion() {
  stop();
  if (motion.matches) {
    frame(WALK + SIT + TYPE + TURN, 0);
  } else {
    elapsed = 0;
    frame(0.4, 0);
    play();
  }
}
new IntersectionObserver(entries => {
  visible = entries[0].isIntersecting;
  if (visible) {
    elapsed = 0;
    play();
  } else stop();
}, {threshold: 0.2}).observe(canvas);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop(); else play();
});
motion.addEventListener('change', applyMotion);
applyMotion();
