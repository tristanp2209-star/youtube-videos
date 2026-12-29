// Shared kit for the SCP worker stories: lights, the worker, common sets and the shot runner. See episodes/005-scp-096/scene.mjs.
import{T3,S,K,ease,lp,cl01,lerp,person,put,cam,flush,bx,cyl,sign,txt,light}from'./town.mjs';
export*from'./town.mjs';
export const DIM={bg:'#10151d',hemi:[1.9,0xd2e0f0],sun:[3.3,0xe6f0ff,[5,17,13]],fog:[0x10151d,16,60]},VOID={bg:'#000000',hemi:[.22,0x8899cc],sun:[0,0xffffff,[0,20,10]],fog:[0x000000,5,17]},ALARM={bg:'#120506',hemi:[1.7,0xf0b0a8],sun:[2.6,0xffc4b8,[5,17,13]],fog:[0x120506,16,60]},SNOW={bg:'#8fa3b8',hemi:[1.7,0xe4efff],sun:[2.4,0xffffff,[8,20,14]],fog:[0x8fa3b8,18,70]};
// x offset of the set on screen: P() adds it, so every position in an episode is relative to its set
export let cur=0;
const U={shirt:'#6b7480',pants:'#39404a',shoes:'#1c1f24',vest:'#ff7a1a',cap:'#26364f'};
export const worker=()=>person({skin:'#e3b58c',hair:'short',hairCol:'#2c1c12',seed:.4,...U}),coworker=()=>person({skin:'#8d5a3b',seed:2.2,...U}),P=(a,x,z,ry,p,f,t,o={})=>put(a,x+cur,z,ry,p,f,t,{num:false,...o});
export const haz=(g,w,h)=>{g.fillStyle='#f2c21b';g.fillRect(0,0,w,h);g.fillStyle='#15161a';for(let x=-h;x<w+h;x+=h*1.4){g.beginPath();g.moveTo(x,h);g.lineTo(x+h*.7,h);g.lineTo(x+h*1.4,0);g.lineTo(x+h*.7,0);g.fill()}};
export const OX={},sets={};let n=0;
export function set(name){const o=new T3.Group(),g=new T3.Group();o.position.x=OX[name]=n++*150;o.add(g);S.add(o);sets[name]=o;return g}
// long Foundation corridor with numbered cells
export function vault(){const g=set('vault');bx(g,14,.6,90,'#868d95',0,-.3,-26);bx(g,14,.6,90,'#4a5058',0,13,-26);[-1,1].forEach(sd=>{bx(g,.6,13,90,'#8b939c',sd*7,6.5,-26);for(let i=0;i<8;i++){const z=1-i*8.5,o=new T3.Group();o.position.set(sd*6.6,0,z);o.rotation.y=-sd*1.57;g.add(o);bx(o,5.4,8.4,.4,'#3a4048',0,4.2,0);bx(o,4.6,7.7,.5,'#5d6b7c',0,3.9,.1,.08);const cl=['#7dff9a','#c98bff','#ff6a5a','#6ad2ff'][(i+(sd>0?2:0))%4];bx(o,1.9,1.2,.2,cl,0,5.7,.4,.05,{emissive:cl,emissiveIntensity:.9});sign(o,3,.9,0,8.9,.35,(c,w,h)=>{c.fillStyle='#15181d';c.fillRect(0,0,w,h);txt(c,'SCP-'+['106','999','049','131','682','173','500','914','079','055','294','426','662','261','343','507'][i*2+(sd>0?1:0)],w/2,h/2+4,64,'#fff')});sign(o,4.6,.6,0,.7,.4,haz)}});for(let i=0;i<9;i++)bx(g,4,.18,1,'#ffffff',0,12.6,4-i*9,0,{emissive:0xeaf3ff,emissiveIntensity:1.1});bx(g,10,2.8,.3,'#1b2431',0,10.4,-9);sign(g,9.4,2.5,0,10.4,-8.8,(c,w,h)=>{txt(c,'SCP FOUNDATION',w/2,85,104,'#fff');txt(c,'SECURE. CONTAIN. PROTECT.',w/2,190,58,'#ffc14d')});return g}
// clipboard page seen from above; draw(ctx,w,h) fills the paper
export function page(name,draw){const g=set(name);bx(g,30,.5,20,'#5b4634',0,-.3,0);bx(g,6.6,.16,9,'#8a5f38',0,.05,0,.05);bx(g,2,.3,.7,'#c9ced4',0,.25,-4.2,.08,{metalness:.7,roughness:.3});sign(g,5.8,7.6,0,.16,.2,(c,w,h)=>{c.fillStyle='#f6f3e8';c.fillRect(0,0,w,h);draw(c,w,h)}).rotation.x=-1.57;return g}
export const file=(num,name,icon)=>(c,w,h)=>{c.fillStyle='#1b1e24';c.fillRect(0,0,w,150);txt(c,'ITEM FILE',w/2,80,84,'#fff');txt(c,num,w/2,280,132,'#d3271f');txt(c,name,w/2,420,68,'#1b1e24',undefined,w-40);icon&&icon(c,w,h)};
// shots: [{t,set,l,a,b,la,lb,f,act(u,t,k,q)}] camera moves a->b looking la->lb; reset() runs before every frame, over(u,t,q) draws 2D on top
export const shots=[],Q=(set,l,a,b,la,lb,f,act,o={})=>({set,l,a,b,la,lb,f,act,...o}),shot=(t,q)=>shots.push({t,...q});
export const at=(i,x=-.05)=>TL.lines[i].start+x;
export const label=(u,d,s,y,z,col,o={})=>{if(u>d)T(s,540,y,z,col,{k:pop((u-d)/.25),r:-.03,...o})};
export function story({build,plan,people,reset,over}){const base=window.init;let who;window.init=async tl=>{await base(tl);S.add(K);build();who=people();plan(tl.lines)};
window.draw=t=>{let i=shots.length-1;while(i&&t<shots[i].t)i--;const q=shots[i],end=shots[i+1]?.t??TL.dur,u=t-q.t,k=ease(u/(end-q.t)*.92+.04),ox=cur=OX[q.set];q.d=end-q.t;who.forEach(a=>a.G.visible=false);for(const n in sets)sets[n].visible=n==q.set;reset(q);light(q.l,ox);if(q.fog)S.fog=new T3.Fog(...q.fog);
const b=.045*Math.sin(t*1.9),sh=q.sh||0;cam(lp(q.a,q.b,k).map((v,j)=>v+(j==1?b:j?0:b*.6+ox)+Math.sin(t*61+j*2)*sh),lp(q.la,q.lb,k).map((v,j)=>j?v:v+ox),q.f);q.act&&q.act(u,t,k,q,0);flush();
const v=X.createRadialGradient(540,860,420,540,900,1180);v.addColorStop(0,'#0000');v.addColorStop(1,'#0009');X.fillStyle=v;X.fillRect(0,0,1080,1920);over&&over(u,t,q);q.on&&q.on(u,t);cap(t)}}
