// math-a.js 검산: 풀이 공식을 쓰지 않고 p만 보고 답을 다시 구한다(전수 대입, 수치 미분·이분법, 직접 나열).
// 단답은 p => 수. 선택형은 정답의 값(수) 또는 'ㄱ, ㄴ' 같은 문자열을 돌려준다.
// 비교 방법: 단답은 Math.abs(답-x.n)<1e-6. 선택형은 아래 same(x, 답)이 x.c[0]의 LaTeX를 수로 바꿔 비교한다.
/** LaTeX 값(분수, 제곱근, pi, 문자 a=log2, b=log3)을 수로 바꾼다 */
export const val=s=>{let t=String(s).replace(/\$/g,'').replace(/\\left|\\right|\\,/g,'').replace(/−/g,'-');
 t=t.replace(/\\sqrt(\d)/g,'\\sqrt{$1}').replace(/\\frac(\d)(\d)/g,'\\frac{$1}{$2}');
 for(let i=0;i<6;i++)t=t.replace(/\\sqrt\{([^{}]*)\}/g,'(Math.sqrt($1))').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'(($1)/($2))').replace(/\^\{([^{}]*)\}/g,'**($1)');
 t=t.replace(/\\pi/g,'(Math.PI)').replace(/Math\.PI/g,'PI_').replace(/Math\.sqrt/g,'SQ_').replace(/(?<![A-Z_])([ab])(?![A-Za-z_])/g,'($1_)').replace(/([\d)])\s*(?=\(|SQ_|PI_)/g,(m,c)=>c+'*').replace(/SQ_\*/g,'SQ_');
 return Function('PI_','SQ_','a_','b_','return '+t)(Math.PI,Math.sqrt,Math.log10(2),Math.log10(3))};
