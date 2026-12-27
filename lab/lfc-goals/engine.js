const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=t=>{t=cl(t);return t*t*(3-2*t)};
const w=216,h=384,l=document.createElement('canvas');l.width=w;l.height=h;const g=l.getContext('2d',{willReadFrequently:true}),G=c.getContext('2d');G.imageSmoothingEnabled=false;
const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),a,b)},S2=v=>Math.round(v/2)*2;
function ln(x0,y0,x1,y1,c,s=2){[x0,y0,x1,y1]=[x0,y0,x1,y1].map(v=>Math.round(v/2));const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(lerp(x0,x1,i/n))*2-(s>4?2:0),Math.round(lerp(y0,y1,i/n))*2-(s>4?2:0),s,s)}
const SPR=[["..hhhh..",".hhhhhh.",".hhhhhh.",".shhhhs.","..ssss..",".rrrrrr.","rrrrrrrr","rrrrrrrr","s.rrrr.s","..dddd..","..d..d..","..s..s..","..r..r..",".kk..kk."],
["..hhhh..",".hhhhhh.",".hhhhhh.",".shhhhs.","..ssss..",".rrrrrr.","rrrrrrrr","srrrrrr.","..rrrr.s","..dddd..",".dd..d..",".s...r..",".r...kk.",".kk....."],
["..hhhh..",".hhhhhh.",".hhhhhh.",".shhhhs.","..ssss..",".rrrrrr.","rrrrrrrr",".rrrrrrs","s.rrrr..","..dddd..","..d..dd.","..r...s.",".kk...r.","......kk"]];
const DIG={0:"757577".length?["111","101","101","101","111"]:0,1:["010","110","010","010","111"],2:["111","001","111","100","111"],3:["111","001","111","001","111"],4:["101","101","111","001","001"],5:["111","100","111","001","111"],6:["111","100","111","101","111"],7:["111","001","010","010","010"],8:["111","101","111","101","111"],9:["111","101","111","001","111"]};
function num(n,cx,y,c){const s=String(n),W=s.length*4-1;[...s].forEach((d,i)=>DIG[d].forEach((r,j)=>[...r].forEach((v,k)=>v=='1'&&R(cx-W/2+i*4+k,y+j,1,1,c))))}

function txt(s,x,y,z,c,al='left',o='#0b1a12'){g.font=`700 ${z}px G`;g.textAlign=al;g.textBaseline='top';x=Math.round(x);y=Math.round(y);if(o){g.fillStyle=o;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])g.fillText(s,x+a,y+b)}g.fillStyle=c;g.fillText(s,x,y)}
const at=(k,t)=>{if(t<=k[0][0])return[k[0][1],k[0][2]];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0]){const u=(t-k[i][0])/(k[i+1][0]-k[i][0]);return[lerp(k[i][1],k[i+1][1],u),lerp(k[i][2],k[i+1][2],u)]}const e=k.at(-1);return[e[1],e[2]]};
// segs: {t0,t1,a,b,k:'pass'|'carry'|'shot',opp,hi}
function ball(t){let last=null;for(const s of SC.segs){if(t<s.t0)break;last=s}if(!last)return{x:SC.segs[0].a[0],y:SC.segs[0].a[1],z:0};
 const s=last,u=cl((t-s.t0)/(s.t1-s.t0)),v=s.k=='pass'?1-(1-u)**1.35:u;if(s.path){const p=at(s.path,t);return{x:p[0],y:p[1],z:0,s,v}}
 return{x:lerp(s.a[0],s.b[0],v),y:lerp(s.a[1],s.b[1],v),off:zoff(s,v),z:s.k=='shot'?(s.lift?s.lift*4*u*(1-u):0)+(s.gz||.5)*u:(s.hi||0)*4*v*(1-v),s,v}}
