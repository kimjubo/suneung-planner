// 수학: 대수, 미적분Ⅰ, 확률과 통계. 문제는 숫자가 매번 바뀌는 생성기다.
// 생성기는 {q, n(단답) 또는 c(선택지, 첫 번째가 정답), why, p(검산용 값)}을 돌려준다.
const T=String.raw;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const F=n=>n<2?1:n*F(n-1);
/** 내림차순 계수로 다항식을 쓴다 */
export function poly(cs,x='x'){
 let s='';const d=cs.length-1;
 cs.forEach((c,i)=>{if(!c)return;const e=d-i,a=Math.abs(c);s+=(c<0?'-':s?'+':'')+(a===1&&e?'':a)+(e?x+(e>1?'^{'+e+'}':''):'')});
 return s||'0';
}
const sg=n=>n<0?`${n}`:`+${n}`;

export default [
{id:'m1',t:'지수와 로그',code:'12대수01-01~05',goal:'거듭제곱근과 로그의 성질로 식을 계산한다.',
 lesson:[T`지수는 곱셈을 덧셈으로 바꾸는 도구야. $a^m a^n=a^{m+n}$, $(a^m)^n=a^{mn}$, $a^{\frac{m}{n}}=\sqrt[n]{a^m}$.`,T`로그는 "몇 제곱이야?"라는 질문이야. $\log_a b=c$는 $a^c=b$와 같은 말이야.`,T`$\log_a x+\log_a y=\log_a xy$, $\log_a x-\log_a y=\log_a\frac{x}{y}$, $\log_{a^m}b^n=\frac{n}{m}\log_a b$.`],
 pit:T`$\log_a(x+y)$는 쪼갤 수 없어. 쪼개지는 건 곱과 나눗셈뿐이야.`,
 gens:[
 r=>{const b=r.pick([2,3]),k=r.pick([2,3]),p=r.pick([1,2,4].filter(v=>gcd(v,k)===1)),t=b===3&&p>2?1:r.int(1,2),n=b**(p*t);return {q:T`$\left(${b}^{${k*t}}\right)^{\frac{${p}}{${k}}}$의 값은?`,n,why:T`지수끼리 곱하면 $${k*t}\times\frac{${p}}{${k}}=${p*t}$이므로 $${b}^{${p*t}}=${n}$.`,p:{b,k,t,p}}},
 r=>{const b=r.pick([2,3]),c=r.pick([5,7]),i=r.int(1,3),j=r.int(1,3);return {q:T`$\log_{${b}}${b**i*c}+\log_{${b}}\frac{${b**j}}{${c}}$의 값은?`,n:i+j,why:T`로그의 합은 곱으로 묶여. $\log_{${b}}\left(${b**i*c}\times\frac{${b**j}}{${c}}\right)=\log_{${b}}${b**(i+j)}=${i+j}$.`,p:{b,c,i,j}}},
 r=>{const b=r.pick([2,3,5]),k=r.pick(b===5?[1,3]:[3,5]),n=b**k;return {q:T`$\log_{${b*b}}x=\frac{${k}}{2}$일 때, $x$의 값은?`,n,why:T`$x=${b*b}^{\frac{${k}}{2}}=\left(${b}^2\right)^{\frac{${k}}{2}}=${b}^{${k}}=${n}$.`,p:{b,k}}}]},
{id:'m2',t:'지수·로그함수',code:'12대수01-06~08',goal:'그래프의 성질로 방정식, 부등식, 최대·최소를 푼다.',
 lesson:[T`밑이 1보다 크면 $y=a^x$와 $y=\log_a x$는 둘 다 오른쪽으로 갈수록 커져. 밑이 0과 1 사이면 반대야.`,T`방정식은 밑을 같게 만들고 지수끼리 비교해. $a^{f(x)}=a^{g(x)}$이면 $f(x)=g(x)$.`,T`로그는 진수가 양수라는 조건부터 적어 둬.`],
 pit:'밑이 1보다 작으면 부등호 방향이 뒤집혀. 로그 부등식에서는 진수 조건을 빼먹기 쉬워.',
 gens:[
 r=>{const b=r.pick([2,3]),p=r.int(3,5),x=r.int(1,5),a=(p-2)*x;return {q:T`방정식 $${b}^{${p}x-${a}}=${b*b}^{x}$의 해는?`,n:x,why:T`$${b*b}^x=${b}^{2x}$이므로 $${p}x-${a}=2x$, 따라서 $x=${x}$.`,p:{b,p,a}}},
 r=>{const b=r.pick([2,3]),p=r.int(1,3),q=r.int(1,6),l=p-1,h=p+r.int(1,3),n=b**(h-p)+q;return {q:T`닫힌구간 $[${l},\,${h}]$에서 함수 $y=${b}^{x-${p}}+${q}$의 최댓값은?`,n,why:T`밑이 1보다 커서 증가함수야. $x=${h}$일 때 최대이고 $${b}^{${h-p}}+${q}=${n}$.`,p:{b,p,q,l,h}}},
 r=>{const b=r.pick([2,3]),k=r.int(2,b===2?4:3),p=r.int(1,9),n=b**k;return {q:T`부등식 $\log_{${b}}(x-${p})\le ${k}$를 만족시키는 정수 $x$의 개수는?`,n,why:T`진수 조건 $x>${p}$와 $x-${p}\le ${n}$을 함께 쓰면 $${p}<x\le ${p+n}$. 정수는 ${n}개야.`,p:{b,k,p}}}]},
{id:'m3',t:'삼각함수',code:'12대수02-01~03',goal:'삼각함수의 값과 그래프, 사인법칙과 코사인법칙을 쓴다.',lab:'unit',
 lesson:[T`반지름이 1인 원 위의 점 $(\cos\theta,\sin\theta)$만 떠올리면 돼. $180^\circ=\pi$.`,T`$y=a\sin bx+c$의 최댓값은 $|a|+c$, 주기는 $\frac{2\pi}{|b|}$야.`,T`코사인법칙 $a^2=b^2+c^2-2bc\cos A$, 사인법칙 $\frac{a}{\sin A}=2R$.`],
 pit:T`둘째 사분면에서 $\cos$은 음수야. 부호는 단위원을 그려서 정해.`,
 gens:[
 r=>{const [f,d,x,v]=r.pick([['\\sin',150,'\\frac{5\\pi}{6}','\\frac{1}{2}'],['\\cos',120,'\\frac{2\\pi}{3}','-\\frac{1}{2}'],['\\sin',240,'\\frac{4\\pi}{3}','-\\frac{\\sqrt3}{2}'],['\\cos',330,'\\frac{11\\pi}{6}','\\frac{\\sqrt3}{2}'],['\\sin',315,'\\frac{7\\pi}{4}','-\\frac{\\sqrt2}{2}'],['\\cos',45,'\\frac{\\pi}{4}','\\frac{\\sqrt2}{2}'],['\\sin',120,'\\frac{2\\pi}{3}','\\frac{\\sqrt3}{2}'],['\\cos',225,'\\frac{5\\pi}{4}','-\\frac{\\sqrt2}{2}']]);const all=['-\\frac{\\sqrt3}{2}','-\\frac{\\sqrt2}{2}','-\\frac{1}{2}','\\frac{1}{2}','\\frac{\\sqrt2}{2}','\\frac{\\sqrt3}{2}'];const o=r.shuffle(all.filter(z=>z!==v)).slice(0,4);return {q:T`$${f}${x}$의 값은?`,c:[v,...o].map(z=>'$'+z+'$'),why:T`$${x}=${d}^\circ$야. 단위원에서 ${f==='\\sin'?'높이':'가로 좌표'}를 읽으면 $${v}$.`,p:{f,d,v}}},
 r=>{const a=r.int(2,5),b=r.int(2,6),c=r.int(1,5);return {q:T`함수 $y=${a}\sin ${b}x+${c}$의 최댓값을 $M$, 주기를 $T$라 할 때, $\frac{2\pi M}{T}$의 값은?`,n:(a+c)*b,why:T`$M=${a}+${c}=${a+c}$, $T=\frac{2\pi}{${b}}$이므로 $\frac{2\pi}{T}=${b}$. 곱하면 ${(a+c)*b}.`,p:{a,b,c}}},
 r=>{const b=r.int(2,8),c=r.int(2,8),w=r.pick([60,120]),n=b*b+c*c+(w===60?-1:1)*b*c;return {q:T`삼각형 $ABC$에서 $\overline{AB}=${c}$, $\overline{AC}=${b}$, $A=${w}^\circ$일 때, $\overline{BC}^2$의 값은?`,n,why:T`코사인법칙으로 $${b}^2+${c}^2-2\cdot${b}\cdot${c}\cos${w}^\circ=${n}$. $\cos${w}^\circ=${w===60?'':'-'}\frac12$이야.`,p:{b,c,w}}},
 r=>{const R=r.int(3,15),[w,m,z]=r.pick([[30,1,'\\frac12'],[150,1,'\\frac12'],[45,2,'\\frac{\\sqrt2}{2}'],[135,2,'\\frac{\\sqrt2}{2}'],[60,3,'\\frac{\\sqrt3}{2}'],[120,3,'\\frac{\\sqrt3}{2}']]),n=m*R*R;return {q:T`반지름이 $${R}$인 원에 내접하는 삼각형 $ABC$에서 $A=${w}^\circ$일 때, $\overline{BC}^2$의 값은?`,n,why:T`사인법칙으로 $\overline{BC}=2R\sin A=2\cdot${R}\cdot${z}$. 제곱하면 $${n}$.`,p:{R,w}}}]},
{id:'m4',t:'등차·등비수열',code:'12대수03-01~03',goal:'일반항과 합을 구한다.',
 lesson:[T`등차수열은 같은 걸 더해. $a_n=a+(n-1)d$, $S_n=\frac{n(a_1+a_n)}{2}$.`,T`등비수열은 같은 걸 곱해. $a_n=ar^{n-1}$, $S_n=\frac{a(r^n-1)}{r-1}$.`,T`두 항을 알면 차이로 $d$를 바로 구해. $a_q-a_p=(q-p)d$.`],
 pit:T`$n$번째 항에는 공차를 $n$번이 아니라 $n-1$번 더해.`,
 gens:[
 r=>{const a=r.int(1,9),d=r.int(2,6),p=r.int(2,4),q=p+r.int(2,4),s=q+r.int(2,5),t=n=>a+(n-1)*d;return {q:T`등차수열 $\{a_n\}$에서 $a_{${p}}=${t(p)}$, $a_{${q}}=${t(q)}$일 때, $a_{${s}}$의 값은?`,n:t(s),why:T`$${q-p}d=${t(q)-t(p)}$이므로 $d=${d}$. $a_{${s}}=a_{${q}}+${s-q}\cdot${d}=${t(s)}$.`,p:{a,d,s}}},
 r=>{const a=r.int(1,5),k=r.pick([2,3]),m=r.int(4,k===2?7:5),n=a*(k**m-1)/(k-1);return {q:T`첫째항이 $${a}$, 공비가 $${k}$인 등비수열의 첫째항부터 제$${m}$항까지의 합은?`,n,why:T`$\frac{${a}(${k}^{${m}}-1)}{${k}-1}=${n}$.`,p:{a,k,m}}},
 r=>{const d=r.int(3,6),k=r.int(4,12),e=r.int(1,d-1),a=d*k+e;return {q:T`첫째항이 $${a}$, 공차가 $-${d}$인 등차수열의 첫째항부터 제$n$항까지의 합이 최대가 되는 $n$의 값은?`,n:k+1,why:T`양수인 항까지만 더하면 최대야. $${a}-${d}(n-1)>0$에서 $n-1\le ${k}$, 즉 $n=${k+1}$.`,p:{a,d}}}]},
{id:'m5',t:'수열의 합과 귀납법',code:'12대수03-04~07',goal:'∑ 계산, 여러 가지 수열의 합, 귀납적 정의를 다룬다.',
 lesson:[T`$\sum_{k=1}^n k=\frac{n(n+1)}{2}$, $\sum_{k=1}^n c=cn$. 더하기는 나눠서 계산할 수 있어.`,T`$\frac{1}{k(k+1)}=\frac1k-\frac1{k+1}$처럼 쪼개면 가운데가 다 지워져.`,T`$S_n$을 알면 $a_n=S_n-S_{n-1}\ (n\ge2)$. 귀납적 정의는 겁내지 말고 하나씩 넣어 봐.`],
 pit:T`$a_n=S_n-S_{n-1}$은 $n\ge2$에서만 써. $a_1=S_1$은 따로 확인해.`,
 gens:[
 r=>{const n=r.int(5,12),p=r.int(2,5),q=r.int(-4,6)||3,v=p*n*(n+1)/2+q*n;return {q:T`$\sum_{k=1}^{${n}}(${p}k${sg(q)})$의 값은?`,n:v,why:T`$${p}\cdot\frac{${n}\cdot${n+1}}{2}${sg(q)}\cdot${n}=${v}$.`,p:{n,p,q}}},
 r=>{const n=r.int(6,40);return {q:T`$\sum_{k=1}^{${n}}\frac{1}{k(k+1)}=\frac{q}{p}$일 때, $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수)`,n:2*n+1,why:T`$1-\frac1{${n+1}}=\frac{${n}}{${n+1}}$이므로 합은 ${2*n+1}.`,p:{n}}},
 r=>{const a=r.int(1,4),p=r.int(2,3),q=r.int(1,4);let v=a;const L=[a];for(let i=0;i<3;i++){v=p*v+q;L.push(v)}return {q:T`수열 $\{a_n\}$이 $a_1=${a}$, $a_{n+1}=${p}a_n+${q}$를 만족시킬 때, $a_4$의 값은?`,n:v,why:T`하나씩 넣으면 $${L.join(',\\ ')}$.`,p:{a,p,q}}},
 r=>{const c=r.int(1,6),m=r.int(4,12),n=2*m-1+c;return {q:T`수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합이 $S_n=n^2+${c===1?'':c}n$일 때, $a_{${m}}$의 값은?`,n,why:T`$S_{${m}}-S_{${m-1}}=${m*m+c*m}-${(m-1)**2+c*(m-1)}=${n}$.`,p:{c,m}}}]},
{id:'m6',t:'함수의 극한과 연속',code:'12미적Ⅰ01-01~04',goal:'극한값을 구하고 연속 조건을 쓴다.',
 lesson:[T`극한은 그 점의 값이 아니라 그 점에 다가갈 때 향하는 값이야.`,T`$\frac00$ 꼴은 인수분해해서 원인을 지워. $\frac\infty\infty$ 꼴은 최고차항만 남겨.`,T`$x=a$에서 연속이라는 말은 왼쪽 극한, 오른쪽 극한, 함숫값이 모두 같다는 뜻이야.`],
 pit:'약분은 극한에서만 되는 거야. 그 점의 함숫값은 따로 주어져.',
 gens:[
 r=>{const a=r.int(1,6);let b;do b=r.int(-6,6);while(b===a||!b);const n=a-b;return {q:T`$\lim_{x\to ${a}}\frac{${poly([1,-(a+b),a*b])}}{x-${a}}$의 값은?`,n,why:T`분자가 $(x-${a})(x${sg(-b)})$로 인수분해돼. 약분하고 $x=${a}$를 넣으면 ${n}.`,p:{a,b}}},
 r=>{const a=r.int(1,5),m=r.int(2,9),n=m*a-a*a;return {q:T`함수 $f(x)=\begin{cases}x^2+k & (x<${a})\\ ${m}x & (x\ge ${a})\end{cases}$가 실수 전체에서 연속일 때, 상수 $k$의 값은?`,n,why:T`$${a}^2+k=${m}\cdot${a}$이어야 하므로 $k=${n}$.`,p:{a,m}}},
 r=>{const q=r.int(1,4),t=r.int(2,7),b=r.int(1,9),c=r.int(1,9);return {q:T`$\lim_{x\to\infty}\frac{${poly([q*t,-b,c])}}{${poly([q,b,0])}}$의 값은?`,n:t,why:T`분모와 분자를 $x^2$으로 나누면 나머지는 0으로 가고 $\frac{${q*t}}{${q}}=${t}$만 남아.`,p:{q,t,b,c}}}]},
{id:'m7',t:'미분계수와 도함수',code:'12미적Ⅰ02-01~05',goal:'미분계수의 뜻을 알고 다항함수를 미분한다.',lab:'tangent',
 lesson:[T`미분계수는 한 점에서의 기울기야. $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$.`,T`$(x^n)'=nx^{n-1}$, $(fg)'=f'g+fg'$.`,T`접선의 방정식은 $y-f(a)=f'(a)(x-a)$.`],
 pit:T`$\frac{f(a+2h)-f(a)}{h}$는 $f'(a)$가 아니라 $2f'(a)$야. 분자와 분모의 변화량을 맞춰.`,
 gens:[
 r=>{const a=r.int(1,3),b=r.int(-4,4),c=r.int(-5,5),d=r.int(1,9),x=r.int(1,3),n=3*a*x*x+2*b*x+c;return {q:T`함수 $f(x)=${poly([a,b,c,d])}$에 대하여 $f'(${x})$의 값은?`,n,why:T`$f'(x)=${poly([3*a,2*b,c])}$에 $x=${x}$를 넣으면 ${n}.`,p:{cs:[a,b,c,d],x}}},
 r=>{const b=r.int(1,5),a=r.int(1,4),k=r.int(2,4),n=k*(2*a+b);return {q:T`함수 $f(x)=${poly([1,b,0])}$에 대하여 $\lim_{h\to0}\frac{f(${a}+${k}h)-f(${a})}{h}$의 값은?`,n,why:T`$${k}f'(${a})$와 같아. $f'(${a})=${2*a+b}$이므로 ${n}.`,p:{a,b,k}}},
 r=>{const a=r.pick([-2,-1,1,2]),p=r.int(-4,4),q=r.int(1,9),n=q-2*a**3;return {q:T`곡선 $y=${poly([1,0,p,q])}$ 위의 $x=${a}$인 점에서의 접선의 $y$절편은?`,n,why:T`기울기는 ${3*a*a+p}, 접점의 $y$좌표는 ${a**3+p*a+q}. $x=0$을 넣으면 ${n}.`,p:{a,p,q}}},
 r=>{const p=r.int(1,6),q=r.int(1,6),a=r.int(1,3),n=2*a*(a+q)+a*a+p;return {q:T`함수 $f(x)=(x^2+${p})(x+${q})$에 대하여 $f'(${a})$의 값은?`,n,why:T`곱의 미분법으로 $2x(x+${q})+(x^2+${p})$. $x=${a}$를 넣으면 ${n}.`,p:{a,p,q}}}]},
{id:'m8',t:'도함수의 활용',code:'12미적Ⅰ02-06~10',goal:'증가·감소, 극값, 방정식의 실근, 속도와 가속도를 다룬다.',
 lesson:[T`$f'(x)>0$이면 올라가고 $f'(x)<0$이면 내려가. 부호가 바뀌는 곳이 극값이야.`,T`방정식 $f(x)=k$의 실근 개수는 그래프와 수평선이 만나는 점의 개수야.`,T`위치를 미분하면 속도, 속도를 미분하면 가속도. 방향이 바뀌는 순간은 속도의 부호가 바뀔 때야.`],
 pit:T`$f'(a)=0$이어도 극값이 아닐 수 있어. $y=x^3$의 $x=0$이 그래.`,
 gens:[
 r=>{const a=r.int(1,3),c=r.int(-5,9),n=2*a**3+c;return {q:T`함수 $f(x)=${poly([1,0,-3*a*a,c])}$의 극댓값은?`,n,why:T`$f'(x)=3(x-${a})(x+${a})$이므로 $x=-${a}$에서 극대. 값은 ${n}.`,p:{a,c}}},
 r=>{const a=r.int(1,3),c=r.int(1,9),z=r.pick([0,1]),lo=c-2*a**3,hi=c+2*a**3,n=hi-(z?Math.max(0,lo):lo)-1;return {q:T`방정식 $x^3-${3*a*a}x+${c}=k$가 서로 다른 세 실근을 갖도록 하는 ${z?'자연수':'정수'} $k$의 개수는?`,n,why:T`곡선 $y=x^3-${3*a*a}x+${c}$와 직선 $y=k$가 세 점에서 만나야 해. 극솟값 $${lo}$와 극댓값 $${hi}$ 사이의 ${z?'자연수':'정수'}는 ${n}개야.`,p:{a,c,z}}},
 r=>{const u=r.int(1,4),w=u+2*r.int(1,3);return {q:T`수직선 위를 움직이는 점 $P$의 시각 $t\,(t\ge0)$에서의 위치 $x$가 $x=${poly([1,-3*(u+w)/2,3*u*w,0],'t')}$이다. 점 $P$의 운동 방향이 두 번째로 바뀌는 시각은?`,n:w,why:T`속도는 $3(t-${u})(t-${w})$. 부호가 두 번째로 바뀌는 때는 $t=${w}$.`,p:{u,w}}},
 r=>{const a=r.int(0,4),b=a+2*r.int(1,4),p=r.int(1,5);return {q:T`함수 $f(x)=${poly([1,p,0])}$에 대하여 닫힌구간 $[${a},\,${b}]$에서 평균값 정리를 만족시키는 실수 $c$의 값은?`,n:(a+b)/2,why:T`평균변화율은 ${a+b+p}이고 $2c+${p}=${a+b+p}$이므로 $c=${(a+b)/2}$.`,p:{a,b,p}}}]},
{id:'m9',t:'부정적분과 정적분',code:'12미적Ⅰ03-01~04',goal:'적분이 미분의 반대임을 알고 정적분을 계산한다.',
 lesson:[T`$\int x^n dx=\frac{1}{n+1}x^{n+1}+C$. 상수 $C$는 조건 하나로 정해져.`,T`$\int_a^b f(x)dx=F(b)-F(a)$.`,T`$\frac{d}{dx}\int_a^x f(t)dt=f(x)$. 위끝과 아래끝이 같으면 적분값은 0이야.`],
 pit:T`구간이 $[-a,a]$면 홀수 차수 항은 통째로 0이야. 계산하기 전에 지워.`,
 gens:[
 r=>{const p=r.int(-3,4),q=r.int(-5,5),c=r.int(1,9),a=r.int(1,3),n=a**3+p*a*a+q*a+c;return {q:T`함수 $f(x)$에 대하여 $f'(x)=${poly([3,2*p,q])}$이고 $f(0)=${c}$일 때, $f(${a})$의 값은?`,n,why:T`$f(x)=${poly([1,p,q,c])}$이므로 $f(${a})=${n}$.`,p:{p,q,c,a}}},
 r=>{const p=r.int(-2,4),q=r.int(-3,5),a=r.int(1,4),n=a**3+p*a*a+q*a;return {q:T`$\int_0^{${a}}(${poly([3,2*p,q])})\,dx$의 값은?`,n,why:T`$\left[${poly([1,p,q,0])}\right]_0^{${a}}=${n}$.`,p:{p,q,a}}},
 r=>{const a=r.int(1,3),k=r.int(2,9),c=r.int(1,6),n=2*a**3+2*c*a;return {q:T`$\int_{-${a}}^{${a}}(x^3+3x^2-${k}x+${c})\,dx$의 값은?`,n,why:T`홀수 차수는 0이 되고 $2\int_0^{${a}}(3x^2+${c})dx=${n}$만 남아.`,p:{a,k,c}}},
 r=>{const a=r.int(1,3),p=r.int(1,5),b=r.int(2,6),k=a*a+p*a;return {q:T`연속함수 $f(x)$가 모든 실수 $x$에 대하여 $\int_{${a}}^{x}f(t)\,dt=${poly([1,p,-k])}$를 만족시킬 때, $f(${b})$의 값은?`,n:2*b+p,why:T`양변을 미분하면 $f(x)=2x+${p}$. $f(${b})=${2*b+p}$.`,p:{p,b}}}]},
{id:'m10',t:'정적분의 활용',code:'12미적Ⅰ03-05~06',goal:'넓이와 움직인 거리를 적분으로 구한다.',
 lesson:[T`넓이는 위 함수에서 아래 함수를 빼고 적분해.`,T`이차함수와 직선이 $x=\alpha,\beta$에서 만나면 넓이는 $\frac{|a|(\beta-\alpha)^3}{6}$.`,T`속도를 그냥 적분하면 위치의 변화, 절댓값을 씌워 적분하면 움직인 거리야.`],
 pit:'거리를 물었는데 위치 변화를 구하는 실수가 많아. 속도의 부호가 바뀌는 곳에서 나눠.',
 gens:[
 r=>{const a=r.int(1,6);return {q:T`곡선 $y=6x^2-${6*a}x$와 $x$축으로 둘러싸인 부분의 넓이는?`,n:a**3,why:T`$x=0,\ ${a}$에서 만나고 넓이는 $\frac{6\cdot${a}^3}{6}=${a**3}$.`,p:{a}}},
 r=>{const a=r.int(2,7);return {q:T`곡선 $y=x^2$과 직선 $y=${a}x$로 둘러싸인 부분의 넓이를 $S$라 할 때, $6S$의 값은?`,n:a**3,why:T`$S=\int_0^{${a}}(${a}x-x^2)dx=\frac{${a**3}}{6}$.`,p:{a}}},
 r=>{const a=r.int(1,4),b=a+r.int(1,4),n=a*a+(b-a)**2;return {q:T`수직선 위를 움직이는 점의 시각 $t$에서의 속도가 $v(t)=2t-${2*a}$일 때, $t=0$에서 $t=${b}$까지 움직인 거리는?`,n,why:T`$t=${a}$에서 방향이 바뀌어. 앞부분 ${a*a}, 뒷부분 ${(b-a)**2}를 더하면 ${n}.`,p:{a,b}}}]},
{id:'m11',t:'경우의 수',code:'12확통01-01~03',goal:'같은 것이 있는 순열, 중복조합, 이항정리를 쓴다.',
 lesson:[T`같은 것이 섞인 줄 세우기는 전체를 $n!$로 세고 같은 것끼리 자리 바꾼 수로 나눠.`,T`똑같은 물건을 서로 다른 칸에 나눠 담는 건 중복조합이야. ${'$'}{}_n\mathrm{H}_r={}_{n+r-1}\mathrm{C}_r$.`,T`$(a+b)^n$의 전개식에서 $a^{n-r}b^r$의 계수는 ${'$'}{}_n\mathrm{C}_r$.`],
 pit:'"자연수"인지 "음이 아닌 정수"인지 꼭 봐. 자연수면 하나씩 먼저 나눠 주고 시작해.',
 gens:[
 r=>{const a=r.int(2,4),b=r.int(1,3),c=r.int(1,2),n=F(a+b+c)/F(a)/F(b)/F(c);return {q:T`문자 $a$ ${a}개, $b$ ${b}개, $c$ ${c}개를 모두 일렬로 나열하는 경우의 수는?`,n,why:T`$\frac{${a+b+c}!}{${a}!\,${b}!\,${c}!}=${n}$.`,p:{a,b,c}}},
 r=>{const z=r.pick([0,1]),s=r.int(5,12),n=z?C(s-1,2):C(s+2,2);return {q:T`방정식 $x+y+z=${s}$를 만족시키는 ${z?'자연수':'음이 아닌 정수'} $x,\ y,\ z$의 모든 순서쌍 $(x,y,z)$의 개수는?`,n,why:z?T`하나씩 먼저 주면 남는 건 ${s-3}개. ${'$'}{}_3\mathrm{H}_{${s-3}}={}_{${s-1}}\mathrm{C}_2=${n}$.`:T`${'$'}{}_3\mathrm{H}_{${s}}={}_{${s+2}}\mathrm{C}_2=${n}$.`,p:{z,s}}},
 r=>{const a=r.int(1,3),n=r.int(4,6),k=r.int(2,n-1),v=C(n,k)*a**(n-k);return {q:T`다항식 $(x+${a})^{${n}}$의 전개식에서 $x^{${k}}$의 계수는?`,n:v,why:T`${'$'}{}_{${n}}\mathrm{C}_{${k}}\times ${a}^{${n-k}}=${v}$.`,p:{a,n,k}}}]},
{id:'m12',t:'확률',code:'12확통02-01~06',goal:'여사건, 조건부확률, 독립을 구분해서 쓴다.',
 lesson:[T`"적어도"가 보이면 전체에서 반대 경우를 빼.`,T`조건부확률 $P(A|B)=\frac{P(A\cap B)}{P(B)}$. 분모가 전체가 아니라 $B$로 줄어들어.`,T`독립이면 $P(A\cap B)=P(A)P(B)$. 덧셈정리는 $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`],
 pit:'독립과 배반은 다른 말이야. 배반이면 같이 일어날 수가 없어.',
 gens:[
 r=>{const a=r.int(2,5),b=r.int(2,5),t=C(a+b,2),u=t-C(b,2),g=gcd(u,t);return {q:T`흰 공 ${a}개, 검은 공 ${b}개가 든 주머니에서 임의로 2개를 동시에 꺼낼 때, 적어도 하나가 흰 공일 확률은 $\frac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수)`,n:(u+t)/g,why:T`$1-\frac{${C(b,2)}}{${t}}=\frac{${u/g}}{${t/g}}$이므로 ${(u+t)/g}.`,p:{a,b}}},
 r=>{const a=r.int(5,15),b=r.int(5,15),c=r.int(5,15),d=r.int(5,15),g=gcd(a,a+c);return {q:T`어느 반에서 버스로 통학하는 학생은 남학생 ${a}명, 여학생 ${c}명이고, 걸어서 통학하는 학생은 남학생 ${b}명, 여학생 ${d}명이다. 임의로 뽑은 학생이 버스로 통학할 때, 그 학생이 남학생일 확률은 $\frac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수)`,n:(2*a+c)/g,why:T`버스 통학생 ${a+c}명만 보면 돼. $\frac{${a}}{${a+c}}=\frac{${a/g}}{${(a+c)/g}}$이므로 ${(2*a+c)/g}.`,p:{a,b,c,d}}},
 r=>{const a=r.int(2,5),b=r.int(2,5),u=a+b-1,t=a*b,g=gcd(u,t);return {q:T`두 사건 $A$, $B$가 서로 독립이고 $P(A)=\frac1{${a}}$, $P(B)=\frac1{${b}}$일 때, $P(A\cup B)=\frac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수)`,n:(u+t)/g,why:T`$\frac1{${a}}+\frac1{${b}}-\frac1{${t}}=\frac{${u/g}}{${t/g}}$이므로 ${(u+t)/g}.`,p:{a,b}}}]},
{id:'m13',t:'통계',code:'12확통03-01~07',goal:'이산확률변수, 이항분포, 정규분포, 모평균 추정을 다룬다.',
 lesson:[T`평균은 값에 확률을 곱해 다 더한 것. $E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$.`,T`이항분포 $B(n,p)$의 평균은 $np$, 분산은 $np(1-p)$.`,T`정규분포는 $Z=\frac{X-m}{\sigma}$로 바꿔서 표를 읽어. 신뢰구간의 길이는 $2\times1.96\times\frac{\sigma}{\sqrt n}$ (신뢰도 95%).`],
 pit:T`표본평균의 표준편차는 $\sigma$가 아니라 $\frac{\sigma}{\sqrt n}$이야.`,
 gens:[
 r=>{const m=r.pick([2,3,4]),k=r.int(2,9),n=m*m*k;return {q:T`확률변수 $X$가 이항분포 $B\left(${n},\,\frac1{${m}}\right)$을 따를 때, $E(X)+V(X)$의 값은?`,n:m*k+(m-1)*k,why:T`$E(X)=${m*k}$, $V(X)=${m*k}\times\frac{${m-1}}{${m}}=${(m-1)*k}$.`,p:{n,m}}},
 r=>{const Z={'1.0':3413,'1.5':4332,'2.0':4772},ks=Object.keys(Z),[u,w]=r.shuffle(ks),m=10*r.int(4,9),s=r.pick([4,6,8]),v=Z[u]+Z[w],f=x=>(x/1e4).toFixed(4);const o=[...new Set([Z[u]+5000,Z[w]+5000,Math.abs(Z[u]-Z[w]),2*Z[u],2*Z[w]])].filter(x=>x!==v).slice(0,4);return {q:T`확률변수 $X$가 평균이 $${m}$, 표준편차가 $${s}$인 정규분포를 따를 때, $P(${m-s*u}\le X\le ${m+s*w})$의 값은? (단, $P(0\le Z\le1)=0.3413$, $P(0\le Z\le1.5)=0.4332$, $P(0\le Z\le2)=0.4772$)`,c:[v,...o].map(f),why:T`표준화하면 $P(-${u}\le Z\le ${w})=${f(Z[u])}+${f(Z[w])}=${f(v)}$.`,p:{u,w,v}}},
 r=>{const k=r.int(1,6);return {q:T`모표준편차가 $${5*k}$인 정규분포를 따르는 모집단에서 크기가 49인 표본을 임의추출하여 구한 모평균 $m$에 대한 신뢰도 95%의 신뢰구간이 $a\le m\le b$이다. $10(b-a)$의 값은? (단, $P(|Z|\le1.96)=0.95$)`,n:28*k,why:T`$b-a=2\times1.96\times\frac{${5*k}}{7}=${(2.8*k).toFixed(1)}$.`,p:{k}}},
 r=>{const a=r.int(1,4),b=r.int(1,4),c=r.int(1,4),t=a+b+c,fr=v=>{const g=gcd(v,t);return `\\frac{${v/g}}{${t/g}}`};return {q:T`확률변수 $X$가 갖는 값이 1, 2, 3이고 $P(X=1)=${fr(a)}$, $P(X=2)=${fr(b)}$, $P(X=3)=${fr(c)}$일 때, $E(${t}X)$의 값은?`,n:a+2*b+3*c,why:T`$${t}\left(1\cdot\frac{${a}}{${t}}+2\cdot\frac{${b}}{${t}}+3\cdot\frac{${c}}{${t}}\right)=${a+2*b+3*c}$.`,p:{a,b,c}}}]}
];