export const same=(x,v)=>x.c?(typeof v==='string'?v===x.c[0]:Math.abs(val(x.c[0])-v)<1e-6):Math.abs(v-x.n)<1e-6;
const S=(a,b,f)=>{let s=0;for(let k=a;k<=b;k++)s+=f(k);return s};
const G=(a,b)=>b?G(b,a%b):Math.abs(a);
const lg=(b,x)=>Math.log(x)/Math.log(b);
/** 정수 눈금 위에서 조건을 만족하는 개수 */
const cnt=(a,b,f)=>S(a,b,x=>f(x)?1:0);
const near=(a,b,e=1e-9)=>Math.abs(a-b)<e*Math.max(1,Math.abs(a),Math.abs(b));
const isInt=(v,e=1e-7)=>Math.abs(v-Math.round(v))<e;
/** 이분법 */
const root=(f,lo,hi)=>{let s=f(lo);for(let i=0;i<200;i++){const m=(lo+hi)/2;(f(m)>0)===(s>0)?lo=m:hi=m}return (lo+hi)/2};
/** 소수 v=q/p (기약)에서 [q,p] */
const rat=(v,N=20000)=>{for(let p=1;p<N;p++){const q=Math.round(v*p);if(Math.abs(q/p-v)<1e-11)return [q,p]}return [NaN,NaN]};
const pqs=v=>{const [q,p]=rat(v);return p+q};
/** 수치 미분 */
const der=(f,x,h=1e-3)=>(8*(f(x+h)-f(x-h))-(f(x+2*h)-f(x-2*h)))/(12*h);
/** [a,b)에서 부호가 바뀌는 곳을 모두 찾아 근을 구한다 */
const zeros=(f,a,b,N=20000)=>{const R=[],h=(b-a)/N;let u=f(a+h*.37137);for(let i=1;i<N;i++){const x=a+h*(i+.37137),v=f(x);if(u*v<0)R.push(root(f,x-h,x));u=v}return R};
const bo=(...t)=>['ㄱ','ㄴ','ㄷ'].filter((_,i)=>t[i]).join(', ');
const ext=(f,a,b,N=40000)=>{let m=1/0,M=-1/0;for(let i=0;i<=N;i++){const v=f(a+(b-a)*i/N);m=Math.min(m,v);M=Math.max(M,v)}return [m,M]};
const isPow=(a,b)=>{for(let i=1;i<9;i++)for(let j=1;j<9;j++)if(BigInt(a)**BigInt(i)===BigInt(b)**BigInt(j))return [i,j];return null};
const fl=(b,n)=>{let k=0,v=1;while(v*b<=n){v*=b;k++}return k};
const c1={gens:[
p=>Math.pow(p.b**p.i,1/p.m)*Math.pow(p.b,p.j/p.m),
p=>{const a=root(a=>p.z?a+1/a-p.k:Math.sqrt(a)+1/Math.sqrt(a)-p.k,1,1e4);return p.z?a**3+a**-3:a+1/a},
p=>{const a=cand=>cand,L=[];for(let x=-10;x<=10;x++)if(x**p.m===p.A)L.push(x);const M=[];for(let x=-10;x<=10;x++)if(x**p.k===p.B&&Math.sign(x)===p.s)M.push(x);return L[0]*M[0]},
p=>cnt(-40,40,x=>x-p.a>0&&x-p.a!==1&&-x*x+(p.p+p.q)*x-p.p*p.q>0),
p=>lg(p.A,p.B)*lg(p.C,p.D),
p=>Math.log10(p.N), // 선택지의 a, b에 log2, log3을 넣어 비교
p=>{const D=Math.sqrt(p.s*p.s-4*p.t),a=2**((p.s-D)/2),b=2**((p.s+D)/2);return p.s>60?(Math.log(b)/Math.log(a)+Math.log(a)/Math.log(b)):lg(a,b)+lg(b,a)},
p=>{const k=p.t/lg(p.B,p.A);return root(t=>p.B**(t/k)-p.D,0,500)},
p=>{const a=1.7,x=Math.log(p.k)/Math.log(a)/2;return pqs((a**(3*x)+a**(-3*x))/(a**x+a**-x))}],
hard:[
p=>S(2,p.N,n=>{const v=(n-p.a)*(n-p.b),R=new Set();for(const x of [Math.abs(v)**(1/n),-(Math.abs(v)**(1/n))])if(near(x**n,v,1e-6))R.add(x+0);return R.size===2&&v===0?1:R.size}),
p=>S(2,p.c,n=>isInt(p.b*n/p.a)&&isInt(p.c/n)?n:0),
p=>cnt(1,3**8,n=>fl(p.b,n)+fl(p.b,p.c*n)===p.K),
p=>{const X=root(x=>x+1/x-(p.P/p.Q+p.Q/p.P),1.0000001,50),a=root(a=>a**X-a-p.D,1.0001,1e3);return a+a**X},
p=>{let s=0;for(let i=0;i<840;i++){const l=p.m+i/840;if(isInt(l*p.a+l*p.b,1e-9))s+=l}return 2*s},
p=>{const N=17,x=lg(p.p,N),y=lg(p.q,N),z=lg(p.p*p.q,N);return bo(p.s[0]?x>y:x<y,p.s[1]?near(1/x+1/y,1/z):near(x+y,z),p.s[2]?x*y>4*z*z:x*y<4*z*z)},
p=>{let n=0;for(let a=2;a<=p.M;a++)for(let b=a+1;b<=p.M;b++){const v=lg(a,b);if(v>7.01)continue;if(p.z?isInt(v,1e-9)&&a**Math.round(v)===b:isPow(a,b))n++}return n}]};
const c2={gens:[
p=>{const n=root(n=>p.b**-60+p.c+n-p.w,-50,50),m=root(m=>p.b**(p.u-m)+p.c+n-p.v,-20,p.u+20);return m+n},
p=>{const g=y=>root(x=>p.b**(x-p.h)+p.q-y,-50,50);return g(p.A)+g(p.B)},
p=>{const L=[];for(let x=-100;x<=200;x++)if(x+p.s>0&&x-p.q>0&&near(lg(p.b,x+p.s)+lg(p.b,x-p.q),p.k))L.push(x);return L.length===1?L[0]:NaN},
p=>{const z=zeros(x=>p.b**x+p.b**(p.a-x)-p.S,-1,p.a+1);return Math.round(z[0]*z[1]*1e6)/1e6},
p=>S(p.h+1,500,x=>{const d=lg(p.b,x-p.h)-lg(p.b*p.b,x+p.q);return (p.e?d<=1e-9:d<-1e-9)?x:0}),
p=>{const f=x=>4**x-2**(x+p.i+1)+p.c;let m=1/0,M=-1/0;for(let k=0;k<=(p.h-p.l)*64;k++){const v=f(p.l+k/64);m=Math.min(m,v);M=Math.max(M,v)}return m+M},
p=>{const B=[p.B,lg(p.b,p.B)];/* C는 A에서 m, B에서 n: y좌표의 가중평균이 0 */const y=root(y=>(p.n*y+p.m*B[1])/(p.m+p.n),-60,10);return 1/p.b**y},
p=>root(t=>p.A*.5**(t/p.h1)-p.B*.5**(t/p.h2),0,400),
p=>cnt(-60,60,x=>{const d=(x*x-p.a*x)-((p.s-p.a)*x-p.P);return (1/p.b)**0&&(p.e?d<=0:d<0)})],
hard:[
p=>{const f=x=>p.b**x+p.c,x1=root(x=>f(x)+x-p.S,0,p.S),y1=p.S-x1,g=x=>Math.log(x-p.c)/Math.log(p.b),x2=root(x=>g(x)+x-p.S,p.c+1e-6,p.S+5),y2=p.S-x2;return Math.abs(x1*y2-x2*y1)},
p=>cnt(1,60,k=>{const z=[p.a-k,p.a+k].filter(v=>v>0).map(v=>lg(p.b,v));return z.length===2&&z[0]+z[1]>p.s+1e-9}),
p=>{const m=p.c+p.d,f=x=>x<=p.c?p.b**x+p.p:p.b**(m-x)+p.q;return cnt(-30,60,k=>{let n=0;const l=lg(p.b,k-p.p),r=m-lg(p.b,k-p.q);if(k>p.p&&l<=p.c+1e-9)n++;if(k>p.q&&r>p.c+1e-9)n++;return n===2})},
p=>{const e=root(a=>a**(p.J/p.I)-a-p.D,1.0001,1e3),a=e,b=a+p.D,f=x=>lg(p.b,x),h=x=>lg(p.b*p.b,x);return 4*(b-a)*((f(a)-h(a))+(f(b)-h(b)))/2},
p=>cnt(1,60,k=>{for(let i=1;i<=6e3;i++){const t=i/200;if(t*t-2*(k-p.a)*t+p.c<=1e-9)return 0}return 1}),
p=>S(1,p.N,x=>cnt(0,20,y=>p.b**y<=x)),
p=>{const f=x=>Math.abs(p.b**x-p.a),k0=.5;let ok=1;for(let k=1;k<p.a;k++){const s=lg(p.b,p.a-k)+lg(p.b,p.a+k),d=s-2*lg(p.b,p.a);if(p.s?d>=0:d<=0)ok=0}return bo(near(f(lg(p.b,p.a))+1,p.m+1),cnt(1,99,k=>p.a-k>0&&p.a+k>0)===p.z,ok)}]};
const rd=(v,k=1e6)=>Math.round(v*k)/k;
const TR={sin:Math.sin,cos:Math.cos,tan:Math.tan};
/** k사분면에서 조건을 만족하는 각 */
const ang=(k,f)=>root(f,(k-1)*Math.PI/2+1e-7,k*Math.PI/2-1e-7);
/** 식 문자열 속 각을 직접 계산해 넣는다 */
const evt=(s,x)=>{const h=Math.PI/2,fn=s.includes('\\sin')?Math.sin:Math.cos,base=s.includes('2\\pi')?4*h:s.includes('\\frac{\\pi}{2}')?h:2*h;return fn(s.includes('+')?base+x:base-x)};
const c3={gens:[
p=>root(r=>p.S/(Math.PI*r*r)*2*Math.PI*r-p.l,.01,500), // 원의 넓이에 대한 비율로 호를 잰다
p=>TR[p.a](ang(p.k,x=>TR[p.g](x)-p.v)),
p=>{const a=root(x=>Math.sin(x)+(p.z?-1:1)*Math.cos(x)-p.a/p.b,p.z?1e-9:1e-9,p.z?Math.PI/2:Math.PI/4);return pqs(Math.tan(a)+1/Math.tan(a))},
p=>{const x=ang(p.k,x=>(p.g?Math.sin(x):Math.cos(x))-p.v);return evt(p.A,x)+evt(p.B,x)},
p=>{for(let a=1;a<20;a++)for(let b=1;b<13;b++)for(let c=1;c<20;c++){const f=x=>a*Math.sin(b*x*Math.PI)+c;if(near(f(p.u),p.M)&&near(f(p.v),p.m)&&near(ext(f,0,2,400)[1],a+c,1e-2)&&a+c===p.M&&!zeros(x=>der(f,x),p.u+.001,p.v-.001,300).length)return p.z?a+b+c:a*b*c}return NaN},
p=>rd(zeros(x=>TR[p.z](p.b*x)-p.v,-1e-9,2*Math.PI,40000).reduce((a,b)=>a+b,0)/Math.PI),
p=>{const z=zeros(x=>TR[p.f](x/p.m)-p.v,0,2*p.m*Math.PI),mid=TR[p.f]((z[0]+z[1])/2/p.m);return (p.o==='>'?mid>p.v:mid<p.v)&&z.length===2?(z[1]-z[0])/Math.PI:NaN},
p=>{const A=Math.acos(p.v),y=p.b*Math.sin(A);return Math.abs(p.c*y)/2},
p=>{/* A(0,0), B(c,0), C(x,y)에서 벡터의 내적으로 */const x=(p.b*p.b-p.a*p.a+p.c*p.c)/(2*p.c),y=Math.sqrt(p.b*p.b-x*x);return ((0-x)*(p.c-x)+y*y)/(Math.hypot(x,y)*Math.hypot(p.c-x,y))}],
hard:[
p=>{/* 외접원의 반지름을 이분법으로 찾아 좌표로 잰다 */const L=[p.a,p.b,p.c,p.d],M=Math.max(...L),i=L.indexOf(M),as=(x,R)=>2*Math.asin(Math.min(1,x/2/R)),T=R=>L.reduce((s,x)=>s+as(x,R),0);let R,A;
 if(near(T(M/2),2*Math.PI)){R=M/2;A=L.map(x=>as(x,R))}else if(T(M/2)>2*Math.PI){R=root(R=>T(R)-2*Math.PI,M/2,1e4);A=L.map(x=>as(x,R))}else{R=root(R=>L.reduce((s,x,j)=>j===i?s:s+as(x,R),0)-as(M,R),M/2,1e5);A=L.map((x,j)=>j===i?2*Math.PI-as(x,R):as(x,R))}
 const t=A[0]+A[1];return rd((R*Math.cos(t)-R)**2+(R*Math.sin(t))**2,1e4)},
p=>S(1,p.K,k=>{const R=new Set();for(const s of [k,-k]){const v=(s-p.c)/p.a;if(Math.abs(v)>1+1e-12)continue;const t=Math.asin(Math.max(-1,Math.min(1,v)));for(let j=-1;j<=p.b+1;j++)for(const u of [t+2*j*Math.PI,Math.PI-t+2*j*Math.PI]){const x=u/p.b;if(x>-1e-9&&x<2*Math.PI-1e-9)R.add(rd(x+1e-9))}}return R.size}),
p=>{const [m,M]=ext(x=>p.A*Math.sin(x)**2+p.B*Math.cos(x),0,2*Math.PI,2e4);return Math.floor(M+1e-5)-Math.ceil(m-1e-5)+1},
p=>{/* AB를 바꿔 가며 이등분선의 길이를 좌표로 재고 맞춘다 */const w=p.w*Math.PI/180,g=c=>{const b=p.s-c,B=[c,0],C=[b*Math.cos(w),b*Math.sin(w)],D=[(b*B[0]+c*C[0])/(b+c),(b*B[1]+c*C[1])/(b+c)];return [D[0]**2+D[1]**2,(B[0]-C[0])**2+(B[1]-C[1])**2]},c=root(c=>g(c)[0]-p.d2,1e-9,p.s/2);return rd(g(c)[1])},
p=>{const w=p.w*Math.PI/180,ci=(P,Q,R)=>{const a=Math.hypot(Q[0]-R[0],Q[1]-R[1]),b=Math.hypot(P[0]-R[0],P[1]-R[1]),c=Math.hypot(P[0]-Q[0],P[1]-Q[1]),s=Math.abs((Q[0]-P[0])*(R[1]-P[1])-(R[0]-P[0])*(Q[1]-P[1]))/2;return a*b*c/4/s};
 const f=c=>{const b=p.s-c,A=[0,0],B=[c,0],C=[b*Math.cos(w),b*Math.sin(w)],D=[.3*B[0]+.7*C[0],.3*B[1]+.7*C[1]];return [ci(A,B,D)/ci(A,C,D)-p.p/p.q,ci(A,B,C)**2]};return rd(f(root(c=>f(c)[0],1e-6,p.s-1e-6))[1])},
p=>{const k=root(k=>p.L*k/2-p.S,0,500),x=(p.m-p.L)/2;return rd((k/Math.sin(Math.PI*x/p.m))**2)},
p=>{const big=Math.max(...[[p.a,p.b,p.c],[p.b,p.a,p.c],[p.c,p.a,p.b]].map(([x,y,z])=>Math.acos((y*y+z*z-x*x)/(2*y*z)))),s=(p.a+p.b+p.c)/2,A=Math.sqrt(s*(s-p.a)*(s-p.b)*(s-p.c));return bo(p.o?big>Math.PI/2:big<Math.PI/2,near(p.a*p.b*p.c/4/A,p.R),near(A,p.S))}]};
/** 등차수열 앞 N항을 직접 나열 */
const AP=(a,d,N)=>Array.from({length:N},(_,i)=>a+i*d);
const add=L=>L.reduce((a,b)=>a+b,0);
const c4={gens:[
p=>{for(let a=-60;a<=60;a++)for(let d=-20;d<=20;d++){const L=AP(a,d,30);if(L[p.i-1]+L[p.j-1]===p.A&&L[p.k-1]+L[p.l-1]===p.B)return L[p.m-1]}return NaN},
p=>{for(let x=p.p+1;x<2000;x++)if(x*x===(x-p.p)*(x+p.q))return x;return NaN},
p=>{for(let a=-30;a<=30;a++)for(let d=-20;d<=20;d++){const L=AP(a,d,3*p.m);if(add(L.slice(0,p.m))===p.A&&add(L.slice(0,2*p.m))===p.B)return add(L)}return NaN},
p=>{const f=(r,n)=>{let s=0,v=1;for(let i=0;i<n;i++){s+=v;v*=r}return s},r=root(r=>f(r,2*p.m)/f(r,p.m)-p.B/p.A,.01,20),a=p.A/f(r,p.m);return Math.round(a*f(r,3*p.m)*1e6)/1e6},
p=>{for(let n=1;n<60;n++){const d=(p.b-p.a)/(n+1);if(near(add(AP(p.a,d,n+2)),p.S))return p.z?d:n}return NaN},
p=>{for(let R=1;R<=5;R++)for(let c=1;c<=400;c++){const am=c,g=n=>am*R**(n-p.m);if(near(g(p.i)*g(p.j),p.A)&&near(g(p.m)+g(p.m+p.s),p.B))return g(p.m+p.t)}return NaN},
p=>{const T=n=>p.A*n*n+p.B*n+p.C,a=[T(1)];for(let n=2;n<=p.k;n++)a.push(T(n)-add(a));return a[0]+a[p.k-1]},
p=>{let s=0,v=p.a,n=0;while(s<p.S){s+=v;v+=p.d;n++}return s===p.S?n:NaN}],
hard:[
p=>{for(let d=1;d<=60;d++)for(let a=-900;a<=300;a++){const N=Math.max(p.N,p.t,p.q);if(Math.abs(a+(p.p-1)*d)!==Math.abs(a+(p.q-1)*d))continue;const L=AP(a,d,N);if(add(L.slice(0,p.N))===p.S)return L[p.t-1]}return NaN},
p=>{const R=[];for(let a=-20;a<=200;a++){let s=0,b=-1/0,at=[];for(let n=1;n<=60;n++){s+=a-(n-1)*p.D;if(s>b){b=s;at=[n]}else if(s===b)at.push(n)}if(at.length===1&&at[0]===p.m)R.push(a)}return p.z?R.length:add(R)},
p=>{const R=[];for(let r=-5;r<=5;r++)if(r)for(let a=-60;a<=60;a++)if(a){const g=[0,1,2,3,4,5].map(i=>a*r**i);if(add(g.slice(0,3))!==0&&add(g)===p.k*add(g.slice(0,3))&&g[1]+g[3]===p.v)R.push(add(g.slice(0,5).map(Math.abs)))}return R.length===1?R[0]:NaN},
p=>{const A=new Set(AP(p.a,p.p,400)),L=AP(p.b,p.q,400).filter(x=>A.has(x)).sort((x,y)=>x-y);return L[p.k-1]},
p=>{/* 신발끈 공식 */let s=0;for(let n=1;n<=p.N;n++){const V=[[n,p.a*n+p.b],[n,p.c*n],[n+1,p.c*(n+1)],[n+1,p.a*(n+1)+p.b]];let t=0;V.forEach(([x,y],i)=>{const [u,v]=V[(i+1)%4];t+=x*v-u*y});s+=Math.abs(t)/2}return s},
p=>{const R=new Set();for(let a=-60;a<=60;a++)for(let b=-60;b<=60;b++){const c=2*b-a;if(a===b)continue;const G=p.z?[b,c,a]:[c,a,b];if(G[1]**2!==G[0]*G[2]||G.includes(0))continue;if((p.g?a+b+c:a*b*c)===p.v)R.add(p.w?a*a+b*b+c*c:Math.abs(a)+Math.abs(b)+Math.abs(c))}return R.size===1?[...R][0]:NaN},
p=>{for(let d=-60;d<0;d++){const L=AP(p.a,d,60);let s=0;const S=L.map(x=>s+=x);if(S[p.p-1]===S[p.q-1])return Math.max(...S)+S.findLastIndex(x=>x>0)+1}return NaN}]};
/** 규칙 f(앞 항, n)으로 N항까지 만든다 */
const REC=(a,f,N)=>{const L=[a];for(let n=1;n<N;n++)L.push(f(L[n-1],n));return L};
const c5={gens:[
p=>{/* 조건에 맞는 실수 수열 하나를 실제로 만들어 더한다 */const m=p.B/p.n,e=Math.sqrt((p.A-p.n*m*m)/2),L=Array(p.n).fill(m);L[0]+=e;L[1]-=e;return Math.round(add(L.map(x=>(p.p*x+p.q)**2))*1e6)/1e6},
p=>S(1,p.n,k=>(k+p.a)*(k+p.b)),
p=>pqs(S(1,p.n,k=>1/((p.d*k+p.e)*(p.d*k+p.d+p.e)))),
p=>S(1,p.n,k=>p.c/(Math.sqrt(k+p.a)+Math.sqrt(k+p.a+1))),
p=>{const T=n=>n*n+p.c*n;return S(1,p.m,k=>{const i=2*k-p.z;return T(i)-(i>1?T(i-1):0)})},
p=>{const L=[p.a,p.b];while(L.length<p.N)L.push(L.at(-1)-L.at(-2));return L[p.N-1]},
p=>REC(p.a,(x,n)=>x+p.p*n+p.q,p.N)[p.N-1],
p=>Math.round(REC(p.a,(x,n)=>x*(n+p.c)/n,p.N)[p.N-1]*1e6)/1e6,
p=>{/* (가)=좌변의 증가량, (나)=우변을 a(m+1)로 나눈 값 */const s=n=>S(1,n,k=>2*p.a*k+p.a*(p.c-1));return (s(p.u+1)-s(p.u))+s(p.v+1)/p.a/(p.v+1)}],
hard:[
p=>S(1,p.v+p.k*p.p+2*p.T,a=>REC(a,x=>x<=p.T?2*x:x-p.p,p.k)[p.k-1]===p.v?a:0),
p=>REC(p.a,x=>x>=0?x-p.p:x+p.q,p.N).filter(x=>x<0).length,
p=>{for(let a=-300;a<=300;a++){const L=REC(a,(x,n)=>p.p*n+p.q-x,40);if(add(L.slice(0,2*p.m+1))===p.S)return L[p.t-1]}return NaN},
p=>{const s=n=>n<1?0:p.c*n*n+p.c*n;return pqs(S(1,p.m,k=>1/((s(k)-s(k-1))*(k+p.s))))},
p=>S(1,p.N,n=>{let m=0;while((m+1)**2<=n)m++;return p.z?(Math.sqrt(n)-m<m+1-Math.sqrt(n)?m:m+1):m}),
p=>S(1,p.N,n=>{const A=[n,p.c*n*n],B=[n,-p.b*n],D=[n+1,p.c*(n+1)**2];return Math.abs((B[0]-A[0])*(D[1]-A[1])-(D[0]-A[0])*(B[1]-A[1]))}),
p=>{const L=REC(p.a,(x,n)=>(n%2?-1:1)*x+p.c,200);return bo(L[2]===p.A3,L.slice(0,190).every((x,i)=>L[i+p.d]===x),add(L.slice(0,4*p.m))===p.S)}]};
/** 한쪽 극한: 가까운 점의 값을 이어 추정(리처드슨) */
const lim1=(f,a,s,h=1e-4)=>2*f(a+s*h)-f(a+2*s*h);
const lim2=(f,a,h=1e-4)=>(f(a+h)+f(a-h))/2;
const LINF=f=>{const u=f(1e5),v=f(2e5);return 2*v-u};
const rr=(v,k=1e3)=>Math.round(v*k)/k;
/** 꺾은 그래프: x=a, x=b에서 끊어진 함수 */
const pw=(a,b,[y0,l1,r1,l2,r2,y3,v1,v2],lo,hi)=>x=>x<a?y0+(l1-y0)*(x-lo)/(a-lo):x===a?v1:x<b?r1+(l2-r1)*(x-a)/(b-a):x===b?v2:r2+(y3-r2)*(x-b)/(hi-b);
const c6={gens:[
p=>rr(lim2(x=>(p.z?x*x-p.a*p.a:p.k*(x-p.a))/(Math.sqrt(x+p.b)-p.c),p.a)),
p=>{/* 조건에 맞는 함수 하나로 */const f=x=>p.k*(x-p.a)+3*(x-p.a)**2;return rr(lim2(x=>(x+p.b)*f(x)/(x*x-p.a*p.a),p.a))},
p=>{const f=pw(p.a,p.b,p.Y,-4,4);return rr(lim1(f,p.a,p.o[0]?1:-1)+(p.o[1]===2?f(p.b):lim1(f,p.b,p.o[1]?1:-1)))}, // 선택지의 정수와 비교
p=>{/* 두 경계의 조건은 a, b에 대한 일차식: 정수 전수 대입 */for(let a=-30;a<=30;a++)for(let b=-60;b<=60;b++)if(p.c**2+a*p.c+b===p.m*p.c+p.l&&p.c**2-a*p.c+b===-p.m*p.c+p.l)return a-b;return NaN},
p=>rr(LINF(x=>Math.sqrt(p.k**2*x*x+p.a*x+p.b)-(p.z?Math.sqrt(p.k**2*x*x+p.c*x+p.d):p.k*x)),1e2),
p=>{if(p.z){const e=q=>x=>q[0]*x*x+q[1]*x+q[2],a=rr(lim2(e(p.L),p.a)),b=rr(lim2(e(p.H),p.a));return a===b?a:NaN}const g=s=>rr(LINF(x=>p.k*(p.a*x*x+s*x)/(p.m*x*x+p.d)),1e2);return g(-p.b)===g(p.c)?g(p.c):NaN},
p=>Math.floor(root(x=>x**3+p.p*x-p.q,0,50)),
p=>{const f=x=>x<p.c?x+p.a:p.m*x+p.b;for(let k=-60;k<=60;k++){const g=x=>f(x)*(f(x)-k);if(near(lim1(g,p.c,-1),g(p.c),1e-5)&&near(lim1(g,p.c,1),g(p.c),1e-5))return k}return NaN},
p=>{const f=x=>p.k*Math.abs(x*x-(p.a+p.b)*x+p.a*p.b)/(x-p.a);return rr(lim1(f,p.a,1)-lim1(f,p.a,-1))}],
hard:[
p=>{/* x^3+Ax^2+ux+v에서 u, v를 전수 대입 */for(let u=-120;u<=120;u++){const v=-(p.a**3+p.A*p.a**2+u*p.a),f=x=>x**3+p.A*x*x+u*x+v;if(near(rr(lim2(x=>f(x)/(x-p.a),p.a)),p.B,1e-6))return f(p.t)}return NaN},
p=>{const g=t=>{const R=new Set();for(const s of [t-p.k,-(t-p.k)]){if(t<p.k-1e-12)continue;const D=p.a*p.a+s;if(D<-1e-12)continue;const q=Math.sqrt(Math.max(0,D));R.add(rr(p.a+q,1e6));R.add(rr(p.a-q,1e6))}return R.size},Z=[];for(let i=-20;i<=200;i++){const t=i/2;if(new Set([g(t-.01),g(t),g(t+.01)]).size>1)Z.push(t)}return Z.length===2?(p.s-Z[0])*(p.s-Z[1]):NaN},
p=>rr(LINF(t=>Math.hypot(t,Math.sqrt(p.c*t))+Math.hypot(t-p.a,Math.sqrt(p.c*t))-2*t),1e2),
p=>{let s=0;for(let a=-40;a<=40;a++)if(Math.abs(a*a+p.b*a+p.c)===Math.abs(p.m*a+p.l))s+=a;return s},
p=>{const f=pw(-1,1,[0,p.l1,p.r1,p.l2,p.r2,0,p.v1,p.v2],-3,3),co2=g=>near(lim1(g,1,1),g(1),1e-6)&&near(lim1(g,1,-1),g(1),1e-6);return bo(near(lim1(f,p.at,p.sd?1:-1),p.u,1e-6),co2(x=>f(x)+p.pm*f(-x)),co2(x=>f(x)*f(-x)))},
p=>{const L=[];for(let k=-80;k<=80;k++){const g=[k+p.a,k+p.b,k+p.c].map((v,i)=>v-(p.m*(p.x+i)+p.l));if(g[0]*g[1]<0&&g[1]*g[2]<0)L.push(k)}return p.z?S(0,L.length-1,i=>L[i]):L.length},
p=>{/* 실근의 개수가 바뀌는 곳을 훑어 찾는다 */const f=t=>{if(Math.abs(t)<1e-12)return 1;const D=p.a*p.a-t*(t+p.c);return D>1e-9?2:D<-1e-9?0:1},Z=zeros(t=>p.a*p.a-t*(t+p.c),-60,60,5000);let s=0,n=0;for(const t of [...Z,0]){if(f(t-1e-3)!==f(t)||f(t+1e-3)!==f(t)){n++;s+=t*t}}return rr(n+s)}]};
const PV=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
/** x=a에서 왼쪽, 오른쪽 기울기 */
const sideD=(f,a,s,h=1e-5)=>s*(2*(f(a+s*h)-f(a))/h-(f(a+2*s*h)-f(a))/(2*h));
const smooth=(f,a)=>Math.abs(sideD(f,a,1)-sideD(f,a,-1))<1e-3;
const c7={gens:[
p=>{for(let k=-60;k<=60;k++){const f=x=>x**3+k*x;if(near((f(p.b)-f(p.a))/(p.b-p.a),p.K))return rr(der(f,p.d))}return NaN},
p=>{/* 조건에 맞는 다항함수 하나를 만들어 g를 수치 미분 */const f=x=>p.B+p.C*(x-p.a)+2*(x-p.a)**2-(x-p.a)**3;return rr(der(x=>(x*x+p.k)*f(x),p.a))},
p=>{const f=x=>PV(p.cs,x),g=h=>(f(p.a+p.m*h)-f(p.a-p.k*h))/h;return rr((g(1e-4)+g(-1e-4))/2)},
p=>{const f=x=>PV(p.cs,x);return rr(lim2(x=>(x*f(p.a)-p.a*f(x))/(x-p.a),p.a,1e-3))},
p=>{for(let a=-30;a<=30;a++){const b=p.d-p.c**3-a*p.c**2;if(near(rr(der(x=>x**3+a*x*x+b,p.c)),p.m))return a+b}return NaN},
p=>{const f=x=>x*x+p.p*x+p.q,m=rr(der(f,p.a),1e6);/* 방향벡터 (1,m)과 수직인 방향 (-m,1)로 x=0까지 이동 */const t=p.a/m;return rr(f(p.a)+t)},
p=>{const s=(p.F-p.k)/p.a,f=x=>p.F+s*(x-p.a)+.35*(x-p.a)**2;return rr(der(x=>x*x*f(x),p.a))},
p=>{const k=root(k=>der(x=>p.A*x**3-k*x*x+3*p.b*x+p.d,1)-k,-100,100);return rr(der(x=>p.A*x**3-k*x*x+3*p.b*x+p.d,p.t))},
p=>{const f=x=>(x-p.a)*(x*x+p.p*x+p.q);return rr(lim2(x=>f(x)/(x-p.a),p.a)+der(f,p.a))}],
hard:[
p=>{const f=x=>PV(p.cs,x),m=rr(der(f,p.a),1e6),l=x=>f(p.a)+m*(x-p.a),B=[];for(let x=-60;x<=60;x++)if(x!==p.a&&f(x)===l(x))B.push(x);return B.length===1?rr(der(f,B[0])):NaN},
p=>{/* 근의 후보를 모두 넣어 두 조건을 수치로 검사 */const R=new Set();for(const [i,j,k] of [[p.a,p.a,p.a],[p.a,p.a,p.b],[p.a,p.b,p.b],[p.b,p.b,p.b],[p.a,p.b,p.b+1],[p.a,p.b,p.a-1]]){const f=x=>(x-i)*(x-j)*(x-k);if(!smooth(x=>Math.abs(x-p.a)*f(x),p.a))continue;const bad=[...new Set([i,j,k])].filter(z=>!smooth(x=>Math.abs(f(x)),z));if(bad.length===1&&bad[0]===p.b)R.add(f(p.t))}return R.size===1?[...R][0]:NaN},
p=>{const g=x=>x*x+p.c*x+p.d,mg=rr(der(g,p.t),1e6);for(let a=-80;a<=80;a++){const b=g(p.t)-p.t**3-a*p.t,f=x=>x**3+a*x+b,mf=rr(der(f,p.t),1e6);if(p.z?near(mf*mg,-1):near(mf,mg))return f(p.s)}return NaN},
p=>{for(let a=-9;a<=9;a++)for(let b=0;b<=30;b++){const f=x=>a*x*x+b*x+p.d;if(der(f,0)>1e-6&&[-2,-1,0,1,3].every(x=>near(rr(der(f,x),1e6)**2,p.k*f(x)+p.c)))return f(p.s)}return NaN},
p=>{const f=x=>PV(p.cs,x),T=zeros(x=>der(f,x)-p.m,-20,20,4000);return T.length===2?rr(Math.abs((f(T[0])-p.m*T[0])-(f(T[1])-p.m*T[1]))):NaN},
p=>{const f=x=>p.k*x*x+p.c,T=[];for(let t=-40;t<=40;t++)if(near(rr(der(f,t),1e6)*(p.a-t)+f(t),p.b,1e-7))T.push(t);const [u,v]=T;return T.length===2?Math.abs((u-p.a)*(f(v)-p.b)-(v-p.a)*(f(u)-p.b))/2:NaN},
p=>{const f=x=>Math.abs(x-p.a),g=x=>(x-p.u)*(x-p.v),q=x=>f(x)*g(x),e=h=>(q(p.a+h)-q(p.a-h))/h;return bo(p.k?near(lim1(q,p.a,1),q(p.a),1e-5)&&near(lim1(q,p.a,-1),q(p.a),1e-5):smooth(f,p.a),smooth(q,p.a),Math.abs(e(1e-6)-p.L)<1e-3&&Math.abs(e(-1e-6)-p.L)<1e-3)}]};
export default {m1:c1,m2:c2,m3:c3,m4:c4,m5:c5,m6:c6,m7:c7};
