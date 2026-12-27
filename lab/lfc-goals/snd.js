// 소리: 전부 직접 합성(녹음·응원가 없음). 장면의 패스 시각에 맞춘다
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');const S=process.argv[2];(async()=>{const sv=http.createServer((q,r)=>fs.readFile(__dirname+q.url,(e,d)=>{r.writeHead(e?404:200,{'content-type':/js$/.test(q.url)?'text/javascript':'text/html'});r.end(d)})).listen(0);const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${sv.address().port}/${S}.html`);
const D=JSON.parse(await p.evaluate(`(()=>{warp(0);const f=x=>WT.findIndex(v=>v>=x)/120;if(typeof DURX!='undefined')return JSON.stringify({k:[],steps:null,mn:[],cup:1,tg:LF,tt:EC,ts:LF,dur:DURX});return JSON.stringify({mn:(SC.minor||[]).map(m=>[f(m[0]),m[1]]),k:SC.segs.filter(s=>s.k=='pass'||s.k=='shot').map(s=>[f(s.t0),s.k]),steps:SC.run?[f(SC.run[0]),f(SC.run[1])]:null,tg:f(SC.roar||SC.TG),tt:f(SC.TT),ts:SC.roar?f(SC.roar)-.4:f(SC.segs.at(-1).t0),dur:SC.END?f(SC.END):SC.EC?f(SC.EC)+2.6:f(SC.TT)+2.8})})()`));await b.close();sv.close();
const R=32000,N=Math.ceil(D.dur*R),o=new Float32Array(N);let s=7;const rnd=()=>((s=(s*1103515245+12345)&0x7fffffff)/0x3fffffff-1);

// 관중: 잡음 대신 목소리(성대음 톱니파)를 여러 명 겹쳐 '와' 모음(포먼트)으로 거른다 + 경기장 울림
const env=t=>{const g=t-D.tg;let roar=g>0?Math.min(1,g/.22)*(D.cup?.85+.15*Math.sin(g*1.3):g<2.2?1:Math.max(.3,1-(g-2.2)/3.2)):0;let mr=0;for(const[q,Lg]of D.mn){const u=t-q;if(u>0&&u<1.5)mr=Math.max(mr,(Lg?.6:.25)*Math.min(1,u/.15)*(1-u/1.5))}
 return{roar:Math.max(roar,mr),build:t<D.tg?Math.max(0,Math.min(1,(t-D.ts+3)/3)):0}};
const E1=new Float32Array(N),E2=new Float32Array(N);for(let i=0;i<N;i++){const e=env(i/R);E1[i]=e.roar;E2[i]=.34+.6*e.build}
function crowd(G,out,gain){const src=new Float32Array(N);for(let v=0;v<G.voices;v++){const f0=G.lo*Math.pow(G.hi/G.lo,(rnd()+1)/2),vr=4+2*rnd(),vd=.012+.008*rnd(),late=G.roar?(rnd()+1)*.22:0,am=.35+.3*rnd(),ar=.25+.2*rnd(),ph0=rnd()*9;let p=(rnd()+1)/2,lp=0,wob=0;
  for(let i=0;i<N;i++){const t=i/R,j=Math.max(0,i-Math.round(late*R)),e=G.roar?E1[j]:E2[i];wob+=.0006*(rnd()-wob*.6);if(e<.004)continue;const f=f0*(1+vd*Math.sin(6.2832*vr*t+ph0)+wob*.9)*(G.roar?.9+.22*Math.min(1,e*1.2):1);p+=f/R;if(p>1)p-=1;const saw=1-2*p;lp+=.22*(saw-lp);src[i]+=lp*e*(G.roar?.8+.2*Math.sin(t*ar*9+ph0):Math.max(0,am+.6*Math.sin(t*ar*6+ph0)))}}
 const bands=G.F.map(()=>[0,0]);for(let i=0;i<N;i++){const on=G.roar?Math.min(1,E1[i]*1.3):1,x=src[i]/Math.sqrt(G.voices)+rnd()*.012*(G.roar?E1[i]:E2[i]);let y=0;G.F.forEach(([fa,fb,q,g0],n)=>{const f=2*Math.sin(Math.PI*(fa+(fb-fa)*on)/R),z=bands[n];z[0]+=f*z[1];const hp=x-z[0]-z[1]/q;z[1]+=f*hp;y+=z[1]*g0});out[i]+=y*gain}}
