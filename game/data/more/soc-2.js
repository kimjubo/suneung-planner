// 사회 문항에 쓰는 그림 틀. 좌표를 계산해서 만들고, 색은 회색 음영과 빨강만 쓴다.
const R=n=>Math.round(n*10)/10,wrap=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const tx=(x,y,t,a='middle')=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a}" class="s">${t}</text>`;
const ln=(a,b,c,d,k='ln')=>`<line x1="${R(a)}" y1="${R(b)}" x2="${R(c)}" y2="${R(d)}" class="${k}"/>`;
const pl=(p,k='ln')=>`<polyline points="${p.map(q=>q.map(R).join(',')).join(' ')}" class="nf ${k}" fill="none"/>`;
const box=(x,y,w,h,f)=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${f}" stroke="#111" stroke-width="1"/>`;
const dot=(x,y,k='dot')=>`<circle cx="${R(x)}" cy="${R(y)}" r="5" class="${k}"/>`;
const F=['#fff','#ccc','#888','#444'];

// 기후 그래프: 왼쪽 기온(-30~40도), 오른쪽 강수량(0~700mm)
function clim(ox,w,name,t,p){const x0=ox+44,x1=ox+w-44,H=y=>250-y*30,s=(x1-x0)/12;let b=tx((x0+x1)/2,18,name);
 for(let i=0;i<=7;i++){b+=ln(x0,H(i),x1,H(i),'thin')+tx(x0-6,H(i)+5,i*10-30,'end')+tx(x1+6,H(i)+5,i*100,'start')}
 p.forEach((v,i)=>{b+=box(x0+i*s+s*.18,250-v*.3,s*.64,v*.3,'#bbb')});
 b+=ln(x0,40,x0,250)+ln(x1,40,x1,250)+pl(t.map((v,i)=>[x0+(i+.5)*s,H((v+30)/10)]),'red');
 [0,3,6,9].forEach(i=>b+=tx(x0+(i+.5)*s,270,i+1+'월'));
 return b+tx(x0,22,'(℃)','end')+tx(x1,22,'(mm)','start')}
export const climate=(t,p)=>wrap(600,290,clim(20,560,'',t,p)+tx(300,288,'꺾은선: 월평균 기온, 막대: 월 강수량'));
export const climate2=(A,B)=>wrap(760,290,clim(0,375,'(가)',...A)+clim(385,375,'(나)',...B)+tx(380,288,'꺾은선: 월평균 기온, 막대: 월 강수량'));

// 인구 피라미드 두 개. 값은 전체 인구에서 차지하는 비율(%), 10세 간격 8칸(0~9세부터)
export function pyramids(A,B,na='(가)',nb='(나)'){const g=['0~9','10~19','20~29','30~39','40~49','50~59','60~69','70 이상'];
 const one=(cx,n,[m,f])=>{let b=tx(cx,18,n)+tx(cx-95,38,'남')+tx(cx+95,38,'여');g.forEach((a,i)=>{const y=225-i*25,k=7;b+=box(cx-34-m[i]*k,y,m[i]*k,23,'#ccc')+box(cx+34,y,f[i]*k,23,'#888')+tx(cx,y+17,a)});
  [0,5,10].forEach(v=>{b+=tx(cx-34-v*7,268,v)+tx(cx+34+v*7,268,v)});return b+ln(cx-34-99,250,cx-34,250)+ln(cx+34,250,cx+34+99,250)};
 return wrap(600,290,one(150,na,A)+one(450,nb,B)+tx(300,287,'(세로: 나이(세), 가로: 전체 인구 대비 비율(%))'))}

// 꺾은선. S=[{n:이름,y:[..],k:'ln'|'red'|'dash'}]
export function lines({xs,S,max,step,unit='',xt=''}){const x0=70,x1=470,Y=v=>240-v/max*200,Xp=i=>x0+20+(x1-x0-40)*i/(xs.length-1);let b=tx(x0-6,26,unit?`(${unit})`:'','middle');
 for(let v=0;v<=max;v+=step)b+=ln(x0,Y(v),x1,Y(v),'thin')+tx(x0-8,Y(v)+5,v,'end');
 b+=ln(x0,40,x0,240)+ln(x0,240,x1,240);xs.forEach((x,i)=>b+=tx(Xp(i),262,x));if(xt)b+=tx(x1+8,262,xt,'start');
 S.forEach(s=>{const P=s.y.map((v,i)=>[Xp(i),Y(v)]);b+=pl(P,s.k||'ln');const e=P.at(-1);b+=tx(x1+6,e[1]+5+(s.dy||0),s.n,'start')});return wrap(600,275,b)}

