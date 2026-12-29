// 기초 수학 단원(b1~b10)이 함께 쓰는 도우미. 문항은 없다.
export {poly} from '../math.js';
export const T=String.raw;
export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
export const lcm=(a,b)=>a/gcd(a,b)*b;
/** +3, -3 */
export const sg=n=>n<0?`${n}`:`+${n}`;
/** 음수면 괄호를 씌운다 */
export const par=n=>n<0?`(${n})`:`${n}`;
/** 문자 앞 계수. 1은 숨긴다 */
export const co=n=>n===1?'':n===-1?'-':`${n}`;
/** 허수 부분 +i, -3i */
export const im=n=>(n<0?'-':'+')+(Math.abs(n)===1?'':Math.abs(n))+'i';
/** 약분한 분수 */
export const fr=(a,b)=>{if(b<0){a=-a;b=-b}const g=gcd(a,b);a/=g;b/=g;return b===1?`${a}`:`${a<0?'-':''}\\frac{${Math.abs(a)}}{${b}}`};
/** 거듭제곱. 지수 1은 숨긴다 */
export const pw=(b,e)=>e===1?`${b}`:`${b}^{${e}}`;
/** 단계별 풀이 */
export const S=(...a)=>a.map((s,i)=>`${i+1}단계. ${s}`).join('\n');
/** 개념 정리 한 칸 */
export const N=(h,...a)=>[h,a.join('\n')];
/** 조건에 맞을 때까지 다시 뽑는다 */
export const re=(f,ok)=>{let x;do x=f();while(!ok(x));return x};
/** 숫자 선택지 다섯 개. 첫 번째가 정답 */
export const opt=(v,ws,f=x=>`$${x}$`)=>{const o=[v];for(const w of ws)if(Number.isFinite(w)&&!o.includes(w)&&o.length<5)o.push(w);for(let k=1;o.length<5;k++)for(const w of [v+k,v-k])if(!o.includes(w)&&o.length<5)o.push(w);return o.map(f)};
/** 글자 선택지. 겹치는 것을 빼고 다섯 개 */
export const optS=(v,ws)=>[...new Set([v,...ws])].slice(0,5);
/** 피타고라스 세 수를 배수까지 늘어놓는다. [짧은 변, 긴 변, 빗변] */
export const TRI=(max=60)=>{const L=[];for(const t of [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]])for(let k=1;t[2]*k<=max;k++)L.push(t.map(v=>v*k));return L};

