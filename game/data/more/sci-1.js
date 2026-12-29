// sci.js가 쓰는 그림·문항 도우미. 자료 파일이 아니다.
const n=v=>+(+v).toFixed(1);
export const T=String.raw;
export const L=(x1,y1,x2,y2,c='ln')=>`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" class="${c}"/>`;
export const P=(pts,c='ln')=>`<polyline points="${pts.map(p=>n(p[0])+','+n(p[1])).join(' ')}" class="${c} nf"/>`;
const fill=c=>c[0]==='#'?`fill="${c}" stroke="#111" stroke-width="2"`:`class="${c}"`;
export const PG=(pts,c='#ddd')=>`<polygon points="${pts.map(p=>n(p[0])+','+n(p[1])).join(' ')}" ${fill(c)}/>`;
export const B=(x,y,w,h,c='ln nf')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${fill(c)}/>`;
export const O=(x,y,r,c='hol')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${fill(c)}/>`;
export const X=(x,y,t,a='middle')=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" class="s">${t}</text>`;
/** 화살표 */
export const A=(x1,y1,x2,y2,c='ln')=>{const d=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/d,v=(y2-y1)/d,h=13,w=6,bx=x2-u*h,by=y2-v*h;
 return L(x1,y1,bx,by,c)+`<polygon points="${n(x2)},${n(y2)} ${n(bx-v*w)},${n(by+u*w)} ${n(bx+v*w)},${n(by-u*w)}" fill="${/red/.test(c)?'#c8102e':'#111'}"/>`};
export const G=(w,h,...g)=>`<svg viewBox="0 0 ${w} ${h}" role="img">${g.flat(9).join('')}</svg>`;
/** 좌표축. x,y는 [최소,최대], xt,yt는 눈금값(또는 [값,글자]) */
export function ax({x,y,xt=[],yt=[],xl='',yl='',box=[80,44,560,236],grid=true}){
 const [l,t,r,b]=box,U=v=>l+(v-x[0])/(x[1]-x[0])*(r-l),V=v=>b-(v-y[0])/(y[1]-y[0])*(b-t),p=a=>Array.isArray(a)?a:[a,String(a).replace('-','−')];
 let g='';for(const a of xt.map(p))g+=(grid===true?L(U(a[0]),t,U(a[0]),b,'thin'):L(U(a[0]),b,U(a[0]),b+6))+X(U(a[0]),b+24,a[1]);
 for(const a of yt.map(p))g+=(grid?L(l,V(a[0]),r,V(a[0]),'thin'):L(l-6,V(a[0]),l,V(a[0])))+X(l-10,V(a[0])+6,a[1],'end');
 g+=L(l,t-6,l,b)+L(l,b,r+6,b)+X(8,20,yl,'start')+X(r+6,b+50,xl,'end');
 return {g,U,V,line:(pts,c)=>P(pts.map(q=>[U(q[0]),V(q[1])]),c),dots:(pts,c='dot')=>pts.map(q=>O(U(q[0]),V(q[1]),5,c)).join(''),bar:(v,h,w,c='#ccc')=>B(U(v)-w/2,V(h),w,b-V(h),c)}}
/** 원자 모형: 핵전하와 껍질별 전자 수 */
export const atom=(x,y,z,sh,dr=20,r0=20)=>{let g=O(x,y,r0)+X(x,y+6,z);sh.forEach((e,i)=>{const r=r0+dr*(i+1);g+=`<circle cx="${x}" cy="${y}" r="${r}" class="thin nf"/>`;for(let k=0;k<e;k++){const a=-Math.PI/2+2*Math.PI*k/e;g+=O(x+r*Math.cos(a),y+r*Math.sin(a),4,'dot')}});return g};
export const M=(q,c,why,o={})=>({q,c,why,...o});
const SETS=[['ㄱ','ㄴ','ㄱㄷ','ㄴㄷ','ㄱㄴㄷ'],['ㄱ','ㄷ','ㄱㄴ','ㄴㄷ','ㄱㄴㄷ'],['ㄴ','ㄷ','ㄱㄴ','ㄱㄷ','ㄴㄷ'],['ㄱ','ㄱㄴ','ㄱㄷ','ㄴㄷ','ㄱㄴㄷ']];
/** ㄱㄴㄷ 합답형 */
export const H=(s,b,a,why,o={})=>{const ok=SETS.filter(k=>k.includes(a)),k=ok[(s.length+b[2].length)%ok.length],f=z=>[...z].join(', ');
 return {q:`${s}${s.endsWith("\n")?"":" "}이에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?\n<보기>\nㄱ. ${b[0]}\nㄴ. ${b[1]}\nㄷ. ${b[2]}`,c:[a,...k.filter(z=>z!==a)].map(f),why,...o}};
