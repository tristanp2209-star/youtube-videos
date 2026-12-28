// Notebook doodle helpers. Set BG[id]='paper' for a lined-paper scene. Fonts: M = marker, P = handwriting.
const INK='#1d2433',BLU='#2b6cb0',MRED='#e5383b';let W=0;const R=n=>{let s=Math.sin(n*127.1+W*311.7)*43758.5;return s-Math.floor(s)-.5};
function paper(){r(0,0,1080,1920,'#fbf7ec');for(let y=130;y<1920;y+=74)r(0,y,1080,3,'#cfe0ee');r(70,0,4,1920,'#f2b8b8')}
// marker text without the outline used by T()
function MT(s,x,y,z,col=INK,o={}){let k=o.k??1;if(k<=0)return;X.save();X.translate(x,y);X.rotate(o.r||0);X.scale(k,k);X.font=z+'px '+(o.f||'M');let w=X.measureText(s).width,mx=o.mx||880;if(w>mx)X.font=z*mx/w+'px '+(o.f||'M');X.textAlign='center';X.textBaseline='middle';X.fillStyle=col;X.fillText(s,0,0);X.restore()}
// wobbly line through points p, drawn up to fraction q
function ln(p,q=1,w=9,col=INK,j=5){let pts=[];for(let i=0;i<p.length-1;i++){let[a,b]=[p[i],p[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/45));for(let m=0;m<n;m++)pts.push([a[0]+(b[0]-a[0])*m/n,a[1]+(b[1]-a[1])*m/n])}pts.push(p[p.length-1]);let N=(pts.length-1)*cl(q);if(N<=0)return;X.beginPath();X.lineCap=X.lineJoin='round';X.lineWidth=w;X.strokeStyle=col;pts.forEach((a,i)=>{if(i>N+1)return;let P=a;if(i>N){let o=pts[i-1],f=N-i+1;P=[o[0]+(a[0]-o[0])*f,o[1]+(a[1]-o[1])*f]}let x=P[0]+R(i+a[0])*j,y=P[1]+R(i*3+a[1])*j;i?X.lineTo(x,y):X.moveTo(x,y)});X.stroke()}
const box=(x,y,w,h,q,lw=9,col=INK)=>ln([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],q,lw,col);
const circ=(x,y,rad,q=1,w=9,col=INK)=>ln([...Array(25)].map((_,i)=>[x+rad*Math.cos(i/24*6.283-1.5),y+rad*Math.sin(i/24*6.283-1.5)]),q,w,col);
// stick figure, recurring mascot; q draws it in
function guy(x,y,s,q,sad,col=INK){X.save();X.translate(x,y);X.scale(s,s);circ(0,0,90,q*2,9,col);if(q>.5){let k=(q-.5)*2;circ(-32,-15,9,k,12,col);circ(36,-22,13,k,12,col);ln(sad?[[-35,45],[0,25],[40,48]]:[[-40,28],[-5,52],[45,22]],k,9,col);ln([[0,92],[6,260]],k,9,col);ln([[-95,190],[4,140],[100,sad?200:80]],k,9,col);ln([[-70,370],[6,260],[75,365]],k,9,col)}X.restore()}
