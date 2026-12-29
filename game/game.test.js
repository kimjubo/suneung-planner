// 수학 정답을 풀이 공식이 아니라 수치 계산과 전수 세기로 다시 구해 맞춰 본다.
import test from 'node:test';import assert from 'node:assert/strict';
import * as X from './engine.js';import {W} from './data/index.js';import {CAST,OPEN,PAST} from './data/story.js';
import {rng} from './data/rng.js';import M from './data/math.js';import H from './data/math-hard.js';import {readdirSync} from 'node:fs';
import {same} from './data/more/math-a.check.js';import CA from './data/more/math-a.check.js';import MA from './data/more/math-a.js';import CB from './data/more/math-b.check.js';import MB from './data/more/math-b.js';import C1 from './data/more/math-base.check.js';import B1 from './data/more/math-base.js';
const lim=(f,a,h=1e-5)=>(f(a+h)+f(a-h))/2,der=(f,x,h=1e-4)=>(f(x+h)-f(x-h))/(2*h);
const int=(f,a,b,n=20000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const sum=(a,b,f)=>{let s=0;for(let k=a;k<=b;k++)s+=f(k);return s};
const P=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
const frac=v=>{for(let p=1;p<5000;p++){const q=Math.round(v*p);if(Math.abs(q/p-v)<1e-10)return p+q}};
const root=(f,lo,hi)=>{for(let i=0;i<200;i++){const m=(lo+hi)/2;f(lo)*f(m)<=0?hi=m:lo=m}return (lo+hi)/2};
const maxOn=(f,a,b,n=4e4)=>{let m=-1/0;for(let i=0;i<=n;i++)m=Math.max(m,f(a+(b-a)*i/n));return m};
const lg=(b,x)=>Math.log(x)/Math.log(b);
const perms=(...c)=>{const go=c=>c.every(x=>!x)?1:c.reduce((a,x,i)=>x?a+go(c.map((y,j)=>j===i?y-1:y)):a,0);return go(c)};
const cdf=z=>int(t=>Math.exp(-t*t/2)/Math.sqrt(2*Math.PI),0,z,2000);
const coef=(ps,k)=>{let r=[1];for(const p of ps){const n=Array(r.length+p.length-1).fill(0);r.forEach((a,i)=>p.forEach((b,j)=>n[i+j]+=a*b));r=n}return r[k]};
const pairs=(a,b)=>{let w=0,t=0;for(let i=0;i<a+b;i++)for(let j=i+1;j<a+b;j++){t++;if(i<a)w++}return w/t};
const V={
m1:[p=>(p.b**(p.k*p.t))**(p.p/p.k),p=>lg(p.b,p.b**p.i*p.c)+lg(p.b,p.b**p.j/p.c),p=>(p.b*p.b)**(p.k/2)],
m2:[p=>root(x=>(p.p*x-p.a)-2*x,-50,50),p=>maxOn(x=>p.b**(x-p.p)+p.q,p.l,p.h),p=>{let n=0;for(let x=p.p+1;x<1000;x++)if(lg(p.b,x-p.p)<=p.k+1e-9)n++;return n}],
m3:[null,p=>{const f=x=>p.a*Math.sin(p.b*x)+p.c;return Math.round(maxOn(f,0,2*Math.PI)*1e6)/1e6*p.b},p=>{const a=p.w*Math.PI/180;return Math.hypot(p.b*Math.cos(a)-p.c,p.b*Math.sin(a))**2},p=>(2*p.R*Math.sin(p.w*Math.PI/180))**2],
m4:[p=>p.a+(p.s-1)*p.d,p=>sum(0,p.m-1,i=>p.a*p.k**i),p=>{let s=0,b=-1,n=0;for(let i=1;i<200;i++){s+=p.a-p.d*(i-1);if(s>b){b=s;n=i}}return n}],
m5:[p=>sum(1,p.n,k=>p.p*k+p.q),p=>frac(sum(1,p.n,k=>1/(k*(k+1)))),p=>{let v=p.a;for(let i=0;i<3;i++)v=p.p*v+p.q;return v},p=>{const S=n=>n*n+p.c*n;return S(p.m)-S(p.m-1)}],
m6:[p=>lim(x=>(x*x-(p.a+p.b)*x+p.a*p.b)/(x-p.a),p.a),p=>p.m*p.a-p.a**2,p=>{const x=1e8;return (p.q*p.t*x*x-p.b*x+p.c)/(p.q*x*x+p.b*x)}],
m7:[p=>der(x=>P(p.cs,x),p.x),p=>{const f=x=>x*x+p.b*x,h=1e-6;return (f(p.a+p.k*h)-f(p.a-p.k*h))/(2*h)},p=>{const f=x=>x**3+p.p*x+p.q;return f(p.a)-der(f,p.a)*p.a},p=>der(x=>(x*x+p.p)*(x+p.q),p.a)],
m8:[p=>maxOn(x=>x**3-3*p.a**2*x+p.c,-p.a-1,0),p=>{const f=x=>x**3-3*p.a**2*x+p.c;let n=0;for(let k=p.z?1:-400;k<=400;k++){let c=0;for(let x=-20;x<20;x+=.01)if((f(x+.0037)-k)*(f(x+.0137)-k)<0)c++;if(c===3)n++}return n},p=>{const f=t=>t**3-1.5*(p.u+p.w)*t*t+3*p.u*p.w*t,z=[];for(let t=.0305;t<30;t+=.01)if(der(f,t)*der(f,t+.01)<0)z.push(t+.005);return Math.round(z[1]*50)/50},p=>{const f=x=>x*x+p.p*x,m=(f(p.b)-f(p.a))/(p.b-p.a);return root(x=>der(f,x)-m,p.a,p.b)}],
m9:[p=>p.c+int(x=>3*x*x+2*p.p*x+p.q,0,p.a),p=>int(x=>3*x*x+2*p.p*x+p.q,0,p.a),p=>int(x=>x**3+3*x*x-p.k*x+p.c,-p.a,p.a),p=>der(x=>x*x+p.p*x,p.b)],
m10:[p=>int(x=>Math.abs(6*x*x-6*p.a*x),0,p.a),p=>6*int(x=>p.a*x-x*x,0,p.a),p=>int(t=>Math.abs(2*t-2*p.a),0,p.a)+int(t=>Math.abs(2*t-2*p.a),p.a,p.b)],
m11:[p=>perms(p.a,p.b,p.c),p=>{let n=0;for(let x=p.z;x<=p.s;x++)for(let y=p.z;y<=p.s;y++)if(p.s-x-y>=p.z)n++;return n},p=>coef(Array(p.n).fill([p.a,1]),p.k)],
m12:[p=>frac(pairs(p.a,p.b)),p=>frac(p.a/(p.a+p.c)),p=>{let n=0;for(let i=0;i<p.a;i++)for(let j=0;j<p.b;j++)if(!i||!j)n++;return frac(n/(p.a*p.b))}],
m13:[p=>{const q=1/p.m,B=[];let v=(1-q)**p.n;for(let k=0;k<=p.n;k++){B.push(v);v*=(p.n-k)/(k+1)*q/(1-q)}const E=B.reduce((a,x,k)=>a+x*k,0),E2=B.reduce((a,x,k)=>a+x*k*k,0);return E+E2-E*E},null,p=>10*2*1.96*5*p.k/7,p=>p.a+2*p.b+3*p.c]};
const VH={
m1:[p=>p.k*(p.a*lg(p.n,p.p)+p.b*lg(p.n,p.q)),p=>{let c=0;for(let n=2;n<=p.k;n++)if(Number.isInteger(p.k/n))c++;return c}],
m2:[p=>{let s=0;for(let x=-20;x<20;x++)if(4**x-(2**p.a+2**p.b)*2**x+2**(p.a+p.b)<=1e-9)s+=x;return s},p=>2**maxOn(x=>x<=0||x>=p.s?-99:lg(2,x)+lg(2,p.s-x)+p.k,0,p.s)],
m3:[p=>{const f=x=>p.a*Math.cos(x)**2+2*p.a*Math.sin(x)+p.c;return maxOn(f,0,2*Math.PI)-maxOn(x=>-f(x),0,2*Math.PI)},p=>{const s=(p.a+p.b+p.c)/2,A=Math.sqrt(s*(s-p.a)*(s-p.b)*(s-p.c));return 3*(p.a*p.b*p.c/(4*A))**2}],
m4:[p=>sum(1,20,n=>Math.abs(p.a+(n-1)*p.d)),p=>{const r=root(r=>p.a*(1+p.k+p.k**2)*r**3-p.a*(1+p.k+p.k**2)*p.k**3,0,10);return p.a*r**4}],
m5:[p=>{let v=p.a;for(let i=1;i<20;i++)v=v%2===0?v/2:v+3;return v},p=>{const S=n=>n*n+p.p*n;return sum(1,p.n,k=>k*(S(k)-S(k-1)))}],
m6:[p=>{const c=root(c=>lim(x=>(x-p.a)*(x+c)/(x-p.a),p.a)-(p.a+p.k),-50,50);return (p.m-p.a)*(p.m+c)},p=>{const c=p.b-p.a,q=-p.a*c,k=c-p.a;return k*k+q*q}],
m7:[p=>{const f=x=>x**3+p.b*x+p.c,m=der(f,p.a);return m-(f(p.a)-m*p.a)},p=>{const t=root(t=>t**3-der(x=>x**3,t)*t+2*p.k**3,0,20);return der(x=>x**3+p.b*x,t)}],
m8:[p=>p.k+maxOn(x=>-(2*x**3-3*p.a*x*x),0,10),p=>-maxOn(x=>-(x**3-3*p.a*x*x+4*p.a**3+p.h),0,4*p.a)],
m9:[p=>root(k=>int(x=>3*x*x+p.m*x+k,0,2,200)-k,-500,500)**2,p=>int(x=>Math.abs(2*x-2*p.a),0,p.a)+int(x=>Math.abs(2*x-2*p.a),p.a,p.b)],
m10:[p=>12*int(x=>Math.abs(x**3-p.k*x*x),0,p.k),p=>p.c*(int(t=>Math.abs(3*t*t-6*p.a*t),0,2*p.a)+int(t=>Math.abs(3*t*t-6*p.a*t),2*p.a,3*p.a))],
m11:[p=>{let n=0;for(let x=p.k;x<=p.s;x++)for(let y=0;y<=2;y++)if(p.s-x-y>=0)n++;return n},p=>coef([[1,p.j],...Array(p.n).fill([1,p.a])],2)],
m12:[p=>{let a=0,b=0;for(let d=1;d<=6;d++)for(let i=0;i<5;i++){if(d<=2&&i<p.x)a++;if(d>2&&i<p.z)b++}return frac(a/(a+b))},p=>{let n=0;for(let m=0;m<2**p.n;m++)if(m.toString(2).split('1').length-1>p.k)n++;return frac(n/2**p.n)}],
m13:[p=>{const e=p.s/Math.sqrt(p.n),t=p.k===1?.1587:.0228;const z=root(z=>.5-cdf(z)-t,0,4);return p.m+Math.round(z*100)/100*e},p=>p.a**2*p.v]};
for(const [name,src,ver] of [['기본',Object.fromEntries(M.map(u=>[u.id,u.gens])),V],['고난도',H,VH]])test(`수학 ${name} 문제 정답 검산`,()=>{for(const id in src){assert.equal(src[id].length,ver[id].length,id);src[id].forEach((g,i)=>{if(!ver[id][i])return;for(let s=1;s<=25;s++){const x=g(rng(s*7919));assert.ok(Math.abs(ver[id][i](x.p)-x.n)<1e-2,`${id}-${i} 답 ${x.n}, 검산 ${ver[id][i](x.p)}\n${x.q}`)}})}});
test('선택지가 있는 수학 문제 검산',()=>{const val=s=>{const m=s.match(/(-?)\\frac\{(\\sqrt(\d)|1)\}\{2\}/);return (m[1]?-1:1)*(m[3]?Math.sqrt(+m[3]):1)/2};
 for(let s=1;s<200;s++){let x=M[2].gens[0](rng(s*7919));const t=x.p.d*Math.PI/180;assert.ok(Math.abs(val(x.c[0])-(x.p.f==='\\sin'?Math.sin(t):Math.cos(t)))<1e-9);x=M[12].gens[1](rng(s*7919));assert.ok(Math.abs(+x.c[0]-cdf(+x.p.u)-cdf(+x.p.w))<2e-4)}});
test('과학·사회 계산 문제 검산',()=>{for(let s=1;s<200;s++){const g=(u,i)=>X.item(`${u}:g:${i}:${s*97}`);let x=g('c5',0);assert.equal(x.n,Math.sqrt(2*5*x.p.t**2/10)*x.p.v);x=g('c5',1);assert.equal(x.n,x.p.m*x.p.b-x.p.m*x.p.a);x=g('c5',2);assert.ok(Math.abs(x.n-x.p.m*x.p.v/x.p.t)<1e-9);x=g('c9',0);assert.ok(Math.abs(x.n-100*x.p.u/x.p.k)<1e-9);x=g('s7',0);assert.equal(x.n,1000*(x.p.w*x.p.h+x.p.c));x=g('s7',1);assert.equal(x.c[x.a],x.p.d/x.p.c<x.p.b/x.p.a?'을국':'갑국');x=g('c8',0);assert.equal(x.c[x.a],x.p.a>x.p.b?'노란색':x.p.a<x.p.b?'파란색':'초록색')}});
test('숫자 뒤 조사를 읽는 소리에 맞춘다',()=>{for(const [a,b] of [['$=6$를 ','$=6$을 '],['36를 갖고','36을 갖고'],['$2$과 ','$2$와 '],['$x^2$과 ','$x^2$과 '],['10로 나','10으로 나'],['7으로 나','7로 나'],['$5$이고','$5$이고'],['$\\frac12$이 ','$\\frac12$이 ']])assert.equal(X.josa(a),b)});
test('모든 단원에 수업과 문제가 있고 선택지가 겹치지 않는다',()=>{for(const id in X.UNITS){const u=X.UNITS[id];assert.ok(u.lesson.length===3&&u.pit&&u.goal,id);u.fixed.forEach((q,i)=>{const it=X.item(`${id}:q:${i}:5`);assert.equal(new Set(it.c).size,5,id+i);assert.ok(X.grade(it,it.a)&&it.why)});const s=X.session(X.fresh(),id);assert.equal(new Set(s).size,s.length);assert.ok(s.length>=3,id)}});
test('틀린 문제는 1, 3, 7, 14일 뒤에 다시 나오고 네 번 맞히면 빠진다',()=>{const G=X.fresh(),id='k1:q:0:9',k='k1:q:0:1';X.record(G,[{id,ok:false}],'2027-01-01');assert.equal(G.rev[k].d,'2027-01-02');assert.deepEqual(X.due(G,'2027-01-01'),[]);let d='2027-01-02';for(const n of ['2027-01-05','2027-01-12','2027-01-26']){assert.deepEqual(X.due(G,d),[k]);X.record(G,[{id:k,ok:true}],d);assert.equal(G.rev[k].d,n);d=n}X.record(G,[{id:k,ok:true}],d);assert.equal(G.rev[k],undefined)});
test('과정표는 13주 안에 모든 단원을 한 번씩 넣는다',()=>{const L=[];for(let w=0;w<47;w++){const c=X.course(w);assert.ok(c.units.length+c.past.length,w);L.push(...c.units)}assert.equal(L.length,Object.keys(X.UNITS).length);assert.equal(new Set(L).size,L.length)});
test('게임을 끝까지 돌리면 모의시험 여섯 번을 거친다',()=>{const G=X.fresh();let ex=0;while(G.turn<X.TURNS){if(X.examAt(G.turn))ex++;if(!X.canWork(G))X.act(G,'rest');else if(G.will<25)X.act(G,'walk');else X.act(G,'study',.6)}assert.equal(ex,6);assert.equal(new Set(X.exam(G,4)).size,20)});
test('기출에서 틀린 단원이 먼저 나온다',()=>{const G=X.fresh();G.focus.m7=2;assert.equal(X.next(G,'m'),'m7')});
test('낱말 문제에는 정답 뜻이 하나뿐이다',()=>{for(let s=1;s<60;s++)for(const w of X.words(X.fresh(),W,10,'2027-01-01',s)){assert.equal(new Set(w.c).size,4);assert.equal(w.c[w.a],W.find(x=>x[0]===w.w)[1])}});
test('그림과 인물 파일이 모두 있다',()=>{const f=readdirSync(new URL('./img',import.meta.url));for(const k in CAST){assert.ok(f.includes(k+'.png'));assert.equal(CAST[k].b.length,3)}for(const u of Object.values(X.UNITS))for(const q of u.fixed)if(q.img)assert.ok(f.includes(q.img+'.jpg'));assert.ok(OPEN.every(([w])=>CAST[w]));assert.ok(PAST.links.every(([,u])=>u.startsWith('https://')))});
/** 새 수학 문항: 풀이 공식을 모르는 검산기가 숫자 조건만 보고 구한 답과 맞춘다 */
const near=(x,v)=>x.c?(typeof v==='string'?v===x.c[0]:Math.abs(v-Number(x.c[0]))<3e-4):Math.abs(v-x.n)<.01;
const tex=(x,v)=>x.c?String(v)===x.c[0].replaceAll('$',''):v===x.n;
const sweep=(D,V,ok)=>{let n=0;for(const id in D)for(const k of ['gens','hard']){const G=D[id][k]||[],C=k==='gens'&&Array.isArray(V[id])?V[id]:V[id]?.[k]||[];assert.equal(C.length,G.length,id+k);G.forEach((g,i)=>{const S=new Set;for(let s=1;s<=60;s++){const x=g(rng(s*7919));S.add(x.q);assert.ok(ok(x,C[i](x.p)),`${id} ${k}${i} 시드 ${s}: ${x.c?x.c[0]:x.n} / ${C[i](x.p)}`);if(!x.c)assert.ok(Number.isInteger(x.n)&&x.n<(id[0]==='b'?1e5:1000),id+k+i);n++}assert.ok(S.size>=8,id+k+i+' 종류 '+S.size)})}return n};
test('새 수학 앞 단원 검산',()=>sweep(MA,CA,same));
test('새 수학 뒤 단원 검산',()=>sweep(MB,CB,near));
test('기초 수학 검산',()=>sweep(Object.fromEntries(B1.map(u=>[u.id,u])),C1,tex));
test('긴 지문은 한 편의 문항을 차례로 내고, 다음에는 다른 지문을 낸다',()=>{for(const u of Object.values(X.UNITS).filter(u=>u.sets?.length)){const G=X.fresh(),a=X.session(G,u.id,5,'2027-01-01',3),A=a.map(i=>X.item(i));assert.ok(A.length>=4&&new Set(A.map(i=>i.s)).size===1,u.id);X.record(G,a.map(id=>({id,ok:true})),'2027-01-01');const b=X.session(G,u.id,5,'2027-01-02',3);assert.notEqual(X.item(b[0]).s,A[0].s,u.id)}});
test('건너뛴 기초 단원은 다음 단원에 나오지 않는다',()=>{const G=X.fresh();const a=X.next(G,'m');assert.equal(a,'b1');G.skip.b1=1;assert.equal(X.next(G,'m'),'b2')});
test('푼 적 없는 문제부터 나온다',()=>{const G=X.fresh(),S=new Set;for(let d=1;d<=3;d++){const q=X.session(G,'c1',5,'2027-01-0'+d,d);for(const i of q){const k=i.split(':').slice(0,3).join(':');assert.ok(!S.has(k),k);S.add(k)}X.record(G,q.map(id=>({id,ok:true})),'2027-01-0'+d)}});
