// 개념 그림을 그리는 도구. 폭은 언제나 360이고, 색은 먹·회색·빨강만 쓴다. 결과는 SVG 문자열이다.
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),r=n=>Math.round(n*10)/10;
/** 그림 한 장. h는 높이(120~300) */
export const svg=(h,...p)=>`<svg viewBox="0 0 360 ${h}">${p.flat(9).join('')}</svg>`;
/** 글자. y는 글자 가운데 높이, \n으로 줄바꿈. c: '' 16px, 's' 14px, 'b' 22px 굵게, 'r' 빨강, 'inv' 흰색, 'g' 회색. a: middle|start|end */
export const t=(x,y,s,c='',a='middle')=>{const L=String(s).split('\n'),h=/\bs\b/.test(c)?19:/\bb\b/.test(c)?28:22;return L.map((l,i)=>`<text x="${r(x)}" y="${r(y+(i-(L.length-1)/2)*h)}" dy=".35em" text-anchor="${a}" class="${c}">${e(l)}</text>`).join('')};
/** 네모. 글자는 가운데. c: '' 흰색, 'soft' 회색, 'pink' 분홍, 'ink' 검정, 'redl' 빨간 테두리, 'none' 테두리 없음. tc는 글자 종류 */
export const box=(x,y,w,h,s='',c='',tc='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="bx ${c}"/>${s===''?'':t(x+w/2,y+h/2,s,(/\bink\b/.test(c)?'inv ':'')+tc)}`;
export const circ=(x,y,R,s='',c='',tc='')=>`<circle cx="${r(x)}" cy="${r(y)}" r="${R}" class="bx ${c}"/>${s===''?'':t(x,y,s,(/\bink\b/.test(c)?'inv ':'')+tc)}`;
export const oval=(x,y,a,b,s='',c='',tc='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="bx ${c}"/>${s===''?'':t(x,y,s,(/\bink\b/.test(c)?'inv ':'')+tc)}`;
/** 선. c: ln 굵은 검정, thin 가는 회색, dash 점선, red 빨강 */
export const ln=(x1,y1,x2,y2,c='ln')=>`<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" class="${c}"/>`;
export const path=(d,c='ln')=>`<path d="${d}" class="${c}${/soft|pink|area|dot/.test(c)?'':' nf'}"/>`;
/** 점 목록 [[x,y],...]으로 만든 다각형 */
export const poly=(P,c='ln')=>`<polygon points="${P.map(p=>p.map(r).join()).join(' ')}" class="${c}${/soft|pink|area|dot|ink/.test(c)?'':' nf'}"/>`;
/** 화살표. c: '' 검정, 'red' 빨강, 'dash' 점선, 'thin' 가는 회색 */
export const arr=(x1,y1,x2,y2,c='')=>{const a=Math.atan2(y2-y1,x2-x1),k=10,q=(s)=>[x2-k*Math.cos(a+s),y2-k*Math.sin(a+s)],m=[x2-7*Math.cos(a),y2-7*Math.sin(a)];return ln(x1,y1,...m,c||'ln')+`<polygon points="${[[x2,y2],q(.5),q(-.5)].map(p=>p.map(r).join()).join(' ')}" class="${c==='red'?'area':c==='thin'?'gr':'dot'}"/>`};
/** 굽은 화살표. b는 굽는 정도(위로 +) */
export const bend=(x1,y1,x2,y2,b=30,c='')=>{const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1)||1,cx=mx+(y2-y1)/L*b*2,cy=my-(x2-x1)/L*b*2,a=Math.atan2(y2-cy,x2-cx),q=s=>[x2-10*Math.cos(a+s),y2-10*Math.sin(a+s)];return `<path d="M${r(x1)} ${r(y1)}Q${r(cx)} ${r(cy)} ${r(x2-7*Math.cos(a))} ${r(y2-7*Math.sin(a))}" class="${c||'ln'} nf"/><polygon points="${[[x2,y2],q(.5),q(-.5)].map(p=>p.map(r).join()).join(' ')}" class="${c==='red'?'area':'dot'}"/>`};
export const dot=(x,y,c='dot',R=5)=>`<circle cx="${r(x)}" cy="${r(y)}" r="${R}" class="${c}"/>`;
/** 사람. 머리 가운데가 (x,y), 키 약 62. 이름은 발아래 */
export const man=(x,y,s='',c='')=>`<circle cx="${x}" cy="${y}" r="12" class="bx ${c}"/><path d="M${x-20} ${y+44}V${y+34}Q${x-20} ${y+17} ${x} ${y+17}T${x+20} ${y+34}V${y+44}Z" class="bx ${c}"/>${s?t(x,y+57,s,'s'):''}`;
/** 말풍선. 꼬리는 아래쪽 tx 자리에서 나온다 */
export const bub=(x,y,w,h,s,tx=x+w/2,c='',tc='')=>`<path d="M${x} ${y}H${x+w}V${y+h}H${tx+8}L${tx} ${y+h+12}L${tx-8} ${y+h}H${x}Z" class="bx ${c}"/>${t(x+w/2,y+h/2,s,(/\bink\b/.test(c)?'inv ':'')+tc)}`;
/** 번호 동그라미 */
export const num=(x,y,n)=>circ(x,y,12,n,'ink','s');
/** 좌표축. (x,y)는 원점 자리, w·h는 오른쪽·위쪽 길이, l·d는 왼쪽·아래쪽 길이 */
export const axes=(x,y,w,h,xl='',yl='',l=0,d=0)=>arr(x-l,y,x+w,y)+arr(x,y+d,x,y-h)+(xl?t(x+w-2,y+16,xl,'s','end'):'')+(yl?t(x+8,y-h+4,yl,'s','start'):'');
/** 함수 그래프. X, Y는 값을 자리로 바꾸는 함수 */
export const curve=(f,a,b,X,Y,c='red',n=60)=>{let d='';for(let i=0;i<=n;i++){const v=a+(b-a)*i/n;d+=(i?'L':'M')+r(X(v))+' '+r(Y(f(v)))}return path(d,c)};
/** 표. x,y 왼쪽 위, W는 칸 너비 목록, h는 줄 높이, R은 줄 목록. 첫 줄은 회색 */
export const grid=(x,y,W,h,R,tc='s')=>R.map((q,i)=>q.map((s,j)=>box(x+W.slice(0,j).reduce((a,b)=>a+b,0),y+i*h,W[j],h,s,i?'cell':'cell soft',tc)));