/** 그림. 수학 좌표를 받아 600×300 안에 맞춘다. */
export function pic(pts,{w=600,h=300,m=44}={}){
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const k=Math.min((w-2*m)/(x1-x0||1),(h-2*m)/(y1-y0||1)),ox=(w-k*(x1-x0))/2,oy=(h-k*(y1-y0))/2,R=v=>+v.toFixed(1);
 const M=([x,y])=>[ox+(x-x0)*k,h-oy-(y-y0)*k],e=[];
 const unit=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d]};
 const SG=[],BX=[],soft=[],box=(x,y,s)=>[x-5*String(s).length,y-8,x+5*String(s).length,y+8];
 const cross=(b,[p,q])=>{for(let i=0;i<=60;i++){const x=p[0]+(q[0]-p[0])*i/60,y=p[1]+(q[1]-p[1])*i/60;if(x>b[0]-2&&x<b[2]+2&&y>b[1]-2&&y<b[3]+2)return 1}return 0};
 const bad=b=>(b[0]<2||b[1]<2||b[2]>w-2||b[3]>h-2?9:0)+SG.filter(s=>cross(b,s)).length+2*BX.filter(o=>b[0]<o[2]&&o[0]<b[2]&&b[1]<o[3]&&o[1]<b[3]).length;
 const raw=(x,y,s)=>{BX.push(box(x,y,s));e.push(`<text x="${R(x)}" y="${R(y+5)}" text-anchor="middle" class="s">${s}</text>`);return g};
 const g={k,M,raw,
  line(a,b,c='ln'){const p=M(a),q=M(b);SG.push([p,q]);e.push(`<line x1="${R(p[0])}" y1="${R(p[1])}" x2="${R(q[0])}" y2="${R(q[1])}" class="${c}"/>`);return g},
  poly(ps,c='ln nf'){e.push(`<polygon points="${ps.map(p=>M(p).map(R).join(',')).join(' ')}" class="${c}"/>`);return g},
  curve(ps,c='ln nf'){e.push(`<polyline points="${ps.map(p=>M(p).map(R).join(',')).join(' ')}" class="${c}"/>`);return g},
  circ(o,r,c='ln nf'){const p=M(o);e.push(`<circle cx="${R(p[0])}" cy="${R(p[1])}" r="${R(r*k)}" class="${c}"/>`);return g},
  dot(...ps){for(const a of ps){const p=M(a);e.push(`<circle cx="${R(p[0])}" cy="${R(p[1])}" r="4" class="dot"/>`)}return g},
  at(p,s,dx=0,dy=0){const q=M(p);return raw(q[0]+dx,q[1]+dy,s)},
  /** 점 이름: from에서 멀어지는 쪽에 쓴다 */
  name(p,s,from,d=18){const q=M(p),u=unit(M(from),q);return raw(q[0]+u[0]*d,q[1]+u[1]*d,s)},
  /** 변의 길이: from의 반대쪽에 쓴다 */
  side(a,b,s,from,t=.5){const p=M(a),q=M(b),f=M(from),u=unit(p,q);let n=[-u[1],u[0]];const c=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];if((c[0]-f[0])*n[0]+(c[1]-f[1])*n[1]<0)n=[-n[0],-n[1]];const d=12+Math.abs(n[0])*String(s).length*4.5+Math.abs(n[1])*2;return raw(c[0]+n[0]*d,c[1]+n[1]*d,s)},
  /** 각 표시와 크기 */
  ang(v,a,b,s,r=24,c='red nf'){const o=M(v),u=unit(o,M(a)),w2=unit(o,M(b)),t0=Math.atan2(u[1],u[0]);let dt=Math.atan2(w2[1],w2[0])-t0;while(dt>Math.PI)dt-=2*Math.PI;while(dt<-Math.PI)dt+=2*Math.PI;const P=[];for(let i=0;i<=12;i++){const t=t0+dt*i/12;P.push(R(o[0]+r*Math.cos(t))+','+R(o[1]+r*Math.sin(t)))}e.push(`<polyline points="${P.join(' ')}" class="${c}"/>`);if(s){const d=Math.max(r+17,(9+3.5*String(s).length)/Math.sin(Math.abs(dt)/2)),t=t0+dt/2;raw(o[0]+d*Math.cos(t),o[1]+d*Math.sin(t),s)}return g},
  right(v,a,b,r=13){const o=M(v),u=unit(o,M(a)),w2=unit(o,M(b));e.push(`<polyline points="${[[u[0]*r,u[1]*r],[(u[0]+w2[0])*r,(u[1]+w2[1])*r],[w2[0]*r,w2[1]*r]].map(d=>R(o[0]+d[0])+','+R(o[1]+d[1])).join(' ')}" class="thin nf"/>`);return g},
  path(d,c){e.push(`<path d="${d}" class="${c}"/>`);return g},
  /** 좌표축 */
  axes(){const [ax,ay]=M([0,0]);e.push(`<line x1="14" y1="${R(ay)}" x2="${w-14}" y2="${R(ay)}" class="thin"/><line x1="${R(ax)}" y1="8" x2="${R(ax)}" y2="${h-8}" class="thin"/>`);soft.push(['x',[w-20,ay+16],[w-20,ay-14]],['y',[ax+14,16],[ax-14,16],[ax+14,h-16]],['O',[ax-12,ay+13],[ax+13,ay+13],[ax-12,ay-13],[ax+13,ay-13]]);return g},
  /** 겹치지 않는 자리를 골라 나중에 쓰는 이름 */
  free(p,s,...d){const q=M(p);soft.push([s,...d.map(v=>[q[0]+v[0],q[1]+v[1]])]);return g},
  out(){for(const [s,...c] of soft){const [x,y]=c.reduce((a,b)=>bad(box(...b,s))<bad(box(...a,s))?b:a);raw(x,y,s)}return `<svg viewBox="0 0 ${w} ${h}">${e.join('')}</svg>`}};
 return g;
}
/** 원 위의 점(도) */
export const on=(t,r=1,o=[0,0])=>[o[0]+r*Math.cos(t*Math.PI/180),o[1]+r*Math.sin(t*Math.PI/180)];
/** 밑변 [0,0]-[w,0]과 두 밑각으로 삼각형의 꼭대기 점을 잡는다 */
export const apex=(B,Cc,w=4)=>{const b=B*Math.PI/180,c=Cc*Math.PI/180,l=w*Math.sin(c)/Math.sin(b+c);return [l*Math.cos(b),l*Math.sin(b)]};
/** 세 변 길이로 꼭대기 점을 잡는다. B=[0,0], C=[a,0] */
export const sss=(a,b,c)=>{const x=(a*a+c*c-b*b)/(2*a);return [x,Math.sqrt(c*c-x*x)]};
export const mid=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
