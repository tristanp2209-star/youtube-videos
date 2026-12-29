// 3D block-town engine for "In this town" stories. Loaded after engine.js, which supplies X, TL, LN, cap and T.
import * as T3 from 'three';
import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T3};
export const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k,lp=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),cl01=x=>Math.max(0,Math.min(1,x));
const gc=document.createElement('canvas');
export const R=new T3.WebGLRenderer({canvas:gc,antialias:true,preserveDrawingBuffer:true});
R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
export const S=new T3.Scene(),K=new T3.PerspectiveCamera(58,9/16,.1,260);
const hemi=new T3.HemisphereLight(0xffffff,0x9a9a80,1.6),sun=new T3.DirectionalLight(0xfff1d6,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-24,right:24,top:26,bottom:-20,near:1,far:110});S.add(hemi,sun,sun.target);
const mats={};export const mat=(col,o={})=>mats[col+JSON.stringify(o)]??=new T3.MeshStandardMaterial({color:col,roughness:.75,...o});
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=4;return t}
export function bx(p,w,h,d,col,x=0,y=0,z=0,r=0,o){const m=new T3.Mesh(r?new RB(w,h,d,3,r):new T3.BoxGeometry(w,h,d),mat(col,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
export function cyl(p,r1,r2,h,col,x,y,z,n=20,o){const m=new T3.Mesh(new T3.CylinderGeometry(r1,r2,h,n),mat(col,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
export function sign(p,w,h,x,y,z,draw,k=100){const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshStandardMaterial({map:tex(w*k,h*k,draw),roughness:.8,transparent:true}));m.position.set(x,y,z);m.receiveShadow=true;p.add(m);return m}
export const txt=(g,s,x,y,z,col,f='L',mx)=>{g.font=z+'px '+f;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y,mx)};
// skies
const sky=(a,b)=>tex(16,512,(g,w,h)=>{let k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,a);k.addColorStop(.62,b);k.addColorStop(1,b);g.fillStyle=k;g.fillRect(0,0,w,h)});
const SK={day:sky('#2f86e0','#cfeaff'),shop:sky('#7a4a2a','#7a4a2a'),night:sky('#070b22','#263a6b'),morn:sky('#5a8fe0','#ffe0b8')};
export function mood(m,ox){S.background=SK[m];const n={day:[1.5,0xffffff,3,0xfff1d6,[12,26,16]],shop:[1.35,0xffe8cc,2.1,0xffdcae,[6,18,16]],night:[.75,0x8fa8ff,1.3,0xa9bcff,[-10,24,12]],morn:[1.35,0xfff0e0,3,0xffd9a0,[16,18,14]]}[m];hemi.intensity=n[0];hemi.color.set(n[1]);sun.intensity=n[2];sun.color.set(n[3]);sun.position.set(ox+n[4][0],n[4][1],n[4][2]);sun.target.position.set(ox,0,-3);S.fog=new T3.Fog(m=='night'?0x1b2a52:m=='shop'?0x7a4a2a:0xcfe6f7,m=='night'?18:50,m=='night'?75:170)}
// custom light for a set: {bg, hemi:[strength,colour], sun:[strength,colour,[x,y,z]], fog:[colour,near,far]}
export function light(o,ox=0){S.background=new T3.Color(o.bg);hemi.intensity=o.hemi[0];hemi.color.set(o.hemi[1]);sun.intensity=o.sun[0];sun.color.set(o.sun[1]);sun.position.set(ox+o.sun[2][0],o.sun[2][1],o.sun[2][2]);sun.target.position.set(ox,0,-3);S.fog=new T3.Fog(o.fog[0],o.fog[1],o.fog[2])}
// faces
function face(k){return tex(256,256,g=>{g.lineCap='round';g.strokeStyle=g.fillStyle='#16161c';const ln=(p,w)=>{g.lineWidth=w;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},eye=(x,y,rx,ry,pr,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#16161c';g.lineWidth=6;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.stroke();g.fillStyle='#16161c';g.beginPath();g.arc(x+dx,y+dy,pr,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+4,y+dy-5,pr*.3,0,7);g.fill();g.fillStyle='#16161c'},arc=(x,y,r,a,b,w)=>{g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()},mouth=(x,y,rx,ry,t)=>{g.fillStyle='#5a1420';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.stroke();if(t){g.fillStyle='#fff';g.fillRect(x-rx*.62,y-ry*.82,rx*1.24,ry*.42)}g.fillStyle='#16161c'};
if(k=='happy'){eye(82,108,22,30,15);eye(174,108,22,30,15);ln([[58,62],[82,54],[106,62]],9);ln([[150,62],[174,54],[198,62]],9);arc(128,150,42,.35,2.8,10)}
if(k=='talk'){eye(82,108,22,30,15);eye(174,108,22,30,15);ln([[58,60],[104,56]],9);ln([[152,56],[198,60]],9);mouth(128,184,30,24,1)}
if(k=='sad'){eye(82,112,22,28,14,0,8);eye(174,112,22,28,14,0,8);ln([[56,76],[104,56]],10);ln([[152,56],[200,76]],10);arc(128,218,34,3.6,5.8,10)}
if(k=='shock'){eye(76,104,36,44,9);eye(180,104,36,44,9);ln([[44,40],[96,32]],10);ln([[160,32],[212,40]],10);mouth(128,202,24,34)}
if(k=='smug'){[82,174].forEach(x=>{eye(x,114,28,24,13,6,2);g.fillStyle='#16161c';g.fillRect(x-32,86,64,20)});ln([[50,82],[110,74]],11);ln([[146,62],[206,56]],11);g.lineWidth=10;g.beginPath();g.moveTo(84,180);g.quadraticCurveTo(140,210,186,164);g.stroke()}
if(k=='laugh'){ln([[56,118],[82,96],[108,118]],11);ln([[148,118],[174,96],[200,118]],11);mouth(128,178,48,38,1)}
if(k=='bored'){[82,174].forEach(x=>{eye(x,116,22,18,11);ln([[x-28,100],[x+28,100]],11)});ln([[96,186],[160,186]],10)}
if(k=='sweat'){eye(82,108,28,34,10,10);eye(174,108,28,34,10,10);ln([[52,72],[104,50]],10);ln([[152,50],[204,72]],10);ln([[80,190],[100,176],[120,192],[140,176],[160,192],[178,180]],10);g.fillStyle='#4fb4ee';[[226,70],[30,96]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y-26);g.quadraticCurveTo(x+22,y+14,x,y+18);g.quadraticCurveTo(x-22,y+14,x,y-26);g.fill()})}})}
const FC={};const fm=k=>FC[k]??=new T3.MeshBasicMaterial({map:face(k),transparent:true,polygonOffset:true,polygonOffsetFactor:-2});
const LV={};const lvc=n=>n==0?'#ffffff':n<30?'#7dff8a':n<60?'#5fd4ff':n<90?'#d48bff':'#ffd23a';
export const lvl=n=>LV[n]??=new T3.SpriteMaterial({map:tex(512,256,g=>{g.lineJoin='round';g.lineWidth=34;g.strokeStyle='#101018';g.font='190px L';g.textAlign='center';g.textBaseline='middle';g.strokeText(n,256,138);g.fillStyle=lvc(n);g.fillText(n,256,138)}),transparent:true,depthTest:true,fog:false});
// blocky person, 5.3 units tall, facing +z
export function person(o){const G=new T3.Group(),B=new T3.Group();G.add(B);const a={G,B,o};const pv=(x,y)=>{const g=new T3.Group();g.position.set(x,y,0);B.add(g);return g};
bx(B,2,2,1,o.shirt,0,3,0,.09);a.LL=pv(-.51,2);a.RL=pv(.51,2);[a.LL,a.RL].forEach(g=>{bx(g,.97,1.62,.98,o.pants,0,-.81,0,.08);bx(g,.99,.4,1.12,o.shoes||'#e9e9ee',0,-1.8,.06,.08)});a.LA=pv(-1.5,3.75);a.RA=pv(1.5,3.75);[a.LA,a.RA].forEach(g=>{bx(g,.96,1.45,.98,o.sleeve||o.shirt,0,-.45,0,.09);bx(g,.9,.55,.92,o.skin,0,-1.42,0,.09)});
a.H=pv(0,4);bx(a.H,1.32,1.24,1.24,o.skin,0,.66,0,.24);const f=a.F=new T3.Mesh(new T3.PlaneGeometry(1.12,1.12),fm('happy'));f.position.set(0,.66,.635);a.H.add(f);
const h=o.hair,hc=o.hairCol||'#3a2417';if(h){bx(a.H,1.46,.5,1.42,hc,0,1.2,-.05,.16);bx(a.H,1.46,.95,.42,hc,0,.85,-.56,.14)}
if(h=='messy'){[[-.5,1.3,.45,.3],[-.1,1.38,.52,-.2],[.35,1.32,.5,.25],[.6,1.35,.1,-.4],[-.6,1.42,0,.4],[0,1.52,-.1,.1],[.2,1.45,-.5,-.3]].forEach(([x,y,z,r])=>{const m=bx(a.H,.55,.42,.5,hc,x,y,z,.12);m.rotation.set(r,r*2,r)})}
if(h=='long'){bx(a.H,1.5,1.7,.4,hc,0,.35,-.62,.15);[-.7,.7].forEach(x=>bx(a.H,.22,1.4,.8,hc,x,.55,-.2,.1))}
if(h=='slick'){const m=bx(a.H,1.4,.42,1.3,hc,0,1.42,-.1,.18);m.rotation.x=-.16}
if(h=='spike')for(let i=0;i<4;i++){const m=new T3.Mesh(new T3.ConeGeometry(.3,.75,8),mat(hc));m.position.set(-.45+i*.3,1.65,-.05);m.castShadow=true;a.H.add(m)}
if(o.cap){cyl(a.H,.74,.76,.42,o.cap,0,1.32,0);bx(a.H,1.1,.1,.6,o.cap,0,1.16,.8,.04)}
if(o.chef){cyl(a.H,.72,.68,.5,'#ffffff',0,1.42,0);cyl(a.H,.92,.74,.5,'#ffffff',0,1.85,0)}
if(o.phones){const m=new T3.Mesh(new T3.TorusGeometry(.84,.09,10,24,Math.PI),mat('#22242c'));m.position.set(0,.86,0);a.H.add(m);[-.76,.76].forEach(x=>{const e=cyl(a.H,.33,.33,.26,o.phones,x,.7,0);e.rotation.z=1.57})}
if(o.hood){const m=new T3.Mesh(new T3.TorusGeometry(.62,.2,10,20),mat(o.shirt));m.position.set(0,4.02,-.12);m.rotation.x=1.45;m.castShadow=true;B.add(m);bx(B,1.2,.62,.12,o.hood,0,2.55,.5,.05)}
if(o.emblem)sign(B,.9,.9,0,3.35,.515,g=>{g.fillStyle=o.emblem;g.beginPath();[[52,4],[18,52],[44,52],[34,88],[74,36],[48,36],[62,4]].forEach(([x,y])=>g.lineTo(x,y));g.fill()});
if(o.jacket){[-.72,.72].forEach(x=>bx(B,.58,2.04,1.08,o.jacket,x,3,0,.06));bx(B,.24,1.1,.06,o.tie||'#d8b03a',0,3.35,.54,.03)}
if(o.vest){[-.62,.62].forEach(x=>bx(B,.74,1.9,1.1,o.vest,x,3.05,0,.05));bx(B,1.98,1.9,.1,o.vest,0,3.05,-.53,.04);[-.62,.62].forEach(x=>bx(B,.76,.2,1.14,'#e9edf0',x,2.75,0));sign(B,.5,.62,.62,3.45,.565,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2b4a7a';g.fillRect(0,0,w,14);g.fillStyle='#c98d5e';g.fillRect(14,20,22,24)})}
if(o.apron)bx(B,1.7,2.1,.1,o.apron,0,2.5,.53,.04);
if(o.crown){const c='#ffcf33',q={metalness:.6,roughness:.3};cyl(a.H,.62,.62,.3,c,0,1.72,0,20,q);for(let i=0;i<7;i++){const n=i/7*6.283,m=new T3.Mesh(new T3.ConeGeometry(.15,.42,6),mat(c,q));m.position.set(.55*Math.sin(n),2.02,.55*Math.cos(n));a.H.add(m)}}
a.N=new T3.Sprite(lvl(o.lv??0));a.N.scale.set(2.5,1.25,1);a.N.position.y=o.crown||o.chef?7:6.35;a.ny=a.N.position.y;G.add(a.N);G.visible=false;S.add(G);return a}
// place and pose. p: idle walk run laugh talk point shock sad cross reach phone present
export function put(a,x,z,ry,p='idle',f,t=0,o={}){const s=a.o.seed||0,q=t+s;a.G.visible=true;a.G.position.set(x,o.y||0,z);a.G.rotation.y=ry;a.G.scale.setScalar(o.s||1);[a.B,a.LA,a.RA,a.LL,a.RL,a.H].forEach(g=>g.rotation.set(0,0,0));a.B.position.y=0;const b=Math.sin(q*2.6);a.LA.rotation.z=-.05-.03*b;a.RA.rotation.z=.05+.03*b;a.H.rotation.set(o.nod||0,(o.look||0)+.05*Math.sin(q*1.3),.03*b);
if(p=='walk'||p=='run'){const w=Math.sin(q*(p=='run'?13:8)),A=p=='run'?1:.62;a.LL.rotation.x=w*A;a.RL.rotation.x=-w*A;a.LA.rotation.x=-w*A;a.RA.rotation.x=w*A;a.B.position.y=.1*Math.abs(Math.cos(q*(p=='run'?13:8)))}
if(p=='laugh'){const w=Math.abs(Math.sin(q*9));a.B.position.y=.14*w;a.B.rotation.x=-.12+.12*w;a.LA.rotation.set(-.95,0,.5);a.RA.rotation.set(-.95,0,-.5);a.H.rotation.x=-.22+.1*w}
if(p=='talk'){a.RA.rotation.x=-.7+.35*Math.sin(q*7);a.RA.rotation.z=.2;a.H.rotation.x=.05*Math.sin(q*9)}
if(p=='point'){a.RA.rotation.set(-1.5+.05*Math.sin(q*9),0,o.pz||0);a.H.rotation.x=.04*Math.sin(q*10)}
if(p=='shock'){a.LA.rotation.set(-2.55,0,.42);a.RA.rotation.set(-2.55,0,-.42);a.B.position.y=.05*Math.sin(q*34);a.B.rotation.z=.02*Math.sin(q*41)}
if(p=='sad'){a.H.rotation.x=.24;a.B.rotation.x=.05;a.LA.rotation.x=a.RA.rotation.x=-.05}
if(p=='cross'){a.LA.rotation.set(-1.15,0,.75);a.RA.rotation.set(-1.25,0,-.75)}
if(p=='reach'){a.LA.rotation.x=a.RA.rotation.x=-1.45+.05*b}
if(p=='pull'){const w=Math.sin(q*11);a.LA.rotation.x=-2.2+.4*w;a.RA.rotation.x=-2.2-.4*w}
if(p=='one'){a.RA.rotation.x=-1.4+.03*b}
if(p=='cheer'){a.LA.rotation.set(-2.9,0,-.25);a.RA.rotation.set(-2.9,0,.25);a.B.position.y=.35*Math.abs(Math.sin(q*7))}
if(p=='shrug'){a.LA.rotation.set(-.8,0,-.75);a.RA.rotation.set(-.8,0,.75);a.H.rotation.z=.16}
a.F.material=fm(f||'happy');const n=o.lv??a.o.lv??0;a.N.material=lvl(n);const k=o.nk||1;a.N.scale.set(2.5*k,1.25*k,1);a.N.position.y=a.ny+.08*Math.sin(q*3)+(k-1)*.6;a.N.visible=o.num!==false;return a}
// scenery
export function tree(p,x,z,s=1,c='#3f9b3f'){const g=new T3.Group();g.position.set(x,0,z);g.scale.setScalar(s);cyl(g,.35,.45,2.4,'#7a5231',0,1.2,0,10);[[2.1,3.1],[1.8,4.7],[1.35,6.1],[.8,7.2]].forEach(([r,y],i)=>{const m=new T3.Mesh(new T3.SphereGeometry(r,18,12),mat(i%2?c:'#368a3a'));m.position.set(0,y,0);m.scale.y=.72;m.castShadow=m.receiveShadow=true;g.add(m)});p.add(g)}
export function house(p,x,z,ry,wall,roof,s=1){const g=new T3.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);bx(g,10,6,8,wall,0,3,0);const sh=new T3.Shape();sh.moveTo(-5.8,0);sh.lineTo(0,4);sh.lineTo(5.8,0);const m=new T3.Mesh(new T3.ExtrudeGeometry(sh,{depth:9.2,bevelEnabled:false}),mat(roof));m.position.set(0,6,-4.6);m.castShadow=m.receiveShadow=true;g.add(m);bx(g,1.9,3.6,.2,'#7b3f26',0,1.8,4.05);bx(g,.2,.2,.2,'#ffd55a',.6,1.8,4.2);[-3.1,3.1].forEach(a=>{bx(g,2.3,2.1,.14,'#ffffff',a,3.4,4.05);bx(g,1.9,1.7,.16,'#9ed8f5',a,3.4,4.08,0,{roughness:.2});bx(g,.12,1.7,.2,'#fff',a,3.4,4.1);bx(g,2.6,.35,.5,'#c65b4a',a,2.2,4.25)});bx(g,1.1,2.8,1.1,'#9b5a45',3,9,-1.5);p.add(g)}
export function lamp(p,x,z){cyl(p,.12,.16,6,'#22252c',x,3,z,10);bx(p,.7,.9,.7,'#fff0b0',x,6.4,z,.08,{emissive:0xffd97a,emissiveIntensity:.9});bx(p,.9,.15,.9,'#22252c',x,6.95,z)}
export function cloud(p,x,y,z,s=1){[[0,0,3],[2.8,-.4,2.2],[-2.9,-.5,2.1],[1.2,1.2,2.1],[-1.4,.9,1.9]].forEach(([a,b,r])=>{const m=new T3.Mesh(new T3.SphereGeometry(r*s,14,10),new T3.MeshBasicMaterial({color:0xffffff,fog:false}));m.position.set(x+a*s,y+b*s,z);m.scale.z=.5;p.add(m)})}
export function pizza(){const g=new T3.Group();cyl(g,.85,.85,.12,'#d99a4e',0,0,0,24);cyl(g,.74,.74,.14,'#ffd35c',0,.01,0,24);[[.3,.2],[-.35,.1],[0,-.4],[.35,-.3],[-.2,.45]].forEach(([x,z])=>cyl(g,.15,.15,.17,'#c8352c',x,.01,z,12));g.visible=false;S.add(g);return g}
export const cam=(p,l,f=58)=>{K.position.set(...p);K.lookAt(...l);K.fov=f;K.updateProjectionMatrix()};
export function flush(){R.render(S,K);X.drawImage(gc,0,0)}