const POSE={head:["....hhhh....","...hhhhhh...","...hhhhhh...","...shhhhs...","s...ssss...s","ss.rrrrrr.ss",".rrrrrrrrrr.","..rrrrrrrr..","...rrrrrr...","...dddddd...","...dd..dd...","...ss...ss..","...rr....rr.","..kk.....kk."],
kick:["....hhhh....","...hhhhhh...","...hhhhhh...","...shhhhs...","....ssss....","..rrrrrrr...",".srrrrrrrr..","s..rrrrrr.s.","...rrrrrr..s","...dddddd...","...dd..dddd.","...ss....ssr","...rr.....rk","...kk......k"],
divL:["................","................","................","................","................","................","................","...hhrrrr.......","..hhhrrrrrrdd.kk","sssssrrrrrddsskk","..shhrrrrrrdds.k",".......rrrrdd...","................","................"],divR:["................","................","................","................","................","................","................",".......rrrrhh...","kk.ddrrrrrrhhh..","kkssddrrrrrsssss","k.sddrrrrrrhhs..","...ddrrrr.......","................","................"],
cel:["ss..hhhh..ss",".r.hhhhhh.r.",".rrhhhhhhrr.","..rshhhhsr..","...rssssr...","...rrrrrr...","...rrrrrr...","...rrrrrr...","...rrrrrr...","...dddddd...","...dd..dd...","...ss..ss...","...rr..rr...","..kk....kk.."]};
// 자세: 패스·슛 순간은 차는 자세, 헤더는 뛰어올라 머리로, 골 뒤엔 팔을 들어 올린다
function poseOf(p,t){for(const d of p.dive||[])if(t>d[0]&&t<d[1])return d[2];if(p.cel&&t>p.cel)return Math.floor((t+p.n*.13)*4)%2?null:'cel';if(p.star&&t>SC.TG+.25)return Math.floor((t-SC.TG)*4)%2?null:'cel';for(const s of SC.segs){if(s.k!='pass'&&s.k!='shot'||s.opp||s.nokick)continue;if(SC.act(s.t0+.02)!==p)continue;if(s.head){if(t>s.t0-.3&&t<s.t0+.4)return'head'}else if(t>s.t0-.07&&t<s.t0+.24)return'kick'}return null}
const celK=t=>SC.cel?ss((t-SC.TG-.45)/.6):0;
const zoff=(s,v)=>lerp(s.p0||0,s.p1||0,s.k=='pass'?v**2.2:v);
let WT=null;function warp(t){if(!SC.hits)return t;if(!WT){WT=[0];let q=0;for(let i=0;i<120*40;i++){const h=SC.hits.some(H=>q>H.t-.1&&q<H.t+(H.w||.16)),run=SC.run&&q>SC.run[0]&&q<SC.run[1];q+=(h?.3:run?SC.rate||1:1)/120;WT.push(q)}}return WT[Math.min(WT.length-1,Math.round(t*120))]}
const inRun=t=>SC.run?cl((t-SC.run[0])/.35)*cl((SC.run[1]-t)/.2):0;
function sprite(x,y,p,f,lean,jump,sil,o={}){const SP=o.pose?POSE[o.pose]:SPR[f],W2=SP[0].length-1,k=2,K=p.c,C={h:p.h||'#1d1512',s:p.s||'#e8b88f',r:K.r,d:K.d,k:'#161616'},fl=p.face<0&&!/^div/.test(o.pose||''),sh=j=>S2(lean*(13-j)/13);
 if(sil){SP.forEach((r,j)=>[...r].forEach((v,i)=>v!='.'&&R(x-W2+i*k+sh(j),y-25+j*k,k,k,sil)));return}
 const N4=[[1,0],[-1,0],[0,1],[0,-1]],ring=(S0,c)=>{const q=new Set();for(const z of S0){const[i,j]=z.split(',').map(Number);for(const[a,b]of N4)q.add((i+a)+','+(j+b))}for(const z of q){const[i,j]=z.split(',').map(Number);R(x-W2+i*k+sh(cl(j,0,13)),y-25+j*k-jump,k,k,c)}return q};const body=new Set();SP.forEach((r,j)=>[...r].forEach((v,i)=>v!='.'&&body.add(i+','+j)));if(o.hot){const q=new Set(body);for(const z of body){const[i,j]=z.split(',').map(Number);for(const[a,b]of N4)q.add((i+a)+','+(j+b))}ring(q,'#ffe36b')}ring(body,'#0b1a12');
 SP.forEach((r,j)=>[...r].forEach((v,i)=>{if(v=='.')return;let cc=C[v];if(fl&&v=='h'&&j>=2)cc=C.s;R(x-W2+i*k+sh(j),y-25+j*k-jump,k,k,cc)}));if(fl){R(x-3+sh(3),y-19-jump,2,2,'#161616');R(x+3+sh(3),y-19-jump,2,2,'#161616')}if(p.n&&!o.dim&&!/^div/.test(o.pose||''))num(p.n,x+1.5+sh(6),y-14-jump,K.n||'#fff')}