// 0~100 좌표 평면. L=[[x1,y1,x2,y2,클래스,이름,이름x,이름y]], P=[[x,y,이름,dx,dy,안내선?]]
export function plane({L=[],C=[],P=[],xl='수량',yl='가격',T=[],xt=[],yt=[]}){const X=x=>80+x*4.2,Y=y=>250-y*2.1;let b='';
 P.forEach(p=>{if(p[5])b+=ln(X(p[0]),Y(p[1]),X(p[0]),Y(0),'thin')+ln(X(0),Y(p[1]),X(p[0]),Y(p[1]),'thin')});
 L.forEach(l=>{b+=ln(X(l[0]),Y(l[1]),X(l[2]),Y(l[3]),l[4]||'ln');if(l[5])b+=tx(X(l[6]),Y(l[7])+5,l[5])});
 C.forEach(c=>{b+=pl(c[0].map(p=>[X(p[0]),Y(p[1])]),c[1]);if(c[2])b+=tx(X(c[3]),Y(c[4])+5,c[2])});
 b+=ln(80,30,80,250)+ln(80,250,510,250)+tx(74,20,yl)+tx(518,255,xl,'start')+tx(68,264,'0');
 P.forEach(p=>{b+=dot(X(p[0]),Y(p[1]));if(p[2])b+=tx(X(p[0])+p[3],Y(p[1])+p[4],p[2])});
 T.forEach(t=>b+=tx(X(t[0]),Y(t[1])+5,t[2]));xt.forEach(t=>b+=tx(X(t[0]),270,t[1]));yt.forEach(t=>b+=tx(72,Y(t[0])+5,t[1],'end'));return wrap(600,280,b)}

// 100% 띠그래프. rows=[[이름,[값..]]], names=항목 이름
export function stack(rows,names,unit='%'){const x0=110,k=4.6,h=44;let b='';rows.forEach(([n,v],r)=>{const y=20+r*62;let x=x0;b+=tx(x0-10,y+h/2+5,n,'end');v.forEach((a,i)=>{const w=a*k;b+=box(x,y,w,h,F[i]);if(a>=2)b+=`<text x="${R(x+w/2)}" y="${y+h/2+5}" text-anchor="middle" class="s" style="fill:${i>2?'#fff':'#111'}">${a}</text>`;x+=w})});
 const yb=30+rows.length*62;let x=x0;names.forEach((n,i)=>{b+=box(x,yb-12,16,16,F[i])+tx(x+22,yb+2,n,'start');x+=36+n.length*17});return wrap(600,yb+20,b+tx(588,14,`(${unit})`,'end'))}

// 연표. marks=[[이름,위치0~1]], spans=[[이름,시작번호,끝번호]]는 두 사건 사이 구간
export function time(marks,spans){const X=i=>50+500*i/(marks.length-1);let b=ln(30,80,570,80);marks.forEach((m,i)=>{b+=dot(X(i),80);m.split('|').forEach((t,j)=>b+=tx(X(i),108+j*20,t))});
 spans.forEach(([n,i])=>b+=tx((X(i)+X(i+1))/2,62,n));return wrap(600,160,b)}

// 상자와 화살표. B=[[x,y,w,h,글]], A=[[x1,y1,x2,y2,글,글x,글y]]
export function flow(w,h,B,A){let b='';A.forEach(([a,c,d,e,t,x,y])=>{const g=Math.atan2(e-c,d-a),q=(s)=>[d-11*Math.cos(g+s),e-11*Math.sin(g+s)];b+=ln(a,c,d,e)+`<polygon points="${[[d,e],q(.45),q(-.45)].map(p=>p.map(R).join(',')).join(' ')}" class="dot"/>`;if(t)b+=tx(x,y,t)});
 B.forEach(([x,y,ww,hh,t])=>{b+=box(x,y,ww,hh,'#fff');const L=t.split('|');L.forEach((s,i)=>b+=tx(x+ww/2,y+hh/2+5+(i-(L.length-1)/2)*20,s))});return wrap(w,h,b)}
export {wrap,tx,ln,pl,box,dot};
