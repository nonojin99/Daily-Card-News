const {chromium}=require('playwright'),{spawn}=require('child_process'),http=require('http'),fs=require('fs'),path=require('path');
const [S,mode,a,b]=process.argv.slice(2);(async()=>{
const sv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':/js$/.test(f)?'text/javascript':/html$/.test(f)?'text/html':'application/octet-stream'});r.end(d)})}).listen(0);
const B=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await B.newPage();p.on('pageerror',e=>console.log(S,e.message));p.on('console',m=>m.type()=='error'&&console.log(S,m.text()));
await p.goto(`http://localhost:${sv.address().port}/${S}.html`);if(S!='A')await p.waitForFunction('window.READY',null,{timeout:30000});
const shot=t=>p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)},t);
if(mode=='still'){for(const t of a.split(',')){const s=Date.now();fs.writeFileSync(`${__dirname}/st_${S}_${t}.jpg`,Buffer.from(await shot(+t),'base64'));console.log(S,t,Date.now()-s+'ms')}}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-pix_fmt','yuv420p','-crf','18',`${__dirname}/seg_${S}_${a}.mp4`],{stdio:['pipe','inherit','inherit']});for(let i=+a;i<+b;i++)if(!f.stdin.write(Buffer.from(await shot(i/30),'base64')))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await B.close();sv.close()})()
