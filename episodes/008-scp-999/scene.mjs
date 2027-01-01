import{T3,S,K,ease,lerp,cl01,bx,cyl,sign,txt,tex,person,P,worker,coworker,set,vault,page,file,haz,Q,shot,at,label,story,cur,DIM,ALARM}from'../../tools/scp.mjs';
import{mkLiz,lz,liz}from'../../tools/lizard.mjs';
let me,co,sad,blob,candy=[],can,bacon,flower;
const PEN={bg:'#5fa9c4',hemi:[1.25,0xf0f6ff],sun:[2.5,0xfff4e0,[6,18,14]],fog:[0x5fa9c4,26,80]};
const w=(i,k,x=-.06)=>TL.lines[i].start+TL.lines[i].w[k]+x;
// ---- SCP-999: orange slime dome, our own face
const BF={};const bface=k=>BF[k]??=new T3.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,320,g=>{g.lineCap='round';const I='#4a1a05',eye=(x,y,r,p)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=9;g.strokeStyle=I;g.stroke();g.fillStyle=I;g.beginPath();g.arc(x,y+2,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+p*.35,y-p*.35,p*.35,0,7);g.fill()},arc=(x,y,r,a,b,z)=>{g.lineWidth=z;g.strokeStyle=I;g.beginPath();g.arc(x,y,r,a,b);g.stroke()},mouth=(x,y,r)=>{g.fillStyle='#8a2410';g.beginPath();g.arc(x,y,r,0,Math.PI);g.closePath();g.fill();g.lineWidth=9;g.strokeStyle=I;g.stroke();g.fillStyle='#ff8fa0';g.beginPath();g.ellipse(x,y+r*.66,r*.45,r*.22,0,0,7);g.fill()};
if(k=='joy'){arc(140,140,44,3.4,6.02,18);arc(372,140,44,3.4,6.02,18);mouth(256,165,68)}
if(k=='hi'){eye(140,115,58,34);eye(372,115,58,34);mouth(256,180,50)}
if(k=='wild'){eye(140,115,70,12);eye(372,115,70,14);mouth(256,180,62)}
if(k=='flat'){arc(150,150,40,.4,2.7,16);arc(362,150,40,.4,2.7,16);arc(256,170,34,.4,2.7,14)}
g.fillStyle='#ff5a3a66';[[60,205],[452,205]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,40,24,0,0,7);g.fill()})})});
function mkBlob(){const G=new T3.Group(),B=new T3.Group();G.add(B);S.add(G);const geo=new T3.SphereGeometry(1,40,26,0,6.2832,0,1.72),m=new T3.Mesh(geo,new T3.MeshStandardMaterial({color:'#ff6200',roughness:.14,transparent:true,opacity:.84,side:T3.DoubleSide,emissive:0xff4a00,emissiveIntensity:.2}));m.castShadow=true;B.add(m);const a={G,B,m,base:geo.attributes.position.array.slice(),arm:[]};
for(let i=0;i<9;i++){const s=new T3.Mesh(new T3.SphereGeometry(.05+.03*(i%3),10,8),new T3.MeshBasicMaterial({color:0xffd08a,transparent:true,opacity:.7}));const n=i*2.4;s.position.set(.62*Math.cos(n),.25+.07*i,.5*Math.sin(n));B.add(s)}
a.F=new T3.Mesh(new T3.PlaneGeometry(1.2,.75),bface('hi'));a.F.renderOrder=6;G.add(a.F);
[-1,1].forEach(s=>{const g=new T3.Group();G.add(g);const c=new T3.Mesh(new T3.CapsuleGeometry(.34,1.7,8,14),m.material);c.position.y=.95;c.castShadow=true;g.add(c);g.s=s;a.arm.push(g)});return a}
// o: y, r (half width), h (height), ry, arms: 0 none, 1 open hug, 2 up
function bl(x,z,f,t,o={}){const a=blob,r=o.r||2.3,h=o.h||2.7,q=.05*Math.sin(t*(o.v||5));a.G.visible=true;a.G.position.set(x+cur,o.y||0,z);a.G.rotation.set(o.rx||0,o.ry||0,o.rz||0);const sx=r*(1+q),sy=h*(1-q*1.5);a.B.scale.set(sx,sy,r*(1+q)*.92);const p=a.m.geometry.attributes.position,b=a.base;for(let i=0;i<p.count;i++){const X0=b[i*3],Y=b[i*3+1],Z=b[i*3+2],d=1+.035*Math.sin(X0*5+t*5)+.035*Math.sin(Y*7-t*4+Z*4),k=1+.16*Math.pow(1-Math.max(0,Y),3);p.setXYZ(i,X0*d*k,Math.max(0,Y)*d,Z*d*k)}p.needsUpdate=true;a.m.geometry.computeVertexNormals();
a.F.material=bface(f);a.F.visible=!o.noface;const fs=o.fs||r*.95;a.F.scale.set(fs,fs,1);a.F.position.set(0,sy*(o.fy||.55),r*.92*(1+q)*Math.sqrt(Math.max(.05,1-Math.pow(o.fy||.55,2)))*1.07+.12);a.F.rotation.x=-.28;
a.arm.forEach(g=>{g.visible=!!o.arms;g.position.set(g.s*r*.78,sy*.42,.5);const wv=.18*Math.sin(t*9+g.s);g.rotation.set(o.arms==1?.9:0,0,-g.s*(o.arms==1?.75:.5)+wv);g.scale.setScalar(o.as||1)})}
const pop3=x=>{x=cl01(x);return x<=0?0:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
function tag(s,x,y,z,k,col=YEL,z2=84){if(k<=0)return;const v=new T3.Vector3(x+cur,y,z).project(K),ax=(v.x+1)*540,ay=(1-v.y)*960;k=pop3(k);X.save();X.font=z2+'px L';const W=X.measureText(s).width+56,h=z2+34,px=Math.max(W/2+40,Math.min(1040-W/2,ax)),py=Math.max(330,ay);X.translate(px,py);X.scale(k,k);X.fillStyle='#0a0a14';X.beginPath();X.roundRect(-W/2-7,-h-47,W+14,h+14,30);X.fill();X.beginPath();X.moveTo(-34,-40);X.lineTo(34,-40);X.lineTo(0,8);X.fill();X.fillStyle=col;X.beginPath();X.roundRect(-W/2,-h-40,W,h,24);X.fill();X.beginPath();X.moveTo(-24,-44);X.lineTo(24,-44);X.lineTo(0,-6);X.fill();X.fillStyle='#0a0a14';X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,-h/2-38);X.restore()}
const ha=(u,t,n=3,c=YEL)=>{for(let i=0;i<n;i++){const v=(u+i*.37)%1.1;if(u>i*.25)T('HA!',[250,820,560,300][i%4],[520,470,360,360][i%4]-v*70,[130,150,120,110][i%4],c,{k:pop3(v/.18)*(v>.85?Math.max(0,(1.1-v)*4):1),r:[-.16,.14,-.05,.1][i%4]})}};
const PN=(a,b,la,lb,f,act,o)=>Q('pen',PEN,a,b,la,lb,f,act,o),AR=(a,b,la,lb,f,act,o)=>Q('arena',DIM,a,b,la,lb,f,act,o),VT=(a,b,la,lb,f,act,o)=>Q('vault',DIM,a,b,la,lb,f,act,o);
// Gus hugged by the slime from the neck down
const hug=(x,z,t,f='laugh',p='laugh')=>{P(me,x,z,0,p,f,t,{y:.9});me.LA.rotation.set(-.2,0,-1.1-.2*Math.sin(t*15));me.RA.rotation.set(-.2,0,1.1+.2*Math.sin(t*15));me.B.rotation.z=.09*Math.sin(t*13);bl(x,z,'joy',t,{r:2.15,h:4.5,fy:.7,fs:2,v:13,arms:2,as:.8})};
function build(){vault();
{const g=penSet=set('pen');bx(g,34,.5,34,'#6fb3c9',0,-.25,0);bx(g,34,16,.5,'#8ecbdc',0,8,-8);[-1,1].forEach(s=>bx(g,.5,16,34,'#7dbdd0',s*13,8,0));bx(g,34,1.3,.6,'#3f7f9b',0,.6,-7.8);for(let i=0;i<9;i++)for(let j=0;j<3;j++){const c=['#ff8fb0','#7fd0ff','#9be37a','#ffe06a'][(i+j)%4],m=new T3.Mesh(new T3.CircleGeometry(.42,18),new T3.MeshStandardMaterial({color:c}));m.position.set(-12+i*3+(j%2)*1.5,4.2+j*3.6,-7.7);g.add(m)}
sign(g,6.6,1.9,0,10.9,-7.55,(c,a,b)=>{c.fillStyle='#2b4a7a';c.beginPath();c.scale(a/840,b/230);a=840;b=230;c.roundRect(0,0,a,b,30);c.fill();txt(c,'SCP-999',a/2,78,104,'#ffb04a');txt(c,'HUGS ALLOWED',a/2,172,76,'#fff')});
cyl(g,2.6,2.8,.7,'#4aa3e0',-7.2,.35,-3.6,28);for(let i=0;i<40;i++){const n=i*2.4,r=2.1*Math.sqrt((i+.5)/40),m=new T3.Mesh(new T3.SphereGeometry(.36,12,10),new T3.MeshStandardMaterial({color:['#ff5a6a','#ffd23a','#5cc04a','#9a6ad0'][i%4]}));m.position.set(-7.2+r*Math.cos(n),.85+.2*(i%2),-3.6+r*Math.sin(n));m.castShadow=true;g.add(m)}
[['#ff5a6a',0],['#ffd23a',1.5],['#5cc04a',3]].forEach(([c,y],i)=>bx(g,1.5,1.5,1.5,c,7.4,.75+y,-4.4,.12).rotation.y=i*.35);
g.bowl=new T3.Group();g.add(g.bowl);g.bowl.position.set(0,0,3);cyl(g.bowl,1.5,1,.8,'#4aa3e0',0,.4,0,24);for(let i=0;i<46;i++){const n=i*2.4,r=1.25*Math.sqrt((i+.5)/46),m=new T3.Mesh(new T3.SphereGeometry(.25,12,8),new T3.MeshStandardMaterial({color:['#e0392b','#ffd23a','#3f7fd0','#5cc04a','#a0522d'][i%5],roughness:.3}));m.scale.y=.6;m.position.set(r*Math.cos(n),.95+.5*(1-r/1.25),r*Math.sin(n));g.bowl.add(m)}}
{const g=set('arena');bx(g,46,.5,60,'#6d757e',0,-.25,-6);bx(g,46,18,.5,'#808893',0,9,-24);[-1,1].forEach(s=>bx(g,.5,18,60,'#737b85',s*17,9,-6));for(let i=0;i<8;i++)for(let j=0;j<4;j++)bx(g,4,4,.14,'#8d959f',-15+i*4.3,2.2+j*4.4,-23.7,.06);sign(g,34,1,0,.7,-23.5,haz);[-9,0,9].forEach(x=>bx(g,5,.15,1.4,'#fff',x,17.4,-8,0,{emissive:0xeaf3ff,emissiveIntensity:1.1}));
g.door=new T3.Group();g.door.position.set(0,0,-9);g.add(g.door);bx(g.door,40,18,.6,'#6a737d',0,9,-.6);bx(g.door,12,13,.6,'#3a4048',0,6.5,-.2);g.dr=bx(g.door,10.6,12,.5,'#5d6b7c',0,6,.2,.08);g.ds=sign(g.door,8,2.6,0,8.4,.6,(c,a,b)=>{c.fillStyle='#d3271f';c.fillRect(0,0,a,b);txt(c,'SCP-682',a/2,82,112,'#fff');txt(c,'DO NOT OPEN',a/2,190,88,'#fff')});sign(g.door,10.4,.9,0,1,.5,haz);arG=g}
page('file',file('SCP-999','THE TICKLE MONSTER',(c,a,b)=>{c.fillStyle='#ff8a1f';c.beginPath();c.moveTo(a/2-170,650);c.quadraticCurveTo(a/2-160,490,a/2,485);c.quadraticCurveTo(a/2+160,490,a/2+170,650);c.fill();c.fillStyle='#4a1a05';[-50,50].forEach(x=>{c.beginPath();c.arc(a/2+x,560,14,0,7);c.fill()});c.lineWidth=9;c.strokeStyle='#4a1a05';c.beginPath();c.arc(a/2,580,34,.3,2.8);c.stroke()}));
page('safe',(c,a,b)=>{c.fillStyle='#1b1e24';c.fillRect(0,0,a,130);txt(c,'OBJECT CLASS',a/2,70,76,'#fff');c.save();c.translate(a/2,330);c.rotate(-.07);c.strokeStyle='#2f9b4a';c.lineWidth=18;c.strokeRect(-225,-115,450,230);txt(c,'SAFE',0,8,190,'#2f9b4a');c.restore();txt(c,'(EASY TO KEEP)',a/2,530,58,'#1b1e24');txt(c,'PLAY WITH IT DAILY',a/2,640,52,'#6b7480')});
blob=mkBlob();mkLiz();
can=new T3.Group();S.add(can);cyl(can,.42,.42,1.3,'#d3271f',0,0,0,24,{metalness:.3,roughness:.3});cyl(can,.38,.42,.12,'#d5dade',0,.7,0,24);const cs=sign(can,.8,.5,0,.05,.44,(c,a,b)=>txt(c,'SODA',a/2,b/2+2,30,'#fff'));
bacon=new T3.Group();S.add(bacon);[-.5,0,.5].forEach(x=>{const k=new T3.Group();k.position.x=x;bacon.add(k);for(let i=0;i<7;i++){bx(k,.17,.36,.12,i%2?'#a8321f':'#b8402a',-.1+.07*Math.sin(i),i*.34-1,0,.03);bx(k,.17,.36,.12,'#ffd9b8',.08+.07*Math.sin(i),i*.34-1,0,.03)}})}
let arG,penSet;
function plan(){const A=shot;
// a tickled
A(0,PN([.3,5.2,10.4],[0,5.2,8.8],[0,3.7,0],[0,3.7,0],58,(u,t)=>hug(0,0,t),{on:(u,t)=>ha(u+.3,t,2)}));
A(w(0,5),PN([1.4,6,8.6],[.6,5.9,7.2],[0,4.4,0],[0,4.5,0],56,(u,t)=>{hug(0,0,t,u>.55?'shock':'laugh');blob.arm.forEach(g=>g.rotation.z+=.3*Math.sin(t*21))},{sh:.012,on:(u,t)=>{ha(u,t,1);tag('STOP!',0,8.3,0,(u-.7)/.18,'#fff',100)}}));
// b foundation
A(at(1),VT([0,6.5,14],[0,6,9.5],[0,6.2,-10],[0,6,-10],62,(u,t)=>{P(me,-1.5,-6+u*2.2,.1,'walk','happy',t);P(co,2,-14+u*2,0,'walk','bored',t)}));
A(w(1,10),PN([-2,3.6,9.6],[-1,3.5,8.4],[0,1.6,0],[0,1.7,0],58,(u,t)=>bl(0,0,'hi',t,{y:.9*Math.abs(Math.sin(t*6)),arms:2}),{on:u=>label(u,.75,'SCP-999',300,190,'#ffb04a')}));
// c
A(at(2),Q('file',{...DIM,hemi:[1.7,0xffe6c4]},[1.2,11.5,7],[0,10.4,4.8],[0,0,1.1],[0,0,1.2],56));
A(w(2,5),PN([1.8,2.8,8],[.6,2.6,6.9],[0,.8,0],[0,.8,0],56,(u,t)=>bl(0,0,u>.9?'joy':'hi',t,{r:2.5+.25*Math.sin(t*4),h:2.5-.35*Math.sin(t*4)})));
// d
A(at(3),PN([.8,4.8,10.6],[.4,4.6,9.2],[0,2.5,0],[0,2.5,0],56,(u,t)=>{P(me,-1.5,-.6,.75,'point','sweat',t);me.RA.rotation.set(-1.05-.16*Math.sin(t*7),0,-.15);bl(1.3,.7,u%.9<.45?'joy':'hi',t,{r:1.7,h:2.9+.3*Math.sin(t*7)})},{on:u=>label(u,.45,'*SQUISH*',400,140,'#ffb04a')}));
A(w(3,5),PN([-2,5,11.5],[-1,4.8,10.4],[0,2.1,0],[0,2.1,0],60,(u,t)=>{const x=2.4*Math.cos(t*3.4),z=2.4*Math.sin(t*3.4);P(me,0,-.4,0,'idle',u>.5?'laugh':'shock',t);bl(x,z,'joy',t,{r:1.5,h:1.9,y:.9*Math.abs(Math.sin(t*9)),ry:-t*3.4,arms:2,as:.6})}));
// e
A(at(4),Q('safe',{...DIM,hemi:[1.7,0xffe6c4]},[1,11.2,6.8],[0,10.2,4.6],[0,0,1],[0,0,1.1],56));
// f wander
A(at(5),VT([0,4.2,10],[0,4,9],[0,2.2,-4],[0,1.8,-2],60,(u,t)=>{bl(.9*Math.sin(t*2),-9+u*4.2,'hi',t,{r:1.8,h:2.2,y:.7*Math.abs(Math.sin(t*7)),arms:2,as:.75});P(co,-4.2,-7,.9,'cheer','happy',t)}));
A(w(5,8),VT([1.6,4.4,10.6],[.9,4.4,9],[0,2.3,0],[0,2.4,0],56,(u,t)=>{const k=ease((u-.55)/.5);P(sad,-1.2,0,.3,'sad',k>.9?'happy':'sad',t);bl(lerp(5,1.3,k),lerp(-2,.5,k),'hi',t,{r:1.5,h:2.7,ry:-.35,y:.4*Math.abs(Math.sin(t*8))*(k<1?1:0),arms:1,as:.8})}));
// g touch
A(at(6),PN([0,5,10],[0,4.9,8.4],[0,3.1,0],[0,3.2,0],56,(u,t)=>{const k=u>.75;P(me,-1.1,0,k?0:.6,k?'cheer':'reach',k?'laugh':'bored',t);bl(1.6,1,k?'joy':'hi',t,{r:1.45,h:3.1,fy:.72})},{on:(u,t)=>{for(let i=0;i<6;i++){const v=u-.9-i*.13;if(v>0)star(170+((i*310)%760),760-v*260-(i%3)*90,34+10*(i%3),['#ffe14d','#ffb04a','#ff9fb8'][i%3],t*2+i)}}}));
A(w(6,7),PN([-.6,4.9,7.6],[-.3,4.9,6.6],[0,3.8,0],[0,3.8,0],54,(u,t)=>{P(me,-.8,0,.35,'idle','happy',t,{nod:-.12+.06*Math.sin(t*12)});bl(1.4,.4,'hi',t,{r:1.25,h:4,fy:.66})},{on:(u,t)=>{if(u>.35)T('SNIFF SNIFF',540,420,130,'#fff',{k:pop((u-.35)/.2),r:-.04})}}));
A(at(7),PN([0,5,7.8],[0,5,6.6],[0,4.3,0],[0,4.3,0],56,(u,t)=>{P(me,-1,0,.15,'cheer','laugh',t);me.B.position.y=0;bacon.visible=u>.35;bacon.position.set(cur+1.35,5+.12*Math.sin(t*5),.6);bacon.rotation.set(0,.5*Math.sin(t*2.5),.15);bacon.scale.setScalar(.95*pop3((u-.35)/.25)+.001)},{on:u=>label(u,.45,'BACON!',360,190,'#ff8f7a')}));
// i candy / soda
A(at(8),PN([1,4.4,10],[.5,4,8.8],[0,.9,1],[0,.9,1],56,(u,t)=>{penG().bowl.visible=true;bl(0,0,'joy',t,{r:2.3,h:3.5+.3*Math.sin(t*10)});candy.forEach((m,i)=>{const v=(t*1.5+i/candy.length)%1;m.visible=true;m.position.set(cur+(i%2?1:-1)*.7*(1-v),1.3+2.2*Math.sin(v*2.6),3-v*1.1)})}));
A(w(8,4),PN([.4,4.4,5.6],[0,4.4,4.4],[0,4,0],[0,4,0],54,(u,t)=>{can.visible=true;can.position.set(cur,4.25,1);can.rotation.y=.35*Math.sin(t*3);can.scale.setScalar(1.35)},{on:u=>{if(u>.35){X.save();X.globalAlpha=cl01((u-.35)/.12);X.strokeStyle='#0a0a14';X.lineCap='round';[[52,'#0a0a14'],[34,'#ff3b4e']].forEach(([z,c])=>{X.lineWidth=z;X.strokeStyle=c;X.beginPath();X.arc(540,850,255,0,7);X.stroke();X.beginPath();X.moveTo(365,675);X.lineTo(715,1025);X.stroke()});X.restore()}}}));
// j bounce
A(at(9),PN([-.4,4.8,10],[-.2,4.8,8.8],[0,3,0],[0,3,0],56,(u,t)=>{P(co,-1.5,0,.6,'reach',u>.55?'shock':'happy',t);can.visible=true;can.scale.setScalar(.95);can.position.set(cur-.1,3.7,1.5);bl(1.7,.4,u>.45?'wild':'hi',t,{r:1.4,h:3.3,fy:.6,ry:-.2,v:u>.45?40:5})}));
A(w(9,2),PN([0,6.4,13],[0,6.2,12.4],[0,5.6,0],[0,5.6,0],62,(u,t)=>{const q=u*2.6,tri=v=>Math.abs((v%2+2)%2-1)*2-1;const x=2.6*tri(q*1.3+.5),y=7+1.9*tri(q*1.9);bl(x,-.5,'wild',t,{y,r:1.6,h:2.3,rz:.5*Math.sin(t*11),v:30});P(me,-1.6,2.2,.1,'shock','shock',t);P(co,1.7,1.8,-.1,'shock','shock',t)},{sh:.04,on:(u,t)=>{const s=['BOING!','BONK!','BOING!','SPLAT!'],i=Math.floor(u/.45)%4;T(s[i],[300,780,540,300][i],[270,290,260,300][i],130,[YEL,'#fff','#ffb04a',CY][i],{k:pop((u%.45)/.1),r:i%2?.1:-.1})}}));
// k lizard
A(at(10),AR([0,5.6,12.6],[0,5.2,11.4],[0,3.2,-2],[0,3.2,-2],60,(u,t)=>{arG.door.visible=true;arG.dr.position.y=6+11*ease((u-.5)/1);arG.ds.position.y=8.4+11*ease((u-.5)/1);P(me,-2.1,-.5,.35,'sad','sweat',t);bl(1.6,-.4,'joy',t,{r:1.7,h:2.5,y:.6*Math.abs(Math.sin(t*8)),ry:-.1,arms:2,as:.7})}));
A(w(10,10),AR([3.4,1.6,10],[1.8,1.9,8.4],[0,3.9,0],[0,4.1,0],62,(u,t)=>{lz(0,-4.6+u*.9,.12,'walk',t,{jaw:.25+.35*cl01(u),look:.05});bl(1.4,4.2,'joy',t,{r:.85,h:1.1,ry:2.6,noface:true})},{on:u=>label(u,.5,'SCP-682',300,180,RED)}));
// l step, giggle
A(at(11),AR([3.6,3.6,11.5],[3,3.4,10.5],[.2,2.1,0],[.2,2,0],60,(u,t)=>{const k=u<.55?0:1;lz(-.4,-3+(k?.3:0),.2,'idle',t,{jaw:.1,tilt:.22});liz.L[1].rotation.x=k?0:-1;bl(1.3,-.2,k?'flat':'joy',t,{r:k?2.7:1.2,h:k?.35:1.7,noface:k})},{on:u=>{if(u>.55)T('SPLAT!',540,420,200,'#ffb04a',{k:pop((u-.55)/.14),r:-.06})}}));
A(w(11,5),AR([1,5,11],[.3,5,8.8],[0,3.2,1],[0,3.3,1],56,(u,t)=>{const g=u>.85;lz(0,-3.6,0,'idle',t,{jaw:g?.35+.3*Math.sin(t*22):.03,eye:g?0:1,px:g?0:Math.sin(t*9),tilt:g?-.12+.05*Math.sin(t*20):0});liz.BR.forEach((m,i)=>{if(g||u>.4)m.rotation.z=-(i?1:-1)*.3});bl(-1.75,.6,'joy',t,{r:.8,h:1.3,y:3+.15*Math.sin(t*16),arms:2,as:.4,rz:-.15})},{on:u=>{if(u>.95)T('HEE HEE!',540,400,180,'#ffb04a',{k:pop((u-.95)/.16),r:-.05})}}));
// m rolling
A(at(12),AR([-4.4,7.4,11.6],[-2.8,7,10.4],[0,2.6,0],[0,2.7,0],60,(u,t)=>{lz(0,-1.5,.9,'run',t*.75,{y:4.3,jaw:.5+.4*Math.sin(t*20),eye:0});liz.G.rotation.z=Math.PI+.28*Math.sin(t*6);bl(.3,-.9,'joy',t,{y:3.3,r:1.35,h:1.6,arms:2,as:.6,v:14})},{sh:.03,on:(u,t)=>{u<1.35?ha(u,t,4,'#8fe06a'):tag('NO TICKLING!',.4,8.2,1,(u-1.35)/.18,'#fff',96)}}));
// n asleep
A(at(13),AR([2.4,4,11.6],[1.6,3.6,10],[.4,1.1,0],[.4,1.1,0],58,(u,t)=>{lz(-.6,-2.4,.2,'idle',t*.5,{y:-.9,jaw:.12,eye:0,tilt:.12});liz.BR.forEach((m,i)=>m.rotation.z=-(i?1:-1)*.25);bl(2.5,1,'joy',t,{r:1,h:1.5,v:2})},{on:(u,t)=>{[0,1,2].forEach(i=>{const v=(u*.7+i*.33)%1;T('Z',600+i*80+v*40,620-v*240-i*40,80+i*25,'#cfe0ff',{k:Math.sin(v*3.1),r:.15})})}}));
A(w(13,4),AR([0,5,10.4],[0,4.9,9.4],[0,3.9,0],[0,3.9,0],58,(u,t)=>{lz(2,-10,-.1,'idle',t*.5,{y:-.9,jaw:.1,eye:0});P(me,-.6,1+u*.5,.1,'reach','sweat',t);me.LL.rotation.x=.5*Math.sin(t*7);me.RL.rotation.x=-.5*Math.sin(t*7);bl(-.6,2.5+u*.5,'flat',t,{r:1.05,h:1.3,y:2.1})},{on:u=>u<1.2&&tag('SHHH...',-.6,6.3,1,(u-.25)/.2,'#fff',80)}));
A(w(13,10),AR([.6,5,6.6],[.2,4.9,4],[0,3.3,-3],[0,3.4,-3],56,(u,t)=>lz(0,-6.2,0,'idle',t,{y:0,jaw:.05,eye:u>.3?cl01((u-.3)/.12):0}),{on:()=>{}}));
// o breaks out
A(at(14),Q('arena',ALARM,[2.4,3.2,10],[.8,3.4,8.4],[0,4.4,0],[0,4.5,0],60,(u,t)=>lz(0,-4.4,.05,'idle',t,{jaw:.55+.4*Math.sin(t*19),tilt:-.22}),{sh:.03,on:(u,t)=>ha(u+.2,t,4,RED)}));
A(w(14,5,-.1),Q('vault',ALARM,[0,4,12.4],[0,3.8,13],[0,3.6,-10],[0,3.4,-8],62,(u,t,k,q)=>{lz(0,lerp(-20,-3.4,cl01(u/q.d)),0,'run',t,{jaw:.5+.4*Math.sin(t*12)});P(me,-2.1,2.2+u*1.2,0,'run','shock',t);P(co,2.2,1.6+u*1.2,0,'run','shock',t)},{sh:.04}));
// p again
A(at(15),PN([-1.2,4,9.6],[-.6,3.8,8.6],[0,1.9,0],[0,1.9,0],58,(u,t)=>bl(0,0,'joy',t,{y:1.3*Math.abs(Math.sin(t*8)),arms:2,v:12}),{on:u=>tag('LIZARD! LIZARD!',0,5.9,0,(u-.5)/.2,'#fff',76)}));
A(w(15,10),AR([.3,5.2,9.6],[0,5.1,8],[0,3.6,-1],[0,3.6,-1],58,(u,t)=>{arG.door.visible=true;P(me,-.9,-1.6,.1,'one','sweat',t,{look:.15*Math.sin(t*3)});me.RA.rotation.set(-.4,0,1.5);bl(1.7,-.4,'joy',t,{r:1.3,h:3.3,fy:.72,y:.4*Math.abs(Math.sin(t*9)),arms:2,as:.6})},{on:(u,t)=>label(u,1,'MY JOB. AGAIN.',300,130,YEL)}));
// q question
A(at(16,-.3),PN([0,4.6,10],[0,4.3,7.8],[0,1.9,0],[0,1.9,0],58,(u,t)=>{bl(0,0,u>1.5?'joy':'hi',t,{r:2.3,h:3.1,arms:1,y:.2*Math.abs(Math.sin(t*5))})},{on:u=>label(u,.75,'HUG IT?',330,190,YEL)}));
}
const penG=()=>penSet;
story({build,plan,people:()=>{me=worker();co=coworker();sad=person({skin:'#f0c8a0',hair:'long',hairCol:'#7a3b1d',jacket:'#f4f6f8',shirt:'#7fa3c4',pants:'#39404a',tie:'#c65b4a',seed:1.3});for(let i=0;i<6;i++){const m=new T3.Mesh(new T3.SphereGeometry(.22,12,8),new T3.MeshStandardMaterial({color:['#e0392b','#ffd23a','#3f7fd0'][i%3],roughness:.3}));S.add(m);candy.push(m)}return[me,co,sad]},
reset(){liz.G.visible=blob.G.visible=can.visible=bacon.visible=arG.door.visible=false;penSet.bowl.visible=false;candy.forEach(m=>m.visible=false)}});
