
// 기록(이벤트 줄) → 장면. ev: [실제초, 'L'|'O', 종류, 등번호, x,y, x2,y2] (ESPN 좌표 0~100, 각 팀 공격 방향 기준)
function buildGoal(o){const M_=(tm,x,y)=>tm=='O'?[(100-x)*1.05,(100-y)*.68]:[x*1.05,y*.68];
 const E=o.ev.map(e=>({r:e[0],tm:e[1],k:e[2],n:e[3],a:M_(e[1],e[4],e[5]),b:e[6]==null?null:M_(e[1],e[6],e[7])})),N=E.length,T=[o.lead??.75],segs=[],hits=[],fx=[],KF={},ex=[];
 for(let i=0;i<N-1;i++)T.push(T[i]+Math.max(.32,Math.min(o.cap??1.15,(E[i+1].r-E[i].r)*(o.rate??.5)))*(E[i].slow||1));
 const TS=T[N-1],sh=E[N-1],TG=TS+(o.fly??.5),key=e=>e.tm+e.n,add=(k,t,p)=>(KF[k]??=[]).push([t,...p]);
 E.forEach((e,i)=>{add(key(e),T[i],e.a);if(i==N-1)return;const nx=E[i+1],g=T[i+1]-T[i];
  if(e.k=='pass'&&e.b){const d=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]),r=Math.hypot(nx.a[0]-e.b[0],nx.a[1]-e.b[1]),same=nx.tm==e.tm,f=same?cl(d/(d+r*1.5+.01),.4,.88):1,t1=T[i]+g*f;segs.push({t0:T[i],t1,a:e.a,b:same?e.b:nx.a,k:'pass',opp:e.tm=='O'?1:0,hi:d>26?d*.09:0});add(key(e),t1,e.a);if(same&&key(nx)!=key(e))add(key(nx),t1,e.b);if(same&&f<1)segs.push({t0:t1,t1:T[i+1],a:e.b,b:nx.a,k:'carry'})}
  else segs.push({t0:T[i],t1:T[i+1],a:e.a,b:nx.a,k:'carry',opp:e.tm=='O'?1:0});
  if(e.k=='tackle'){hits.push({t:T[i],w:.12});fx.push({t:T[i],x:e.a[0],y:e.a[1],s:'뺏었다!'})}
  if(e.k=='takeon'&&e.tm=='L'){hits.push({t:T[i],w:.1});fx.push({t:T[i],x:e.a[0]+1.5,y:e.a[1]+2,s:''});ex.push(['G',T[i],e.a])}});
 const gy=sh.b[1];segs.push({t0:TS,t1:TG,a:sh.a,b:[105,gy],k:'shot',gz:(o.z||15)/38*2.44,lift:o.lift||.15,...(o.head?{p0:40,head:1}:{})});if(o.head){const p=segs.at(-2);if(p.k=='pass')p.p1=40}
 add(key(sh),TG,[Math.min(sh.a[0]+1,102),sh.a[1]]);add(key(sh),TG+o.cel,[sh.a[0]-7,sh.a[1]+(sh.a[1]>34?9:-9)]);
 const players=Object.entries(KF).map(([k,kf])=>{const opp=k[0]=='O',n=+k.slice(1),w0=o.who[k]||['?'],f=kf[0],bk=opp?-3:-6;kf.sort((a,b)=>a[0]-b[0]);kf.unshift([f[0]-1.6,f[1]+bk,f[2]+(f[2]>34?-1.5:1.5)]);const last=kf.at(-1);return{n,ko:w0[0],c:opp?{r:'#aeb8b3',d:'#6d7973',n:'#1b2420'}:{r:'#d22433',d:'#a3141f'},kf,h:w0[1],...(w0[2]?{s:w0[2]}:{}),opp:opp?1:0,face:opp?-1:1,in:kf[1][0]-1.1,out:opp?last[0]+.9:99,star:k==key(sh)?1:0,key:k,lean:k=='L'+(E.find(e=>e.k=='takeon'&&e.tm=='L')||{}).n?E.map((e,i)=>e.k=='takeon'&&e.tm=='L'?[T[i]-.25,.5,8]:null).filter(Boolean):[]}});
 for(const[,t,p]of ex)players.push({n:0,ko:'',c:{r:'#8d9893',d:'#6d7973'},kf:[[t-1,p[0]+7,p[1]+1],[t,p[0]+2,p[1]+3],[t+1.4,p[0]+5,p[1]+4]],opp:1,face:-1,ghost:.72,in:t-.9,out:t+1.1,beat:t+.03,h:'#59635e',s:'#b5beb9',lean:[[t-.1,.6,8]],key:'g'});
 for(const g of o.wall||[])players.push({n:0,ko:'',c:{r:'#8d9893',d:'#6d7973'},kf:[[0,...M_('L',...g)]],opp:1,face:-1,ghost:.72,h:'#59635e',s:'#b5beb9',key:'w'});
 const by=k=>players.find(p=>p.key==k),act=t=>{let c=E[0],i=0;while(i<N&&T[i]<=t+.001){c=E[i];i++}if(i<N&&i>0){const s=segs.find(s=>s.k=='pass'&&s.t0==T[i-1]);if(s&&t>s.t1&&E[i].tm==c.tm)c=E[i]}return by(key(c))};
 const run=o.run!=null?[segs.find(s=>s.k=='carry'&&s.t0>=T[o.run]-.01).t0,T[o.run+1]]:null;
 hits.push({t:TS,w:.14});return{E,T,TG,TT:9e9,END:TG+o.cel,segs,players,hits,fx,act,run,cel:0,keep:.3,look:6,side:10,front:TS-.2,quiet:[TS-.5,TG],
  Z:t=>5+(o.close??2)*ss((t-TS+1.1)/.8),zoom:t=>1+(run?.35*ss((t-run[0])/.4)*(1-ss((t-run[1])/.3)):0)+.15*ss((t-TS+.6)/.5),fy:.58}}
