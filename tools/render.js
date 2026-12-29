const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),D=process.argv[2],only=process.argv[3];
(async()=>{const tl=JSON.parse(fs.readFileSync(D+'/tl.json')),F=30,N=Math.ceil(tl.dur*F),b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),K=4;
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'/index.html');await p.evaluate(t=>init(t),tl);return p};
const g=(p,t)=>p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.93).slice(23)},t).then(s=>Buffer.from(s,'base64'));
if(only){const p=await mk();let i=0;for(const t of only.split(','))fs.writeFileSync(`${D}/s${String(i++).padStart(2,'0')}.jpg`,await g(p,+t))}
else await Promise.all([...Array(K)].map(async(_,k)=>{const p=await mk(),a=Math.floor(N*k/K),e=Math.floor(N*(k+1)/K),f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',`${D}/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});for(let i=a;i<e;i++)if(!f.stdin.write(await g(p,i/F)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}));
await b.close()})()
