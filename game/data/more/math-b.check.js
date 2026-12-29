// math-b.js의 정답을 p만 보고 다른 방법(수치 미분·적분, 전수 세기, 분포 직접 계산)으로 다시 구한다.
// 단답형은 수를 돌려주니 |검산 - n| < 0.01로 비교한다.
// 선택형은 m8.gens[7], m13.gens[5], m13.hard[6] 셋이다.
//   m8.gens[7]은 옳은 보기를 이은 글자('ㄱ, ㄷ')를 돌려주니 c[0]과 ===로 비교한다.
//   m13.gens[5], m13.hard[6]은 확률을 수로 돌려주니 |검산 - Number(c[0])| < 3e-4로 비교한다(표는 소수 넷째 자리에서 반올림한 값).
const at=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
const der=(f,x,h=1e-4)=>(f(x+h)-f(x-h))/(2*h);
const int=(f,a,b,n=4000)=>{if(a===b)return 0;const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const ints=(f,...c)=>{let s=0;for(let i=1;i<c.length;i++)s+=int(f,c[i-1],c[i]);return s};
const root=(f,lo,hi)=>{const s=Math.sign(f(lo))||-1;for(let i=0;i<100;i++){const m=(lo+hi)/2;Math.sign(f(m))===s?lo=m:hi=m}return (lo+hi)/2};
const peak=(f,a,b)=>{for(let i=0;i<120;i++){const u=a+(b-a)/3,v=b-(b-a)/3;f(u)<f(v)?a=u:b=v}return (a+b)/2};
const maxOn=(f,a,b,n=3000)=>{let k=0,m=-1/0;for(let i=0;i<=n;i++){const v=f(a+(b-a)*i/n);if(v>m){m=v;k=i}}const h=(b-a)/n,x=peak(f,Math.max(a,a+(k-1)*h),Math.min(b,a+(k+1)*h));return Math.max(m,f(x))};
/** 연속함수의 극값 [x, 값, 1(극대)/-1(극소)] */
const ext=(f,lo,hi,h=.013)=>{const L=[];for(let x=lo;x<hi;x+=h){const a=f(x-h),b=f(x),c=f(x+h);if(b>=a&&b>c){const t=peak(f,x-h,x+h);L.push([t,f(t),1])}else if(b<=a&&b<c){const t=peak(x=>-f(x),x-h,x+h);L.push([t,f(t),-1])}}return L};
/** 이미 구한 극값으로 f=k의 서로 다른 실근의 개수 [전체, 가로지르는 것만] */
const cnt=(E,l,r,k)=>{const V=[l,...E.map(e=>e[1]),r].map(v=>Math.abs(v-k)<1e-5?0:Math.sign(v-k));const S=V.filter(Boolean);let c=0;for(let i=1;i<S.length;i++)if(S[i]!==S[i-1])c++;return [c+V.filter(v=>!v).length,c]};
const solve=(A,b)=>{A=A.map((r,i)=>[...r,b[i]]);const n=A.length;for(let i=0;i<n;i++){let p=i;for(let j=i;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];for(let j=0;j<n;j++)if(j!==i){const m=A[j][i]/A[i][i];for(let k=i;k<=n;k++)A[j][k]-=m*A[i][k]}}return A.map((r,i)=>r[n]/r[i])};
const frac=v=>{for(let p=1;p<20000;p++){const q=Math.round(v*p);if(Math.abs(q/p-v)<1e-11)return p+q}};
const gcd=(a,b)=>b?gcd(b,a%b):a,F2=(u,v)=>(u+v)/gcd(u,v);
const R=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
/** 1~k에서 m개를 고른 모든 순서열 */
const tuples=(L,m,f)=>{const a=[];let n=0;const go=i=>{if(i===m){if(f(a))n++;return}for(const x of L){a[i]=x;go(i+1)}};go(0);return n};
/** 같은 문자가 있는 모든 나열 */
const words=(c,f)=>{const a=[],L=c.reduce((x,y)=>x+y),k=[...c];let n=0;const go=i=>{if(i===L){if(f(a))n++;return}k.forEach((v,j)=>{if(v){k[j]--;a[i]=j;go(i+1);k[j]++}})};go(0);return n};
const sols=(v,s,f,lo=0)=>{const a=[];let n=0;const go=(i,r)=>{if(i===v-1){a[i]=r;if(r>=lo&&f(a))n++;return}for(let x=lo;x<=r;x++){a[i]=x;go(i+1,r-x)}};go(0,s);return n};
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c};
const noAdj=(a,k)=>a.every((x,i)=>!i||x!==k||a[i-1]!==k);
/** 이항분포를 한 번씩 더해 가며 구한다 */
const bin=(n,p)=>{let d=[1];for(let i=0;i<n;i++)d=mul(d,[1-p,p]);return d};
const mean=(d,g)=>d.reduce((a,x,k)=>a+x*g(k),0);
const pdf=t=>Math.exp(-t*t/2)/Math.sqrt(2*Math.PI),cdf=z=>.5+int(pdf,0,z,400),inv=q=>Math.round(root(z=>cdf(z)-q,-6,6)*20)/20;
const moveLen=(v,T,n=4000)=>{let s=0;const h=T/n;for(let i=0;i<n;i++)s+=Math.abs(v((i+.5)*h))*h;return s};
const E36=f=>{let u=0;for(const a of R(1,6))for(const b of R(1,6))if(f(a,b))u++;return u};
const combos=(n,k)=>{const o=[];const go=(s,a)=>{if(a.length===k){o.push(a);return}for(let i=s;i<=n;i++)go(i+1,[...a,i])};go(1,[]);return o};
export default {
m8:{gens:[
p=>R(-60,60).filter(a=>R(-600,600).every(i=>{const x=i/6;return 3*x*x+2*a*x+p.k*a+p.m>=-1e-9})).length,
p=>ext(x=>at([3,-4*(p.u+p.w),6*p.u*p.w,0,p.c],x),-1.005,p.w+1).filter(e=>e[2]>0)[0][1],
p=>{const [a,b,c]=solve([[2*p.p,1,0],[2*p.q,1,0],[p.p**2,p.p,1]],[-3*p.p**2,-3*p.q**2,p.M-p.p**3]);return at([1,a,b,c],p.x)},
p=>{const f=x=>at([2,-3*(p.u+p.w),6*p.u*p.w,p.c],x);return maxOn(f,p.L,p.R)+maxOn(x=>-f(x),p.L,p.R)},
p=>maxOn(x=>2*x*(at([-p.b,0,3*p.b*p.k**2+p.d],x)-p.d),0,p.k*Math.sqrt(3)),
p=>{const f=t=>t**3+p.a*t*t+p.b*t,v=t=>der(f,t),t=root(t=>der(v,t,1e-3)-p.A,-1,50);return v(t)},
p=>{const h=x=>at(p.cs,x)-at(p.ds,x),E=ext(h,-15.003,15);if(E.length!==2)return NaN;const g=E.map(e=>e[1]);return g.filter(k=>cnt(E,-1e9,1e9,k)[0]===2).reduce((a,b)=>a+b)},
p=>{const g=x=>p.s*p.z.reduce((a,[c,m])=>a*(x-c)**m,1),a=p.z[0][0]-1,f=x=>int(g,a,x,400),E=ext(f,a+.0061,p.z.at(-1)[0]+1,.02);const T=p.st.map(s=>s.k==='ext'?E.some(e=>Math.abs(e[0]-s.x)<.02&&e[2]===s.t):s.k==='mono'?R(0,19).every(i=>(f(s.a+(s.b-s.a)*(i+1)/20)-f(s.a+(s.b-s.a)*i/20))*s.t>0):E.length===s.v);return ['ㄱ','ㄴ','ㄷ'].filter((_,i)=>T[i]).join(', ')}],
hard:[
p=>{const f=x=>x**3-3*p.a**2*x+p.c,E=ext(f,-12.003,12);return R(1,1200).filter(k=>cnt(E,-1e9,1e9,k)[0]+cnt(E,-1e9,1e9,-k)[0]===p.g).length},
p=>{const S=new Set;for(let B=-20;B<=20;B++)for(let c=-90;c<=90;c++){const D=B*B-3*c;if(D<=0||(c===0)!==!!p.z)continue;const f=t=>t*(t*t+B*t+c),e=[-1,1].map(s=>f((-B+s*Math.sqrt(D))/3)).map(v=>[0,v]);if(cnt(e,-1e9,1e9,0)[0]===2&&cnt(e,-1e9,1e9,p.K)[0]===2)S.add(f(p.X-p.s))}return S.size===1?[...S][0]:NaN},
p=>maxOn(x=>at(p.g,x),-12,12)+maxOn(x=>-at(p.f,x),-6,6),
p=>{const a=t=>3*t*t-3*(p.u+p.w)*t+3*p.u*p.w,b=t=>2*t-2*p.q;let s=0;for(let t=.005;t<40;t+=.01)if(a(t)*b(t)<0)s+=.01;return Math.round(s*10)/10},
p=>{const S=new Set;for(let B=-20;B<=20;B++)for(let o=-1;o<=1;o++){const g=x=>x**4+B*x*x+o*x,E=ext(g,-6.003,6),lo=E.filter(e=>e[2]<0).map(e=>e[1]);if(o)continue;const c=p.h-lo[0];if(lo.every(v=>Math.abs(v+c-p.h)<1e-6)&&cnt(E,1e9,1e9,p.K-c)[0]===3)S.add(Math.round(g(p.X-p.m)+c))}return S.size===1?[...S][0]:NaN},
p=>{const E=ext(x=>at(p.cs,x),-20.003,20);return R(1,p.L).reduce((a,k)=>a+cnt(E,-1e9,1e9,k)[1],0)},
p=>p.t.reduce((a,t)=>a+maxOn(x=>at(p.cs,x),0,t),0)]},
m9:{gens:[
p=>p.h+int(x=>(x+p.a)**2-(x-p.a)**2,1,p.x),
p=>{const f=x=>3*x*x+2*p.p*x+p.q;return int(f,p.s,p.b)+int(f,p.b,p.a)},
p=>root(k=>int(x=>3*x*x+k*x-p.q,0,p.a,100)-p.V,-100,100),
p=>{const k=root(k=>3*p.a**2+k-p.p*p.a,-500,500);return int(x=>p.p*x,0,p.a)+int(x=>3*x*x+k,p.a,p.b)},
p=>{const f=x=>p.A/p.a+7*(x*x-p.a**2/3)+2*(x**4-p.a**4/5);return int(x=>(p.m*x+p.k)*f(x)+3*x*x,-p.a,p.a)},
p=>{const T=2*p.a,f=x=>{const y=x-T*Math.round(x/T);return 3*y*y+p.c};let s=0;for(let x=p.l;x<p.h;x+=p.a)s+=int(f,x,x+p.a,400);return s},
p=>{const f=x=>x**3+p.p*x*x+p.q,g=h=>int(f,p.a-p.e*h,p.a+p.k*h,20)/h,h=1e-3;return (g(h)+g(-h))/2},
p=>{const f=t=>p.k*(3*t*t-3*(p.u+p.w)*t+3*p.u*p.w);return ext(x=>int(f,0,x,20),-.503,p.w+1).filter(e=>e[2]>0)[0][1]}],
hard:[
p=>{const g=(f)=>[int(f,0,1),int(t=>t*f(t),0,1)],c=g(t=>p.a*t*t),a=g(t=>p.al*t),b=g(()=>p.be),[A,B]=solve([[1-a[0],-b[0]],[-a[1],1-b[1]]],c);return p.a*p.x**2+p.al*A*p.x+p.be*B},
p=>{const S=new Set;for(let b=-40;b<=40;b++){const B=b/2,c=-(3*p.u*p.u+2*B*p.u),D=B*B-3*c;if(c===0||D<=0||6*p.u+2*B>=0)continue;const f=t=>t*(t*t+B*t+c),e=[-1,1].map(s=>[0,f((-B+s*Math.sqrt(D))/3)]);if(cnt(e,-1e9,1e9,0)[0]===2)S.add(p.k*(p.e?3*p.x**2+2*B*p.x+c:f(p.x)))}return S.size===1?[...S][0]:NaN},
p=>{const f=x=>3*(x-p.u)*(x-p.w);return ints(x=>Math.abs(f(x))+f(x),0,p.u,p.w,p.b)},
p=>{const f=x=>p.q/p.P*x+p.A/p.P-p.q/2+3*Math.sin(2*Math.PI*x/p.P);return int(f,p.i*p.P,p.j*p.P,20000)},
p=>{const X=[p.a,p.a+1.5,p.a-2.5],B=[x=>x*x,x=>x,()=>1],s=solve(X.map(x=>B.map(b=>x*b(x)-int(b,p.a,x,100))),X.map(x=>2*p.k*x**3-p.p*x*x));return s[0]*p.x**2+s[1]*p.x+s[2]},
p=>{const g=x=>int(t=>at(p.f,t),x,x+p.P,20),x=peak(x=>-g(x),-20,20);return x+g(x)},
p=>{const X=1e4,f=(b,c)=>x=>p.a4*x**3+b*x*x+c*x,b=Math.round(root(b=>(f(b,7)(X)-p.a4*X**3)/X/X-p.b3,-99,99)),c=Math.round(root(c=>f(b,c)(1e-6)/1e-6-p.q2,-99,99));return int(f(b,c),0,p.c)}]},
m10:{gens:[
p=>{const h=x=>at(p.f,x)-at(p.g,x),z=[];for(let x=-12.003;x<12;x+=.01)if(h(x)*h(x+.01)<0)z.push(root(h,x,x+.01));return Math.abs(int(h,z[0],z[1]))},
p=>{const h=x=>at(p.cs,x),z=[];for(let x=-12.003;x<12;x+=.01)if(h(x)*h(x+.01)<0)z.push(root(h,x,x+.01));return Math.abs(int(h,z[0],z[1]))+Math.abs(int(h,z[1],z[2]))},
p=>int(x=>Math.abs(3*p.k*x*x+p.c),p.a,p.b),
p=>ints(x=>Math.abs(3*p.c*(x*x-p.a**2)),0,p.a,p.b),
p=>p.x0+int(t=>3*t*t+2*p.p*t+p.q,p.s,p.a),
p=>{const f=t=>t<p.a?p.h*t/p.a:t<p.b?p.h:t<p.c?p.h*(p.c-t)/(p.c-p.b):-p.k*(t-p.c)/(p.d-p.c);return ints(p.e?f:t=>Math.abs(f(t)),0,p.a,p.b,p.c,p.d)},
p=>{const A=t=>int(x=>at(p.a,x),0,t,20),B=t=>int(x=>at(p.b,x),0,t,20);for(let t=.0503;t<30;t+=.05)if((A(t)-B(t))*(A(t+.05)-B(t+.05))<0)return B(root(t=>A(t)-B(t),t,t+.05))},
p=>{const f=p.e?x=>p.m*x*x*(x-p.a):x=>p.m*x*(x-p.a),S=-int(f,0,p.a,100);return root(k=>int(f,p.a,k,100)-S,p.a,3*p.a)}],
hard:[
p=>{const f=x=>p.c*x*(p.a-x),S=int(f,0,p.a),A=m=>int(x=>Math.max(0,f(x)-m*x),0,p.a);return Math.round(root(m=>A(m)*(p.ra[0]+p.ra[1])-p.ra[0]*S,0,p.a*p.c)*1e3)/1e3},
p=>{const f=x=>at(p.q,x),m=der(f,p.u),h=x=>f(x)-f(p.u)-m*(x-p.u);let z;for(let x=-12.0031;x<12;x+=.01)if(Math.abs(x-p.u)>.3&&h(x)*h(x+.01)<0)z=root(h,x,x+.01);return Math.abs(int(h,p.u,z))},
p=>6*ints(x=>Math.abs(x*Math.abs(x-p.a)-p.m*x),0,p.a-p.m,p.a,p.a+p.m),
p=>{const f=x=>at(p.f,x);return int(y=>root(x=>f(x)-y,p.a-.5,p.b+.5),f(p.a),f(p.b),2000)},
p=>{const [a,b]=solve([[p.u,1],[1,0]],[-3*p.k*p.u**2,-6*p.k*p.m]),v=t=>3*p.k*t*t+a*t+b,z=root(v,p.m,p.m+30);return ints(t=>Math.abs(v(t)),0,p.u,z)},
p=>{const S=m=>{const D=Math.sqrt(Math.max(0,m*m-12*p.k*(m*p.x-p.y))),a=(m-D)/6/p.k,b=(m+D)/6/p.k;return int(x=>m*(x-p.x)+p.y-3*p.k*x*x,a,b,20)};return S(peak(m=>-S(m),-200,200))},
p=>{const f=x=>at(p.f,x),T=t=>f(t)+der(f,t)*(p.x-t)-p.y,a=root(T,p.x-9,p.x),b=root(T,p.x,p.x+9),L=t=>x=>f(x)-f(t)-der(f,t)*(x-t);return int(L(a),a,p.x,100)+int(L(b),p.x,b,100)}]},
m11:{gens:[
p=>tuples(R(1-p.z,p.k),p.m,a=>a[0]!==0&&a.at(-1)%2===(p.e?0:1)),
p=>tuples(R(1,p.k),p.m,a=>(p.e?a[0]*a[1]:a[0]+a[1])===p.s),
p=>words([p.A,p.B,p.c],a=>p.t?a.lastIndexOf(1)-a.indexOf(1)===p.B-1:a[0]===0&&a.at(-1)===0),
p=>words([p.w,p.h],a=>{let x=0,y=0,hit=false;for(const s of a){s?y++:x++;if(x===p.x&&y===p.y)hit=true}return hit!==!!p.t}),
p=>sols(p.k,p.R,a=>a[0]>=p.j),
p=>sols(p.v,p.s,a=>a.every(x=>x%2===(p.o?1:0)),1),
p=>{let m=new Map([[0,1]]);for(let i=0;i<p.m;i++){const n=new Map;for(const [e,c] of m){n.set(e+p.p,(n.get(e+p.p)||0)+c);n.set(e-p.q,(n.get(e-p.q)||0)+c*p.a)}m=n}return m.get(p.e)},
p=>{for(let a=1;a<99;a++){let c=[1];for(let i=0;i<p.m;i++)c=mul(c,[a,1]);if(c[p.m-1]===p.c)return c[p.m-2]}}],
hard:[
p=>sols(4,p.s,a=>p.t?a[0]%2===1||a[1]%2===1:a[0]<a[1]),
p=>{const a=[];let n=0;const go=(i,l)=>{if(i===p.m){if((a[p.j-1]===p.v)===!p.t)n++;return}for(let x=l;x<=p.k;x++){a[i]=x;go(i+1,x)}};go(0,1);return n},
p=>{let n=0;for(let a=0;a<=p.a;a++)for(let b=0;a+b<=p.a;b++)for(let c=0;c<=p.b;c++)for(let d=0;c+d<=p.b;d++){const w=[a,b,p.a-a-b],k=[c,d,p.b-c-d];if(w.every((x,i)=>p.t?x>0:x+k[i]>0))n++}return n},
p=>tuples(R(0,p.m-1),p.L,a=>a.filter(x=>!x).length>=p.k&&noAdj(a,0)),
p=>words([p.A,p.B,p.c],a=>noAdj(a,0)&&(a[0]===0||a.at(-1)===0)),
p=>{let s=0;for(let m=p.a;m<=p.b;m++){let c=[1];for(let i=0;i<m;i++)c=mul(c,[1,1]);s+=(c[p.k]||0)+(c[p.k+1]||0)}return s},
p=>{let n=0;for(let a=1;a<=p.M;a++)if(p.M%a===0)for(let b=1;b<=p.M/a;b++)if(p.M/a%b===0){const c=p.M/a/b;if([a%2===0,a>1&&b>1&&c>1,a%2===1||b%2===1||c%2===1][p.t])n++}return n}]},
m12:{gens:[
p=>frac(E36([(a,b)=>(a+b)%p.m===0,(a,b)=>Math.abs(a-b)===p.m,(a,b)=>a*b%p.m===0,(a,b)=>a+b<=p.m][p.t])/36),
// 벤 다이어그램의 네 칸(A만, 겹침, B만, 바깥)을 미지수로 놓고 연립방정식으로 푼다
p=>{if(p.t){const s=solve([[1,1,0,0],[0,1,1,0],[0,1,0,0],[1,1,1,1]],[p.pa,p.pb,p.pi,1]);return frac(s[3])}const s=solve([[1,1,0],[0,1,0],[1,0,1]],[p.pu,p.pb,1]);return frac(s[0])},
p=>{const s=solve([[1,1,0],[-p.ba,1-p.ba,0],[0,1,1]],[p.pa,0,p.pb]);return frac(s[1]/(s[1]+s[2]))},
p=>F2(tuples(R(1,6),p.n,a=>a.filter(x=>p.ev.includes(x)).length===p.k),6**p.n),
p=>frac(Math.round(root(b=>(p.t?p.pa-p.pa*b:p.pa+b-p.pa*b)-p.v,0,1)*1e13)/1e13),
p=>R(1,500).find(x=>Math.abs(x/(x+p.b+p.c)-p.v)<1e-10),
p=>{let u=0,v=0;for(const i of R(1,p.S))for(const j of R(1,p.S))if(i!==j){const g=i<=p.a,e=j<=p.a;if(p.t){if(e){v++;if(g)u++}}else{v++;if(!g&&e)u++}}return F2(u,v)},
p=>{let u=0,v=0;for(const i of R(1,p.m))for(const j of R(1,p.m))if(i!==j){v++;if(Math.abs(i-j)-1===p.k)u++}return F2(u,v)}],
hard:[
p=>{let u=0,v=0;for(const [a,b,c] of combos(p.S,3)){const P=a*b*c%2===0,E=(a+b+c)%2===0;if(p.t<2?P:E){v++;if(p.t===0?!E:p.t===1?E:a%2+b%2+c%2===0)u++}}return F2(u,v)},
p=>{const a=R(1,p.S).find(a=>Math.abs(a/(p.S-p.c-p.d)-p.v)<1e-10),b=p.S-p.c-p.d-a;return F2(p.d,b+p.d)},
p=>F2(E36((a,b)=>a*b%p.m===0&&a+b<=p.s),E36((a,b)=>a*b%p.m===0)),
p=>{let u=0,v=0;const A=[...Array(p.a).fill(1),...Array(p.b).fill(0)],B=[...Array(p.c).fill(1),...Array(p.d).fill(0)];for(const [i,j] of combos(A.length,2)){const w=A[i-1]+A[j-1];for(const x of [...B,A[i-1],A[j-1]])if(x){v++;if(w===(p.t?1:2))u++}}return F2(u,v)},
p=>{let u=0;const L=R(0,p.D-1);u=tuples(L,p.m,a=>a.reduce((s,x)=>s+(x===0?p.P:-p.Q),0)>=p.s);return F2(u,p.D**p.m)},
p=>{const c=[p.A,p.B,p.c],D=a=>p.t?noAdj(a,0):a[0]===a.at(-1);return F2(words(c,a=>D(a)&&a[0]===0&&a.at(-1)===0),words(c,D))},
p=>{const w={};const go=(a,b,q)=>{if(a===p.k){w[a+b]=(w[a+b]||0)+q;return}if(b===p.k)return;go(a+1,b,q*p.a);go(a,b+1,q*(1-p.a))};go(0,0,1);return frac(Math.round(w[p.m]/Object.values(w).reduce((a,b)=>a+b)*1e13)/1e13)}]},
m13:{gens:[
p=>{const a=1-p.pr.reduce((s,v)=>s+(v||0),0);return p.x.reduce((s,x,i)=>s+(p.k*x+p.b)*(p.pr[i]??a),0)},
p=>{const S=R(1,p.m).reduce((a,b)=>a+b);return R(1,p.m).reduce((s,x)=>s+(p.a*x+p.b)*x/S,0)},
p=>p.t?mean(bin(p.S,p.a),k=>k*k):R(1,999).find(n=>{const q=p.E/n;return q<=1&&Math.abs(n*q*(1-q)-p.V)<1e-9}),
p=>mean(bin(p.S,p.ev.length/6),k=>p.a*k-p.b*(p.S-k)),
p=>{const m=root(m=>cdf((p.a-m)/9)-(1-cdf((p.b-m)/9)),p.a,p.b),s=root(s=>int(z=>(s*z/p.k)**2*pdf(z),-8,8,400)-p.v,0,50);return Math.round((m+s)*1e3)/1e3},
p=>(p.hi===null?1:cdf((p.hi-p.m)/p.s))-cdf((p.lo-p.m)/p.s),
// 평균 m, 분산 V인 두 값짜리 모집단에서 k개를 뽑아 평균을 낸 분포를 직접 만든다
p=>{const s=Math.sqrt(p.V);return mean(bin(p.k,.5),j=>((j*(p.m+s)+(p.k-j)*(p.m-s))/p.k)**2)},
p=>R(1,2000).find(n=>2*p.c*p.s/Math.sqrt(n)<=p.L+1e-9),
p=>R(2,1500).find(n=>Math.abs(2*p.c*Math.sqrt(p.h*(1-p.h)/n)-p.l)<1e-9)],
hard:[
p=>{const [m,s]=solve([[1,inv(p.pl)],[1,-inv(p.pr)]],[p.a,p.b]);return m+s},
p=>{const B=p.w.flatMap((c,i)=>Array(c).fill(i+1));return F2(tuples(B,p.k,a=>Math.abs(a.reduce((x,y)=>x+y)/p.k-p.x)<1e-9),B.length**p.k)},
p=>{const z=inv(.5+p.pr/2);return R(1,2000).find(n=>p.e*Math.sqrt(n)/p.s>=z-1e-9)},
p=>{const s=root(s=>2*1.96*s/Math.sqrt(p.n1)-(p.hi-p.lo),0,500);return 100*2*2.58*s/Math.sqrt(p.n2)},
p=>{const f=x=>x<=p.b?x/p.b:(p.a-x)/(p.a-p.b),h=1/ints(f,0,p.b,p.a);return frac(Math.round(h*ints(f,p.c,p.b,p.d)*1e10)/1e10*1)??frac2(h*ints(f,p.c,p.b,p.d))},
p=>{const X=combos(p.S,2).map(([a,b])=>[b-a,b,a][p.t]),n=X.length,s=X.reduce((a,b)=>a+b),q=X.reduce((a,b)=>a+b*b,0);return F2(q*n-s*s,n*n)},
p=>{const q=p.ev.length/6,d=bin(p.S,q),m=mean(d,k=>k),s=Math.sqrt(mean(d,k=>(k-m)**2)),k=R(0,p.S).find(k=>p.a*k-p.b*(p.S-k)>=p.c);return 1-cdf((k-m)/s)},
p=>{const f=(k,s)=>cdf((k+p.w-50)/s)-cdf((k-50)/s),k=peak(k=>f(k,p.w),-60,70),m=p.K+50-k,z=inv(.5+p.M/2);return Math.round(m*100)/100+p.w/2/z}]}
};
/** 소수로 구한 확률을 기약분수로 되돌린다 */
function frac2(v){for(let p=1;p<2000;p++){const q=Math.round(v*p);if(Math.abs(q/p-v)<1e-8)return p+q}}