function draw(tt){const t=warp(tt);if(SC.EC&&t>SC.EC)return endcard(t-SC.EC);world(t);const PH=SC.shorts?282:250,PY=SC.shorts?510:440,S0=SC.shorts?102:88;
 const zz=SC.zoom?SC.zoom(t):1,a=ov_(t)?1:zz,sw=w/a,sh=PH/a;let sx=0,sy=S0;if(a>1.001){const p=ball(t),kk=celK(t),F=SC.fix&&SC.fix(t);if(F){p.x=F[0];p.y=F[1]}if(kk){const e=at(SC.act(t).kf,t);p.x=lerp(p.x,e[0],kk);p.y=lerp(p.y,e[1],kk)}sx=cl(CAM.X(p.y)-sw/2,0,w-sw);sy=cl(CAM.Y(p.x)-sh*(SC.fy||.66),0,h-sh);const u=cl((a-1)/.25);sx=lerp(0,sx,u);sy=lerp(S0,sy,u)}
 let qx=0,qy=0;for(const H of SC.hits||[]){const d=t-H.t;if(d>0&&d<.22){qx=Math.round(Math.sin(d*90)*2*(1-d/.22))*5;qy=Math.round(Math.cos(d*70)*2*(1-d/.22))*5}}
 G.fillStyle='#1f5f2f';G.fillRect(0,0,1080,1920);G.drawImage(l,sx,sy,sw,sh,qx-15,PY+qy-17,1110,PH*5+34);
 g.clearRect(0,0,w,h);const iv=inRun(t);if(iv>0&&!ov_(t)){for(let i=0;i<26;i++){const e=(i*37)%100/100,X0=(i%2?e*.24:1-e*.24)*w,len=S2(16+(i*53)%40),sp=(620+(i*71)%300),y=88+(((tt*sp+i*97)%(PH+len))-len);g.globalAlpha=iv*(.3+.45*((i*29)%10)/10);R(S2(X0),S2(y),2,len,'#fff')}g.globalAlpha=1}
 if(WIPE){const o=WIPE<.5?WIPE*2:2-WIPE*2;for(let y=88;y<h;y+=12){const L=S2(w*o);R((y/12|0)%2?0:w-L,y,L,12,'#7d0f1a')}WIPE=0}
 hud(t);G.drawImage(l,0,0,1080,1920)}
// 끝 장: 데이터 출처(로고)와 비공식 팬 채널 표시
let WIPE=0;const LOGO=new Image();function endcard(u){g.clearRect(0,0,w,h);R(0,0,w,h,'#7d0f1a');for(let y=0;y<h;y+=8)for(let x=(y/8%2)*8;x<w;x+=16)R(x,y,8,8,'#76101a');
 txt(SC.end[0],w/2,72,22,'#fff','center',SC.hudD);txt(SC.end[1],w/2,102,22,'#ffe36b','center',SC.hudD);
 const hero=SC.players.find(p=>p.star),j=Math.floor(u*4)%2;R(w/2-8,208,18,6,'rgba(0,0,0,.3)');g.save();g.translate(w/2,208);g.scale(2,2);sprite(0,0,hero,0,0,j?3:0,null,{pose:'cel',hot:1});g.restore();
 txt(SC.logo===0?'데이터 출처':'데이터 제공',w/2,236,11,'#f6d9b0','center',null);txt('비공식 리버풀 팬 채널',w/2,290,11,'#f6d9b0','center',null);G.drawImage(l,0,0,1080,1920);
 if(SC.logo===0){g.clearRect(0,0,w,h);txt(SC.src||'ESPN',w/2,254,22,'#fff','center',SC.hudD);G.drawImage(l,0,0,1080,1920);return}G.fillStyle='#fff';G.fillRect(190,1260,700,150);if(LOGO.width)G.drawImage(LOGO,240,1335-600*LOGO.height/LOGO.width/2,600,600*LOGO.height/LOGO.width)}