const cr=new Float32Array(N);
[1,1.09,.93].forEach(k=>crowd({voices:26,lo:130*k,hi:260,roar:1,F:[[330*k,760*k,5,1],[650*k,1180*k,6,.62],[2300*k,2600*k,7,.16]]},cr,.5));
crowd({voices:22,lo:260,hi:470,roar:1,F:[[420,880,5,1],[800,1350,6,.6],[2700,2900,7,.14]]},cr,.42);
crowd({voices:30,lo:95,hi:210,roar:0,F:[[430,430,4,1],[880,880,5,.35]]},cr,.42);
[[.0297,.42],[.0371,.4],[.0411,.38],[.0533,.35]].forEach(([d,fb],n)=>{const k=Math.round(d*R),w=new Float32Array(N);let l0=0;for(let i=0;i<N;i++){const pv=i>=k?w[i-k]:0;l0+=.35*(pv-l0);w[i]=cr[i]+l0*fb*1.7}for(let i=0;i<N;i++)o[i]+=(w[i]*.22+cr[i]*.12)*.27});
const add=(t0,len,fn)=>{const i0=Math.round(t0*R);for(let i=0;i<len*R&&i0+i<N;i++)o[i0+i]+=fn(i/R)};
for(const[t,k]of D.k){const A=k=='shot'?.75:.42;let ph=0;add(t,.13,u=>{ph+=6.2832*(60+150*Math.exp(-u*40))/R;return A*Math.sin(ph)*Math.exp(-u*28)+(u<.004?A*.5*rnd():0)})}
if(D.steps)for(let t=D.steps[0];t<D.steps[1];t+=.15)add(t,.05,u=>.1*rnd()*Math.exp(-u*70));
{let q=0;add(D.tg,.3,u=>{q+=.18*(rnd()-q);return .16*q*Math.exp(-u*11)})}
const J=D.cup?[[392,.18],[523,.18],[659,.18],[784,.36],[659,.18],[784,.7],[880,.18],[784,.18],[698,.18],[784,.36],[1047,1.1]]:[[523,.11],[659,.11],[784,.11],[1047,.11],[784,.11],[1047,.5]];let jt=D.tg+.12;J.forEach(([f,L],i)=>{const a0=jt;jt+=L;add(a0,L+.02,u=>(D.cup?.13:.1)*(Math.sin(6.2832*f*u)>0?1:-1)*Math.exp(-u*(L>.4?2.5:6)))});if(D.cup)for(let q=D.tg;q<D.tg+5.5;q+=.61)add(q,.4,u=>.09*Math.sin(6.2832*110*u)*Math.exp(-u*14));
let m=0;for(let i=0;i<N;i++){const t=i/R;o[i]*=Math.min(1,t/.3)*Math.min(1,(D.dur-t)/.8);o[i]=Math.abs(o[i])<.7?o[i]:Math.sign(o[i])*(.7+.28*Math.tanh((Math.abs(o[i])-.7)/.28));m=Math.max(m,Math.abs(o[i]))}
const B=Buffer.alloc(44+N*2);B.write('RIFF',0);B.writeUInt32LE(36+N*2,4);B.write('WAVEfmt ',8);B.writeUInt32LE(16,16);B.writeUInt16LE(1,20);B.writeUInt16LE(1,22);B.writeUInt32LE(R,24);B.writeUInt32LE(R*2,28);B.writeUInt16LE(2,32);B.writeUInt16LE(16,34);B.write('data',36);B.writeUInt32LE(N*2,40);for(let i=0;i<N;i++)B.writeInt16LE(o[i]/m*.89*32767|0,44+i*2);fs.writeFileSync(`${__dirname}/${S}.wav`,B);console.log(JSON.stringify(D),'peak',m)})()
