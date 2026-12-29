// 검산기. 생성기가 넘긴 p만 보고 답을 다시 구한다. 풀이 공식 대신 전수 대입, 세기, 수치 계산, 좌표 계산을 쓴다.
// 비교하는 법
//  - 단답: 돌려준 수 === 문항의 n
//  - 선택형: String(돌려준 값) === 정답 선지 c[0]에서 $를 뺀 글자
//    (정수 선지는 수를, 분수·식·부등식 선지는 TeX 글자를 돌려준다)
const P=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
const near=(a,b,e=1e-7)=>Math.abs(a-b)<e;
const range=(l,h)=>Array.from({length:h-l+1},(_,i)=>l+i);
const count=(l,h,f)=>range(l,h).filter(f).length;
/** 조건에 맞는 정수를 찾는다. 하나가 아니면 NaN이라 비교에서 걸린다 */
const one=(l,h,f)=>{const L=range(l,h).filter(f);return L.length===1?L[0]:NaN};
const first=(l,h,f)=>{for(let i=l;i<=h;i++)if(f(i))return i;return NaN};
/** 정수여야 하는 수치 계산 값 */
const int=v=>near(v,Math.round(v),1e-5)?Math.round(v):NaN;
/** 값을 분모가 가장 작은 분수로 */
const frac=(v,m=2000)=>{for(let q=1;q<=m;q++)if(near(v*q,Math.round(v*q),1e-8))return [Math.round(v*q),q];return [NaN,1]};
const sumf=v=>{const [a,b]=frac(v);return a+b};
/** 심프슨 적분 */
const integ=(f,a,b,n=2000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
/** 실근을 부호 변화와 이분법으로 찾는다 */
const roots=(f,l=-60.137,h=60.229,n=9001)=>{const R=[],d=(h-l)/n;for(let i=0;i<n;i++){let a=l+i*d,b=a+d,u=f(a),v=f(b);if(u*v<0){for(let k=0;k<70;k++){const m=(a+b)/2;if(f(m)*u>0)a=m;else b=m}R.push((a+b)/2)}}return R};
const rad=Math.PI/180,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/** 꼭짓점 v에서 a, b를 본 각(도) */
const angle=(v,a,b)=>{const x=[a[0]-v[0],a[1]-v[1]],y=[b[0]-v[0],b[1]-v[1]];return Math.acos((x[0]*y[0]+x[1]*y[1])/Math.hypot(...x)/Math.hypot(...y))/rad};
const area=(...p)=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0))/2;
/** 두 직선 ab, cd의 교점 */
const meet=(a,b,c,d)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[d[0]-c[0],d[1]-c[1]],t=((c[0]-a[0])*v[1]-(c[1]-a[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [a[0]+u[0]*t,a[1]+u[1]*t]};
const cir=(t,o=[0,0],r=1)=>[o[0]+r*Math.cos(t*rad),o[1]+r*Math.sin(t*rad)];
/** 세 변의 길이로 좌표를 잡는다. B(0,0), C(a,0) */
const place=(a,b,c)=>{const x=(a*a+c*c-b*b)/(2*a);return [[x,Math.sqrt(c*c-x*x)],[0,0],[a,0]]};
const facs=(n,q)=>{let k=0;while(n%q===0){n/=q;k++}return k};
/** 막대 그림을 실제로 만들어 세기: 도형마다 새 변의 수 */
const sticks=(k,m)=>{const E=new Set;for(let i=0;i<m;i++){E.add('J'+i);E.add('J'+(i+1));for(let j=0;j<k-2;j++)E.add(i+':'+j)}return E.size};
/** 계수를 대입만으로 알아낸다. 이차 이하 다항식 */
const coef=f=>{const c=f(0),a=(f(1)+f(-1))/2-c,b=(f(1)-f(-1))/2;return [a,b,c]};
const tex=(cs,x='x')=>cs.map((c,i)=>{const e=cs.length-1-i;if(!c)return '';const m=Math.abs(c);return (c<0?'-':'+')+(m===1&&e?'':m)+(e===0?'':e===1?x:x+'^{'+e+'}')}).join('').replace(/^\+/,'');
/** 원점을 중심으로 하는 삼차원 회전체 부피/π: 반지름의 제곱을 적분 */
const solid=(f,h)=>integ(y=>f(y)**2,0,h);

export default {
b1:[
 p=>facs(p.n,2)+facs(p.n,3)+facs(p.n,p.z),
 p=>count(1,p.v,d=>p.v%d===0),
 p=>{const {a,b,c,z}=p;return [()=>a- -b*c,()=>-a+b*-c,()=>(-a)*(-a)-b*c,()=>0-a*a- -b*c][z]()},
 p=>{const [u,v]=frac(-p.a/p.b+p.c/p.d);return v===1?u:`${u<0?'-':''}\\frac{${Math.abs(u)}}{${v}}`},
 p=>{let s=Math.min(p.w,p.h);while(p.w%s||p.h%s)s--;return p.w/s*(p.h/s)},
 p=>first(1,1e5,t=>t%p.a===0&&t%p.b===0),
 p=>int(Math.sqrt(p.a*p.a)+Math.sqrt((-p.b)**2)-(-Math.sqrt(p.c))**2),
 p=>int((Math.sqrt(p.A)+Math.sqrt(p.B)-Math.sqrt(p.C))/Math.sqrt(p.m)),
 p=>count(-50,50,k=>k>0&&k*k>p.a&&k*k<p.b),
 p=>{let x=0;for(let i=0;i<8;i++)x+=(p.a*10+p.b)/100**(i+1);return sumf(x)},
 p=>{const v=p.c/(Math.sqrt(p.a)-p.b);for(let k=1;k<=60;k++)for(let q=0;q<=60;q++)if(near(k*Math.sqrt(p.a)+q,v,1e-9))return k+q;return NaN},
 p=>{const f=a=>Math.sqrt((a-p.h)**2)+Math.sqrt((a+p.m)**2),u=f(-p.m+.01),v=f(p.n-.01);return near(u,v)?int(u):NaN}],
b2:[
 p=>P([p.a,p.b,p.c],-p.k),
 p=>sticks(p.k,p.m),
 p=>int(Math.log2((2**p.b)**p.c*2**p.a/(2**p.d)**p.a)),
 p=>p.a*(p.b+p.c)-p.d*(1-p.e),
 p=>int(Math.log(p.z**p.a*(p.z**2)**p.b/(p.z**3)**p.c)/Math.log(p.z)),
 p=>coef(x=>(p.a*x+p.b)*(p.c*x+p.d))[1],
 p=>{const f=(x,y)=>(p.a*x**p.m*y**p.n)**2*p.e*x**p.s*y**p.t/(p.d*x*y),A=f(1,1);return int(A+Math.log2(f(2,1)/A)+Math.log2(f(1,2)/A))},
 p=>{const f=(x,y)=>(p.A*x*x*y+p.B*x*y*y)/(p.c*x*y);return int(f(1,1))},
 p=>{const A=p.a+p.b,W=p.c+p.d;return W-A-A},
 p=>sumf((p.c*p.a+p.d*p.b)/(p.e*p.a-p.f*p.b)),
 p=>{const a=.7,b=1/(p.k-1/a);return int((p.t*a+p.m*a*b+p.t*b)/(a*b))}],
b3:[
 p=>{const [,B,C]=coef(x=>(p.a*x-p.b)**2);return -B+C},
 p=>tex(coef(x=>(x+p.a)*(x+p.b))),
 p=>{let s=0;if(p.z){for(let i=p.b;i<p.a;i++)s+=2*i+1}else for(let i=0;i<p.b;i++)s+=p.a;return s},
 p=>{for(let a=-99;a<=99;a++){const b=p.s-a;if(a>b&&a*b===p.t)return a-b}return NaN},
 p=>p.z?first(1,900,k=>Number.isInteger(Math.sqrt(k))&&(near((Math.sqrt(k)*2),p.s))):one(1,900,k=>k*k===4*p.A*p.B),
 p=>{const S=new Set;for(let a=1;a<=p.A;a++)if(p.A%a===0)for(let b=-60;b<=60;b++)if(b&&p.C%b===0){const c=p.A/a,d=p.C/b;if(a*d+b*c===p.B)S.add(a+b+c+d)}return S.size===1?[...S][0]:NaN},
 p=>{const a=(p.s+Math.sqrt(p.s*p.s-4*p.t))/2,b=p.s-a;return int(p.z?(a-b)**2:a*a+b*b)},
 p=>{const e=p.z===1?-1:1,x=(p.k+Math.sqrt(p.k*p.k-4*e))/2;if(!near(x+e/x,p.k))return NaN;return Math.round(p.z===2?x**3+x**-3:x*x+1/(x*x))},
 p=>{let [q,b,c,d]=[1,p.a,p.b,p.c];b+=q*p.k;c+=b*p.k;return d+c*p.k},
 p=>first(-9999,9999,k=>P([1,p.a,p.b,k],p.m)===0),
 p=>{const a=(p.s+Math.sqrt(p.s*p.s-4*p.t))/2,b=p.s-a;return int(a**3+b**3)},
 p=>{const f=x=>P([p.A,p.B,p.C],x+p.m);const [a,b,c]=coef(f);return a+b+c}],
b4:[
 p=>one(-200,200,x=>p.a*x+p.b===p.c*x+p.d),
 p=>one(-200,200,x=>near((x+p.a)/p.m-(x+p.b)/p.n,p.c)),
 p=>{const S=[];for(let x=-30;x<=30;x++)for(let y=-30;y<=30;y++)if(p.a*x+p.b*y===p.e&&p.c*x+p.d*y===p.f)S.push(p.z?x+y:x*y);return S.length===1?S[0]:NaN},
 p=>one(1,300,d=>near(60*d/p.a+60*d/p.b,p.t)),
 p=>Math.max(...range(-200,200).filter(x=>x*x-p.s*x+p.t===0)),
 p=>{const R=roots(x=>P([1,p.B,p.C],x));const a=(R[0]+R[1])/2;return R.length===2?int(a+(R[1]-a)**2):NaN},
 p=>p.z?count(1,400,k=>p.a*p.a-4*(k+p.b)>0):one(-400,400,k=>p.a*p.a-4*(k+p.b)===0),
 p=>{const [a,b]=roots(x=>P([1,-p.s,p.t],x));return int([a*a+b*b,(a+p.m)*(b+p.m),(a-p.m)*(b-p.m)][p.z])},
 p=>{const r=Math.hypot(p.a,p.b)*Math.hypot(p.c,p.d),t=Math.atan2(p.b,p.a)+Math.atan2(p.d,p.c);return int(r*Math.cos(t)+r*Math.sin(t))},
 p=>{const R=range(-60,60).filter(x=>P([1,p.A,p.B,p.C],x)===0);return R.length===3?R[2]-R[0]:NaN},
 p=>{const S=[];for(let y=1;y<=60;y++){const x=y+p.d;if(x*x+y*y===p.t)S.push(x+y)}return S.length===1?S[0]:NaN}],
b5:[
 p=>count(1,500,x=>p.a*x+p.b<=p.c*x+p.d),
 p=>{const L=range(-300,300).filter(x=>p.z>0?-p.a*x+p.b>=p.c:-p.a*x+p.b<=p.c);return L[0]===-300?`x\\le  ${L.at(-1)}`.replace('  ',' '):`x\\ge ${L[0]}`},
 p=>{let n=0,cost=p.b;while(cost+p.a<=p.c){cost+=p.a;n++}return n},
 p=>count(-300,300,x=>p.a*x+p.b>p.e&&p.c*x+p.d<=p.f),
 p=>count(-300,300,x=>p.z?Math.abs(p.a*x+p.b)<=p.c:Math.abs(p.a*x+p.b)<p.c),
 p=>count(-300,300,x=>Math.abs(x-p.a)+Math.abs(x-p.b)<=p.c),
 p=>count(-300,300,x=>p.z?P([1,p.B,p.C],x)<=0:P([1,p.B,p.C],x)<0),
 p=>{const L=range(-300,300).filter(x=>P([1,p.B,p.C],x)<=0);return `x<${L[0]} 또는 x>${L.at(-1)}`},
 p=>{const S=[];for(let a=-20;a<=20;a++)for(let b=-90;b<=90;b++)if(P([1,a,b],p.m)===0&&P([1,a,b],p.n)===0)S.push(p.z?a-b:b-a);return S.length===1?S[0]:NaN},
 p=>count(-40,40,k=>range(-60,60).every(x=>{const v=x*x+2*(k-p.m)*x+p.c;return p.z?v>=0:v>0})),
 p=>count(-300,300,x=>P([1,p.B,p.C],x)<=0&&P([1,p.E,p.F],x)>0)],
b6:[
 p=>range(0,0).map(()=>{let s=0;for(const x of [p.m,p.n])s+=p.a*x+p.b;return s})[0],
 p=>int(p.y1+(p.y2-p.y1)*(p.x3-p.x1)/(p.x2-p.x1)),
 p=>int(integ(x=>p.h*(1-x/p.w),0,p.w)),
 p=>{const x=one(-200,200,x=>p.a*x+p.b===p.c*x+p.d);return x+p.a*x+p.b},
 p=>{const f=x=>P([p.a,p.B,p.C],x),x=first(-50,50,x=>f(x-1)===f(x+1));return x+f(x)},
 p=>{const f=x=>p.a*x*x;return f(p.x-p.p)+p.q},
 p=>{const V=[];for(let i=0;i<=(p.h-p.l)*100;i++)V.push(P([p.a,p.b,p.c],p.l+i/100));return int(Math.max(...V)+Math.min(...V))},
 p=>{let m=0;for(let x=0;x<=p.L/2;x+=.25)m=Math.max(m,x*(p.L-2*x));return m},
 p=>one(-400,400,k=>{let m=1e9;for(let x=-20;x<=20;x+=.5)m=Math.min(m,x*x+p.b*x+k-p.m*x-p.c);return m===0}),
 p=>{const f=x=>p.a*x+p.b,g=x=>p.c*x*x+p.d;return g(f(p.x))},
 p=>one(-300,300,t=>p.a*t+p.b===p.k)+p.c,
 p=>{const f=x=>(p.q*x+p.m)/(x-p.p);const x=one(-60,60,x=>!Number.isFinite(f(x)));return x+int(+f(1e9).toFixed(5))},
 p=>one(-100,300,x=>p.a*x+p.b>=0&&near(Math.sqrt(p.a*x+p.b)+p.c,p.y))],
// b7, b8, b9: 그림을 좌표로 다시 만들어 각과 길이를 잰다
b7:[
 p=>p.z?one(1,89,b=>near(angle([0,0],cir(180-p.a),cir(180+b)),p.a+p.b)):int(angle([0,0],cir(180-p.a),cir(180+p.b))),
 p=>{const A=meet([0,0],cir(p.b),[1,0],cir(p.a+p.b,[1,0]));const f=[angle(A,[0,0],[1,0]),angle([1,0],A,[2,0])];return int(f[p.z?0:1])},
 p=>{for(let n=3;n<60;n++){let s=0,d=0;const V=range(0,n-1).map(i=>cir(360*i/n));for(let i=0;i<n;i++){s+=angle(V[i],V[(i+1)%n],V[(i+n-1)%n]);for(let j=i+1;j<n;j++)if((j-i)%n>1&&(i-j+n)%n>1)d++}s=Math.round(s);if(p.z?d===p.v:s===p.v)return p.z?s:d}return NaN},
 p=>one(3,80,n=>{const V=[-1,0,1].map(i=>cir(360*i/n)),i=angle(V[1],V[0],V[2]);return near(i*p.b,(180-i)*p.a,1e-4)}),
 p=>{let s=0;const N=20000,h=p.t/N;for(let i=0;i<N;i++)s+=p.z?area([0,0],cir(i*h,[0,0],p.r),cir((i+1)*h,[0,0],p.r)):dist(cir(i*h,[0,0],p.r),cir((i+1)*h,[0,0],p.r));return int(s/Math.PI)},
 p=>{const r=p.w/2,half=integ(t=>r*r*Math.sin(t)**2,0,Math.PI);return p.w*p.h+int(half/Math.PI)},
 p=>p.z?int(2*integ(x=>2*x,0,p.r)+2*p.r*p.h):int(solid(()=>p.r,p.h)),
 p=>{const s=integ(t=>2*p.r*t,0,1)*p.l;return p.z?int(p.r*p.r+s):int(360*s/(p.l*p.l))},
 p=>{const cut=integ(t=>p.a*p.b/2*(1-t/p.c)**2,0,p.c);return int(p.a*p.b*p.c-cut)},
 p=>int(solid(()=>p.r,p.h)+solid(y=>p.r*(1-y/(p.H-p.h)),p.H-p.h)),
 p=>Math.round(integ(y=>p.R**2-y*y,-p.R,p.R)/integ(y=>p.s**2-y*y,-p.s,p.s))],
b8:[
 p=>{const A=[0,0],B=cir(0),C=cir(p.a),k=1/dist(B,C),D=[C[0]*1/(1+1/k),C[1]*1/(1+1/k)];
  // D: AD:DC=AB:BC로 잡고, BD가 정말 이등분하는지 먼저 확인
  const q=1/(1+dist(B,C)),E=[C[0]*q,C[1]*q];if(!near(angle(B,A,E),angle(B,E,C),1e-5))return NaN;return int(p.z?angle(B,A,E):angle(E,B,C))},
 p=>{const A=[0,0],t=180-p.a,b=t/2+3,c=t-b,B=[1,0],l=Math.sin(b*rad)/Math.sin(c*rad),C=[l*Math.cos(p.a*rad),l*Math.sin(p.a*rad)];
  if(p.z<2){const M=[.5,0],N=[C[0]/2,C[1]/2],O=meet(M,[.5,1],N,[N[0]-C[1],N[1]+C[0]]);if(!near(dist(O,A),dist(O,C)))return NaN;return int(p.z?angle(B,O,C):angle(O,B,C))}
  const I=meet(A,cir(p.a/2),B,cir(180-b/2,B));return int(angle(I,B,C))},
 p=>{const c=Math.hypot(p.a,p.b);return first(1,200,r=>near(Math.abs(p.a*r+p.b*r-p.a*p.b)/c,r)&&r<Math.min(p.a,p.b))},
 p=>{const f=(a,b)=>{const B=[0,0],A=cir(65,B,a),C=[b,0],D=[A[0]+b,A[1]];const u=(65+0)/1;const E=meet(A,cir((180+u+360)/2,A),B,C);if(!near(angle(A,B,E),angle(A,E,D),1e-5))return NaN;return dist(E,C)};return p.z?one(1,60,a=>p.P/2-a>a&&near(f(a,p.P/2-a),p.e)):int(f(p.a,p.b))},
 p=>{const B=[0,0],A=cir(70,B,p.ad+p.db),D=cir(70,B,p.db),E=[D[0]+p.de,D[1]];return int(dist(B,meet(A,E,B,[1,0])))},
 p=>{const A=[1,p.m+p.n],B=[0,0],C=[3,0],y=p.n,D=meet(A,B,[0,y],[1,y]),E=meet(A,C,[0,y],[1,y]);return int(p.S*area(D,B,C,E)/area(A,D,E))},
 p=>{const A=[2,7],B=[0,0],C=[5,1],D=[2.5,.5],E=[3.5,4],G=meet(A,D,B,E);return int(p.k*[6*area(G,D,C,E)/area(A,B,C),area(A,B,C)/area(G,B,D),2*dist(A,D)/dist(A,G)][p.z])},
 p=>{const [A,B,C]=place(p.a,p.b,p.c),u=[B[0]-A[0],B[1]-A[1]],v=[C[0]-A[0],C[1]-A[1]],D=meet(A,[A[0]+u[0]/p.c+v[0]/p.b,A[1]+u[1]/p.c+v[1]/p.b],B,C);return int(dist(B,D))},
 p=>int(area(...place(p.a,p.c,p.c))),
 p=>{let l=0,h=1e3;const f=y=>angle([0,y],[-p.p,0],[p.q,0]);for(let i=0;i<100;i++){const m=(l+h)/2;if(f(m)>90)l=m;else h=m}return int(p.z?area([0,l],[-p.p,0],[p.q,0]):l)},
 p=>{const [A,B,C]=place(p.w-p.u,p.c,p.c);return int(area(B,[p.w,0],[A[0]+p.u,A[1]],A))}],
b9:[
 p=>{const A=[0,0],B=[p.b,0],C=[p.b,p.a];if(!near(dist(A,C),p.c))return NaN;const t=angle(A,B,C)*rad;return sumf([Math.sin,Math.cos,Math.tan][p.f](t))},
 p=>{const C=cir(p.w,[0,0],p.c);return int((p.z?C[0]:C[1])**2)},
 p=>{const C=meet([0,0],cir(p.w),[p.d,0],[p.d,1]);return int(C[1]/Math.sqrt(3))},
 p=>int(area([0,0],[p.c,0],cir(p.w,[0,0],p.b))**2),
 p=>p.z?int(dist([0,0],[p.l/2,p.d])):int(roots(x=>x*x+p.d*p.d-p.R*p.R).reduce((a,b)=>b-a)),
 p=>{const [A,B,C]=place(p.a,p.b,p.c),s=p.a+p.b+p.c,I=[(p.b*B[0]+p.c*C[0]+p.a*A[0])/s,p.a*A[1]/s];return int(Math.sqrt(dist(A,I)**2-I[1]**2))},
 p=>{const f=a=>{const A=cir(200),B=cir(200+180-2*a);return [angle([0,0].map((_,i)=>cir(95)[i]),A,B),angle(A,[0,0],B)]};return one(1,89,v=>p.z?near(f(v)[0],90-p.a,1e-5):near(f(p.a)[0],v,1e-5))},
 p=>{const f=(a,b)=>{const A=cir(10),B=cir(10+2*a),C=cir(10+2*a+70),D=cir(10+2*a+70+2*b);if(!near(angle(D,A,B),a,1e-5)||!near(angle(B,C,D),b,1e-5))return NaN;return angle(meet(A,C,B,D),A,B)};return p.z?one(1,100,b=>near(f(p.a,b),p.a+p.b,1e-5)):int(f(p.a,p.b))},
 p=>{const f=a=>{const C=cir(2*a);return near(angle(cir(180),cir(0),C),a,1e-5)?angle(cir(261),cir(180),C):NaN};return p.z?one(1,89,a=>near(f(a),90-p.a,1e-5)):int(f(p.a))},
 p=>{const f=c=>{const B=cir(0),D=cir(2*c);return angle(cir(c*.8),B,D)};return p.z?2*one(1,89,c=>near(f(c),180-p.c,1e-5)):int(f(p.c))},
 p=>{const f=q=>{const d=1/Math.sin(q/2*rad),P0=[d,0],x=1/d,y=Math.sqrt(1-x*x),A=[x,y],B=[x,-y];if(!near(angle(P0,A,B),q,1e-5))return NaN;return angle(cir(170),A,B)};return p.z?one(1,179,q=>near(f(q),90-p.p/2,1e-5)):int(f(p.p))}],
b10:[
 p=>first(1,60,d=>d*d===(p.X-p.x)**2+(p.Y-p.y)**2),
 p=>{for(let a=-60;a<=60;a++)for(let b=-60;b<=60;b++){const u=dist([p.x,p.y],[a,b]),v=dist([a,b],[p.X,p.Y]);if(near(u+v,dist([p.x,p.y],[p.X,p.Y]))&&near(u*p.n,v*p.m))return a+b}return NaN},
 p=>{for(let c=-60;c<=60;c++)for(let d=-60;d<=60;d++){const A=[p.x,p.y],B=[p.X,p.Y],C=[c,d],G=meet(A,[(B[0]+c)/2,(B[1]+d)/2],B,[(A[0]+c)/2,(A[1]+d)/2]);if(near(G[0],p.a)&&near(G[1],p.b))return c+d}return NaN},
 p=>one(-200,200,k=>p.z?(p.a)*1+(p.b-k)*p.m===0:p.b-k===p.m*p.a),
 p=>{let m=1e9,l=-500,h=500;const f=t=>dist([p.x,p.y],Math.abs(p.b)?[t,(-p.c-p.a*t)/p.b]:[-p.c/p.a,t]);for(let i=0;i<200;i++){const u=l+(h-l)/3,v=h-(h-l)/3;if(f(u)<f(v))h=v;else l=u}m=f(l);return int(m)},
 p=>{const f=(x,y)=>x*x+y*y+p.A*x+p.B*y+p.C,a=one(-40,40,a=>f(a-1,0)===f(a+1,0)),b=one(-40,40,b=>f(0,b-1)===f(0,b+1));return a+b+one(1,60,r=>f(a+r,b)===0)},
 p=>{for(let a=-30;a<=30;a++)for(let b=-30;b<=30;b++)if(p.X-a===a-p.x&&p.Y-b===b-p.y)return a+b+int(dist([p.x,p.y],[p.X,p.Y])**2/4);return NaN},
 p=>{let m=0;for(let t=0;t<360;t+=.01)m=Math.max(m,p.a*p.R*Math.cos(t*rad)+p.b*p.R*Math.sin(t*rad));return Math.round(m*1e3)/1e3},
 p=>p.x===undefined?p.p*p.p+p.q*p.q:one(-400,400,k=>(p.x-p.p)*p.p+(k-p.q)*p.q===0),
 p=>{if(p.z){const A=[p.p,p.b+p.q],B=[1+p.p,p.m+p.b+p.q];return int(meet(A,B,[0,0],[0,1])[1])}let c=[p.a,p.b];c=[c[0]+p.p,c[1]+p.q];c=[c[1],c[0]];return 2*c[0]+c[1]},
 p=>{const X=roots(x=>{const y=(-p.c-p.a*x)/p.b;return (x-p.x)**2+(y-p.y)**2-p.R*p.R}),Q=X.map(x=>[x,(-p.c-p.a*x)/p.b]);return Q.length===2?int(dist(...Q)):NaN},
 p=>{const C=[p.a,p.b],Q=[p.X,p.Y];/* 원 위의 점 T를 돌리며 CT와 PT가 수직인 곳을 찾는다 */const t0=Math.atan2(Q[1]-C[1],Q[0]-C[0])/rad;let l=0,h=90;for(let i=0;i<80;i++){const m=(l+h)/2,T=cir(t0+m,C,p.R);if(angle(T,C,Q)>90)l=m;else h=m}return int(dist(cir(t0+l,C,p.R),Q))},
 p=>{let l=-60,h=60;const f=t=>dist([p.x,p.y],[t,0])+dist([t,0],[p.X,p.Y]);for(let i=0;i<200;i++){const u=l+(h-l)/3,v=h-(h-l)/3;if(f(u)<f(v))h=v;else l=u}return int(f(l))}]
};
