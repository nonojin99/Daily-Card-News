// 소리: 전부 직접 합성(녹음·응원가 없음). 장면의 패스 시각에 맞춘다
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');const S=process.argv[2];(async()=>{const sv=http.createServer((q,r)=>fs.readFile(__dirname+q.url,(e,d)=>{r.writeHead(e?404:200,{'content-type':/js$/.test(q.url)?'text/javascript':'text/html'});r.end(d)})).listen(0);const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${sv.address().port}/${S}.html`);
const D=JSON.parse(await p.evaluate(`(()=>{warp(0);const f=x=>WT.findIndex(v=>v>=x)/120;return JSON.stringify({k:SC.segs.filter(s=>s.k=='pass'||s.k=='shot').map(s=>[f(s.t0),s.k]),steps:SC.run?[f(SC.run[0]),f(SC.run[1])]:null,tg:f(SC.TG),tt:f(SC.TT),ts:f(SC.segs.at(-1).t0),dur:SC.EC?f(SC.EC)+2.6:f(SC.TT)+2.8})})()`));await b.close();sv.close();
const R=32000,N=Math.ceil(D.dur*R),o=new Float32Array(N);let s=7;const rnd=()=>((s=(s*1103515245+12345)&0x7fffffff)/0x3fffffff-1);
let a=0,b1=0,c1=0,h=0;for(let i=0;i<N;i++){const t=i/R,n=rnd();a+=.09*(n-a);b1+=.012*(a-b1);const mid=a-b1;h+=.25*(n-h);
 const build=Math.max(0,Math.min(1,(t-D.ts+3.2)/3.2)),g=t-D.tg,roar=g>0?Math.min(1,g/.18)*(g<2.5?1:Math.max(.35,1-(g-2.5)/3)):0,mod=1+.18*Math.sin(t*1.7)+.12*Math.sin(t*4.3+1);
 let v=mid*(.22+.3*build*(t<D.tg?1:0)+1.25*roar)*mod;v+=(h-a)*.1*roar;if(roar)for(const f of[330,392,494])v+=.012*roar*Math.sin(6.2832*f*t+3*Math.sin(t*5+f));o[i]+=v;}
const add=(t0,len,fn)=>{const i0=Math.round(t0*R);for(let i=0;i<len*R&&i0+i<N;i++)o[i0+i]+=fn(i/R)};
for(const[t,k]of D.k){const A=k=='shot'?.75:.42;let ph=0;add(t,.13,u=>{ph+=6.2832*(60+150*Math.exp(-u*40))/R;return A*Math.sin(ph)*Math.exp(-u*28)+(u<.004?A*.5*rnd():0)})}
if(D.steps)for(let t=D.steps[0];t<D.steps[1];t+=.15)add(t,.05,u=>.1*rnd()*Math.exp(-u*70));
add(D.tg,.35,u=>.22*rnd()*Math.exp(-u*9));
[523,659,784,1047,784,1047].forEach((f,i)=>add(D.tg+.12+i*.11,i==5?.5:.12,u=>.1*(Math.sin(6.2832*f*u)>0?1:-1)*Math.exp(-u*(i==5?5:9))));
let m=0;for(let i=0;i<N;i++){const t=i/R;o[i]*=Math.min(1,t/.3)*Math.min(1,(D.dur-t)/.8);o[i]=Math.tanh(o[i]*1.5);m=Math.max(m,Math.abs(o[i]))}
const B=Buffer.alloc(44+N*2);B.write('RIFF',0);B.writeUInt32LE(36+N*2,4);B.write('WAVEfmt ',8);B.writeUInt32LE(16,16);B.writeUInt16LE(1,20);B.writeUInt16LE(1,22);B.writeUInt32LE(R,24);B.writeUInt32LE(R*2,28);B.writeUInt16LE(2,32);B.writeUInt16LE(16,34);B.write('data',36);B.writeUInt32LE(N*2,40);for(let i=0;i<N;i++)B.writeInt16LE(o[i]/m*.89*32767|0,44+i*2);fs.writeFileSync(`${__dirname}/${S}.wav`,B);console.log(JSON.stringify(D),'peak',m)})()