const ov_=t=>t>SC.TT;let CAM;
function world(t){const TG=SC.TG,ov=t>SC.TT,Z=ov?(SC.shorts?1.9:2.15):SC.Z?SC.Z(t):5,b=ball(t);let bx=0,by=0,q=0;for(let d=-1;d<=1;d+=.1){const p=ball(cl(t+d,0,TG)),k=1.2-Math.abs(d);bx+=p.x*k;by+=p.y*k;q+=k}bx/=q;by/=q;{const F=SC.fix&&SC.fix(t);if(F){bx=F[0];by=F[1]}const k=celK(t);if(k){const e=at(SC.act(t).kf,t);bx=lerp(bx,e[0],k);by=lerp(by,e[1],k)}}
 const cx=ov?34:cl(by,108/Z-1.1,69.1-108/Z),cy=ov?48:Math.min(bx+(SC.look??3),105.6-118/Z),ox=S2(w/2+cx*Z),oy=S2((ov?(SC.shorts?228:232):228)+cy*Z),X=y=>ox-S2(y*Z),Y=x=>oy-S2(x*Z);CAM={X,Y};
 R(0,0,w,h,'#1f5f2f');for(let i=-14;i<24;i++)R(0,Y((i+1)*5.25),w,Math.ceil(5.25*Z)+3,i%2?'#3a9a46':'#43a84f');
 const top=Y(112);if(top>0){R(0,0,w,top,'#2a2438');for(let y=top-4;y>-4;y-=5)for(let x=0;x<w;x+=5){const r=(x*73+Math.round(top-y)*151)%17,j=t>TG&&(Math.floor(t*7+r)%2)?-1:0;R(x+1,y+j,3,3,SC.crowd[r%5])}R(0,top,w,3,'#f2efe4')}
 const wL='#eaf6e6',B=(a,b,c,d)=>{ln(X(b),Y(a),X(b),Y(c),wL);ln(X(d),Y(a),X(d),Y(c),wL);ln(X(b),Y(a),X(d),Y(a),wL);ln(X(b),Y(c),X(d),Y(c),wL)};B(0,0,105,68);ln(X(0),Y(52.5),X(68),Y(52.5),wL);B(0,13.84,16.5,54.16);B(0,24.84,5.5,43.16);B(105,13.84,88.5,54.16);B(105,24.84,99.5,43.16);
 for(let i=0;i<220;i++){const q=i/220*6.2832;R(X(34+9.15*Math.sin(q)),Y(52.5+9.15*Math.cos(q)),2,2,wL);for(const[o,s]of[[11,1],[94,-1]]){const px=o+9.15*Math.cos(q);if((px-(s>0?16.5:88.5))*s>0)R(X(34+9.15*Math.sin(q)),Y(px),2,2,wL)}}
 const gx=X(37.66),gw=7.32*Z,gy=Y(105),gh=ov?6:15,sh=t>TG&&t<TG+.5?Math.round(Math.sin(t*50)*1.5):0;for(let i=0;i<gw;i+=3)R(gx+i+sh,gy-gh,1,gh,'#b9c9c4');for(let j=0;j<gh;j+=3)R(gx+sh,gy-gh+j,gw,1,'#b9c9c4');R(gx-1,gy-gh,2,gh+1,'#fff');R(gx+gw-1,gy-gh,2,gh+1,'#fff');R(gx-1,gy-gh-1,gw+2,2,'#fff');
 for(const s of SC.segs){if(t<s.t0)break;const keep=s.k=='shot'?SC.TT-s.t1:SC.keep??.3,al=ov?1:cl(1-(t-s.t1-keep+.25)/.25);if(al<=0)continue;const u=cl((t-s.t0)/(s.t1-s.t0)),v=s.k=='pass'?1-(1-u)**1.35:u;g.globalAlpha=al;
  const col=s.k=='shot'?['#5a1010','#ff5a4a']:s.opp?['#2a5a35','#c9d3cd']:['#1d5a2b','#ffe36b'];
  if(s.k=='carry'){const p0=s.path?s.t0:0,L=[];const pos=k=>s.path?at(s.path,lerp(s.t0,s.t1,k)):[lerp(s.a[0],s.b[0],k),lerp(s.a[1],s.b[1],k)];const m=ov?.8:1.1,len=(s.path?SC.runLen:Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])),n=Math.max(1,Math.round(len/m));for(let j=0;j<=n*v;j++){const p=pos(j/n);if(!ov)R(X(p[1])-2,Y(p[0])-2,6,6,col[0]);R(X(p[1]),Y(p[0]),2,2,col[1]);if(!ov&&s.path)R(X(p[1])-1,Y(p[0])-1,4,4,col[1])}}
  else{const hh=ov?0:s.k=='shot'?0:s.hi||0,n=14,ex=k=>{const f=k*v;if(s.k=='shot'&&!ov){const z=(s.lift||0)*4*f*(1-f)+(s.gz||.5)*f;return[X(lerp(s.a[1],s.b[1],f)),Y(lerp(s.a[0],s.b[0],f))-z*6-zoff(s,f)]}return[X(lerp(s.a[1],s.b[1],f)),Y(lerp(s.a[0],s.b[0],f))-hh*4*f*(1-f)*3-(ov?0:zoff(s,f))]};for(const[c,z]of ov?[[col[1],2]]:[[col[0],8],[col[1],4]])for(let j=0;j<n;j++)ln(...ex(j/n),...ex((j+1)/n),c,z)}g.globalAlpha=1}
 if(SC.wipe)for(const W of SC.wipe){const d=(t-W)/.5;if(d>0&&d<1)WIPE=d}
 const act=SC.act(t),ps=SC.players.map(p=>({p,q:at(p.kf,ov?(p.ovT??99):t),o:at(p.kf,t-.08)})).sort((a,b)=>SC.front&&t>SC.front&&a.p.star!=b.p.star?(a.p.star?1:-1):b.q[0]-a.q[0]);const lab=[];
 for(const{p,q,o}of ps){let al=ov?1:cl((t-(p.in??-9))/.3)*cl(((p.out??99)-t)/.35);if(al<=0)continue;g.globalAlpha=al;const x=X(q[1]),y=Y(q[0]),mv=Math.hypot(q[0]-o[0],q[1]-o[1])>.12,on=p===act,K=p.c;
  if(ov){R(x-6,y-6,14,12,'#0b1a12');R(x-4,y-4,10,8,K.r);if(p.n)num(p.n,x+1.5,y-3,K.n||'#fff');g.globalAlpha=1;continue}
  const k=2,f=mv?1+Math.floor(t*9+p.n)%2:0,jump=t>TG&&p.star&&!p.hop?Math.round(Math.abs(Math.sin((t-TG)*7))*8):p.hop?Math.round(12*Math.max(0,1-((t-p.hop)/.32)**2)):0;R(x-6,y-2,14,6,'rgba(10,40,15,.4)');
  if(on)for(const[a,b,c,d]of[[-6,-4,14,2],[-6,6,14,2],[-10,-2,4,2],[8,-2,4,2],[-12,0,2,4],[12,0,2,4],[-10,4,4,2],[8,4,4,2]])R(x+a,y+b,c,d,p.opp?'#e4ebe6':'#ffe36b');
  let lean=0;for(const L of p.lean||[]){const d=(t-L[0])/L[1];if(d>0&&d<1)lean+=L[2]*Math.sin(d*Math.PI)}
  const iv=p.star?inRun(t):0;if(iv>0){for(const[d,al2]of[[.36,.14],[.27,.22],[.18,.32],[.09,.45]]){const e=at(p.kf,t-d);g.globalAlpha=al2*iv;sprite(X(e[1]),Y(e[0]),p,1+Math.floor((t-d)*13)%2,lean,0,SC.ghost||'#ffd9b0')}
   for(let i=0;i<5;i++){const td=Math.floor(t/.1)*.1-i*.1,ag=t-td,e=at(p.kf,td);g.globalAlpha=(1-ag/.55)*iv;const s2=S2(4+ag*8);R(S2(X(e[1])-s2/2+((i*7)%5-2)*2),S2(Y(e[0])-ag*8),s2,S2(s2*.6)||2,'#e9e2bd')}g.globalAlpha=al}
  g.globalAlpha=al*(p.ghost||1);{const dm=SC.dim&&!on&&!p.star?SC.dim(t):0;g.globalAlpha*=1-dm*.36;sprite(x,y,p,mv?1+Math.floor(t*(iv?13:9)+p.n)%2:0,lean,jump,null,{pose:poseOf(p,t),hot:(on||p.hot&&t>p.hot)&&!p.opp,dim:dm>.5})}
  if(p.beat&&t>p.beat&&t<p.beat+.55)txt('!',x+1,y-50,22,'#ffe36b','center');g.globalAlpha=al;
  if((on&&!(p.star&&SC.quiet&&t>SC.quiet[0]&&t<SC.quiet[1]))||p.lab&&t>p.lab[0]&&t<p.lab[1])lab.push([p.ko,cl(x,26,w-26),y-41-jump,on&&!p.opp?'#fff':'#dfe6e1']);g.globalAlpha=1}
 for(const a of lab)txt(a[0],a[1],a[2],11,a[3],'center');
 if(!ov){const car=b.s?.k=='carry'||!b.s,sd=SC.side||8,bx=S2(X(b.y))+(car?sd:0),by=t>=TG?gy-8+Math.min(6,(t-TG)*12):S2(Y(b.x)-(b.off||0)-b.z*(b.s?.k=='shot'?6:3))-(car&&b.s?.path?4+S2(Math.abs(Math.sin(t*8))*4):0);if(b.z>.3&&t<TG)R(bx-2,Y(b.x),6,2,'rgba(10,40,15,.5)');R(bx-4,by-4,10,10,'#0b1a12');R(bx-2,by-4,6,10,'#fff');R(bx-4,by-2,10,6,'#fff');R(bx,by,2,2,'#222');for(const[a,c]of[[-4,-4],[4,-4],[-4,4],[4,4]])R(bx+a,by+c,2,2,'#0b1a12')}
 for(const f of SC.fx||[])if(t>f.t&&t<f.t+.7){const k=(t-f.t)/.7,x=X(f.y),y=Y(f.x)-(f.h||0);for(let i=0;i<8;i++){const a=i*.785,r=8+k*22;R(S2(x+Math.cos(a)*r),S2(y-8+Math.sin(a)*r),4,4,k<.6?'#ffe36b':'#fff')}txt(f.s,cl(x,40,w-40),y+14,22,'#ffe36b','center')}
}
function hud(t){ R(0,0,w,86,SC.hud);R(0,86,w,2,'#ffe36b');R(0,88,w,1,'#0b1a12');txt(SC.title,12,24,11,'#f6d9b0','left',null);
 const H=SC.head(t);if(H.big){txt(H.big,12,41,33,H.col||'#fff','left',SC.hudD);const m=(g.font='700 33px G',g.measureText(H.big).width);if(H.small)txt(H.small,16+m,61,11,'#ffe36b','left',null)}else{txt(H.a,12,H.z?41:48,H.z||11,'#fff','left',SC.hudD);if(H.b)txt(H.b,12,68,11,'#ffe36b','left',null)}
 if(SC.shorts){R(0,88,w,14,'#0b1a12');if(SC.strip)return SC.strip(t);txt(SC.foot[0],12,90,11,'#b8cdbf','left',null);return}R(0,h-46,w,46,'#0b1a12');txt(SC.foot[0],12,h-41,11,'#b8cdbf','left',null);txt(SC.foot[1],12,h-27,11,'#b8cdbf','left',null)}
