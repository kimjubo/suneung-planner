// 수학 심화 자료 (대수 m1~m5, 미적분Ⅰ m6~m7). 개념 정리(notes), 2~3점형 틀(gens), 4점형 틀(hard).
// 틀은 {q, n(단답) 또는 c(선택지, 첫 번째가 정답), why, p(검산용 값), svg?, alt?}을 돌려준다. 검산은 math-a.check.js.
const T=String.raw;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const sum=(a,b,f)=>{let s=0;for(let k=a;k<=b;k++)s+=f(k);return s};
const sg=n=>n<0?`${n}`:`+${n}`;
/** 1과 -1을 숨긴 계수 */
const co=n=>n===1?'':n===-1?'-':`${n}`;
/** 내림차순 계수로 다항식을 쓴다 */
const poly=(cs,x='x')=>{let s='';const d=cs.length-1;cs.forEach((c,i)=>{if(!c)return;const e=d-i,a=Math.abs(c);s+=(c<0?'-':s?'+':'')+(a===1&&e?'':a)+(e?x+(e>1?'^{'+e+'}':''):'')});return s||'0'};
/** (x-a) 꼴 인수 */
const fx=(a,x='x')=>a===0?x:`(${x}${sg(-a)})`;
/** 기약분수 */
const fr=(a,b)=>{const g=gcd(a,b)*(b<0?-1:1);a/=g;b/=g;return b===1?`${a}`:`${a<0?'-':''}\\frac{${Math.abs(a)}}{${b}}`};
const red=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
const par=n=>n<0?`(${n})`:`${n}`;
/** 정답 v와 겹치지 않는 오답 네 개를 붙인다 */
const opt=(v,L)=>[v,...[...new Set(L)].filter(x=>x!==v).slice(0,4)].map(z=>'$'+z+'$');
const SR='(단, $p$와 $q$는 서로소인 자연수)';
const SUB=['ㄱ','ㄴ','ㄷ','ㄱ, ㄴ','ㄱ, ㄷ','ㄴ, ㄷ','ㄱ, ㄴ, ㄷ'];
/** 참거짓 셋으로 합답형 선택지를 만든다 */
const bogi=(r,t)=>{const a=['ㄱ','ㄴ','ㄷ'].filter((_,i)=>t[i]).join(', ');return [a,...r.shuffle(SUB.filter(x=>x!==a)).slice(0,4)]};
const mask=r=>{const m=r.int(1,7);return [m&1,m&2,m&4].map(x=>!!x)};
/** 좌표평면 그림. X, Y는 좌표를 화면 위치로 바꾼다 */
const pic=(x0,x1,y0,y1,{w=560,h=340,eq=0}={})=>{const m=36;let sx=(w-2*m)/(x1-x0),sy=(h-2*m)/(y1-y0);if(eq)sx=sy=Math.min(sx,sy);
 const f1=v=>+v.toFixed(1),X=x=>f1(m+(x-x0)*sx),Y=y=>f1(h-m-(y-y0)*sy),S=[],Z=[];
 const o={X,Y,S,
  raw(s){S.push(s);return o},
  ln(a,b,c,d,k='ln'){S.push(`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" class="${k}"/>`);return o},
  ax(n='O'){const xl=X(x0)-14,xr=X(x1)+14,yb=Y(y0)+14,yt=Y(y1)-14;S.push(`<path d="M${xl} ${Y(0)}H${xr}M${xr-8} ${Y(0)-5}L${xr} ${Y(0)}L${xr-8} ${Y(0)+5}M${X(0)} ${yb}V${yt}M${X(0)-5} ${yt+8}L${X(0)} ${yt}L${X(0)+5} ${yt+8}" class="thin nf"/>`);S.push(`<text x="${xr-2}" y="${Y(0)+22}" text-anchor="middle" class="s">x</text><text x="${X(0)-14}" y="${yt+10}" text-anchor="middle" class="s">y</text>`);if(n)S.push(`<text x="${X(0)-12}" y="${Y(0)+19}" text-anchor="middle" class="s">${n}</text>`);return o},
  cv(f,a,b,k='ln',N=160){let d='',on=0;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=f(x);if(!(y>=y0-1e-9&&y<=y1+1e-9)){on=0;continue}d+=(on?'L':'M')+X(x)+' '+Y(y);on=1}S.push(`<path d="${d}" class="${k} nf"/>`);return o},
  pt(x,y,k='dot',R=5){S.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${R}" class="${k}"/>`);return o},
  tx(x,y,s,dx=0,dy=0,a='middle'){Z.push(`<text x="${f1(X(x)+dx)}" y="${f1(Y(y)+dy)}" text-anchor="${a}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" class="s">${s}</text>`);return o},
  end:()=>`<svg viewBox="0 0 ${w} ${h}" role="img">${S.join('')}${Z.join('')}</svg>`};return o};
/** 숫자 읽는 소리에 맞는 조사 (괄호나 분수처럼 화면에서 자동으로 못 고치는 자리용) */
const jo=(n,p)=>({을:['을','를'],이:['이','가'],은:['은','는'],과:['과','와']})[p]['013678'.includes(String(n).at(-1))?0:1];
/* ───── m1 지수와 로그 ───── */
// 두 근이 로그인 이차방정식: s^2>4t, t|s^2
const M1Q=[];for(let s=3;s<=24;s++)for(let t=1;4*t<s*s;t++)if(s*s%t===0&&s*s/t-2<=400)M1Q.push([s,t]);
// log_a b + log_b a, b-a=D
const M1P=[];for(const [P,Q] of [[1,2],[1,3],[2,3],[3,4],[2,5],[3,5]])for(let t=2;t**P+t**Q<=999;t++)M1P.push([P,Q,t]);
const m1={
notes:[
['거듭제곱근은 "거꾸로 가는 질문"',T`$x^n=a$를 만족시키는 $x$를 $a$의 $n$제곱근이라고 해. 실수인 것이 몇 개인지는 $n$이 홀수인지 짝수인지로 갈려.
홀수 제곱은 모든 실수를 한 번씩 만들어 내니까 $n$이 홀수면 $a$의 부호와 상관없이 딱 1개야. 짝수 제곱은 음수를 못 만들고 양수는 두 번 만들어. 그래서 $n$이 짝수면 $a>0$일 때 2개, $a=0$일 때 1개, $a<0$일 때 0개야.
예를 들어 $16$의 네제곱근 중 실수인 것은 $2$와 $-2$로 두 개지만, 기호 $\sqrt[4]{16}$은 그중 양수인 $2$만 가리켜. "네제곱근"과 "$\sqrt[4]{\ }$"를 같은 말로 읽으면 틀려.`],
['지수를 유리수까지 넓히는 이유',T`$2^3$은 2를 세 번 곱한 거지만 $2^{\frac13}$은 "$\frac13$번 곱한다"고 말할 수 없어. 대신 지수법칙 $(a^m)^n=a^{mn}$이 계속 통하도록 뜻을 정해. $\left(2^{\frac13}\right)^3=2^1$이어야 하니까 $2^{\frac13}=\sqrt[3]{2}$일 수밖에 없지.
정리하면 $a>0$일 때 $a^{\frac{m}{n}}=\sqrt[n]{a^m}$, $a^0=1$, $a^{-n}=\frac{1}{a^n}$이야. 밑이 양수라는 조건이 없으면 $(-8)^{\frac13}$과 $(-8)^{\frac26}$이 달라지는 일이 생겨서 규칙이 무너져.
풀이 순서는 언제나 같아. 근호를 전부 지수로 바꾸고, 밑을 소수로 통일하고, 지수끼리 더하거나 빼. $\sqrt[3]{4}\times2^{\frac43}=2^{\frac23}\times2^{\frac43}=2^2=4$.`],
['로그의 정의와 밑·진수 조건',T`$\log_a N$은 "$a$를 몇 제곱해야 $N$이 되는가"의 답이야. 즉 $a^x=N\iff x=\log_a N$.
조건은 외울 필요 없이 이유로 기억해. 밑 $a$가 1이면 몇 제곱을 해도 1이라 답을 정할 수 없고, 음수나 0이면 거듭제곱이 제대로 정의되지 않아. 그래서 $a>0,\ a\ne1$. 양수를 아무리 거듭제곱해도 양수니까 진수는 $N>0$.
$\log_{x-2}(9-x)$가 정의되려면 $x-2>0$, $x-2\ne1$, $9-x>0$을 모두 만족해야 해. $2<x<9$에서 $x=3$을 빼면 정수 $x$는 $4,5,6,7,8$로 다섯 개야. 밑이 1인 경우를 빼는 걸 가장 많이 잊어.`],
['로그의 성질은 지수법칙을 뒤집은 것',T`$a^m\times a^n=a^{m+n}$을 로그로 읽으면 "곱의 로그는 로그의 합"이 돼. 그래서
$$\log_a MN=\log_a M+\log_a N,\quad \log_a\frac{M}{N}=\log_a M-\log_a N,\quad \log_a M^k=k\log_a M$$
곱과 나눗셈, 거듭제곱에만 통하고 $\log_a(M+N)$은 쪼갤 수 없어. $(\log_a M)^2$과 $\log_a M^2$도 다른 값이야.
예: $\log_2 12+\log_2\frac{8}{3}=\log_2\left(12\times\frac83\right)=\log_2 32=5$. 따로따로는 정수가 아니어도 하나로 묶으면 깔끔해져.`],
['밑의 변환: 밑이 다르면 비교할 수 없다',T`밑이 서로 다른 로그는 단위가 다른 길이와 같아서 한 밑으로 맞춰야 계산이 돼.
$$\log_a b=\frac{\log_c b}{\log_c a},\qquad \log_{a^m}b^n=\frac{n}{m}\log_a b,\qquad \log_a b\times\log_b a=1$$
곱이 이어지면 분수처럼 약분돼. $\log_2 3\times\log_3 5\times\log_5 8=\log_2 8=3$이야.
예: $\log_{16} 27\times\log_9 256$은 $\frac34\log_2 3\times\frac82\log_3 2=\frac34\times4=3$. 밑과 진수의 지수를 먼저 앞으로 꺼내면 남는 건 $\log_2 3\times\log_3 2=1$뿐이지.`],
['상용로그로 큰 수 다루기',T`밑이 10인 로그를 상용로그라 하고 밑을 생략해서 $\log N$이라고 써. $10^k\le N<10^{k+1}$이면 $k\le\log N<k+1$이라서 로그값만 보고 자릿수를 알 수 있어.
$\log2=a$, $\log3=b$가 주어지면 2와 3의 곱으로 된 수는 전부 $a,\ b$로 쓸 수 있어. 5는 $\frac{10}{2}$이니까 $\log5=1-a$라는 것만 기억해.
예: $\log\frac95=\log3^2-\log5=2b-(1-a)=a+2b-1$. 5가 보이는 순간 $1-a$로 바꾸는 게 핵심이야.`],
['같은 값으로 묶인 지수: 로그로 풀까, 뒤집을까',T`$3^x=10^y=30^z=N$처럼 여러 지수식이 한 값으로 묶이면 $x=\log_3 N$으로 쓰는 것보다 뒤집어서 $\frac1x=\log_N 3$으로 쓰는 편이 좋아. 밑이 $N$으로 같아지니 바로 더할 수 있거든.
$\frac1x+\frac1y=\log_N 3+\log_N 10=\log_N 30=\frac1z$. 관계식이 한 줄에 나와.
"조건이 등호로 길게 이어지면 $N$으로 놓고 역수를 본다"를 습관으로 만들어 둬.`],
['4점 문제에서 자주 쓰는 정수 조건',T`"자연수가 되도록 하는 $n$"이 나오면 값을 $p^{\text{유리수}}$ 꼴로 바꾸는 게 먼저야. 소수 $p$에 대하여 $p^r$이 자연수일 조건은 $r$이 0 이상의 정수인 것. 그래서 문제가 "분수가 정수가 되는 조건", 결국 약수와 배수 문제로 바뀌어.
예: $\left(\sqrt[4]{3^2}\right)^n=3^{\frac n2}$이 자연수이려면 $n$이 2의 배수, $\sqrt[n]{5^{16}}=5^{\frac{16}{n}}$이 자연수이려면 $n$이 16의 약수. 둘 다 되는 2 이상의 $n$은 $2,4,8,16$이야.
부등식 $a^k\le n<a^{k+1}$ 꼴은 $k$를 고정하고 $n$의 범위를 나눠 세면 빠짐없이 셀 수 있어.`]],
gens:[
r=>{const b=r.pick([2,3,5]),m=r.int(3,5),i=r.pick([1,2,3,4].filter(v=>gcd(v,m)===1&&b**v<200)),t=r.int(Math.ceil((i+1)/m),b===2?4:b===3?3:2),j=m*t-i,n=b**t;
 return {q:T`$\sqrt[${m}]{${b**i}}\times${b}^{\frac{${j}}{${m}}}$의 값은?`,n,why:T`근호를 지수로 바꾸면 $\sqrt[${m}]{${b**i}}=${b}^{\frac{${i}}{${m}}}$이야. 밑이 같은 곱셈이니 지수끼리 더해. $\frac{${i}}{${m}}+\frac{${j}}{${m}}=${t}$이므로 ${t===1?`값은 $${n}$`:`$${b}^{${t}}=${n}$`}. 근호 안의 수를 그대로 두고 곱하려고 하면 막혀.`,p:{b,m,i,j}}},
r=>{const z=r.pick([0,0,1]),k=z?r.int(3,9):r.int(3,31),n=z?k**3-3*k:k*k-2;
 return z?{q:T`양수 $a$에 대하여 $a+a^{-1}=${k}$일 때, $a^3+a^{-3}$의 값은?`,n,why:T`$a\times a^{-1}=1$이라는 점을 써. $(a+a^{-1})^3=a^3+a^{-3}+3(a+a^{-1})$이므로 $a^3+a^{-3}=${k}^3-3\times${k}=${n}$. 세제곱을 펼칠 때 가운데에 남는 $3\times${k}$를 빼먹지 마.`,p:{z,k}}
 :{q:T`양수 $a$에 대하여 $a^{\frac12}+a^{-\frac12}=${k}$일 때, $a+a^{-1}$의 값은?`,n,why:T`$a^{\frac12}\times a^{-\frac12}=a^0=1$이야. 양변을 제곱하면 $a+2+a^{-1}=${k*k}$이므로 $a+a^{-1}=${k*k}-2=${n}$. 제곱할 때 가운데 항 $2$를 빼먹는 실수가 가장 많아.`,p:{z,k}}},
r=>{const s=r.pick([1,-1]),m=r.pick([3,5]),a=r.int(2,m===5?3:6),k=r.pick([4,6]),b=r.int(2,k===6?3:5),A=s*a**m,B=b**k,n=a*b,w={3:'세제곱근',5:'다섯제곱근',4:'네제곱근',6:'여섯제곱근'};
 return {q:T`$${A}$의 ${w[m]} 중 실수인 것을 $a$, $${B}$의 ${w[k]} 중 ${s>0?'양수':'음수'}인 것을 $b$라 할 때, $ab$의 값은?`,n,why:T`$${par(s*a)}^${m}=${A}$이고 홀수 제곱근은 실수가 하나뿐이라 $a=${s*a}$. $${b}^${k}=${B}$이므로 $${B}$의 ${w[k]} 중 실수는 $${b}$와 $${-b}$ 두 개고, 그중 ${s>0?'양수':'음수'}는 $${s*b}$뿐이지. 곱하면 $${n}$.`,p:{A,m,B,k,s}}},
r=>{const p=r.int(-2,4),q=p+r.int(6,12),a=r.int(p-2,p+3),L=[];for(let x=Math.max(a,p)+1;x<q;x++)if(x!==a+1)L.push(x);
 return {q:T`$\log_{${a?'x'+sg(-a):'x'}}(${poly([-1,p+q,-p*q])})$${p*q?jo(p*q,'이'):'가'} 정의되도록 하는 정수 $x$의 개수는?`,n:L.length,why:T`진수 조건: $${poly([-1,p+q,-p*q])}>0$, 즉 $${fx(p)}${fx(q)}<0$에서 $${p}<x<${q}$. 밑 조건: $x>${a}$이고 $x\ne${a+1}$. ${a+1>p?T`밑이 1이 되는 $x=${a+1}$을 빼면`:T`$x=${a+1}$은 이미 범위 밖이므로`} 정수 $x$는 $${L.join(',\\ ')}$로 ${L.length}개야.`,p:{p,q,a}}},
r=>{let p,q,a,b,c,d;do{[p,q]=r.shuffle([2,3,5,7]);a=r.int(1,3);c=r.int(1,3);b=r.int(1,6);d=r.int(1,6)}while(b*d%(a*c)||a*c===1||Math.max(p**a,q**b,q**c,p**d)>1100||b*d/(a*c)<2);const n=b*d/(a*c);
 return {q:T`$\log_{${p**a}}${q**b}\times\log_{${q**c}}${p**d}$의 값은?`,n,why:T`밑과 진수를 소수의 거듭제곱으로 쓰면 $\log_{${p**a}}${q**b}=${fr(b,a)==='1'?'':fr(b,a)}\log_{${p}}${q}$, $\log_{${q**c}}${p**d}=${fr(d,c)==='1'?'':fr(d,c)}\log_{${q}}${p}$. $\log_{${p}}${q}\times\log_{${q}}${p}=1$이므로 남는 건 $${fr(b,a)}\times${fr(d,c)}=${n}$.`,p:{A:p**a,B:q**b,C:q**c,D:p**d}}},
r=>{let i,j,k;do{i=r.int(0,4);j=r.int(1,3);k=r.int(0,2)}while(i+k===0||i===k||2**i*3**j*5**k>999||(k===0&&i===j));const N=2**i*3**j*5**k;
 const L=(A,B,C)=>{let s='';for(const [v,t] of [[A,'a'],[B,'b'],[C,'']])if(v)s+=(v<0?'-':s?'+':'')+(Math.abs(v)===1&&t?'':Math.abs(v))+t;return s};const v=L(i-k,j,k);
 return {q:T`$\log2=a$, $\log3=b$라 할 때, $\log${N}$을 $a,\ b$로 나타낸 것은?`,c:opt(v,k?[L(i+k,j,0),L(i-k,j,0),L(i-k,j,-k),L(i+k,j,k),L(j,i-k,k),L(i-k+1,j,k)]:[L(j,i,0),L(i,j,1),L(i+1,j,0),L(i,j+1,0),L(i,j,-1)]),why:T`$${N}=${[i&&(i>1?`2^{${i}}`:'2'),j>1?`3^{${j}}`:'3',k&&(k>1?`5^{${k}}`:'5')].filter(Boolean).join('\\times')}$으로 소인수분해돼. ${k?T`$\log5=\log\frac{10}{2}=1-a$이므로 $\log${N}=${i?`${co(i)}a+`:''}${co(j)}b+${k===1?'(1-a)':`${k}(1-a)`}=${v}$. 5를 $\frac{10}{2}$으로 바꾸는 단계에서 상수항 $${k}$가 생겨.`:T`곱은 합으로, 지수는 앞의 계수로 바뀌니까 $\log${N}=${co(i)}\log2+${co(j)}\log3=${v}$.`}`,p:{N}}},
r=>{const [s,t]=r.pick(M1Q),n=s*s/t-2;
 return {q:T`1이 아닌 두 양수 $a,\ b$에 대하여 이차방정식 $x^2-${s}x+${t}=0$의 두 근이 $\log_2a,\ \log_2b$일 때, $\log_ab+\log_ba$의 값은?`,n,why:T`$\log_2a=\alpha$, $\log_2b=\beta$라 하면 근과 계수의 관계로 $\alpha+\beta=${s}$, $\alpha\beta=${t}$. 밑을 2로 바꾸면 $\log_ab+\log_ba=\frac{\beta}{\alpha}+\frac{\alpha}{\beta}=\frac{(\alpha+\beta)^2-2\alpha\beta}{\alpha\beta}=${t===1?`${s*s}-2`:T`\frac{${s*s}-${2*t}}{${t}}`}=${n}$.`,p:{s,t}}},
r=>{let i,j,h;do{i=r.int(2,5);j=r.int(3,9);h=r.int(2,9)}while(j<=i);const B=r.pick([2,2,3]),t=i*h;
 return {q:T`어느 여과 장치로 물을 $t$분 동안 거르면 물속 입자의 농도가 처음 농도 $C_0$에서 $C$로 줄어들고, 양의 상수 $k$에 대하여 $$\log_{${B}}\frac{C_0}{C}=\frac{t}{k}$$가 성립한다고 하자. 거르기 시작한 지 ${t}분 뒤 농도가 처음의 $\frac{1}{${B**i}}$이 되었다. 농도가 처음의 $\frac{1}{${B**j}}$이 되는 것은 거르기 시작한 지 몇 분 뒤인가? (가상의 관계식)`,n:j*h,why:T`$t=${t}$일 때 $\frac{C_0}{C}=${B**i}$이므로 $\log_{${B}}${B**i}=${i}=\frac{${t}}{k}$, $k=${h}$. $\frac{C_0}{C}=${B**j}$이면 $\log_{${B}}${B**j}=${j}=\frac{t}{${h}}$이므로 $t=${j*h}$. 농도의 비가 아니라 로그값이 시간에 비례한다는 게 핵심이야.`,p:{B,t,A:B**i,D:B**j}}},
r=>{const k=r.int(2,31);
 return {q:T`양수 $a$에 대하여 $a^{2x}=${k}$일 때, $\frac{a^{3x}+a^{-3x}}{a^x+a^{-x}}=\frac{q}{p}$이다. $p+q$의 값은? ${SR}`,n:k*k+1,why:T`분모와 분자에 $a^x$을 곱하면 $\frac{a^{4x}+a^{-2x}}{a^{2x}+1}$. $a^{2x}=${k}$를 넣으면 $\frac{${k*k}+\frac{1}{${k}}}{${k+1}}=\frac{${k**3+1}}{${k*(k+1)}}=\frac{${k*k-k+1}}{${k}}$. 분자는 $${k}$로 나누면 나머지가 1이라 기약분수야. $${k}+${k*k-k+1}=${k*k+1}$.`,p:{k}}}],
hard:[
r=>{const a=r.int(2,6),b=a+r.int(2,6),N=b+r.int(1,6);let n=0,z=[],neg=[],pos=[],od=0;for(let k=2;k<=N;k++){if(k%2){od++;n++}else{const v=(k-a)*(k-b);v>0?(pos.push(k),n+=2):v?neg.push(k):(z.push(k),n++)}}
 return {q:T`2 이상의 자연수 $n$에 대하여 $(n-${a})(n-${b})$의 $n$제곱근 중 실수인 것의 개수를 $f(n)$이라 할 때, $${N<7?Array.from({length:N-1},(_,i)=>`f(${i+2})`).join('+'):T`f(2)+f(3)+f(4)+\cdots+f(${N})`}$의 값은?`,n,why:T`$n$이 홀수면 부호와 관계없이 항상 $f(n)=1$. 2부터 ${N}까지 홀수는 ${od}개라서 합은 ${od}.
$n$이 짝수면 $(n-${a})(n-${b})$의 부호를 봐. 양수면 2개, 0이면 1개, 음수면 0개.
양수인 짝수: ${pos.join(', ')||'없음'} → ${2*pos.length}. 0인 짝수: ${z.join(', ')||'없음'} → ${z.length}. 음수인 짝수($${a}<n<${b}$): ${neg.join(', ')||'없음'} → 0.
모두 더하면 ${od}+${2*pos.length}+${z.length}=${n}.`,p:{a,b,N}}},
r=>{let a,b,c,A,L;do{a=r.pick([4,6,8,9,10,12]);b=r.int(2,a-1);A=a/gcd(a,b);c=r.pick([12,18,20,24,30,36,40,48,60]);L=[];for(let n=2;n<=c;n++)if(c%n===0&&n%A===0)L.push(n)}while(gcd(a,b)===1||L.length<2);const [p,q]=r.shuffle([2,3,5,7]),n=sum(0,L.length-1,i=>L[i]);
 return {q:T`두 수 $\left(\sqrt[${a}]{${p}^{${b}}}\right)^n$과 $\sqrt[n]{${q}^{${c}}}$이 모두 자연수가 되도록 하는 2 이상의 모든 자연수 $n$의 값의 합은?`,n,why:T`$\left(\sqrt[${a}]{${p}^{${b}}}\right)^n=${p}^{\frac{${b}n}{${a}}}=${p}^{\frac{${co(b/gcd(a,b))}n}{${A}}}$. ${p}는 소수라 지수가 자연수일 때만 자연수가 되고, ${b/gcd(a,b)}과 ${A}은 서로소니까 $n$은 ${A}의 배수여야 해.
$\sqrt[n]{${q}^{${c}}}=${q}^{\frac{${c}}{n}}$에서 $n$은 ${c}의 약수.
${c}의 약수 중 ${A}의 배수는 $${L.join(',\\ ')}$이고 합은 $${n}$. $\frac{${b}}{${a}}$${jo(b,'을')} 약분하지 않고 "${a}의 배수"라고 하면 틀려.`,p:{p,q,a,b,c}}},
r=>{const b=r.pick([2,2,3]),c=r.pick(b===2?[3,5,6,7,9,11,13]:[2,4,5,6,7,8]);let j=0;while(b**(j+1)<c)j++;let k,odd,lo,hi;do{k=r.int(b===2?2:1,b===2?6:4);odd=r.int(0,1);lo=odd?Math.ceil(b**(k+j+1)/c):b**k;hi=odd?b**(k+1)-1:Math.ceil(b**(k+j+1)/c)-1}while(hi-lo<1);const K=2*k+j+odd,n=hi-lo+1;
 return {q:T`자연수 $n$에 대하여 $${b}^k\le n$을 만족시키는 음이 아닌 정수 $k$의 최댓값을 $f(n)$이라 하자. $f(n)+f(${c}n)=${K}$를 만족시키는 모든 자연수 $n$의 개수는?`,n,why:T`$f(n)=k$라 하면 $${b}^k\le n<${b}^{k+1}$이고, 각 변에 ${c}를 곱하면 $${c}\cdot${b}^k\le${c}n<${c}\cdot${b}^{k+1}$. $${b**j}<${c}<${b**(j+1)}$이므로 $f(${c}n)$은 ${j?`$k+${j}$`:'$k$'} 또는 $k+${j+1}$ 둘 중 하나야.
두 값의 합은 ${j?`$2k+${j}$`:'$2k$'} 또는 $2k+${j+1}$. 이것이 ${K}이려면 짝수·홀수를 맞춰 $k=${k}$이고 $f(${c}n)=${k+j+odd}$일 때뿐이야.
$${b**k}\le n\le${b**(k+1)-1}$ 중 ${odd?T`$${c}n\ge${b**(k+j+1)}$`:T`$${c}n<${b**(k+j+1)}$`}인 것은 $${lo}\le n\le${hi}$이므로 ${n}개.`,p:{b,c,K}}},
r=>{const [P,Q,t]=r.pick(M1P),A=t**P,B=t**Q;
 return {q:T`$1<a<b$인 두 실수 $a,\ b$가 다음 조건을 만족시킬 때, $a+b$의 값은?
(가) $\log_ab+\log_ba=${fr(P*P+Q*Q,P*Q)}$
(나) $b-a=${B-A}$`,n:A+B,why:T`$\log_ab=X$라 하면 $\log_ba=\frac1X$이고 (가)는 $X+\frac1X=${fr(P*P+Q*Q,P*Q)}$. 정리하면 $(${co(P)}X-${Q})(${co(Q)}X-${P})=0$이라 $X=${fr(Q,P)}$ 또는 $X=${fr(P,Q)}$. $1<a<b$이면 $X>1$이므로 $X=${fr(Q,P)}$.
$a=t^{${P}}$, $b=t^{${Q}}$ $(t>1)$으로 놓으면 (나)는 $t^{${Q}}-t^{${P}}=${B-A}$. $t>1$에서 왼쪽은 계속 커지니 해는 하나고 $t=${t}$가 맞아.
$a=${A}$, $b=${B}$이므로 합은 $${A+B}$.`,p:{P,Q,D:B-A}}},
r=>{const N=r.int(3,8),a=r.int(1,N-1),b=N-a,m=r.int(1,4),n=2*N*m+N-1;
 return {q:T`$10^{${m}}\le x<10^{${m+1}}$인 실수 $x$에 대하여 두 수 $\log x${a===1?'':`^{${a}}`}$, $\log\frac{1}{x${b===1?'':`^{${b}}`}}$의 차가 정수가 되도록 하는 모든 $x$의 값의 곱을 $P$라 할 때, $2\log P$의 값은?`,n,why:T`두 값의 차는 $${co(a)}\log x-(-${co(b)}\log x)=${N}\log x$야. $${m}\le\log x<${m+1}$이므로 $${N*m}\le${N}\log x<${N*(m+1)}$이고, 이 범위의 정수는 $${N*m},\ ${N*m+1},\ ${N>3?'\\cdots,\\ ':''}${N*m+N-1}$로 ${N}개.
$\log x$의 값을 모두 더하면 곱의 로그가 돼. $\log P=\frac{1}{${N}}\{${N*m}+${N*m+1}+${N>3?'\\cdots+':''}${N*m+N-1}\}=\frac{1}{${N}}\times\frac{${N}(${N*m}+${N*m+N-1})}{2}=${fr(n,2)}$.
따라서 $2\log P=${n}$. $\log x=${m+1}$은 범위에 들어가지 않아.`,p:{a,b,m}}},
r=>{const [p,q]=r.pick([[2,3],[2,5],[2,7],[3,5],[3,7],[5,7],[3,4],[4,5],[2,9]]),t=mask(r),R=p*q,s=[t[0]?'x>y':'x<y',t[1]?T`\frac1x+\frac1y=\frac1z`:'x+y=z',t[2]?'xy>4z^2':'xy<4z^2'];
 return {q:T`1보다 큰 실수 $N$에 대하여 세 실수 $x,\ y,\ z$가 $${p}^x=${q}^y=${R}^z=N$을 만족시킬 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. $${s[0]}$
ㄴ. $${s[1]}$
ㄷ. $${s[2]}$`,c:bogi(r,t),why:T`$x=\log_{${p}}N$, $y=\log_{${q}}N$, $z=\log_{${R}}N$이고 $N>1$이라 모두 양수야. 역수를 보면 $\frac1x=\log_N${p}$, $\frac1y=\log_N${q}$, $\frac1z=\log_N${R}$.
ㄱ. $\log_N${p}<\log_N${q}$이므로 $\frac1x<\frac1y$, 즉 $x>y$. ${t[0]?'맞아.':'부등호가 반대라 틀렸어.'}
ㄴ. $\log_N${p}+\log_N${q}=\log_N${R}$이라 $\frac1x+\frac1y=\frac1z$. ${t[1]?'맞아.':T`더해지는 건 $x,\ y$가 아니라 역수야. 틀렸어.`}
ㄷ. $z=\frac{xy}{x+y}$이므로 $xy-4z^2=\frac{xy\{(x+y)^2-4xy\}}{(x+y)^2}=\frac{xy(x-y)^2}{(x+y)^2}>0$ ($x\ne y$). 그래서 $xy>4z^2$이고 이 보기는 ${t[2]?'맞아.':'틀렸어.'}`,p:{p,q,s:t}}},
r=>{const z=r.int(0,1),M=r.int(z?20:16,135),G=[];for(let b=2;b*b<=M;b++){if([4,8,9].includes(b))continue;const L=[];for(let v=b;v<=M;v*=b)L.push(v);G.push(L)}
 const cnt=L=>{let c=0;for(let i=1;i<=L.length;i++)for(let j=i+1;j<=L.length;j++)if(!z||j%i===0)c++;return c},n=sum(0,G.length-1,i=>cnt(G[i]));
 return {q:T`$2\le a<b\le${M}$인 두 자연수 $a,\ b$에 대하여 $\log_ab$가 ${z?'자연수':'유리수'}가 되도록 하는 모든 순서쌍 $(a,b)$의 개수는?`,n,why:T`${z?T`$\log_ab=k$가 자연수라는 말은 $b=a^k$ $(k\ge2)$라는 뜻이야.`:T`$\log_ab=\frac{m}{n}$이면 $a^m=b^n$이라 $a$와 $b$는 같은 수의 거듭제곱이어야 해.`} 같은 밑의 거듭제곱끼리 묶으면
${G.map(L=>T`$\{${L.join(',\\ ')}\}$ → ${cnt(L)}개`).join('\n')}
${z?T`묶음 안에서 $c^i,\ c^j$ $(i<j)$를 고르면 $\log_{c^i}c^j=\frac ji$가 자연수일 때만 세.`:T`묶음 안에서는 어떤 두 수를 골라도 돼.`} 모두 더하면 ${n}개.`,p:{z,M}}}]};
/* ───── m2 지수함수와 로그함수 ───── */
const M2T=[];for(const [I,J] of [[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]])for(const t of [2,3,4,5,8,9])if((I+J)*(t**J-t**I)*(({2:1,3:1,5:1,4:2,8:3,9:2})[t])<=999&&t**J<=256)M2T.push([I,J,t]);
const m2={
notes:[
['지수함수 그래프: 왜 그렇게 생겼나',T`$y=a^x$ $(a>0,\ a\ne1)$은 $x$가 1 커질 때마다 $a$배가 되는 함수야. $a>1$이면 계속 곱하니까 오른쪽으로 갈수록 가파르게 커지고, $0<a<1$이면 줄어들어.
어떤 $a$든 $a^0=1$이라 점 $(0,1)$을 꼭 지나. 거듭제곱은 절대 0 이하가 될 수 없으니 치역은 양의 실수 전체고, $x$축이 점근선이 돼.
평행이동하면 점근선도 같이 움직여. $y=2^{x-3}+5$는 오른쪽으로 3, 위로 5 옮긴 것이고 점근선은 $y=5$, 지나는 점은 $(0,1)$이 옮겨 간 $(3,6)$이야. "점근선 → 기준점 → 증가·감소" 순서로 그리면 1분 안에 그릴 수 있어.`],
['로그함수는 지수함수를 뒤집은 것',T`$y=\log_a x$는 $y=a^x$의 역함수야. 그래서 두 그래프는 직선 $y=x$에 대하여 대칭이고, 정의역과 치역이 서로 바뀌어. 지수함수의 점근선 $y=0$은 로그함수에서 $x=0$이 돼.
$f(p)=q$이면 $f^{-1}(q)=p$. 역함수의 식을 구하지 않고도 값을 바로 읽을 수 있어.
예: $f(x)=2^{x-1}+3$의 역함수를 $g$라 할 때 $g(11)$은? $2^{x-1}+3=11$을 풀면 $2^{x-1}=8$, $x=4$. 그래서 $g(11)=4$야. 식을 $\log_2(x-3)+1$로 바꿔도 되지만 이게 더 빨라.`],
['대칭 이용: 기울기가 -1인 직선',T`$y=a^x$와 $y=\log_a x$가 $y=x$에 대하여 대칭이라서, 기울기가 $-1$인 직선과 만나는 두 점은 서로 좌표를 맞바꾼 점이야. 한 점이 $(t,\ a^t)$이면 다른 점은 $(a^t,\ t)$.
그래서 두 점 사이의 거리는 $\sqrt2\,|a^t-t|$, 두 점의 $x$좌표의 합은 $a^t+t$로 직선 $x+y=k$의 $k$와 같아.
예: 직선 $x+y=70$이 $y=2^x$, $y=\log_2x$와 만나는 점은 $2^t+t=70$에서 $t=6$, 즉 $(6,64)$와 $(64,6)$이야. 역함수 관계가 보이면 좌표 맞바꾸기를 먼저 떠올려.`],
['방정식: 밑 통일과 치환',T`$a^{f(x)}=a^{g(x)}\iff f(x)=g(x)$. 지수함수가 한 값을 한 번만 갖기 때문에 가능한 일이야. 그래서 밑을 같게 만드는 것이 첫 단계.
$4^x-10\cdot2^x+16=0$처럼 두 종류가 섞이면 $2^x=t$로 놓아. $t^2-10t+16=0$에서 $t=2,\ 8$이고 $x=1,\ 3$. 이때 $t>0$이라는 조건을 꼭 적어 둬. 음수 $t$가 나오면 버려야 하거든.
두 근 $\alpha,\beta$의 합만 필요하면 풀지 않아도 돼. $t$의 두 근의 곱이 $2^\alpha\cdot2^\beta=2^{\alpha+\beta}=16$이므로 $\alpha+\beta=4$.`],
['로그방정식은 진수 조건부터',T`$\log_2(x+4)+\log_2(x-10)=5$를 풀 때 바로 묶으면 $(x+4)(x-10)=32$, $x^2-6x-72=0$에서 $x=12,\ -6$이 나와. 하지만 $x=-6$을 넣으면 진수가 음수가 돼.
묶기 전 식은 $x+4>0$과 $x-10>0$을 모두 요구하는데, 묶은 식은 곱이 양수이기만 하면 되니까 조건이 느슨해져서 가짜 해가 끼어드는 거야.
그래서 풀기 전에 $x>10$을 적어 두고 마지막에 걸러. 답은 $x=12$ 하나야.`],
['부등식: 밑의 크기가 방향을 정한다',T`$a>1$이면 증가함수라 $a^m<a^n\iff m<n$, $0<a<1$이면 감소함수라 $a^m<a^n\iff m>n$. 로그도 똑같아.
$\log_{\frac12}(x-1)>-3$을 보자. $-3=\log_{\frac12}8$이고 밑이 1보다 작으니 $x-1<8$. 여기에 진수 조건 $x>1$을 합쳐서 $1<x<9$, 정수는 7개야.
헷갈리면 밑이 1보다 작은 것을 $\log_{\frac12}A=-\log_2A$처럼 고쳐서 밑이 1보다 큰 식으로 바꿔. 방향 실수가 사라져.`],
['최대·최소는 치환한 뒤 범위 확인',T`$y=9^x-6\cdot3^x+10$ $(0\le x\le2)$을 보자. $3^x=t$로 놓으면 $1\le t\le9$이고 $y=t^2-6t+10=(t-3)^2+1$.
꼭짓점 $t=3$이 범위 안이니 최솟값은 1, 최댓값은 꼭짓점에서 더 먼 끝 $t=9$에서 37이야.
치환하면 변수의 범위도 함께 바뀌어. $x$의 범위를 $t$의 범위로 옮겨 적는 일을 한 줄로 따로 써 두면 실수가 없어. 구간이 없으면 $t>0$이 범위야.`],
['그래프와 직선이 만나는 개수',T`$|2^x-9|=k$의 실근 개수는 $y=|2^x-9|$의 그래프와 직선 $y=k$의 교점 개수로 바꿔 봐. $y=2^x-9$는 점근선이 $y=-9$이고, 음수인 부분을 접어 올리면 왼쪽 끝은 $y=9$에 다가가지만 닿지는 않아.
그래서 $k=0$일 때 1개, $0<k<9$일 때 2개, $k\ge9$일 때 1개.
점근선은 "가까이 가지만 닿지 않는 높이"라서 등호가 들어가는지 빠지는지가 개수를 바꿔. 조각으로 나뉜 함수라면 끝점이 채워진 점인지 빈 점인지도 함께 확인해.`]],
gens:[
r=>{const b=r.pick([2,3]),c=r.int(1,6),e=r.int(1,b===2?4:3),m=r.int(1,7),n=r.int(1,8),u=m+e,w=c+n;
 return {q:T`함수 $y=${b}^x+${c}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프는 점근선이 직선 $y=${w}$이고 점 $(${u},\ ${w+b**e})$${jo(w+b**e,'을')} 지난다. 두 상수 $m,\ n$에 대하여 $m+n$의 값은?`,n:m+n,why:T`옮긴 그래프의 식은 $y=${b}^{x-m}+${c}+n$이고 점근선은 $y=${c}+n$이야. $${c}+n=${w}$에서 $n=${n}$.
점의 좌표를 넣으면 $${w+b**e}=${b}^{${u}-m}+${w}$, $${b}^{${u}-m}=${b**e}${e===1?'':`=${b}^{${e}}`}$이므로 $m=${m}$. 합은 $${m+n}$. 점근선이 $y$축 방향 이동만 알려 준다는 점을 이용한 거야.`,p:{b,c,u,w,v:w+b**e}}},
r=>{const b=r.pick([2,3]),h=r.int(1,6),q=r.int(1,9),i=r.int(1,3),j=i+r.int(1,b===2?4:2),A=b**i+q,B=b**j+q;
 return {q:T`함수 $f(x)=${b}^{x-${h}}+${q}$의 역함수를 $g(x)$라 할 때, $g(${A})+g(${B})$의 값은?`,n:2*h+i+j,why:T`$g(${A})=\alpha$는 $f(\alpha)=${A}$${jo(A,'이')==='이'?'이':''}라는 뜻이야. $${b}^{\alpha-${h}}=${b**i}$에서 $\alpha=${h+i}$.
$g(${B})=\beta$도 $${b}^{\beta-${h}}=${b**j}$에서 $\beta=${h+j}$. 합은 $${2*h+i+j}$. 역함수의 식을 몰라도 값은 구할 수 있어.`,p:{b,h,q,A,B}}},
r=>{const b=r.pick([2,3,5,6]),k=r.int(b===2?2:1,b===2?5:b===3?3:2),N=b**k,D=[];for(let v=1;v*v<N;v++)if(N%v===0)D.push(v);const v=r.pick(D),u=N/v,q=r.int(1,8),x=v+q,s=u-x;
 return {q:T`방정식 $\log_{${b}}(x${s?sg(s):''})+\log_{${b}}(x-${q})=${k}$의 해는?`,n:x,why:T`진수 조건은 $x>${Math.max(q,-s)}$. 로그를 묶으면 $(x${s?sg(s):''})(x-${q})=${N}$, 정리하면 $${poly([1,s-q,-s*q-N])}=0$이고 $${q===u?`x${fx(x)}`:fx(x)+fx(q-u)}=0$.
$x=${x}$ 또는 $x=${q-u}$인데 진수 조건에 맞는 것은 $x=${x}$뿐이야. $x=${q-u}$는 두 진수를 모두 음수로 만드는 가짜 해지.`,p:{b,k,q,s}}},
r=>{const b=r.pick([2,3]),i=r.int(1,b===2?5:3),j=i+r.int(1,b===2?4:2),S=b**i+b**j;
 return {q:T`방정식 $${b}^x+${b}^{${i+j}-x}=${S}$의 두 실근의 곱은?`,n:i*j,why:T`$${b}^x=t$ $(t>0)$로 놓으면 $${b}^{${i+j}-x}=\frac{${b**(i+j)}}{t}$. 양변에 $t$를 곱하면 $t^2-${S}t+${b**(i+j)}=0$, $(t-${b**i})(t-${b**j})=0$.
$${b}^x=${b**i}$ 또는 $${b}^x=${b**j}$이므로 $x=${i}$ 또는 $x=${j}$. 곱은 $${i*j}$. $t$의 곱 $${b**(i+j)}$를 답으로 쓰지 않게 조심해.`,p:{b,a:i+j,S}}},
r=>{const b=r.pick([2,3,5]),m=r.int(2,6),e=r.int(0,1),h=r.int(1,Math.min(8,m*(m+1)-1)),q=m*(m+1)-h,t=e?m+1:m,n=t*h+t*(t+1)/2;
 return {q:T`부등식 $$\log_{${b}}(x-${h})${e?'\\le ':'<'}\log_{${b*b}}(x+${q})$$${jo(q,'을')} 만족시키는 모든 정수 $x$의 값의 합은?`,n,why:T`진수 조건은 $x>${h}$. $\log_{${b}}(x-${h})=\log_{${b*b}}(x-${h})^2$으로 밑을 맞추면 $(x-${h})^2${e?'\\le ':'<'}x+${q}$.
$x-${h}=t$ $(t>0)$로 놓으면 $t^2-t-${m*(m+1)}${e?'\\le ':'<'}0$, $(t+${m})(t-${m+1})${e?'\\le ':'<'}0$이므로 $0<t${e?'\\le ':'<'}${m+1}$.
정수 $t$는 1부터 ${t}까지이고 $x=t+${h}$니까 합은 $\frac{${t}\cdot${t+1}}{2}+${h}\cdot${t}=${n}$. 진수 조건을 빼먹으면 음수 $t$까지 세게 돼.`,p:{b,h,q,e}}},
r=>{const i=r.int(1,3),l=r.int(0,i-1),h=r.int(i+1,4),c=4**i+r.int(1,30),f=t=>t*t-2*2**i*t+c,M=Math.max(f(2**l),f(2**h)),m=c-4**i;
 return {q:T`닫힌구간 $[${l},\,${h}]$에서 함수 $y=4^x-2^{x+${i+1}}+${c}$의 최댓값과 최솟값의 합은?`,n:M+m,why:T`$2^x=t$로 놓으면 $${2**l}\le t\le${2**h}$이고 $y=t^2-${2*2**i}t+${c}=(t-${2**i})^2+${m}$.
꼭짓점 $t=${2**i}$가 범위 안이므로 최솟값은 $${m}$. 최댓값은 꼭짓점에서 더 먼 끝 $t=${2**(f(2**h)>=f(2**l)?h:l)}$에서 $${M}$. 합은 $${M+m}$.`,p:{l,h,i,c}}},
r=>{const [m,n]=r.pick([[1,1],[1,2],[1,3],[2,1],[2,3],[3,1],[3,2],[1,4]]),b=r.pick([2,2,3,5]),k=r.pick([1,2,3,4].filter(v=>b**(m*v)<999&&b**(n*v)<3000)),i=m*k,j=n*k,g=pic(-.6,8,-2.6,3,{w:560,h:300}),lx=x=>Math.log2(x),A=.3,yA=lx(A),B0=2**(-yA*n/m),B1=Math.min(B0,7),yB=lx(B1),cx=A+(B1-A)*(-yA)/(yB-yA);
 g.ax().cv(lx,.17,8,'ln',300).ln(A,yA,B1,yB,'red').pt(A,yA).pt(B1,yB).pt(cx,0).tx(A,yA,'A',17,22).tx(B1,yB,'B',0,-14).tx(cx,0,'C',14,22).tx(7.2,lx(7.2),'y=f(x)',0,B1>5?34:-16);
 return {q:T`그림과 같이 함수 $f(x)=\log_{${b}}x$의 그래프 위의 두 점 $A,\ B$에 대하여 선분 $AB$가 $x$축과 만나는 점을 $C$라 하자. $\overline{AC}:\overline{CB}=${m}:${n}$이고 점 $B$의 $x$좌표가 $${b**j}$일 때, 점 $A$의 $x$좌표는 $\frac1k$이다. $k$의 값은?`,n:b**i,svg:g.end(),alt:'로그함수의 그래프 위의 두 점 A, B를 이은 선분이 x축과 점 C에서 만나는 그림',why:T`점 $B$의 $y$좌표는 $\log_{${b}}${b**j}=${j}$. 두 점에서 $x$축에 수선을 내리면 닮은 직각삼각형이 생겨서 (A에서 $x$축까지 거리):(B에서 $x$축까지 거리)$=${m}:${n}$.
그래서 $A$의 $y$좌표는 $-${j}\times${fr(m,n)}=-${i}$. $\log_{${b}}x=-${i}$이므로 $x=${b}^{-${i}}=\frac{1}{${b**i}}$, $k=${b**i}$.`,p:{b,m,n,B:b**j}}},
r=>{let h1,h2,i,t;do{h1=r.int(2,12);h2=r.int(h1+1,24);i=r.int(1,4);t=i*h1*h2/(h2-h1)}while(!Number.isInteger(t)||t>200);const B=r.int(2,9)*5,A=B*2**i;
 return {q:T`약품 P는 ${h1}시간이 지날 때마다, 약품 Q는 ${h2}시간이 지날 때마다 남은 양이 절반으로 줄어든다. 처음에 P가 ${A}mg, Q가 ${B}mg 있었을 때, 두 약품의 남은 양이 같아지는 것은 몇 시간 뒤인가?`,n:t,why:T`$t$시간 뒤 남은 양은 P가 $${A}\times2^{-\frac{t}{${h1}}}$, Q가 $${B}\times2^{-\frac{t}{${h2}}}$. 같다고 놓고 $${B}$로 나누면 $${i===1?2:`2^{${i}}`}\times2^{-\frac{t}{${h1}}}=2^{-\frac{t}{${h2}}}$.
지수를 비교하면 $${i}=\frac{t}{${h1}}-\frac{t}{${h2}}=\frac{${co(h2-h1)}t}{${h1*h2}}$, $t=${t}$. 절반이 되는 데 걸리는 시간이 지수의 분모로 들어간다는 것만 잡으면 돼.`,p:{h1,h2,A,B}}},
r=>{const b=r.pick([2,3,5]),u=-r.int(1,5),v=r.int(1,6),s=u+v,P=u*v,a=r.int(1,5),e=r.int(0,1),n=v-u+(e?1:-1);
 return {q:T`부등식 $$\left(\frac{1}{${b}}\right)^{x^2${a===1?'-':`-${a}`}x}${e?'\\ge ':'>'}\left(\frac{1}{${b}}\right)^{${poly([s-a,-P])}}$$을 만족시키는 정수 $x$의 개수는?`,n,why:T`밑 $\frac{1}{${b}}$은 1보다 작아서 지수끼리 비교하면 부등호가 뒤집혀. $x^2-${co(a)}x${e?'\\le ':'<'}${poly([s-a,-P])}$.
정리하면 $${poly([1,-s,P])}${e?'\\le ':'<'}0$, $${fx(u)}${fx(v)}${e?'\\le ':'<'}0$이므로 $${u}${e?'\\le ':'<'}x${e?'\\le ':'<'}${v}$. 정수는 ${n}개야.`,p:{b,a,s,P,e}}}],
hard:[
r=>{let b,t,c,S,n;do{b=r.pick([2,3,4,5]);t=r.int(1,5);c=r.int(0,4);S=b**t+c+t;n=S*(b**t+c-t)}while(n>999||S>40);const Y=b**t+c,L=Math.min(Y*1.25,Y+3)+.4,g=pic(-.5,L,-.5,L,{w:460,h:420,eq:1}),f=x=>b**x+c;
 g.ax().cv(f,-.5,L,'ln',600).raw(`<path d="${(()=>{let d='',o=0;for(let k=0;k<=600;k++){const y=-.5+(L+.5)*k/600,x=f(y);if(x<=L){d+=(o?'L':'M')+g.X(x)+' '+g.Y(y);o=1}}return d})()}" class="ln nf"/>`).ln(S-L>0?S-L:0,S-L>0?L:S,S-L>0?L:S,S-L>0?S-L:0,'thin').raw(`<path d="M${g.X(0)} ${g.Y(0)}L${g.X(t)} ${g.Y(Y)}L${g.X(Y)} ${g.Y(t)}Z" class="red nf"/>`).pt(t,Y).pt(Y,t).tx(t,Y,'A',18,-8).tx(Y,t,'B',14,-12);
 return {q:T`그림과 같이 직선 $x+y=${S}$가 두 곡선 $y=${b}^x${c?sg(c):''}$, $y=\log_{${b}}${c?`(x-${c})`:'x'}$${c?jo(c,'과'):'와'} 만나는 점을 각각 $A,\ B$라 하자. 삼각형 $OAB$의 넓이를 $S$라 할 때, $2S$의 값은? (단, $O$는 원점이다.)`,n,svg:g.end(),alt:'서로 역함수인 지수함수와 로그함수의 그래프가 기울기가 -1인 직선과 만나는 점 A, B와 원점을 이은 삼각형',why:T`$y=${b}^x${c?sg(c):''}$에서 $x$와 $y$를 바꾸면 $y=\log_{${b}}${c?`(x-${c})`:'x'}$${c?jo(c,'이'):'가'} 되니 두 곡선은 직선 $y=x$에 대하여 대칭이야. 직선 $x+y=${S}$도 $y=x$에 대하여 대칭이라 $A(t,\ s)$이면 $B(s,\ t)$.
$A$는 곡선과 직선 위에 있으므로 $${b}^t${c?sg(c):''}+t=${S}$. 왼쪽은 $t$가 커지면 계속 커지니 해가 하나고, $t=${t}$가 맞아. $A(${t},\ ${Y})$, $B(${Y},\ ${t})$.
$\overline{AB}=${Y-t}\sqrt2$이고 원점과 직선 $x+y=${S}$ 사이의 거리는 $\frac{${S}}{\sqrt2}$. $2S=${Y-t}\sqrt2\times\frac{${S}}{\sqrt2}=${n}$.`,p:{b,c,S}}},
r=>{let b,a,s,n;do{b=r.pick([2,3,5]);a=r.int(5,24);s=r.int(2,b===2?8:b===3?5:3);n=0;for(let k=1;k<a;k++)if(a*a-k*k>b**s)n++}while(n<2||n>a-2);const X=a*a-b**s;
 const g=pic(-3.2,5.2,-.6,9.5,{w:560,h:320}),A=5,k=3,f=x=>Math.abs(2**x-A);g.ax().cv(f,-3.2,3.86,'ln',500).ln(-3.2,A,5.2,A,'dash').ln(-3.2,k,5.2,k,'red').pt(1,k).pt(3,k).tx(1,0,'α',0,20).tx(3,0,'β',0,20).ln(1,0,1,k,'thin').ln(3,0,3,k,'thin').tx(4.9,k,'y=k',0,-8).tx(4.7,A,`y=${a}`,0,-8);
 return {q:T`$x$에 대한 방정식 $|${b}^x-${a}|=k$가 서로 다른 두 실근 $\alpha,\ \beta$를 갖고 $\alpha+\beta>${s}$를 만족시키도록 하는 자연수 $k$의 개수는?`,n,svg:g.end(),alt:`y=|${b}^x-${a}|의 그래프와 직선 y=k가 두 점에서 만나는 개형`,why:T`$y=|${b}^x-${a}|$의 그래프는 왼쪽으로 갈수록 직선 $y=${a}$에 가까워지지만 닿지 않아. 그래서 두 점에서 만나는 건 $0<k<${a}$일 때야.
이때 $${b}^\alpha=${a}-k$, $${b}^\beta=${a}+k$이므로 $${b}^{\alpha+\beta}=(${a}-k)(${a}+k)=${a*a}-k^2$. $\alpha+\beta>${s}$이려면 $${a*a}-k^2>${b**s}$, 즉 $k^2<${X}$.
$${n}^2=${n*n}<${X}$, $${n+1}^2=${(n+1)**2}\ge${X}$이니 자연수 $k$는 1부터 ${n}까지 ${n}개야.`,p:{b,a,s}}},
r=>{let b,c,d,p,q,lo,hi,n;do{b=r.pick([2,3]);c=r.int(1,b===2?4:2);d=r.int(1,b===2?4:2);p=r.int(-6,9);q=r.int(-6,9);lo=Math.max(p,q);hi=Math.min(b**c+p,q+b**d-1);n=hi-lo}while(n<2||p===q);const m=c+d,L=b**c+p,R=q+b**d,y0=Math.min(p,q,0)-2,y1=Math.max(L,R)+2;
 const g=pic(-1.5,m+4,y0,y1,{w:560,h:340});g.ax().ln(-1.5,p,c,p,'dash').ln(c,q,m+4,q,'dash').cv(x=>b**x+p,-1.5,c).cv(x=>b**(m-x)+q,c,m+4).pt(c,L).pt(c,R,'hol').tx(c+.5,b**(d-.5)+q,'y=f(x)',44,-6);
 return {q:T`함수 $$f(x)=\begin{cases}${b}^x${sg(p)} & (x\le${c})\\ \left(\frac{1}{${b}}\right)^{x-${m}}${q?sg(q):''} & (x>${c})\end{cases}$$에 대하여 곡선 $y=f(x)$와 직선 $y=k$가 서로 다른 두 점에서 만나도록 하는 정수 $k$의 개수는?`.replace('+0 &',' &'),n,svg:g.end(),alt:'왼쪽 조각은 증가, 오른쪽 조각은 감소하는 함수의 그래프',why:T`두 조각이 직선 $y=k$와 만나는 높이를 따로 구해.
$x\le${c}$: 증가하고 점근선이 $y=${p}$이므로 $${p}<k\le${p?b**c+sg(p)+'=':''}${L}$일 때 한 점에서 만나.
$x>${c}$: 감소하고 점근선이 $y=${q}$이므로 $${q}<k<${q?b**d+sg(q)+'=':''}${R}$일 때 한 점에서 만나. $x=${c}$는 빈 점이라 $k=${R}$은 안 돼.
두 점에서 만나려면 두 범위가 겹쳐야 하니 $${lo}<k${b**c+p<R?'\\le ':'<'}${Math.min(L,R)}$. 정수 $k$는 ${n}개야.`,p:{b,c,d,p,q}}},
r=>{const [I,J,t]=r.pick(M2T),b={2:2,3:3,5:5,4:2,8:2,9:3}[t],e=Math.round(Math.log(t)/Math.log(b)),A=t**I,B=t**J,n=(I+J)*e*(B-A);
 const a0=2.2,b0=6.5,g=pic(-.6,8,-1.6,3.2,{w:560,h:300}),f=x=>Math.log2(x),h=x=>Math.log2(x)/2;
 g.ax().raw(`<path d="M${g.X(a0)} ${g.Y(f(a0))}L${g.X(b0)} ${g.Y(f(b0))}L${g.X(b0)} ${g.Y(h(b0))}L${g.X(a0)} ${g.Y(h(a0))}Z" class="red nf"/>`).cv(f,.33,8,'ln',300).cv(h,.11,8,'ln',300).ln(a0,-1,a0,3,'thin').ln(b0,-1,b0,3,'thin').pt(a0,f(a0)).pt(a0,h(a0)).pt(b0,f(b0)).pt(b0,h(b0)).tx(a0,f(a0),'A',-13,-9).tx(a0,h(a0),'B',14,20).tx(b0,f(b0),'C',-13,-10).tx(b0,h(b0),'D',14,22).tx(a0,-1,'x=a',0,20).tx(b0,-1,'x=b',0,20);
 return {q:T`$1<a<b$인 두 실수 $a,\ b$에 대하여 직선 $x=a$가 두 곡선 $y=\log_{${b}}x$, $y=\log_{${b*b}}x$와 만나는 점을 각각 $A,\ B$라 하고, 직선 $x=b$가 두 곡선 $y=\log_{${b}}x$, $y=\log_{${b*b}}x$와 만나는 점을 각각 $C,\ D$라 하자. $\overline{AB}:\overline{CD}=${I}:${J}$이고 $b-a=${B-A}$일 때, 사각형 $ABDC$의 넓이를 $S$라 하자. $4S$의 값은?`,n,svg:g.end(),alt:'두 로그함수의 그래프와 두 직선 x=a, x=b가 만나는 네 점으로 만든 사각형 ABDC의 개형',why:T`$\log_{${b*b}}x=\frac12\log_{${b}}x$이므로 $\overline{AB}=\frac12\log_{${b}}a$, $\overline{CD}=\frac12\log_{${b}}b$. 비가 $${I}:${J}$이니 $${co(J)}\log_{${b}}a=${co(I)}\log_{${b}}b$, 즉 $a^{${J}}=b^{${I}}$.
$a=t^{${I}}$, $b=t^{${J}}$ $(t>1)$으로 놓으면 $t^{${J}}-t^{${I}}=${B-A}$이고 $t=${t}$. 그래서 $a=${A}$, $b=${B}$.
$\overline{AB}=${fr(I*e,2)}$, $\overline{CD}=${fr(J*e,2)}$이고 두 변이 평행한 사다리꼴이라 $S=\frac12\left(${fr(I*e,2)}+${fr(J*e,2)}\right)\times${B-A}$, $4S=${n}$.`.replace(/\^\{1\}/g,''),p:{b,I,J,D:B-A}}},
r=>{const a=r.int(1,9),c=r.int(2,60),s=Math.ceil(Math.sqrt(c)),n=a+s-1,b=r.pick([2,3]);
 return {q:T`모든 실수 $x$에 대하여 부등식 $${b*b}^x-2(k-${a})\cdot${b}^x+${c}>0$이 성립하도록 하는 자연수 $k$의 개수는?`,n,why:T`$${b}^x=t$로 놓으면 $t>0$인 모든 $t$에 대하여 $g(t)=t^2-2(k-${a})t+${c}>0$이어야 해. 모든 실수가 아니라 양수 $t$만 보면 되는 게 함정이야. 축은 $t=k-${a}$.
(i) $k\le${a}$이면 축이 0 이하라 $t>0$에서 $g$는 증가하고 $g(t)>g(0)=${c}>0$. 항상 성립하니 자연수 $k$는 ${a}개.
(ii) $k>${a}$이면 축이 양수이므로 최솟값 $${c}-(k-${a})^2>0$이어야 해. $(k-${a})^2<${c}$에서 $k-${a}=${s<5?Array.from({length:s-1},(_,i)=>i+1).join(',\\ '):T`1,\ 2,\ \cdots,\ ${s-1}`}$로 ${s-1}개.
합하면 ${n}개. ${a>=s+1?'판별식만 쓰면 (i)의 일부를 놓쳐.':'축의 위치를 나누지 않고 판별식만 쓰면 (i)처럼 축이 0 이하인 경우를 놓치기 쉬워.'}`,p:{a,c,b}}},
r=>{const b=r.pick([2,2,3]),N=r.int(9,b===2?90:120);let J=0;while(b**(J+1)<=N)J++;const n=N+sum(1,J,j=>N-b**j+1);
 return {q:T`곡선 $y=\log_{${b}}x$와 $x$축 및 직선 $x=${N}$으로 둘러싸인 부분의 내부 또는 그 경계에 포함되고, $x$좌표와 $y$좌표가 모두 정수인 점의 개수는?`,n,why:T`세로로 세면 $\log_{${b}}x$의 값이 정수가 아닐 때가 많아 복잡해. 가로줄 $y=j$마다 세는 게 편해.
$0\le j\le\log_{${b}}x$이면 $x\ge${b}^j$이므로 높이 $y=j$에는 $x=${b}^j$부터 $x=${N}$까지 $${N}-${b}^j+1$개.
$y=0$: ${N}개. ${Array.from({length:J},(_,k)=>`$y=${k+1}$: ${N}-${b**(k+1)}+1=${N-b**(k+1)+1}개`).join(', ')}. $${b}^{${J+1}}=${b**(J+1)}>${N}$이라 여기서 끝이야.
모두 더하면 ${n}개.`,p:{b,N}}},
r=>{const b=r.pick([2,3,5]),a=r.pick([3,5,6,7,10,11,12,13,14,15,17,18,19,20].filter(v=>v!==b)),t=mask(r),z=t[1]?a-1:a,s=r.int(0,1);
 return {q:T`함수 $f(x)=|${b}^x-${a}|$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. 함수 $f(x)$의 최솟값은 $${t[0]?0:a-1}$이다.
ㄴ. 곡선 $y=f(x)$와 직선 $y=k$가 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는 ${z}이다.
ㄷ. 곡선 $y=f(x)$와 직선 $y=k$가 서로 다른 두 점에서 만날 때, 두 점의 $x$좌표의 합은 항상 $2\log_{${b}}${a}$보다 ${t[2]?'작다':'크다'}.`,c:bogi(r,t),why:T`ㄱ. $${b}^x=${a}$인 $x=\log_{${b}}${a}$에서 $f(x)=0$이고 절댓값은 음수가 될 수 없으니 최솟값은 0. ${t[0]?'맞아.':T`$x=0$에서의 값 $${a-1}$과 헷갈리면 안 돼. 틀렸어.`}
ㄴ. $x$가 작아질수록 $f(x)$는 $${a}$에 가까워지지만 닿지 않아. 두 점에서 만나는 건 $0<k<${a}$라 자연수 $k$는 ${a-1}개. ${t[1]?'맞아.':T`$k=${a}$일 때는 한 점에서만 만나. 틀렸어.`}
ㄷ. 두 점의 $x$좌표를 $\alpha,\ \beta$라 하면 $${b}^\alpha=${a}-k$, $${b}^\beta=${a}+k$. 곱하면 $${b}^{\alpha+\beta}=${a*a}-k^2<${a*a}$이므로 $\alpha+\beta<\log_{${b}}${a*a}=2\log_{${b}}${a}$. ${t[2]?'맞아.':'틀렸어.'}`,p:{b,a,m:t[0]?0:a-1,z,s:t[2]?1:0}}}]};
/* ───── m3 삼각함수 ───── */
const PY=[[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25],[20,21,29],[21,20,29]];
const QR=[null,T`0<\theta<\frac{\pi}{2}`,T`\frac{\pi}{2}<\theta<\pi`,T`\pi<\theta<\frac{3}{2}\pi`,T`\frac{3}{2}\pi<\theta<2\pi`];
const RT=[];for(let a=2;a<=9;a++)for(let b=a;b<=9;b++)for(let c=b;c<=10;c++)if(a+b>c&&gcd(gcd(a,b),c)===1&&a*a+b*b!==c*c&&(a<c))RT.push([a,b,c]);
// 원에 내접하는 사각형 네 변 (대각선의 제곱이 자연수)
const CQ=[];for(let a=2;a<=9;a++)for(let b=a;b<=9;b++)for(let c=1;c<=8;c++)for(let d=c;d<=8;d++){const N=a*b*(c*c+d*d)+c*d*(a*a+b*b),D=a*b+c*d,k=a*a+b*b-c*c-d*d;if(2*Math.max(a,b,c,d)<a+b+c+d&&N%D===0&&k>0&&2*D/gcd(k,2*D)<=5&&new Set([a,b,c,d]).size>=3)CQ.push([a,b,c,d])}
const T60=[[7,3,8],[7,5,8],[13,7,15],[13,8,15],[19,5,21],[19,16,21]],T120=[[7,3,5],[13,7,8],[19,5,16]];
const m3={
notes:[
['라디안: 왜 각을 길이로 재나',T`반지름이 1인 원에서 중심각이 만드는 호의 길이를 그대로 각의 크기로 쓰는 게 라디안이야. 한 바퀴의 호가 $2\pi$니까 $360^\circ=2\pi$, $180^\circ=\pi$.
이렇게 하면 공식이 가벼워져. 반지름이 $r$이고 중심각이 $\theta$인 부채꼴은 단위원을 $r$배 한 것이라 호의 길이는 $l=r\theta$, 넓이는 $S=\frac12r^2\theta=\frac12rl$.
예: 호의 길이가 $5\pi$, 넓이가 $10\pi$인 부채꼴은 $10\pi=\frac12\cdot r\cdot5\pi$에서 $r=4$, $\theta=\frac{5\pi}{4}=\frac54\pi$. $S=\frac12rl$은 삼각형 넓이 공식과 모양이 같아서 기억하기 쉬워.`],
['단위원과 부호',T`각 $\theta$를 나타내는 동경이 단위원과 만나는 점을 $(x,y)$라 하면 $\cos\theta=x$, $\sin\theta=y$, $\tan\theta=\frac yx$야. 직각삼각형으로만 외우면 $\frac\pi2$보다 큰 각에서 막히니 좌표로 이해해.
부호도 좌표로 정해져. 제2사분면은 $x<0,\ y>0$이라 $\sin$만 양수, 제3사분면은 둘 다 음수라 $\tan$만 양수, 제4사분면은 $\cos$만 양수.
예: $\frac\pi2<\theta<\pi$이고 $\sin\theta=\frac13$이면 $\cos^2\theta=1-\frac19=\frac89$인데 $x$좌표가 음수라 $\cos\theta=-\frac{2\sqrt2}{3}$, $\tan\theta=-\frac{\sqrt2}{4}$.`],
['세 함수의 관계식',T`점 $(\cos\theta,\sin\theta)$가 단위원 위에 있다는 말을 식으로 쓴 것이 $\sin^2\theta+\cos^2\theta=1$이야. 여기에 $\tan\theta=\frac{\sin\theta}{\cos\theta}$까지 두 개만 알면 돼.
합을 알면 곱을 알 수 있다는 것도 자주 써. $\sin\theta+\cos\theta=k$를 제곱하면 $1+2\sin\theta\cos\theta=k^2$이므로 $\sin\theta\cos\theta=\frac{k^2-1}{2}$.
또 $\tan\theta+\frac{1}{\tan\theta}=\frac{\sin^2\theta+\cos^2\theta}{\sin\theta\cos\theta}=\frac{1}{\sin\theta\cos\theta}$. 예를 들어 $k=\frac{\sqrt5}{2}$이면 곱은 $\frac18$, 이 값은 $8$이야.`],
['각의 변환은 대칭으로 읽는다',T`$\pi+\theta$는 점을 원점에 대하여 뒤집은 것이라 $\sin$과 $\cos$의 부호가 모두 바뀌어. $\pi-\theta$는 $y$축 대칭이라 $\cos$만, $-\theta$나 $2\pi-\theta$는 $x$축 대칭이라 $\sin$만 부호가 바뀌어.
$\frac\pi2$가 섞이면 가로와 세로가 바뀌어서 $\sin$과 $\cos$이 서로 넘어가. $\sin\left(\frac\pi2+\theta\right)=\cos\theta$, $\cos\left(\frac\pi2+\theta\right)=-\sin\theta$.
부호가 헷갈리면 $\theta$를 작은 예각으로 놓고 그 각이 몇 사분면에 있는지 봐. $\frac\pi2+\theta$는 제2사분면이라 $\cos$ 값이 음수, 그래서 $-\sin\theta$야.`],
['그래프: 진폭, 주기, 중심선',T`$y=a\sin bx+c$에서 $c$는 중심선의 높이, $|a|$는 중심선에서 위아래로 벌어지는 폭, $b$는 $2\pi$ 안에 물결이 몇 번 들어가는지야. 그래서 최댓값 $c+|a|$, 최솟값 $c-|a|$, 주기 $\frac{2\pi}{|b|}$.
$y=\tan bx$는 최댓값이 없고 주기가 $\frac{\pi}{|b|}$라는 점이 달라.
거꾸로 그래프에서 식을 읽을 때는 $a=\frac{\text{최대}-\text{최소}}{2}$, $c=\frac{\text{최대}+\text{최소}}{2}$. 최대가 7, 최소가 $-1$이면 $a=4,\ c=3$이야.`],
['방정식과 부등식: 대칭축을 보라',T`$0\le x<2\pi$에서 $\sin x=\frac13$의 해는 정확한 값을 몰라도 두 해가 $x=\frac\pi2$에 대하여 대칭이라 합이 $\pi$라는 건 알 수 있어. $\cos x=k$의 두 해는 $x=\pi$에 대하여 대칭이라 합이 $2\pi$야.
$0\le x<\pi$에서 $\sin 4x=\frac13$처럼 주기가 줄면 물결이 두 번 나오고, 물결마다 대칭축을 찾아 더하면 돼. 대칭축은 $\frac\pi8,\ \frac{5\pi}{8}$라 네 해의 합은 $2\left(\frac\pi8+\frac{5\pi}8\right)=\frac32\pi$.
부등식은 그래프에 수평선을 긋고 위쪽인지 아래쪽인지 구간을 읽어. 치환할 때는 $-1\le t\le1$을 꼭 적어.`],
['사인법칙: 각과 마주 보는 변',T`삼각형의 외접원에서 한 변을 지름의 한 끝과 이어 직각삼각형을 만들면 $a=2R\sin A$가 나와. 그래서 $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$.
변의 길이의 비는 사인값의 비와 같다는 뜻이기도 해. $\sin A:\sin B:\sin C=2:3:4$이면 $a:b:c=2:3:4$.
외접원의 반지름이 보이거나, 한 변과 두 각을 알 때 써. 선분 $BC$ 위의 점 $D$에 대하여 $\sin(\angle ADB)=\sin(\angle ADC)$라서 삼각형 $ABD$, $ACD$의 외접원의 반지름의 비가 $\overline{AB}:\overline{AC}$라는 것도 여기서 나와.`],
['코사인법칙과 넓이',T`$a^2=b^2+c^2-2bc\cos A$는 피타고라스 정리에 "직각이 아닌 만큼의 보정"을 붙인 식이야. $A=\frac\pi2$이면 보정이 0이 되지. 두 변과 끼인각, 또는 세 변을 알 때 써. 넓이는 $\frac12bc\sin A$.
예: $b=4,\ c=6,\ A=\frac23\pi$이면 $a^2=16+36+24=76$, $a=2\sqrt{19}$. 넓이는 $\frac12\cdot4\cdot6\cdot\frac{\sqrt3}{2}=6\sqrt3$.
원에 내접하는 사각형은 마주 보는 각의 합이 $\pi$라 $\cos D=-\cos B$야. 대각선 하나를 두 번 표현해 연립하면 풀려. 각의 이등분선은 넓이를 둘로 나눠 식을 세워.`]],
gens:[
r=>{let R,u,v,l,S;do{R=r.int(3,24);[u,v]=r.pick([[1,2],[1,3],[2,3],[3,4],[5,6],[1,4],[1,6],[4,3],[5,3],[7,6],[3,2],[2,5],[4,5],[3,5]]);l=R*u/v;S=R*l/2}while(l%1||S%1);
 return {q:T`호의 길이가 $${co(l)}\pi$, 넓이가 $${co(S)}\pi$인 부채꼴의 반지름의 길이는?`,n:R,why:T`부채꼴의 넓이는 $S=\frac12rl$이야. $${co(S)}\pi=\frac12\times r\times${co(l)}\pi$에서 $r=${l===1?T`2\times${S}`:T`\frac{2\times${S}}{${l}}`}=${R}$. 참고로 중심각은 $\frac{l}{r}=${fr(u,v)}\pi$야. 중심각을 먼저 구하려 하지 않아도 반지름이 바로 나와.`,p:{l,S}}},
r=>{const [S,C,H]=r.pick(PY),k=r.int(2,4),g=r.pick(['sin','cos','tan']),a=r.pick(['sin','cos','tan'].filter(x=>x!==g)),sx=k===4?1:-1,sy=k===2?1:-1,V={sin:[sy*S,H],cos:[sx*C,H],tan:[sx*sy*S,C]},v=fr(...V[a]),w=(x,s=1)=>fr(s*V[x][0],V[x][1]);
 return {q:T`$${QR[k]}$이고 $${'\\'+g}\theta=${w(g)}$일 때, $${'\\'+a}\theta$의 값은?`,c:opt(v,[w(a,-1),fr(sx*sy*C,S),fr(sy*S,H),fr(sx*C,H),fr(sx*sy*S,C),fr(-sx*C,H),fr(-sy*S,H)]),why:T`직각삼각형으로 크기부터 봐. 세 변이 $${Math.min(S,C)},\ ${Math.max(S,C)},\ ${H}$이므로 $|\sin\theta|=\frac{${S}}{${H}}$, $|\cos\theta|=\frac{${C}}{${H}}$, $|\tan\theta|=\frac{${S}}{${C}}$.
$${QR[k]}$이면 제${k}사분면이고 단위원 위의 점의 $x$좌표는 ${sx>0?'양수':'음수'}, $y$좌표는 ${sy>0?'양수':'음수'}야. 부호를 붙이면 $\sin\theta=${w('sin')}$, $\cos\theta=${w('cos')}$, $\tan\theta=${w('tan')}$. 크기만 구하고 부호를 빼먹기 쉬워.`,p:{k,g,a,v:V[g][0]/V[g][1]}}},
r=>{const z=r.int(0,1),[a,b]=r.pick(z?[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[2,7],[3,7]]:[[4,3],[5,4],[6,5],[7,5],[7,6],[8,7],[9,7],[9,8],[10,9],[11,8],[11,9],[11,10],[13,10]]),D=z?b*b-a*a:a*a-b*b,[q,p]=red(2*b*b,D);
 return {q:T`$0<\theta<\frac{\pi}{2}$이고 $\sin\theta${z?'-':'+'}\cos\theta=\frac{${a}}{${b}}$일 때, $\tan\theta+\frac{1}{\tan\theta}=\frac{q}{p}$이다. $p+q$의 값은? ${SR}`,n:p+q,why:T`양변을 제곱하면 $1${z?'-':'+'}2\sin\theta\cos\theta=\frac{${a*a}}{${b*b}}$이므로 $\sin\theta\cos\theta=\frac{${D}}{${2*b*b}}$.
$\tan\theta+\frac{1}{\tan\theta}=\frac{\sin\theta}{\cos\theta}+\frac{\cos\theta}{\sin\theta}=\frac{1}{\sin\theta\cos\theta}=\frac{${2*b*b}}{${D}}${q===2*b*b?'':T`=\frac{${q}}{${p}}`}$. 분자가 $\sin^2\theta+\cos^2\theta=1$로 합쳐지는 게 핵심이야. $p+q=${p+q}$.`,p:{z,a,b}}},
r=>{const [S,C,H]=r.pick(PY),k=r.int(1,4),sx=k===1||k===4?1:-1,sy=k<3?1:-1,g=r.int(0,1);
 const A=r.pick([[T`\sin(\pi+\theta)`,-1],[T`\sin(2\pi-\theta)`,-1],[T`\cos\left(\frac{\pi}{2}+\theta\right)`,-1],[T`\sin(\pi-\theta)`,1],[T`\cos\left(\frac{\pi}{2}-\theta\right)`,1]]),B=r.pick([[T`\cos(\pi+\theta)`,-1],[T`\cos(\pi-\theta)`,-1],[T`\sin\left(\frac{\pi}{2}+\theta\right)`,1],[T`\cos(2\pi-\theta)`,1],[T`\sin\left(\frac{\pi}{2}-\theta\right)`,1]]),s=sy*S,c=sx*C,V=A[1]*s+B[1]*c;
 return {q:T`$${QR[k]}$이고 ${g?T`$\sin\theta=${fr(s,H)}$`:T`$\cos\theta=${fr(c,H)}$`}일 때, $${A[0]}+${B[0]}$의 값은?`,c:opt(fr(V,H),[fr(A[1]*s-B[1]*c,H),fr(-A[1]*s+B[1]*c,H),fr(-V,H),fr(A[1]*s,H),fr(B[1]*c,H)]),why:T`먼저 각을 정리해. $${A[0]}=${A[1]<0?'-':''}\sin\theta$, $${B[0]}=${B[1]<0?'-':''}\cos\theta$.
$\sin^2\theta+\cos^2\theta=1$이고 제${k}사분면의 각이므로 $\sin\theta=${fr(s,H)}$, $\cos\theta=${fr(c,H)}$.
따라서 구하는 값은 $${A[1]<0?'-':''}${A[1]<0?'\\left('+fr(s,H)+'\\right)':fr(s,H)}${B[1]<0?'-':'+'}\left(${fr(c,H)}\right)=${fr(V,H)}$.`,p:{k,g,v:(g?s:c)/H,A:A[0],B:B[0]}}},
r=>{const a=r.int(2,6),b=r.int(1,6),c=r.int(1,8),z=r.int(0,1),M=a+c,m=c-a,xA=fr(1,2*b),xB=fr(3,2*b),y0=Math.min(m,0)-.8,g=pic(0,2.15,y0,M+.8,{w:560,h:320}),w=(n,d)=>{const [u,v]=red(n,d);return (u===1?'':u)+'π'+(v===1?'':'/'+v)};
 g.ax().cv(x=>a*Math.sin(Math.PI*x)+c,0,2.15).ln(0,c,2.15,c,'dash').ln(.5,0,.5,M,'thin').ln(1.5,0,1.5,m,'thin').pt(.5,M).pt(1.5,m).tx(.5,M,'A',0,-12).tx(1.5,m,'B',0,22);if(m>1.5||m<-.01)g.tx(1.5,0,w(3,2*b),0,m>0?20:-10);g.tx(.5,0,w(1,2*b),0,20);
 return {q:T`세 양수 $a,\ b,\ c$에 대하여 그림은 함수 $y=a\sin bx+c$의 그래프의 일부이다. 이 그래프에서 이웃한 최고점과 최저점이 각각 $A\left(${xA==='1'?'':xA}\pi,\ ${M}\right)$, $B\left(${xB}\pi,\ ${m}\right)$일 때, ${z?'$a+b+c$':'$abc$'}의 값은?`,n:z?a+b+c:a*b*c,svg:g.end(),alt:'사인함수 그래프의 최고점 A와 최저점 B',why:T`최고점의 높이가 $a+c=${M}$, 최저점의 높이가 $-a+c=${m}$이므로 $a=${a}$, $c=${c}$.
최고점에서 이웃한 최저점까지는 주기의 절반이야. $${xB}\pi-${xA==='1'?'':xA}\pi=${fr(1,b)==='1'?'':fr(1,b)}\pi$이므로 주기는 $${fr(2,b)==='1'?'':fr(2,b)}\pi=\frac{2\pi}{b}$, $b=${b}$. 구하는 값은 $${z?a+b+c:a*b*c}$. 두 점 사이를 한 주기로 착각하지 마.`,p:{M,m,u:1/(2*b),v:3/(2*b),z}}},
r=>{const b=r.int(2,12),z=r.pick(['sin','sin','cos']),[u,v]=r.pick([[1,3],[1,4],[2,3],[3,4],[2,5],[3,5]]),s=r.pick([1,-1]),n=z==='cos'?2*b:s>0?2*b-1:2*b+1;
 return {q:T`$0\le x<2\pi$일 때, 방정식 $${'\\'+z} ${co(b)}x=${fr(s*u,v)}$의 모든 해의 합은 $k\pi$이다. $k$의 값은?`,n,why:T`$${'\\'+z} ${co(b)}x$의 주기는 $\frac{2\pi}{${b}}$라서 $0\le x<2\pi$에 물결이 ${b}번 들어가고, 물결마다 해가 2개씩 있어.
${z==='cos'?T`한 물결 안의 두 해는 가운데 최저점에 대하여 대칭이라 $j$번째 물결의 두 해의 합은 $\frac{2(2j-1)\pi}{${b}}$. $j=1$부터 ${b}까지 더하면 $\frac{2\pi}{${b}}\times${b}^2=${2*b}\pi$.`:T`${s>0?`오른쪽 값이 양수라 두 해는 최고점에 대하여 대칭이고, 첫 물결의 두 해의 합은 $\\frac{\\pi}{${b}}$`:`오른쪽 값이 음수라 두 해는 최저점에 대하여 대칭이고, 첫 물결의 두 해의 합은 $\\frac{3\\pi}{${b}}$`}. 물결이 하나 넘어갈 때마다 합이 $\frac{4\pi}{${b}}$씩 커져.
모두 더하면 $${b}\times\frac{${s>0?'':'3'}\pi}{${b}}+\frac{4\pi}{${b}}\times\frac{${b}\cdot${b-1}}{2}=${n===1?'':n}\pi$.`} 해를 하나씩 구할 수 없어도 대칭만으로 합이 나와.`,p:{b,z,v:s*u/v}}},
r=>{const Q=[['sin','>',30,T`\frac12`],['sin','>',45,T`\frac{\sqrt2}{2}`],['sin','>',60,T`\frac{\sqrt3}{2}`],['sin','<',30,T`-\frac12`],['sin','<',45,T`-\frac{\sqrt2}{2}`],['sin','<',60,T`-\frac{\sqrt3}{2}`],['cos','<',60,T`\frac12`],['cos','<',45,T`\frac{\sqrt2}{2}`],['cos','<',30,T`\frac{\sqrt3}{2}`],['cos','<',120,T`-\frac12`],['cos','<',135,T`-\frac{\sqrt2}{2}`],['cos','<',150,T`-\frac{\sqrt3}{2}`]];let q,m,L;do{q=r.pick(Q);m=r.int(2,12);L=q[0]==='sin'?180-2*q[2]:360-2*q[2]}while(m*L%180);const n=m*L/180,al=q[0]==='cos'||q[1]==='>'?q[2]:180+q[2],be=al+L,D=x=>{const f=fr(x,180);return (f==='1'?'':f)+'\\pi'};
 return {q:T`$0\le x<${2*m}\pi$일 때, 부등식 $\FN\frac{x}{${m}}${q[1]}${q[3]}$의 해가 $\alpha<x<\beta$이다. $\beta-\alpha=k\pi$일 때, $k$의 값은?`.replace('FN',q[0]),n,why:T`$\frac{x}{${m}}=t$로 놓으면 $0\le t<2\pi$이고 $\FN t${q[1]}${q[3]}$.
$\FN t=${q[3]}$인 $t$는 $${D(al)}$와 $${D(be)}$. 그래프에서 직선보다 ${q[1]==='>'?'위쪽':'아래쪽'}인 구간은 $${D(al)}<t<${D(be)}$로 길이가 $${D(L)}$야.
$x=${m}t$이므로 $x$의 구간의 길이는 ${m}배인 $${n===1?'':n}\pi$. 치환한 변수의 구간을 그대로 답으로 쓰지 않게 조심해.`.replace(/FN/g,q[0]),p:{f:q[0],o:q[1],m,v:q[0]==='sin'?(q[1]==='>'?1:-1)*Math.sin(q[2]*Math.PI/180):Math.cos(q[2]*Math.PI/180)}}},
r=>{const [S,C,H]=r.pick(PY),s=r.pick([1,-1]),i=r.int(1,H>15?1:3);let c;do c=r.int(2,14);while(c*i*S%2||c*i*S/2>400);const b=H*i;
 return {q:T`삼각형 $ABC$에서 $\overline{AB}=${c}$, $\overline{AC}=${b}$이고 $\cos A=${fr(s*C,H)}$일 때, 삼각형 $ABC$의 넓이는?`,n:b*c*S/H/2,why:T`$0<A<\pi$에서 $\sin A$는 언제나 양수야. $\sin A=\sqrt{1-\frac{${C*C}}{${H*H}}}=\frac{${S}}{${H}}$.
넓이는 $\frac12\times\overline{AB}\times\overline{AC}\times\sin A=\frac12\times${c}\times${b}\times\frac{${S}}{${H}}=${b*c*S/H/2}$. ${s<0?T`$\cos A$가 음수여도 둔각이라는 뜻일 뿐 넓이는 양수야.`:T`$\cos A$를 그대로 곱하면 틀려.`}`,p:{b,c,v:s*C/H}}},
r=>{const [a,b,c]=r.pick(RT),N=a*a+b*b-c*c,v=fr(N,2*a*b);
 return {q:T`삼각형 $ABC$에서 $\sin A:\sin B:\sin C=${a}:${b}:${c}$일 때, $\cos C$의 값은?`,c:opt(v,[fr(-N,2*a*b),fr(b*b+c*c-a*a,2*b*c),fr(a*a+c*c-b*b,2*a*c),fr(N,a*b),fr(N,2*c*c),fr(N+1,2*a*b),fr(N-1,2*a*b)]),why:T`사인법칙으로 $a:b:c=\sin A:\sin B:\sin C=${a}:${b}:${c}$. 그래서 $a=${co(a)}k,\ b=${co(b)}k,\ c=${co(c)}k$ $(k>0)$로 놓아도 돼.
코사인법칙에서 $\cos C=\frac{a^2+b^2-c^2}{2ab}=\frac{${a*a}+${b*b}-${c*c}}{2\cdot${a}\cdot${b}}=${v}$. $k$는 약분되어 사라져. $C$와 마주 보는 변이 $c$라서 빼는 것도 $c^2$이지.`,p:{a,b,c}}}],
hard:[
r=>{const [a,b,c,d]=r.pick(CQ),D=a*b+c*d,n=(a*b*(c*c+d*d)+c*d*(a*a+b*b))/D,k=a*a+b*b-c*c-d*d,cB=k/(2*D),R=Math.sqrt(n)/2/Math.sqrt(1-cB*cB),an=[a,b,c,d].map(x=>2*Math.asin(Math.min(1,x/2/R)));const t=an.reduce((x,y)=>x+y,0);if(Math.abs(t-2*Math.PI)>1e-6){const i=an.indexOf(Math.max(...an));an[i]=2*Math.PI-an[i]}
 const g=pic(-1.25,1.25,-1.25,1.25,{w:420,h:400,eq:1}),P=[];let th=Math.PI*1.05;for(let i=0;i<4;i++){P.push([Math.cos(th),Math.sin(th)]);th+=an[i]}
 g.raw(`<circle cx="${g.X(0)}" cy="${g.Y(0)}" r="${(g.X(1)-g.X(0)).toFixed(1)}" class="thin nf"/>`);for(let i=0;i<4;i++)g.ln(...P[i],...P[(i+1)%4]);g.ln(...P[0],...P[2],'red');P.forEach(([x,y],i)=>g.pt(x,y).tx(x,y,'ABCD'[i],20*x,-20*y+5));
 return {q:T`원에 내접하는 사각형 $ABCD$에 대하여 $\overline{AB}=${a}$, $\overline{BC}=${b}$, $\overline{CD}=${c}$, $\overline{DA}=${d}$일 때, $\overline{AC}^2$의 값은?`,n,svg:g.end(),alt:'원에 내접하는 사각형 ABCD와 대각선 AC',why:T`원에 내접하는 사각형은 마주 보는 두 각의 합이 $\pi$라서 $\cos D=\cos(\pi-B)=-\cos B$야.
삼각형 $ABC$: $\overline{AC}^2=${a*a}+${b*b}-${2*a*b}\cos B$.
삼각형 $ACD$: $\overline{AC}^2=${c*c}+${d*d}-${2*c*d}\cos D=${c*c+d*d}+${2*c*d}\cos B$.
두 식을 같게 놓으면 $${a*a+b*b}-${c*c+d*d}=${2*D}\cos B$, $\cos B=${fr(k,2*D)}$. 넣으면 $\overline{AC}^2=${a*a+b*b}-${2*a*b}\times${fr(k,2*D)}=${n}$. $\cos D$의 부호를 바꾸지 않으면 틀려.`,p:{a,b,c,d}}},
r=>{const c=r.int(1,4),a=c+r.int(1,4),b=r.int(1,4),K=r.int(2,a+c),f=k=>k===0?2:k<a-c?4:k===a-c?3:k<a+c?2:k===a+c?1:0,n=b*sum(1,K,f),g=pic(0,6.6,0,a+c+.8,{w:560,h:300});
 g.ax().cv(x=>Math.abs(a*Math.sin(b*x)+c),0,2*Math.PI,'ln',800).ln(0,a+c,6.6,a+c,'dash').ln(0,a-c,6.6,a-c,'dash').tx(0,a+c,`${a+c}`,-14,5).tx(0,a-c,`${a-c}`,-14,5).tx(2*Math.PI,0,'2π',0,20);
 return {q:T`$0\le x<2\pi$에서 정의된 함수 $f(x)=|${a}\sin ${co(b)}x+${c}|$가 있다. 자연수 $k$에 대하여 곡선 $y=f(x)$와 직선 $y=k$가 만나는 점의 개수를 $g(k)$라 할 때, $g(1)+g(2)+\cdots+g(${K})$의 값은?`.replace('+g(2)+\\cdots+g(2)','+g(2)').replace('g(2)+\\cdots+g(3)','g(2)+g(3)').replace('g(2)+\\cdots+g(4)','g(2)+g(3)+g(4)'),n,svg:g.end(),alt:'사인함수에 절댓값을 씌운 함수의 그래프',why:T`$${a}\sin ${co(b)}x+${c}$는 $-${a-c}$부터 $${a+c}$까지 움직여. 음수 부분을 접어 올리면 큰 봉우리의 높이는 $${a+c}$, 접힌 작은 봉우리의 높이는 $${a-c}$.
한 주기 안에서 직선 $y=k$와 만나는 점은 ${a-c>1?T`$0<k<${a-c}$이면 4개, `:''}$k=${a-c}$이면 3개, $${a-c}<k<${a+c}$이면 2개, $k=${a+c}$이면 1개.
$0\le x<2\pi$${b===1?'가 꼭 한 주기야. 이 개수를':T`에는 주기가 ${b}번 들어가니 $g(k)$는 그 ${b}배. 한 주기의 개수를`} $k=1$부터 ${K}까지 더하면 $${Array.from({length:K},(_,i)=>f(i+1)).join('+')}=${n/b}$${b===1?'.':T`이고, ${b}배 하면 $${n}$.`}`,p:{a,b,c,K}}},
r=>{const A=r.int(1,6),s=r.pick([1,-1]),b=r.int(1,14),B=s*b,inn=b<=2*A,mx=inn?Math.floor(A+b*b/(4*A)+1e-9):b,n=mx+b+1;
 return {q:T`$x$에 대한 방정식 $${co(A)}\sin^2x${B>0?'+':'-'}${b===1?'':b}\cos x=k$가 실근을 갖도록 하는 정수 $k$의 개수는?`,n,why:T`$\sin^2x=1-\cos^2x$로 바꾸고 $\cos x=t$ $(-1\le t\le1)$로 놓으면 왼쪽은 $g(t)=-${co(A)}t^2${B>0?'+':'-'}${b===1?'':b}t+${A}$. $k$가 $g(t)$의 최솟값과 최댓값 사이면 실근이 있어.
축은 $t=${fr(B,2*A)}$. ${inn?T`$-1$과 $1$ 사이(끝 포함)에 있으니 최댓값은 $g\left(${fr(B,2*A)}\right)=${A}+\frac{${b*b}}{${4*A}}=${fr(4*A*A+b*b,4*A)}$.`:T`범위 $-1\le t\le1$ 밖이니 최댓값은 축에 가까운 끝 $t=${s}$에서 $${b}$. 여기서 꼭짓점의 값을 쓰면 틀려.`}
최솟값은 축에서 먼 끝 $t=${-s}$에서 $-${b}$. 따라서 $-${b}\le k\le${inn?fr(4*A*A+b*b,4*A):b}$이고 정수는 $-${b}$부터 $${mx}$까지 ${n}개야.`,p:{A,B}}},
r=>{const w=r.pick([60,120]);let k,s,n;do{k=r.int(1,7);s=r.int(4*k+1,34);n=w===120?s*(s-k):s*(s-3*k)}while(n>999);const t=w===120?`${k}`:`${co(k)}\\sqrt3`,bc=k*s;
 const h=w*Math.PI/360,A=[0,0],c=3,b=5.2,P=[-c*Math.sin(h),-c*Math.cos(h)],Q=[b*Math.sin(h),-b*Math.cos(h)],D=[(b*P[0]+c*Q[0])/(b+c),(b*P[1]+c*Q[1])/(b+c)],g=pic(P[0]-.3,Q[0]+.3,Q[1]-.5,.5,{w:480,h:w===60?380:300,eq:1});
 g.ln(...A,...P).ln(...A,...Q).ln(...P,...Q).ln(...A,...D,'red').pt(...D,'dot',4).tx(...A,'A',0,-10).tx(...P,'B',-16,8).tx(...Q,'C',16,10).tx(...D,'D',2,24);
 return {q:T`그림과 같이 $\angle A=\frac{${w===60?'':2}\pi}{3}$인 삼각형 $ABC$에서 $\angle A$의 이등분선이 선분 $BC$와 만나는 점을 $D$라 하자. $\overline{AB}+\overline{AC}=${s}$, $\overline{AD}=${t}$일 때, $\overline{BC}^2$의 값은?`,n,svg:g.end(),alt:'삼각형 ABC와 각 A의 이등분선 AD',why:T`$\overline{AB}=c$, $\overline{AC}=b$라 하자. 각의 이등분선은 넓이로 쓰면 편해. (삼각형 $ABC$)$=$(삼각형 $ABD$)$+$(삼각형 $ACD$).
$\frac12bc\sin\frac{${w===60?'':2}\pi}{3}=\frac12\,\overline{AD}\,(b+c)\sin\frac{\pi}{${w===60?6:3}}$. ${w===60?T`$\frac{\sqrt3}{2}bc=${t}\times${s}\times\frac12$이므로 $bc=${bc}$.`:T`양변의 사인값이 $\frac{\sqrt3}{2}$로 같으니 $bc=${k}\times${s}=${bc}$.`}
코사인법칙으로 $\overline{BC}^2=b^2+c^2${w===60?'-':'+'}bc=(b+c)^2-${w===60?3:''}bc=${s*s}-${w===60?3*bc:bc}=${n}$. $b,\ c$를 따로 구하지 않고 합과 곱만 쓰는 게 요령이야.`,p:{w,s,d2:w===120?k*k:3*k*k}}},
r=>{const w=r.pick([60,120]);let p,q,t,n;do{p=r.int(1,7);q=r.int(1,7);t=r.int(1,9);n=t*t*(p*p+q*q+(w===60?-1:1)*p*q)/3}while(p===q||gcd(p,q)>1||!Number.isInteger(n)||n>400);const N=3*n,s=(p+q)*t;
 return {q:T`$\angle A=\frac{${w===60?'':2}\pi}{3}$이고 $\overline{AB}+\overline{AC}=${s}$인 삼각형 $ABC$의 변 $BC$ 위에 두 점 $B,\ C$가 아닌 점 $D$가 있다. 삼각형 $ABD$와 삼각형 $ACD$의 외접원의 반지름의 길이의 비가 $${p}:${q}$일 때, 삼각형 $ABC$의 외접원의 넓이는 $k\pi$이다. $k$의 값은?`,n,why:T`$\angle ADB+\angle ADC=\pi$이므로 두 각의 사인값은 같아. 이 값을 $s$라 하면 사인법칙으로 두 외접원의 반지름은 $\frac{\overline{AB}}{2s}$, $\frac{\overline{AC}}{2s}$. 그래서 $\overline{AB}:\overline{AC}=${p}:${q}$. 점 $D$의 위치는 상관없어.
합이 ${s}이므로 $\overline{AB}=${p*t}$, $\overline{AC}=${q*t}$. 코사인법칙으로 $\overline{BC}^2=${p*p*t*t}+${q*q*t*t}${w===60?'-':'+'}${p*q*t*t}=${N}$.
$2R=\frac{\overline{BC}}{\sin A}$에서 $R^2=\frac{${N}}{4\cdot\frac34}=${n}$. 외접원의 넓이는 $${co(n)}\pi$.`,p:{w,s,p,q}}},
r=>{const [ln,ld,num,den,ss,al]=r.pick([[2,3,4,1,T`\frac12`,6],[1,2,2,1,T`\frac{\sqrt2}{2}`,4],[1,3,4,3,T`\frac{\sqrt3}{2}`,3]]),k=den===3?3*r.int(1,8):r.int(2,den===1&&num===2?20:15),m=ld*2*r.int(1,4),L=m*ln/ld,S=k*L/2,n=k*k*num/den;
 const g=pic(0,2.1,-1.25,1.3,{w:560,h:300}),x1=1/al,x2=1-1/al,y=Math.sin(Math.PI/al);g.ax().cv(x=>Math.sin(Math.PI*x),0,2).ln(0,y,2.1,y,'thin').raw(`<path d="M${g.X(0)} ${g.Y(0)}L${g.X(x1)} ${g.Y(y)}L${g.X(x2)} ${g.Y(y)}Z" class="red nf"/>`).pt(x1,y).pt(x2,y).tx(x1,y,'A',-8,-12).tx(x2,y,'B',12,-12).tx(2,0,`${2*m}`,0,-9).tx(1.9,y,'y=k',0,-8);
 return {q:T`$0\le x\le${2*m}$에서 정의된 함수 $f(x)=a\sin\frac{\pi x}{${m}}$ $(a>0)$의 그래프와 직선 $y=k$ $(0<k<a)$가 두 점 $A,\ B$에서 만난다. $\overline{AB}=${L}$이고 삼각형 $OAB$의 넓이가 $${S}$일 때, $a^2$의 값은? (단, $O$는 원점이고, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다.)`,n,svg:g.end(),alt:'사인함수의 그래프와 직선 y=k가 두 점 A, B에서 만나고 원점과 이은 삼각형',why:T`주기가 $${2*m}$이라 양수 부분은 $0<x<${m}$이고 $x=${m/2}$에 대하여 대칭이야. $\overline{AB}=${L}$이므로 점 $A$의 $x$좌표는 $${m/2}-${L/2}=${m/2-L/2}$.
삼각형 $OAB$에서 $AB$를 밑변으로 보면 높이는 $k$. $\frac12\times${L}\times k=${S}$에서 $k=${k}$.
점 $A$가 곡선 위에 있으므로 $a\sin\frac{${m/2-L/2===1?'':m/2-L/2}\pi}{${m}}=a\sin\frac{\pi}{${al}}=a\times${ss}=${k}$. 제곱해서 정리하면 $a^2=${n}$.`,p:{m,L,S}}},
r=>{const w=r.pick([60,120]),h=r.int(1,3),[a,b,c]=r.pick(w===60?T60:T120).map(x=>x*h),t=mask(r),mx=Math.max(a,b,c),ob=2*mx*mx>a*a+b*b+c*c,sayO=t[0]?ob:!ob;
 const rt=x=>{const [u,v]=red(x,3);return v===1?`${co(u)}\\sqrt3`:`\\frac{${co(u)}\\sqrt3}{3}`},ar=(x,s)=>{const [u,v]=red(x,4),z=co(u)+s||'1';return v===1?z:`\\frac{${z}}{${v}}`};
 return {q:T`$\overline{BC}=${a}$, $\overline{CA}=${b}$, $\overline{AB}=${c}$인 삼각형 $ABC$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. 삼각형 $ABC$는 ${sayO?'둔각삼각형':'예각삼각형'}이다.
ㄴ. 삼각형 $ABC$의 외접원의 반지름의 길이는 $${rt(t[1]?a:2*a)}$이다.
ㄷ. 삼각형 $ABC$의 넓이는 $${t[2]?ar(b*c,'\\sqrt3'):ar(b*c*2,'\\sqrt3')}$이다.`,c:bogi(r,t),why:T`$\cos A=\frac{${b*b}+${c*c}-${a*a}}{2\cdot${b}\cdot${c}}=${w===60?'':'-'}\frac12$이므로 $A=\frac{${w===60?'':2}\pi}{3}$, $\sin A=\frac{\sqrt3}{2}$.
ㄱ. 가장 긴 변은 $${mx}$. $${mx}^2=${mx*mx}$이고 나머지 두 변의 제곱의 합은 $${a*a+b*b+c*c-mx*mx}$이니 ${ob?'둔각':'예각'}삼각형이야. ${t[0]?'맞아.':'틀렸어.'}${w===60&&ob?T` $A$가 예각이라고 해서 예각삼각형인 건 아니야.`:''}
ㄴ. $R=\frac{${a}}{2\sin A}=\frac{${a}}{\sqrt3}=${rt(a)}$. ${t[1]?'맞아.':T`$2R$와 $R$를 헷갈린 값이야. 틀렸어.`}
ㄷ. 넓이는 $\frac12\cdot${b}\cdot${c}\cdot\frac{\sqrt3}{2}=${ar(b*c,'\\sqrt3')}$. ${t[2]?'맞아.':T`$\frac12$을 한 번 빼먹은 값이야. 틀렸어.`}`,p:{a,b,c,o:sayO?1:0,R:(t[1]?a:2*a)/Math.sqrt(3),S:(t[2]?1:2)*b*c*Math.sqrt(3)/4}}}]};
/* ───── m4 등차수열과 등비수열 ───── */
// 세 수가 등비수열: (x-p)(x+q)=x^2 → x=pq/(q-p)
const M4G=[];for(let p=1;p<=24;p++)for(let q=p+1;q<=72;q++)if(p*q%(q-p)===0&&p*q/(q-p)<=150)M4G.push([p,q]);
const m4={
notes:[
['등차수열: 왜 (n-1)번인가',T`첫째항에서 출발해 매번 같은 수 $d$를 더하는 수열이야. $n$번째 항까지 가려면 걸음을 $n-1$번 걸으니까 $a_n=a+(n-1)d$.
$n$에 대한 일차식이라는 점이 중요해. $a_n=dn+(a-d)$이니 $n$의 계수가 바로 공차야. $a_n=3n-5$를 보면 공차 3, 첫째항 $-2$를 바로 읽을 수 있어.
두 항만 알면 끝나. $a_3=11,\ a_7=27$이면 네 걸음에 16 늘었으니 $d=4$, $a_{10}=27+3\cdot4=39$. 첫째항까지 돌아가지 않아도 돼.`],
['등차중항과 평균',T`$a,\ b,\ c$가 이 순서로 등차수열이면 $b-a=c-b$라서 $2b=a+c$. 가운데 수가 양 끝의 평균이라는 뜻이야.
이걸 넓히면 번호의 합이 같은 두 항의 합은 같아. $a_2+a_{10}=a_4+a_8=2a_6$. 문제에서 $a_3+a_{11}=20$만 주고 $a_7$을 물으면 답은 그냥 10이야.
세 수가 등차수열이라고 하면 $x-d,\ x,\ x+d$로 놓는 게 좋아. 더하는 순간 $d$가 사라져서 $x$가 바로 나와.`],
['등차수열의 합: 뒤집어 더하기',T`$1+2+\cdots+100$을 거꾸로 써서 위아래로 더하면 모든 쌍이 101이 돼. 같은 원리로 $S_n=\frac{n(a_1+a_n)}{2}$, 즉 (항의 개수)×(평균)이야. $a_n=a+(n-1)d$를 넣으면 $S_n=\frac{n\{2a+(n-1)d\}}{2}$.
$S_n$은 $n$에 대한 이차식이고 상수항이 없어. $S_n=\frac d2n^2+\left(a-\frac d2\right)n$. 그래서 $S_n=2n^2+3n$을 보면 공차가 4인 걸 알 수 있어.
상수항이 있으면 첫째항만 규칙에서 벗어나. $S_n=n^2+1$이면 $a_1=2$, $a_2=3$, $a_3=5$로 둘째항부터 등차수열이야.`],
['합이 최대·최소가 되는 순간',T`$d<0$이면 항이 양수에서 음수로 내려가. 양수를 더하는 동안은 합이 커지고 음수를 더하기 시작하면 줄어드니, 합은 양수인 마지막 항까지 더했을 때 최대야.
$S_n$이 상수항 없는 이차식이라 그래프가 대칭이라는 것도 써. $S_4=S_{10}$이면 대칭축이 $n=7$이고 $S_{14}=0$, $a_7+a_8=0$이야.
예: $a_1=14,\ d=-3$이면 $a_5=2,\ a_6=-1$이라 $S_5=\frac{5(14+2)}{2}=40$이 최대. $a_m=0$인 항이 있으면 $S_{m-1}=S_m$으로 최대가 두 번 나온다는 점도 기억해.`],
['등비수열과 지수의 규칙',T`매번 같은 수 $r$를 곱하면 $a_n=ar^{n-1}$. 두 항의 비를 구하면 첫째항이 사라져. $\frac{a_7}{a_4}=r^3$처럼 나눗셈이 기본 도구야.
번호의 합이 같은 두 항의 곱은 같아. $a_2a_8=a_4a_6=a_5^2$.
주의할 점은 부호야. $r^2=4$이면 $r=\pm2$ 두 경우가 있어. "모든 항이 양수"라는 말이 있으면 $r=2$만 남고, 없으면 둘 다 살펴봐야 해. 홀수 번째 항끼리, 짝수 번째 항끼리는 부호가 늘 같다는 것도 쓸모 있어.`],
['등비수열의 합: 곱해서 빼기',T`$S=a+ar+\cdots+ar^{n-1}$에 $r$를 곱해 원래 식을 빼면 가운데가 모두 지워지고 $rS-S=ar^n-a$만 남아. 그래서 $r\ne1$일 때 $S_n=\frac{a(r^n-1)}{r-1}$이고, $r=1$이면 $S_n=na$야.
$n$개씩 끊어 더한 묶음도 등비수열이야. $S_n,\ S_{2n}-S_n,\ S_{3n}-S_{2n}$의 공비는 $r^n$. 그래서 $\frac{S_{2n}}{S_n}=1+r^n$이라는 식이 자주 나와.
예: $S_3=7,\ S_6=63$이면 $1+r^3=9$, $r=2$. 이어서 $S_9=7+56+448=511$이야.`],
['세 수의 조건을 식으로 바꾸기',T`"이 순서대로 등차수열"은 $2b=a+c$, "이 순서대로 등비수열"은 $b^2=ac$로 바꿔 적어. 순서가 바뀌면 제곱하는 수도 바뀐다는 게 핵심이야.
예: 서로 다른 세 수 $a,b,c$가 공비 $r$인 등비수열이고 $a,2b,3c$가 등차수열이면 $4b=a+3c$. $b=ar$, $c=ar^2$을 넣으면 $a(3r^2-4r+1)=0$, $a(3r-1)(r-1)=0$. 서로 다르니 $a\ne0$, $r\ne1$이고 $r=\frac13$.
이렇게 비가 정해지면 남은 조건 하나로 값이 나와. 서로 다르다는 조건이 왜 있는지 살피면 버려야 할 해가 보여.`],
['4점 문제를 푸는 순서',T`첫째, 모르는 것을 $a$와 $d$(또는 $r$) 둘로 줄여. 둘째, 조건을 식으로 옮기되 $|a_p|=|a_q|$ 같은 식은 "같다"와 "부호가 반대다" 두 경우로 나눠. 셋째, 정수나 양수 같은 말로 경우를 골라.
$d\ne0$이면 $a_p=a_q$일 수 없으니 $|a_p|=|a_q|$는 $a_p+a_q=0$이라는 뜻이고, 두 번호의 한가운데에서 값이 0이 돼. $|a_4|=|a_{10}|$이면 $a_7=0$이지.
마지막에는 구한 수열의 앞 몇 항을 직접 써서 조건에 맞는지 확인해. 30초면 되고 부호 실수를 거의 다 잡아.`]],
gens:[
r=>{let i,j,k,l,m,a,d;do{i=r.int(1,5);j=i+r.int(2,6);k=r.int(3,8);l=k+r.int(2,8);m=r.int(5,20);a=r.int(-6,15);d=r.pick([-3,-2,2,3,4,5,6,7])}while(i+j===k+l||a+(m-1)*d<1);const t=n=>a+(n-1)*d,A=t(i)+t(j),B=t(k)+t(l),D=k+l-i-j;
 return {q:T`등차수열 $\{a_n\}$에 대하여 $a_{${i}}+a_{${j}}=${A}$, $a_{${k}}+a_{${l}}=${B}$일 때, $a_{${m}}$의 값은?`,n:t(m),why:T`첫째항을 $a$, 공차를 $d$라 하면 $a_{${i}}+a_{${j}}=2a+${i+j-2}d=${A}$, $a_{${k}}+a_{${l}}=2a+${k+l-2}d=${B}$.
빼면 ${D===1?'':T`$${co(D)}d=${B-A}$이므로 `}$d=${d}$, $a=${a}$. 따라서 $a_{${m}}=${a}+${m-1}\times${par(d)}=${t(m)}$. 번호의 합이 $${Math.abs(D)}$만큼 차이 나면 값의 합은 공차의 ${Math.abs(D)}배만큼 차이 난다고 봐도 돼.`,p:{i,j,k,l,A,B,m}}},
r=>{const [p,q]=r.pick(M4G),x=p*q/(q-p);
 return {q:T`세 양수 $x-${p}$, $x$, $x+${q}$가 이 순서대로 등비수열을 이룰 때, $x$의 값은?`,n:x,why:T`세 수가 이 순서대로 등비수열이면 가운데 수의 제곱이 양 끝의 곱과 같아. $x^2=(x-${p})(x+${q})=x^2+${co(q-p)}x-${p*q}$.
$x^2$이 지워지고 ${q-p===1?'':T`$${co(q-p)}x=${p*q}$, `}$x=${x}$. 확인해 보면 $${x-p},\ ${x},\ ${x+q}$이고 공비는 $${fr(x,x-p)}$로 같아. 등차중항처럼 $2x$로 놓으면 안 돼.`,p:{p,q}}},
r=>{const m=r.int(3,8),a=r.int(-4,9),d=r.int(1,6),S=n=>n*(2*a+(n-1)*d)/2;const A=S(m),B=S(2*m),n=S(3*m);if(n<1||n>999||A<1)return m4.gens[2](r);
 return {q:T`등차수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_{${m}}=${A}$, $S_{${2*m}}=${B}$일 때, $S_{${3*m}}$의 값은?`,n,why:T`${m}개씩 끊어 더한 묶음을 봐. 둘째 묶음은 첫째 묶음의 각 항에 ${m}칸만큼의 공차 $${m}d$를 더한 것이라, 묶음의 합 $S_{${m}}$, $S_{${2*m}}-S_{${m}}$, $S_{${3*m}}-S_{${2*m}}$도 등차수열이야.
$${A}$, $${B-A}$이므로 다음 묶음은 $${B-A}+${par(B-2*A)}=${2*B-3*A}$. $S_{${3*m}}=${B}+${par(2*B-3*A)}=${n}$. $S_{${m}}$, $S_{${2*m}}$, $S_{${3*m}}$ 자체가 등차수열인 건 아니야.`,p:{m,A,B}}},
r=>{const m=r.int(2,6),R=r.int(2,7);let A;do A=r.int(1,60);while(A*(1+R+R*R)>999);
 return {q:T`공비가 양수인 등비수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_{${m}}=${A}$, $S_{${2*m}}=${A*(1+R)}$일 때, $S_{${3*m}}$의 값은?`,n:A*(1+R+R*R),why:T`${m}개씩 묶으면 둘째 묶음은 첫째 묶음의 $r^{${m}}$배, 셋째 묶음은 둘째 묶음의 $r^{${m}}$배야.
둘째 묶음은 $${A*(1+R)}-${A}=${A*R}$이므로 $r^{${m}}=${R}$. 셋째 묶음은 $${A*R}\times${R}=${A*R*R}$.
$S_{${3*m}}=${A*(1+R)}+${A*R*R}=${A*(1+R+R*R)}$. $r$ 자체는 구할 필요가 없어.`,p:{m,A,B:A*(1+R)}}},
r=>{let a,d,k;do{a=r.int(1,20);d=r.int(2,7);k=r.int(4,15)}while((k+2)*(2*a+(k+1)*d)/2>999);const b=a+(k+1)*d,S=(k+2)*(a+b)/2,z=r.int(0,1);
 return {q:T`두 수 $${a}$와 $${b}$ 사이에 $n$개의 수를 넣어 만든 수열 $${a},\ x_1,\ x_2,\ \cdots,\ x_n,\ ${b}$가 이 순서대로 등차수열을 이룬다. 이 수열의 모든 항의 합이 $${S}$일 때, ${z?'이 수열의 공차는':'$n$의 값은'}?`,n:z?d:k,why:T`전체 항의 개수는 양 끝까지 $n+2$개야. 합은 (항의 개수)×(양 끝의 평균)이므로 $\frac{(n+2)(${a}+${b})}{2}=${S}$, $n+2=${k+2}$, $n=${k}$.${z?T`
$${b}$는 제$${k+2}$항이라 $${b}=${a}+${k+1}d$, $d=${d}$.`:''} $n$개만 세고 양 끝 두 항을 빼먹는 실수가 많아.`,p:{a,b,S,z}}},
r=>{let i,j,m,R,M,s,t;do{i=r.int(1,4);j=i+2*r.int(1,3);m=(i+j)/2;R=r.pick([2,3]);M=r.int(1,12);s=r.int(1,2);t=r.int(1,4)}while(M*R**t>999||s===t);
 return {q:T`모든 항이 양수인 등비수열 $\{a_n\}$에 대하여 $a_{${i}}a_{${j}}=${M*M}$, $a_{${m}}+a_{${m+s}}=${M*(1+R**s)}$일 때, $a_{${m+t}}$의 값은?`,n:M*R**t,why:T`번호의 합이 같으면 곱이 같으니 $a_{${i}}a_{${j}}=a_{${m}}^2=${M*M}$. 모든 항이 양수라 $a_{${m}}=${M}$.
$a_{${m+s}}=${M*(1+R**s)}-${M}=${M*R**s}$이므로 $r${s>1?`^{${s}}`:''}=${R**s}$${s>1?`, $r=${R}$`:''}. 따라서 $a_{${m+t}}=${M}\times${R}${t===1?'':`^{${t}}`}=${M*R**t}$. ${s>1?T`$r=-${R}$는 양수 조건 때문에 버려.`:'첫째항을 먼저 구하려 하면 계산이 길어져.'}`,p:{i,j,m,s,t,A:M*M,B:M*(1+R**s)}}},
r=>{const A=r.int(1,4),B=r.int(-3,6),C=r.pick([-3,-2,1,2,3,4,5]),k=r.int(3,15),a1=A+B+C,ak=A*(2*k-1)+B,n=a1+ak;if(n<1||B===0)return m4.gens[6](r);
 return {q:T`수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n=${poly([A,B,C],'n')}$일 때, $a_1+a_{${k}}$의 값은?`,n,why:T`$a_1=S_1=${A}${sg(B)}${sg(C)}=${a1}$.
$n\ge2$이면 $a_n=S_n-S_{n-1}$이라 $a_{${k}}=S_{${k}}-S_{${k-1}}=${A*k*k+B*k+C}-${par(A*(k-1)**2+B*(k-1)+C)}=${ak}$. 더하면 $${n}$.
$S_n$에 상수항 $${C}$${jo(C,'이')} 있어서 $a_n=${poly([2*A,B-A],'n')}$은 $n\ge2$에서만 맞아. 첫째항까지 이 식에 넣으면 $${A+B}$가 나와서 틀려.`,p:{A,B,C,k}}},
r=>{let a,d,N;do{a=r.int(8,30);d=r.int(1,5);N=r.int(6,20)}while(N*(2*a+(N-1)*d)/2>999);const S=N*(2*a+(N-1)*d)/2,x=2*S;
 return {q:T`어느 공연장의 좌석은 첫째 줄이 ${a}석이고, 둘째 줄부터는 바로 앞줄보다 ${d}석씩 많다. 전체 좌석이 ${S}석일 때, 좌석은 모두 몇 줄인가?`,n:N,why:T`$n$째 줄의 좌석 수는 첫째항 ${a}, 공차 ${d}인 등차수열이야. $n$줄까지의 합은 $\frac{n\{2\cdot${a}+(n-1)\cdot${d}\}}{2}=${S}$.
정리하면 $${poly([d,2*a-d,-x],'n')}=0$이고 $n$은 자연수이므로 $n=${N}$. 확인: 마지막 줄은 ${a+(N-1)*d}석이고 $\frac{${N}(${a}+${a+(N-1)*d})}{2}=${S}$. 마지막 줄의 좌석 수와 전체 좌석 수를 헷갈리지 마.`,p:{a,d,S}}}],
hard:[
r=>{let p,q,z,N,d,t,S;do{p=r.int(2,7);q=p+2*r.int(1,4);z=(p+q)/2;N=r.int(6,16);d=r.int(1,6);t=r.int(z+1,z+12);S=d*sum(1,N,n=>n-z)}while(S===0||Math.abs(S)>400);
 return {q:T`공차가 양수인 등차수열 $\{a_n\}$이 다음 조건을 만족시킬 때, $a_{${t}}$의 값은?
(가) $|a_{${p}}|=|a_{${q}}|$
(나) $a_1+a_2+a_3+\cdots+a_{${N}}=${S}$`,n:d*(t-z),why:T`(가)는 $a_{${p}}=a_{${q}}$이거나 $a_{${p}}=-a_{${q}}$${jo(q,'이')==='이'?'이':''}라는 뜻이야. 공차가 양수라 두 항은 같을 수 없으니 $a_{${p}}+a_{${q}}=0$. 번호의 한가운데에서 $2a_{${z}}=0$, 즉 $a_{${z}}=0$.
그래서 $a_n=(n-${z})d$로 쓸 수 있어. (나)에서 $d\left(\frac{${N}\cdot${N+1}}{2}-${z}\cdot${N}\right)=${co(S/d)}d=${S}$이므로 $d=${d}$.
$a_{${t}}=(${t}-${z})\times${d}=${d*(t-z)}$. 0이 되는 항을 기준으로 식을 세우면 첫째항을 쓸 필요가 없어.`,p:{p,q,N,S,t}}},
r=>{const D=r.int(3,9),m=r.int(3,9),z=r.int(0,1),lo=(m-1)*D+1,hi=m*D-1,n=z?hi-lo+1:sum(lo,hi,x=>x);if(!z&&n>999)return m4.hard[1](r);
 return {q:T`공차가 $-${D}$이고 첫째항이 정수인 등차수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n$이 $n=${m}$일 때만 최댓값을 갖도록 하는 모든 $a_1$의 ${z?'개수':'값의 합'}은?`.replace('개수은','개수는'),n,why:T`공차가 음수라 항이 계속 작아져. 양수인 항을 더하는 동안 합이 커지므로 $S_{${m}}$${jo(m,'이')} 하나뿐인 최댓값이려면 $a_{${m}}>0$, $a_{${m+1}}<0$이어야 해.
$a_1-${(m-1)*D}>0$, $a_1-${m*D}<0$에서 $${(m-1)*D}<a_1<${m*D}$.
$a_{${m+1}}=0$이면 $S_{${m}}=S_{${m+1}}$${/[036]$/.test(m+1)?'으로':'로'} 최댓값이 두 번 나와서 "$n=${m}$일 때만"에 어긋나. 그래서 등호가 빠져.
정수 $a_1$은 ${lo}부터 ${hi}까지 ${hi-lo+1}개${z?'야.':T`이고 합은 $\frac{${hi-lo+1}(${lo}+${hi})}{2}=${n}$.`}`,p:{D,m,z}}},
r=>{let R,a;do{R=r.pick([2,-2,3,-3]);a=r.pick([1,-1])*r.int(1,30)}while(Math.abs(a)*(Math.abs(R)===2?31:121)>999);const k=1+R**3,v=a*R*(1+R*R),A=Math.abs(R),n=Math.abs(a)*(A**5-1)/(A-1);
 return {q:T`등비수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, 다음 조건을 만족시킨다.
(가) $S_6=${par(k)}\times S_3$, $S_3\ne0$
(나) $a_2+a_4=${v}$
$|a_1|+|a_2|+|a_3|+|a_4|+|a_5|$의 값은?`,n,why:T`$S_6=S_3+(a_4+a_5+a_6)=S_3+r^3S_3=(1+r^3)S_3$. (가)에서 $1+r^3=${k}$, $r^3=${R**3}$이고 $r$는 실수니까 $r=${R}$.
(나)에서 $a_1r+a_1r^3=a_1\times(${R}${sg(R**3)})=${R*(1+R*R)}a_1=${v}$이므로 $a_1=${a}$.
절댓값의 수열은 첫째항 $${Math.abs(a)}$, 공비 $${A}$인 등비수열이야. 합은 $\frac{${Math.abs(a)}(${A}^5-1)}{${A}-1}=${n}$.${R<0?` 공비가 음수라 부호가 번갈아 나오니 절댓값을 떼고 그대로 더하면 틀려.`:''}`,p:{k,v}}},
r=>{let a,p,b,q,k,L;do{p=r.int(3,9);q=r.int(3,11);a=r.int(1,p+4);b=r.int(1,q+4);k=r.int(4,12);const l=p*q/gcd(p,q);L=[];for(let x=Math.max(a,b);x<=l*(k+2)&&L.length<k;x++)if((x-a)%p===0&&(x-b)%q===0)L.push(x)}while(p===q||L.length<k||L[k-1]>999||p%q===0||q%p===0||a===b);const l=p*q/gcd(p,q);
 return {q:T`두 등차수열 $\{a_n\}$, $\{b_n\}$의 일반항이 각각 $a_n=${poly([p,a-p],'n')}$, $b_n=${poly([q,b-q],'n')}$이다. 두 집합 $\{a_n\,|\,n\text{은 자연수}\}$, $\{b_n\,|\,n\text{은 자연수}\}$의 공통인 원소를 작은 수부터 차례로 나열한 수열을 $\{c_n\}$이라 할 때, $c_{${k}}$의 값은?`,n:L[k-1],why:T`먼저 가장 작은 공통 원소를 직접 찾아.
$\{a_n\}$: $${Array.from({length:5},(_,i)=>a+i*p).join(',\\ ')},\ \cdots$
$\{b_n\}$: $${Array.from({length:5},(_,i)=>b+i*q).join(',\\ ')},\ \cdots$
처음으로 겹치는 수는 $c_1=${L[0]}$. 한 번 겹친 뒤 다시 겹치려면 ${p}씩 간 거리와 ${q}씩 간 거리가 같아야 하니 최소공배수 ${l}만큼 지나야 해.
그래서 $\{c_n\}$은 첫째항 ${L[0]}, 공차 ${l}인 등차수열이고 $c_{${k}}=${L[0]}+${k-1}\times${l}=${L[k-1]}$. ${l===p*q?'두 공차가 서로소라 최소공배수가 곱과 같지만, 서로소가 아니면 곱보다 작아져.':'공차를 두 공차의 곱으로 놓는 실수를 조심해.'}`,p:{a,p,b,q,k}}},
r=>{let a,c,b,N,n;do{c=r.int(1,3);a=c+2*r.int(1,3);b=r.int(1,8);N=r.int(4,12);n=(a-c)*((N+1)**2-1)/2+b*N}while(n>999);const g=pic(0,5,0,5*a/(a)*1+1.6,{w:560,h:340}),f=x=>.75*x+1.6,h=x=>.35*x;
 g.ax().ln(0,f(0),5,f(5)).ln(0,0,5,h(5));for(const x of [2,3])g.ln(x,0,x,f(x),'thin');g.raw(`<path d="M${g.X(2)} ${g.Y(f(2))}L${g.X(3)} ${g.Y(f(3))}L${g.X(3)} ${g.Y(h(3))}L${g.X(2)} ${g.Y(h(2))}Z" class="red nf"/>`).pt(2,f(2)).pt(2,h(2)).pt(3,f(3)).pt(3,h(3)).tx(2,f(2),'Aₙ',-6,-14).tx(2,h(2),'Bₙ',-16,-8).tx(3,f(3),'Aₙ₊₁',-8,-14).tx(3,h(3),'Bₙ₊₁',24,22).tx(2,0,'n',0,20).tx(3,0,'n+1',0,20);
 return {q:T`자연수 $n$에 대하여 직선 $x=n$이 두 직선 $y=${a}x+${b}$, $y=${co(c)}x$와 만나는 점을 각각 $A_n,\ B_n$이라 하자. 사각형 $A_nB_nB_{n+1}A_{n+1}$의 넓이를 $T_n$이라 할 때, $T_1+T_2+T_3+\cdots+T_{${N}}$의 값은?`,n,svg:g.end(),alt:'두 직선과 직선 x=n, x=n+1이 만나 생기는 사다리꼴의 개형',why:T`$\overline{A_nB_n}=(${a}n+${b})-${co(c)}n=${a-c}n+${b}$. 두 변 $A_nB_n$, $A_{n+1}B_{n+1}$이 평행하고 사이의 거리가 1이라 사다리꼴이야.
$T_n=\frac12\{(${a-c}n+${b})+(${a-c}(n+1)+${b})\}\times1=${a-c}n+${b+(a-c)/2}$. 공차가 ${a-c}인 등차수열이지.
$T_1=${a-c+b+(a-c)/2}$, $T_{${N}}=${(a-c)*N+b+(a-c)/2}$이므로 합은 $\frac{${N}(${a-c+b+(a-c)/2}+${(a-c)*N+b+(a-c)/2})}{2}=${n}$.`,p:{a,b,c,N}}},
r=>{const t=r.int(1,12),z=r.int(0,1),g=r.int(0,1),s=r.pick([1,-1]),w=r.int(0,1),b=s*t,V=z?[4*b,b,-2*b]:[-2*b,b,4*b],n=w?21*t*t:7*t;if(n>999)return m4.hard[5](r);
 return {q:T`서로 다른 세 실수 $a,\ b,\ c$가 다음 조건을 만족시킬 때, ${w?'$a^2+b^2+c^2$':'$|a|+|b|+|c|$'}의 값은?
(가) $a,\ b,\ c$는 이 순서대로 등차수열을 이룬다.
(나) ${z?'$b,\\ c,\\ a$':'$c,\\ a,\\ b$'}는 이 순서대로 등비수열을 이룬다.
(다) ${g?`$a+b+c=${3*b}$`:`$abc=${-8*b**3}$`}`,n,why:T`(가)에서 $2b=a+c$, (나)에서 ${z?'$c^2=ab$':'$a^2=bc$'}.
${z?T`$a=2b-c$를 넣으면 $c^2=2b^2-bc$, $(c+2b)(c-b)=0$. 서로 다른 수라서 $c=b$는 안 되고 $c=-2b$, $a=4b$.`:T`$c=2b-a$를 넣으면 $a^2=2b^2-ab$, $(a+2b)(a-b)=0$. 서로 다른 수라서 $a=b$는 안 되고 $a=-2b$, $c=4b$.`}
(다)에 넣으면 ${g?`$3b=${3*b}$`:`$-8b^3=${-8*b**3}$`}이므로 $b=${b}$. 세 수는 $a=${V[0]}$, $b=${V[1]}$, $c=${V[2]}$.
구하는 값은 $${w?V.map(x=>x*x).join('+'):V.map(x=>Math.abs(x)).join('+')}=${n}$.`,p:{z,g,w,v:g?3*b:-8*b**3}}},
r=>{let e,m,p,q;do{e=r.int(1,8);m=r.int(4,10);p=r.int(1,m-1);q=2*m-p}while(e*m*m>900);const M=e*m*m,N=2*m-1;
 return {q:T`첫째항이 $${e*(2*m-1)}$인 등차수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_{${p}}=S_{${q}}$일 때, $S_n$의 최댓값을 $M$, $S_n>0$을 만족시키는 자연수 $n$의 최댓값을 $N$이라 하자. $M+N$의 값은?`,n:M+N,why:T`$S_n$은 상수항이 없는 $n$에 대한 이차식이고, $S_{${p}}=S_{${q}}$이면 대칭축은 $n=\frac{${p}+${q}}{2}=${m}$. $S_0=0$으로 보면 대칭인 자리 $S_{${2*m}}=0$.
$S_{${2*m}}=\frac{${2*m}(a_1+a_{${2*m}})}{2}=0$에서 $a_{${2*m}}=-${e*(2*m-1)}$, 공차는 $\frac{-${2*e*(2*m-1)}}{${2*m-1}}=-${2*e}$.
최댓값은 $M=S_{${m}}=\frac{${m}\{2\cdot${e*(2*m-1)}+${m-1}\cdot(-${2*e})\}}{2}=${M}$. $S_{${2*m}}=0$이고 그 뒤로는 음수이므로 $N=${N}$. 합은 $${M+N}$.`,p:{a:e*(2*m-1),p,q}}}]};
/* ───── m5 수열의 합과 수학적 귀납법 ───── */
const m5={
notes:[
['∑는 긴 덧셈의 줄임말',T`$\sum_{k=1}^{n}a_k$는 $a_1+a_2+\cdots+a_n$을 짧게 쓴 거야. $k$는 칸을 세는 번호표라서 $\sum_{i=1}^{n}a_i$로 바꿔도 같은 값이지.
덧셈은 순서를 바꿔도 되니까 $\sum(a_k\pm b_k)=\sum a_k\pm\sum b_k$, $\sum ca_k=c\sum a_k$가 성립해. 상수 $c$를 $n$번 더하면 $\sum_{k=1}^nc=cn$.
하지만 곱은 나눌 수 없어. $\sum a_kb_k$는 $\sum a_k\times\sum b_k$가 아니고 $\sum a_k^2$도 $\left(\sum a_k\right)^2$이 아니야. 그래서 $\sum(2a_k+3)^2$은 먼저 전개해서 $4\sum a_k^2+12\sum a_k+9n$으로 고쳐.`],
['자연수 거듭제곱의 합은 어디서 왔나',T`$(k+1)^3-k^3=3k^2+3k+1$을 $k=1$부터 $n$까지 더하면 왼쪽은 가운데가 모두 지워져 $(n+1)^3-1$이 돼. 오른쪽은 $3\sum k^2+3\sum k+n$이니 여기서 $\sum k^2$을 풀어낼 수 있어.
$$\sum_{k=1}^nk=\frac{n(n+1)}2,\quad\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6,\quad\sum_{k=1}^nk^3=\left\{\frac{n(n+1)}2\right\}^2$$
예: $\sum_{k=1}^{6}k(2k+1)=2\sum k^2+\sum k=182+21=203$. 1부터 시작할 때만 쓰는 공식이라 $\sum_{k=4}^{10}$이면 $\sum_{k=1}^{10}-\sum_{k=1}^{3}$으로 바꿔.`],
['가운데가 지워지는 합',T`$\frac{1}{AB}=\frac{1}{B-A}\left(\frac1A-\frac1B\right)$이야. 통분해 보면 바로 확인돼. 분수를 차로 바꾸면 이웃한 항이 서로 지워져서 양 끝만 남아.
예: $\sum_{k=1}^{n}\frac{1}{(5k-1)(5k+4)}=\frac15\left(\frac14-\frac{1}{5n+4}\right)=\frac{n}{4(5n+4)}$. 앞의 $\frac15$은 두 인수의 차가 5라서 붙어.
한 칸을 건너뛰는 $\frac{1}{k(k+2)}$은 앞에서 두 개, 뒤에서 두 개가 남아. 근호는 유리화하면 $\frac{1}{\sqrt{k+1}+\sqrt k}=\sqrt{k+1}-\sqrt k$로 같은 구조가 돼. 앞뒤로 두세 항을 직접 써 보고 무엇이 남는지 확인해.`],
['합에서 항을 꺼내기',T`$S_n=\sum_{k=1}^na_k$를 알면 $a_n=S_n-S_{n-1}$ $(n\ge2)$이고 $a_1=S_1$. 앞에서 $n$개 더한 것에서 $n-1$개 더한 것을 빼니 마지막 하나가 남는 거지.
이 생각은 $\sum$ 안이 복잡해도 그대로 통해. $\sum_{k=1}^{n}ka_k=n(n+1)(n+2)$이면 $n\ge2$에서 $na_n=n(n+1)(n+2)-(n-1)n(n+1)=3n(n+1)$, 즉 $a_n=3(n+1)$이야.
$n=1$을 따로 확인하는 걸 잊지 마. $1\cdot a_1=1\cdot2\cdot3$에서 $a_1=6=3\cdot2$로 식과 맞으니 모든 자연수에서 성립해.`],
['귀납적 정의: 다음 항을 만드는 규칙',T`첫째항과 "앞 항에서 다음 항을 만드는 규칙"을 주면 수열이 하나로 정해져. 처음 보는 규칙이면 겁내지 말고 $n=1,2,3$을 차례로 넣어 봐.
$a_{n+1}=a_n+f(n)$ 꼴은 $n=1$부터 차례로 더하면 가운데가 지워져서 $a_n=a_1+\sum_{k=1}^{n-1}f(k)$. $a_{n+1}=f(n)a_n$ 꼴은 차례로 곱하면 약분돼.
예: $a_1=3,\ a_{n+1}=\frac{n+3}{n+2}a_n$이면 $a_n=3\times\frac43\times\frac54\times\cdots\times\frac{n+2}{n+1}=n+2$. 더하는 횟수가 $n$번이 아니라 $n-1$번인 점을 조심해.`],
['반복되는 구간을 찾아라',T`수가 커지지 않고 맴도는 규칙이면 언젠가 같은 값이 다시 나와. 바로 앞의 한 항만으로 다음 항이 정해지는 수열은 같은 값이 다시 나오는 순간부터 똑같이 되풀이돼.
예: $a_{n+2}=\frac{a_{n+1}+1}{a_n}$이고 $a_1=1,\ a_2=2$이면 $1,2,3,2,1,1,2,\cdots$로 주기가 5이고 한 주기의 합은 9야. $a_{48}$은 $48=5\times9+3$이므로 $a_3=3$.
이 규칙처럼 앞의 두 항을 쓰면 이웃한 두 항이 통째로 반복되는지 봐야 해. 반복이 첫째항부터 시작하지 않을 수도 있으니 어디부터 도는지 확인해.`],
['거꾸로 추적하기',T`"$a_5=6$이 되도록 하는 모든 $a_1$"처럼 끝을 주면 거꾸로 가. $a_{n+1}$이 두 가지 식 중 하나로 만들어지면 $a_n$의 후보도 두 가지야.
후보를 구할 때마다 그 식을 쓸 조건에 맞는지 꼭 확인해. 예를 들어 $a_n\le8$일 때 $a_{n+1}=2a_n$, $a_n>8$일 때 $a_{n+1}=a_n-3$이라 하자. $a_{n+1}=6$이면 $a_n=3$($3\le8$이라 가능) 또는 $a_n=9$($9>8$이라 가능). $a_{n+1}=4$이면 $a_n=2$는 되지만 $a_n=7$은 $7\le8$이라 버려야 해.
가지치기 그림을 그리면 빠뜨리는 경우가 없어.`],
['수학적 귀납법: 도미노 두 조건',T`모든 자연수에 대한 명제를 하나씩 확인할 수는 없으니 두 가지만 보여. (i) $n=1$일 때 성립한다. (ii) $n=m$일 때 성립한다고 가정하면 $n=m+1$일 때도 성립한다. 첫 도미노가 쓰러지고, 하나가 쓰러지면 다음도 쓰러지니 전부 쓰러지는 거야.
빈칸 문제는 (ii)에서 나와. $\sum_{k=1}^{m+1}a_k=\sum_{k=1}^{m}a_k+a_{m+1}$이므로 가정한 식에 더해지는 (가)는 언제나 일반항에 $k=m+1$을 넣은 것이야. $k=m$을 넣으면 틀려.
마지막 줄의 목표는 원래 등식의 오른쪽에 $n=m+1$을 넣은 모양이야. 목표를 먼저 써 두고 거꾸로 맞추면 (나)도 바로 보여.`]],
gens:[
r=>{const n=r.int(4,12),B=r.int(2,15),A=Math.ceil(B*B/n)+r.int(1,20),p=r.int(1,3),q=r.pick([-3,-2,-1,1,2,3]),v=p*p*A+2*p*q*B+q*q*n;if(v>999||v<1||p===1&&Math.abs(q)===1&&n<5)return m5.gens[0](r);
 return {q:T`$\sum_{k=1}^{${n}}a_k=${B}$, $\sum_{k=1}^{${n}}a_k^2=${A}$일 때, $\sum_{k=1}^{${n}}(${co(p)}a_k${sg(q)})^2$의 값은?`,n:v,why:T`제곱은 전개한 뒤에 나눠야 해. $(${co(p)}a_k${sg(q)})^2=${co(p*p)}a_k^2${2*p*q<0?'-':'+'}${Math.abs(2*p*q)}a_k+${q*q}$.
$\sum$를 나누면 $${p===1?'':p*p+'\\times'}${A}${2*p*q<0?'-':'+'}${Math.abs(2*p*q)}\times${B}+${q*q}\times${n}=${v}$. 상수 $${q*q}$${jo(q*q,'은')} ${n}번 더해지니 $${q*q*n}$이 된다는 걸 잊지 마.`,p:{n,A,B,p,q}}},
r=>{const n=r.int(4,11),a=r.int(-2,4),b=r.int(1,5),v=sum(1,n,k=>(k+a)*(k+b));if(v<1||v>999||a===b)return m5.gens[1](r);const s2=n*(n+1)*(2*n+1)/6,s1=n*(n+1)/2;
 return {q:T`$\sum_{k=1}^{${n}}${a?`(k${sg(a)})`:'k'}(k+${b})$의 값은?`,n:v,why:T`곱은 나눠서 더할 수 없으니 먼저 전개해. $${a?`(k${sg(a)})`:'k'}(k+${b})=${poly([1,a+b,a*b],'k')}$.
$\sum_{k=1}^{${n}}k^2=\frac{${n}\cdot${n+1}\cdot${2*n+1}}{6}=${s2}$${a+b?T`, $\sum_{k=1}^{${n}}k=\frac{${n}\cdot${n+1}}{2}=${s1}$`:''}.
합은 $${s2}${a+b?`${a+b<0?'-':'+'}${Math.abs(a+b)===1?'':Math.abs(a+b)+'\\times'}${s1}`:''}${a*b?`${a*b<0?'-':'+'}${Math.abs(a*b)}\\times${n}`:''}=${v}$.`,p:{n,a,b}}},
r=>{let d,e,n,q,p;do{d=r.int(1,4);e=r.int(1-d,4);n=r.int(4,20);[q,p]=red(n,(d+e)*(d*n+d+e))}while(d===1&&e===0||p+q>999||gcd(d,e||d)>1);const A=poly([d,e],'k'),B=poly([d,d+e],'k'),w=x=>/^\d*k$/.test(x)?x:`(${x})`;
 return {q:T`$\sum_{k=1}^{${n}}\frac{1}{${w(A)}${w(B)}}=\frac{q}{p}$일 때, $p+q$의 값은? ${SR}`,n:p+q,why:T`두 인수의 차가 $${d}$이므로 $\frac{1}{${w(A)}${w(B)}}=${d>1?`\\frac{1}{${d}}\\left(`:''}\frac{1}{${A}}-\frac{1}{${B}}${d>1?'\\right)':''}$.
$k=1$부터 차례로 쓰면 가운데가 모두 지워지고 맨 앞과 맨 뒤만 남아. $${d>1?`\\frac{1}{${d}}\\left(`:''}${fr(1,d+e)}-\frac{1}{${d*n+d+e}}${d>1?'\\right)':''}=\frac{${q}}{${p}}$.
$p+q=${p+q}$.${d>1?T` 앞에 붙는 $\frac{1}{${d}}$${jo(1,'을')} 빼먹기 쉬워.`:''}`,p:{d,e,n}}},
r=>{const s=r.int(1,5),t=s+r.int(2,7),c=r.int(1,8),a=s*s-1,n=t*t-s*s,v=c*(t-s);
 return {q:T`$\sum_{k=1}^{${n}}\frac{${c}}{\sqrt{k${a?sg(a):''}}+\sqrt{k+${a+1}}}$의 값은?`,n:v,why:T`분모를 유리화하면 $\frac{1}{\sqrt{k${a?sg(a):''}}+\sqrt{k+${a+1}}}=\sqrt{k+${a+1}}-\sqrt{k${a?sg(a):''}}$. 두 근호 안의 차가 1이라 분모가 1이 돼.
$k=1$부터 ${n}까지 더하면 $(\sqrt{${a+2}}-\sqrt{${a+1}})+(\sqrt{${a+3}}-\sqrt{${a+2}})+\cdots+(\sqrt{${t*t}}-\sqrt{${t*t-1}})=\sqrt{${t*t}}-\sqrt{${s*s}}=${t}-${s}=${t-s}$.
${c>1?`${c}배 하면 $${v}$.`:`따라서 $${v}$.`} 남는 항이 $\sqrt{${a+1}}$인지 $\sqrt{${a+2}}$인지 $k=1$을 직접 넣어 확인해.`,p:{c,a,n}}},
r=>{const c=r.int(2,9),m=r.int(4,12),z=r.int(0,1),v=sum(1,m,k=>2*(2*k-z)+c-1);
 return {q:T`수열 $\{a_n\}$이 모든 자연수 $n$에 대하여 $\sum_{k=1}^{n}a_k=n^2+${c}n$을 만족시킬 때, $\sum_{k=1}^{${m}}a_{2k${z?'-1':''}}$의 값은?`,n:v,why:T`$n\ge2$이면 $a_n=(n^2+${c}n)-\{(n-1)^2+${c}(n-1)\}=2n+${c-1}$. $a_1=${1+c}$도 이 식에 맞아.
$n$ 자리에 $2k${z?'-1':''}$${z?'을':'를'} 넣으면 $a_{2k${z?'-1':''}}=${poly([4,c-1-2*z],'k')}$.
$\sum_{k=1}^{${m}}(${poly([4,c-1-2*z],'k')})=4\cdot\frac{${m}\cdot${m+1}}{2}${c-1-2*z?`${c-1-2*z<0?'-':'+'}${Math.abs(c-1-2*z)}\\cdot${m}`:''}=${v}$. ${z?'홀수':'짝수'} 번째 항만 ${m}개 더하는 거라 $\sum_{k=1}^{${2*m}}a_k$의 절반이 아니야.`,p:{c,m,z}}},
r=>{let a,b,N,L;do{a=r.int(-9,9);b=r.int(-9,9);N=r.int(20,120);L=[a,b,b-a,-a,-b,a-b]}while(!a||!b||a===b||L[(N-1)%6]<1);
 return {q:T`수열 $\{a_n\}$이 $a_1=${a}$, $a_2=${b}$이고 모든 자연수 $n$에 대하여 $a_{n+2}=a_{n+1}-a_n$을 만족시킬 때, $a_{${N}}$의 값은?`,n:L[(N-1)%6],why:T`차례로 구하면 $${[...L,a,b].join(',\\ ')},\ \cdots$. 이웃한 두 항 $${a},\ ${b}$가 다시 나왔으니 주기가 6이야.
$${N}=6\times${Math.floor((N-1)/6)}+${(N-1)%6+1}$이므로 $a_{${N}}=a_{${(N-1)%6+1}}=${L[(N-1)%6]}$. 한 항만 같다고 반복이라고 하면 안 되고, 앞의 두 항이 함께 반복되는지 봐야 해.`,p:{a,b,N}}},
r=>{let a,p,q,N,v;do{a=r.int(1,20);p=r.int(1,6);q=r.int(-5,6);N=r.int(6,16);v=a+p*N*(N-1)/2+q*(N-1)}while(v<1||v>999);
 return {q:T`수열 $\{a_n\}$이 $a_1=${a}$이고 모든 자연수 $n$에 대하여 $a_{n+1}=a_n${poly([p,q],'n')[0]==='-'?'':'+'}${poly([p,q],'n')}$을 만족시킬 때, $a_{${N}}$의 값은?`,n:v,why:T`이웃한 두 항의 차가 $a_{n+1}-a_n=${poly([p,q],'n')}$로 주어졌어. $n=1$부터 $n=${N-1}$까지 더하면 가운데가 지워지고 $a_{${N}}-a_1=\sum_{k=1}^{${N-1}}(${poly([p,q],'k')})$만 남아.
$\sum_{k=1}^{${N-1}}(${poly([p,q],'k')})=${p===1?'':p+'\\cdot'}\frac{${N-1}\cdot${N}}{2}${q?`${q<0?'-':'+'}${Math.abs(q)}\\cdot${N-1}`:''}=${v-a}$.
$a_{${N}}=${a}+${par(v-a)}=${v}$. ${N}번이 아니라 ${N-1}번 더한다는 점을 조심해.`,p:{a,p,q,N}}},
r=>{let c,a,N,v;do{c=r.int(1,3);a=r.int(1,12);N=r.int(5,30);v=c===1?a*N:c===2?a*N*(N+1)/2:a*N*(N+1)*(N+2)/6}while(v>999);
 return {q:T`수열 $\{a_n\}$이 $a_1=${a}$이고 모든 자연수 $n$에 대하여 $n\,a_{n+1}=(n+${c})a_n$을 만족시킬 때, $a_{${N}}$의 값은?`,n:v,why:T`$a_{n+1}=\frac{n+${c}}{n}a_n$이니 $n=1$부터 $n=${N-1}$까지 차례로 곱해.
$a_{${N}}=${a}\times\frac{${1+c}}{1}\times\frac{${2+c}}{2}\times\frac{${3+c}}{3}\times\cdots\times\frac{${N-1+c}}{${N-1}}$.
분모와 분자가 ${c}칸 차이로 약분되어 $${a}\times${c===1?N:c===2?`\\frac{${N}\\cdot${N+1}}{1\\cdot2}`:`\\frac{${N}\\cdot${N+1}\\cdot${N+2}}{1\\cdot2\\cdot3}`}=${v}$. 분자의 끝 ${c}개와 분모의 처음 ${c}개가 남는다고 보면 돼.`,p:{c,a,N}}},
r=>{const a=r.int(1,4),c=r.int(1,7),u=r.int(2,9),v=r.int(2,9),A=a===1?'':a,t=poly([2*a,a*(c-1)],'k'),n=a*(2*u+c+1)+v+1+c;
 return {q:T`다음은 모든 자연수 $n$에 대하여 등식
$$\sum_{k=1}^{n}${c===1?t:`(${t})`}=${A}n(n+${c})\quad\cdots\ (*)$$
이 성립함을 수학적 귀납법으로 증명한 것이다.
(i) $n=1$일 때, (좌변)$=${a*(c+1)}$, (우변)$=${a*(c+1)}$이므로 $(*)$이 성립한다.
(ii) $n=m$일 때 $(*)$이 성립한다고 가정하면
$\sum_{k=1}^{m+1}${c===1?t:`(${t})`}=${A}m(m+${c})+$ (가) $=${A}(m+1)($ (나) $)$
이므로 $n=m+1$일 때도 $(*)$이 성립한다.
(i), (ii)에 의하여 모든 자연수 $n$에 대하여 $(*)$이 성립한다.
위의 (가), (나)에 알맞은 식을 각각 $f(m),\ g(m)$이라 할 때, $f(${u})+g(${v})$의 값은?`,n,why:T`(가)는 $m$개까지의 합에 새로 더해지는 $(m+1)$번째 항이야. $${t}$에 $k=m+1$을 넣어 $f(m)=${poly([2*a,a*(c+1)],'m')}$. $k=m$을 넣으면 틀려.
(나)는 목표 모양에서 찾아. 등식의 오른쪽에 $n=m+1$을 넣으면 $${A}(m+1)(m+1+${c})$이므로 $g(m)=m+${c+1}$.
$f(${u})=${a*(2*u+c+1)}$, $g(${v})=${v+c+1}$. 합은 $${n}$.`,p:{a,c,u,v}}}],
hard:[
r=>{let T0,p,k,v,Lv,n;do{T0=r.int(5,14);p=r.int(2,T0);k=r.int(4,5);v=r.int(2,2*T0);Lv=[[v]];for(let i=1;i<k;i++){const S=new Set();for(const y of Lv[i-1]){if(y+p>T0)S.add(y+p);if(y%2===0&&y/2<=T0)S.add(y/2)}Lv.push([...S].sort((a,b)=>a-b))}n=sum(0,Lv[k-1].length-1,i=>Lv[k-1][i])}while(Lv[k-1].length<3||n>400);
 return {q:T`첫째항이 자연수인 수열 $\{a_n\}$이 모든 자연수 $n$에 대하여 $$a_{n+1}=\begin{cases}2a_n & (a_n\le${T0})\\ a_n-${p} & (a_n>${T0})\end{cases}$$를 만족시킬 때, $a_{${k}}=${v}$가 되도록 하는 모든 $a_1$의 값의 합은?`,n,why:T`끝에서부터 거꾸로 가. $a_{n+1}=x$이면 $a_n$의 후보는 $\frac x2$(자연수이고 $${T0}$ 이하일 때)와 $x+${p}$($${T0}$보다 클 때) 둘이야. 후보마다 조건에 맞는지 확인해서 맞지 않으면 버려.
${Lv.map((L,i)=>T`$a_{${k-i}}$: $${L.join(',\\ ')}$`).join('\n')}
모든 $a_1$의 합은 $${Lv[k-1].join('+')}=${n}$. 조건 확인을 건너뛰면 있을 수 없는 값까지 더하게 돼.`,p:{T:T0,p,k,v}}},
r=>{let p,q,a,N,L,n;do{p=r.int(1,6);q=r.int(2,7);a=r.int(0,12);N=r.int(30,80)}while(gcd(p,q)>1||p+q>9||p+q<4);L=[a];while(L.length<200){const x=L.at(-1);L.push(x>=0?x-p:x+q)}n=L.slice(0,N).filter(x=>x<0).length;let s=0;while(L[s]!==L[s+p+q])s++;const P=p+q,rest=(N-s)%P,cy=Math.floor((N-s)/P);if(n<1)return m5.hard[1](r);
 return {q:T`첫째항이 $${a}$인 수열 $\{a_n\}$이 모든 자연수 $n$에 대하여 $$a_{n+1}=\begin{cases}a_n-${p} & (a_n\ge0)\\ a_n+${q} & (a_n<0)\end{cases}$$를 만족시킨다. $a_k<0$을 만족시키는 ${N} 이하의 자연수 $k$의 개수는?`,n,why:T`직접 나열하면 $${L.slice(0,s+P+1).join(',\\ ')},\ \cdots$.
제${s+1}항의 값 $${L[s]}$${jo(L[s],'이')} 제${s+P+1}항에서 다시 나오니, 제${s+1}항부터 ${P}개씩 되풀이돼. 한 묶음 안의 음수는 ${p}개야.
${s?`처음 ${s}개에는 음수가 ${L.slice(0,s).filter(x=>x<0).length}개 있어. `:''}${s?'남은 ':'전체 '}${N-s}개는 ${N-s}=${P}×${cy}${rest?`+${rest}`:''}이므로 묶음 ${cy}번에 음수 ${p*cy}개${rest?`, 나머지 ${rest}개 항 안에 음수 ${L.slice(s,s+rest).filter(x=>x<0).length}개`:''}.
합하면 ${n}개.`,p:{p,q,a,N}}},
r=>{let p,q,a,m,t,S,v,L;do{p=r.int(1,5);q=r.int(-4,9);a=r.int(-6,12);m=r.int(4,9);t=r.int(10,24);L=[a];for(let n=1;n<30;n++)L.push(p*n+q-L[n-1]);v=L[t-1];S=sum(0,2*m,i=>L[i])}while(v<1||S<1||S>999);const s=sum(1,m,j=>2*p*j+q);
 return {q:T`수열 $\{a_n\}$이 모든 자연수 $n$에 대하여 $a_n+a_{n+1}=${poly([p,q],'n')}$을 만족시킨다. $\sum_{k=1}^{${2*m+1}}a_k=${S}$일 때, $a_{${t}}$의 값은?`,n:v,why:T`첫째항을 떼고 둘씩 묶어. $\sum_{k=1}^{${2*m+1}}a_k=a_1+(a_2+a_3)+(a_4+a_5)+\cdots+(a_{${2*m}}+a_{${2*m+1}})$.
묶음은 $n=2,\,4,\,\cdots,\,${2*m}$을 넣은 값이라 $\sum_{j=1}^{${m}}(${poly([2*p,q],'j')})=${s}$. 그래서 $a_1=${S}-${par(s)}=${a}$.
$a_{n+1}+a_{n+2}=${poly([p,p+q],'n')}$에서 처음 식을 빼면 $a_{n+2}-a_n=${p}$. 한 칸 건너 $${p}$씩 커져.
${t%2?T`$a_{${t}}=a_1+${(t-1)/2}\times${p}=${v}$.`:T`$a_2=${p+q}-${par(a)}=${L[1]}$이고 $a_{${t}}=a_2+${t/2-1}\times${p}=${v}$.`} 홀수 번째와 짝수 번째를 따로 보는 게 핵심이야.`,p:{p,q,m,S,t}}},
r=>{let c,s,m,q,p;do{c=r.int(1,4);s=r.int(1,2);m=r.int(4,18);[q,p]=s===1?red(m,2*c*(m+1)):red(m*(3*m+5),2*c*4*(m+1)*(m+2))}while(p+q>999);
 return {q:T`수열 $\{a_n\}$이 모든 자연수 $n$에 대하여 $$\sum_{k=1}^{n}\frac{a_k}{k+${s}}=${co(c)}n^2+${co(c)}n$$을 만족시킨다. $\sum_{k=1}^{${m}}\frac{1}{a_k}=\frac{q}{p}$일 때, $p+q$의 값은? ${SR}`,n:p+q,why:T`$n\ge2$이면 $\frac{a_n}{n+${s}}=(${co(c)}n^2+${co(c)}n)-\{${co(c)}(n-1)^2+${co(c)}(n-1)\}=${2*c}n$, 즉 $a_n=${2*c}n(n+${s})$. $n=1$일 때 $\frac{a_1}{${1+s}}=${2*c}$로 같은 식에 맞아.
$\frac{1}{a_k}=\frac{1}{${2*c}}\cdot\frac{1}{k(k+${s})}=\frac{1}{${2*c*s}}\left(\frac1k-\frac{1}{k+${s}}\right)$.
${s===1?T`더하면 앞의 1과 뒤의 $\frac{1}{${m+1}}$만 남아 $\frac{1}{${2*c}}\left(1-\frac{1}{${m+1}}\right)=\frac{${q}}{${p}}$.`:T`두 칸 차이라 앞에서 두 개, 뒤에서 두 개가 남아. $\frac{1}{${4*c}}\left(1+\frac12-\frac{1}{${m+1}}-\frac{1}{${m+2}}\right)=\frac{${q}}{${p}}$.`} $p+q=${p+q}$.`,p:{c,s,m}}},
r=>{const z=r.int(0,1);let N;do N=r.int(20,115);while(Number.isInteger(Math.sqrt(z?4*N+1:N+1)));const f=z?n=>Math.round(Math.sqrt(n)):n=>Math.floor(Math.sqrt(n)+1e-9),n=sum(1,N,f),M=f(N),lo=z?M*M-M+1:M*M,full=sum(1,M-1,m=>z?2*m*m:m*(2*m+1));
 return {q:T`자연수 $n$에 대하여 $a_n$을 ${z?T`$\sqrt n$에 가장 가까운 정수`:T`$\sqrt n$을 넘지 않는 최대의 정수`}라 할 때, $\sum_{k=1}^{${N}}a_k$의 값은?`,n,why:T`$a_n$의 값이 $m$인 $n$이 몇 개인지 세는 문제야.
${z?T`$a_n=m$이려면 $m-\frac12<\sqrt n<m+\frac12$, 제곱하면 $m^2-m+\frac14<n<m^2+m+\frac14$. $n$은 $m^2-m+1$부터 $m^2+m$까지 $2m$개.`:T`$a_n=m$이려면 $m\le\sqrt n<m+1$, 즉 $m^2\le n<(m+1)^2$. $n$은 $2m+1$개.`}
$a_{${N}}=${M}$이고 값이 ${M}인 $n$은 ${lo}부터 ${N}까지 ${N-lo+1}개뿐이야. 1부터 ${M-1}까지는 꽉 차 있으니
$\sum_{m=1}^{${M-1}}m\cdot${z?'2m':'(2m+1)'}+${M}\times${N-lo+1}=${full}+${M*(N-lo+1)}=${n}$. 마지막 묶음이 다 차지 않았다는 걸 놓치기 쉬워.`,p:{z,N}}},
r=>{let c,b,N,n;do{c=r.int(1,2);b=r.int(1,8);N=r.int(4,13);n=sum(1,N,k=>c*k*k+b*k)}while(n>999);const g=pic(0,4.4,-3,5.2,{w:520,h:380}),f=x=>.42*x*x,h=x=>-.6*x;
 g.ax().cv(f,0,3.5).ln(0,0,4.4,h(4.4)).raw(`<path d="M${g.X(2)} ${g.Y(f(2))}L${g.X(2)} ${g.Y(h(2))}L${g.X(3)} ${g.Y(f(3))}Z" class="red nf"/>`).ln(3,0,3,f(3),'dash').pt(2,f(2)).pt(2,h(2)).pt(3,f(3)).tx(2,f(2),'Aₙ',-16,-8).tx(2,h(2),'Bₙ',0,24).tx(3,f(3),'Aₙ₊₁',28,8).tx(2,0,'n',-12,20).tx(3,0,'n+1',4,20);
 return {q:T`자연수 $n$에 대하여 직선 $x=n$이 곡선 $y=${co(c)}x^2$과 직선 $y=-${co(b)}x$와 만나는 점을 각각 $A_n,\ B_n$이라 하자. 삼각형 $A_nB_nA_{n+1}$의 넓이를 $S_n$이라 할 때, $\sum_{n=1}^{${N}}2S_n$의 값은?`,n,svg:g.end(),alt:'곡선 위의 두 점 A_n, A_(n+1)과 직선 위의 점 B_n으로 만든 삼각형의 개형',why:T`선분 $A_nB_n$을 밑변으로 봐. 두 점의 $x$좌표가 같으니 길이는 $y$좌표의 차 $${co(c)}n^2-(-${co(b)}n)=${poly([c,b,0],'n')}$.
점 $A_{n+1}$은 직선 $x=n+1$ 위에 있으므로 어디에 있든 높이는 1. $S_n=\frac12(${poly([c,b,0],'n')})$이고 $2S_n=${poly([c,b,0],'n')}$.
$\sum_{n=1}^{${N}}(${poly([c,b,0],'n')})=${c>1?c+'\\cdot':''}\frac{${N}\cdot${N+1}\cdot${2*N+1}}{6}+${b>1?b+'\\cdot':''}\frac{${N}\cdot${N+1}}{2}=${n}$. $A_{n+1}$의 $y$좌표를 계산에 넣을 필요가 없다는 걸 알아채면 금방 끝나.`,p:{c,b,N}}},
r=>{let a,c;do{a=r.int(-5,9);c=r.int(1,8)}while(a===c||a===0||a===2*c);const m=r.int(3,20),t=mask(r),L=[a,c-a,2*c-a,a-c];
 return {q:T`수열 $\{a_n\}$이 $a_1=${a}$이고 모든 자연수 $n$에 대하여 $a_{n+1}=(-1)^na_n+${c}$를 만족시킬 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. $a_3=${t[0]?2*c-a:c-(c-a)}$
ㄴ. 모든 자연수 $n$에 대하여 $a_{n+${t[1]?4:2}}=a_n$이다.
ㄷ. $\sum_{k=1}^{${4*m}}a_k=${t[2]?2*c*m:4*c*m}$`,c:bogi(r,t),why:T`$n$이 홀수면 부호가 바뀌고 짝수면 그대로야. 차례로 넣어 보면
$a_2=-a_1+${c}=${L[1]}$, $a_3=a_2+${c}=${L[2]}$, $a_4=-a_3+${c}=${L[3]}$, $a_5=a_4+${c}=${a}$.
ㄱ. $a_3=${L[2]}$. ${t[0]?'맞아.':T`$a_3$을 구할 때 $(-1)^2=1$인데 $-1$을 곱한 값이야. 틀렸어.`}
ㄴ. $a_5=a_1$이고 번호가 4만큼 커져도 홀짝이 같으니 네 항씩 되풀이돼. ${t[1]?'맞아.':T`$a_3=${L[2]}$은 $a_1=${a}$과 달라서 두 항씩은 아니야. 틀렸어.`.replace(`${L[2]}$은`,`${L[2]}$${jo(L[2],'은')}`).replace(`${a}$과`,`${a}$${jo(a,'과')}`)}
ㄷ. 네 항의 합은 $${L.map((x,i)=>i&&x>=0?'+'+x:x).join('')}=${2*c}$이고 이런 묶음이 ${m}개라 $${2*c*m}$. ${t[2]?'맞아.':'틀렸어.'}`,p:{a,c,m,A3:t[0]?2*c-a:a,d:t[1]?4:2,S:t[2]?2*c*m:4*c*m}}}]};
/* ───── m6 함수의 극한과 연속 ───── */
// |f(x)|가 연속이 되는 이음매: x^2+bx+c=±(mx+l)의 네 근이 서로 다른 정수
const M6A=[];for(let i=-5;i<=6;i++)for(let j=i+1;j<=7;j++)for(let k=-5;k<=6;k++)for(let l=k+1;l<=7;l++){const s=i+j,t=k+l,p=i*j,q=k*l;if(new Set([i,j,k,l]).size<4||(s+t)%2||(p+q)%2||s===t||s+t<1)continue;M6A.push([-(s+t)/2,(p+q)/2,(s-t)/2,(q-p)/2,[i,j],[k,l]])}
const m6={
notes:[
['극한은 "도착하지 않고 다가가기"',T`$\lim_{x\to a}f(x)=L$은 $x$가 $a$가 아니면서 $a$에 한없이 가까워질 때 $f(x)$가 $L$에 한없이 가까워진다는 뜻이야. $x=a$에서의 함숫값 $f(a)$는 아무 상관이 없어. $f(a)$가 없어도, 다른 값이어도 극한은 그대로야.
다가가는 길은 두 개야. 왼쪽에서 오는 $\lim_{x\to a-}f(x)$와 오른쪽에서 오는 $\lim_{x\to a+}f(x)$. 두 값이 같을 때만 극한값이 있다고 해.
그래프에서는 손가락을 곡선 위에 대고 왼쪽과 오른쪽에서 밀어 봐. 손가락이 향하는 높이가 극한이고, 까만 점의 높이가 함숫값이야.`],
['왜 0/0 꼴은 계산할 수 있나',T`$\lim_{x\to2}\frac{x^2-4}{x-2}$에 $x=2$를 넣으면 $\frac00$이라 값이 없어. 하지만 극한은 $x\ne2$인 곳만 보니까 $x-2$로 약분해도 돼. $\frac{(x-2)(x+2)}{x-2}=x+2\to4$.
0이 되는 원인은 언제나 분자와 분모에 함께 숨은 $(x-a)$야. 다항식이면 인수분해, 근호가 있으면 유리화해서 $(x-a)$를 꺼내 지워.
예: $\lim_{x\to3}\frac{x-3}{\sqrt{x+1}-2}$는 분자와 분모에 $\sqrt{x+1}+2$를 곱하면 분모가 $x-3$이 되고 $\sqrt{x+1}+2\to4$.`],
['무한대로 갈 때는 가장 큰 것만 본다',T`$x\to\infty$에서 $\frac1x$은 0으로 가. $\frac{\infty}{\infty}$ 꼴은 분모의 최고차항으로 위아래를 나누면 작은 항이 모두 사라지고 최고차항의 계수의 비만 남아.
$\infty-\infty$ 꼴은 근호를 유리화해서 $\frac{\infty}{\infty}$ 꼴로 바꿔. $\sqrt{x^2+6x}-x=\frac{6x}{\sqrt{x^2+6x}+x}=\frac{6}{\sqrt{1+\frac6x}+1}\to3$.
"무한대에서 무한대를 뺐으니 0"은 틀린 생각이야. 어느 쪽이 얼마나 더 빨리 커지는지에 따라 값이 정해져.`],
['극한값이 있다는 말에서 식을 만든다',T`$\lim_{x\to a}\frac{f(x)}{x-a}$가 수로 존재하면 분모가 0으로 가니까 분자도 0으로 가야 해. 분자가 0이 아닌 값으로 가면 전체가 한없이 커지거든. 그래서 $\lim_{x\to a}f(x)=0$, 다항함수라면 $f(a)=0$이야.
그러면 $f(x)=(x-a)g(x)$로 놓을 수 있고 극한값은 $g(a)$.
예: 최고차항의 계수가 1인 이차함수 $f$가 $\lim_{x\to1}\frac{f(x)}{x-1}=5$이면 $f(x)=(x-1)(x+c)$, $1+c=5$, $c=4$. $\lim_{x\to\infty}\frac{f(x)}{x^2}$ 꼴의 조건은 최고차항을 알려 줘.`],
['사이에 끼면 함께 간다',T`$f(x)\le h(x)\le g(x)$이고 양쪽의 극한이 모두 $L$이면 $h(x)$의 극한도 $L$이야. 식을 모르는 함수의 극한을 구할 때 쓰는 유일한 길일 때가 많아.
예: 모든 양수 $x$에 대하여 $3x^2-x<h(x)<3x^2+5x$이면 각 변을 $x^2$으로 나눠 $3-\frac1x<\frac{h(x)}{x^2}<3+\frac5x$, 양 끝이 모두 3으로 가니 $\frac{h(x)}{x^2}\to3$.
부등호가 $<$여도 극한에서는 같아질 수 있다는 점, 음수로 나누면 방향이 바뀐다는 점을 조심해.`],
['연속의 세 조건',T`$x=a$에서 연속이라는 말은 (1) $f(a)$가 있고 (2) $\lim_{x\to a}f(x)$가 있고 (3) 둘이 같다는 뜻이야. 결국 왼쪽 극한, 오른쪽 극한, 함숫값 세 개를 구해 모두 같은지 보면 끝나.
구간마다 식이 다른 함수는 경계에서만 확인하면 돼. 각 조각이 다항함수면 조각 안에서는 이미 연속이니까.
예: $f(x)=x^2+k$ $(x<2)$, $f(x)=3x$ $(x\ge2)$가 연속이려면 $4+k=6$, $k=2$. $|x|<1$처럼 쓰인 조건은 경계가 $x=-1$과 $x=1$ 두 곳이라는 것도 놓치지 마.`],
['불연속인 함수에 무엇을 곱하면 이어지나',T`$g(x)$가 $x=a$에서 끊어져 있어도 연속함수 $h(x)$를 곱해 $h(a)=0$이면 왼쪽도 오른쪽도 함숫값도 모두 0이 되어 이어져. 단, $g$의 좌우 극한이 수로 존재할 때 그래.
반대로 $h(x)g(x)$가 연속인데 $g$의 왼쪽 극한과 오른쪽 극한이 다르면 $h(a)L=h(a)R$, $L\ne R$에서 $h(a)=0$이 나와.
두 함수가 같은 점에서 모두 끊어지면 "불연속×불연속"이 연속일 수도 있어. 이때는 왼쪽끼리의 곱, 오른쪽끼리의 곱, 함숫값끼리의 곱 세 개를 직접 비교해.`],
['사잇값 정리: 부호가 바뀌면 근이 있다',T`닫힌구간 $[a,b]$에서 연속인 함수가 $f(a)$와 $f(b)$ 사이의 모든 값을 적어도 한 번은 지난다는 정리야. 끊어지지 않은 선은 강을 건너려면 반드시 물 위를 지나야 하는 것과 같아.
$f(a)f(b)<0$이면 열린구간 $(a,b)$에 $f(x)=0$의 근이 적어도 하나 있어. 연속이라는 조건이 없으면 뛰어넘을 수 있으니 쓸 수 없어.
방정식 $f(x)=x$처럼 0이 아닌 것과 비교할 때는 $g(x)=f(x)-x$로 놓고 $g$의 부호를 봐. $f$의 부호만 보면 틀려.`]],
gens:[
r=>{const z=r.int(0,1),c=r.int(2,9),k=r.int(1,9);let a;do a=r.int(z?1:-5,9);while(!a);const b=c*c-a,n=z?4*a*c:2*c*k,M=z?`x^2-${a*a}`:k===1?`x${sg(-a)}`:`${k}x${sg(-k*a)}`;
 return {q:T`$\lim_{x\to${a}}\frac{${M}}{\sqrt{x${b?sg(b):''}}-${c}}$의 값은?`,n,why:T`$x=${a}$를 넣으면 $\frac00$이야. 분자와 분모에 $\sqrt{x${b?sg(b):''}}+${c}$를 곱하면 분모는 $x${b?sg(b):''}-${c*c}=x${sg(-a)}$.
분자는 $${z?`(x-${a})(x+${a})`:k===1?`(x${sg(-a)})`:`${k}(x${sg(-a)})`}(\sqrt{x${b?sg(b):''}}+${c})$이니 $x${sg(-a)}$가 약분돼. 남은 식에 $x=${a}$를 넣으면 $${z?`${2*a}\\times`:k===1?'':`${k}\\times`}(${c}+${c})=${n}$.`.replace(/\$x([+-]\d+)\$가 약분/,(m,d)=>`$x${d}$${jo(d,'이')} 약분`),p:{z,a,b,c,k}}},
r=>{let a,b,k,n;do{a=r.int(1,6);b=r.int(-4,12);k=r.int(1,12);n=(a+b)*k/(2*a)}while(n%1||n<1||b===a||b===-a||!b);
 return {q:T`함수 $f(x)$에 대하여 $\lim_{x\to${a}}\frac{f(x)}{x-${a}}=${k}$일 때, $\lim_{x\to${a}}\frac{(x${sg(b)})f(x)}{x^2-${a*a}}$의 값은?`,n,why:T`아는 식이 보이도록 쪼개. $\frac{(x${sg(b)})f(x)}{x^2-${a*a}}=\frac{f(x)}{x-${a}}\times\frac{x${sg(b)}}{x+${a}}$.
두 부분 모두 극한값이 있으니 곱의 극한은 극한의 곱이야. $${k}\times\frac{${a+b}}{${2*a}}=${n}$. $f(x)$를 직접 구하려 하지 않아도 돼.`,p:{a,b,k}}},
r=>{let a,b,Y,o,v,L;do{a=r.int(-2,-1);b=r.int(1,2);Y=Array.from({length:8},()=>r.int(-2,3));o=[r.int(0,1),r.int(0,2)];v=[Y[1],Y[2]][o[0]]+[Y[3],Y[4],Y[7]][o[1]]}while(Y[1]===Y[2]||Y[3]===Y[4]||Y[6]===Y[1]&&Y[6]===Y[2]);
 const [y0,l1,r1,l2,r2,y3,v1,v2]=Y;L=[[l1,r1][1-o[0]]+[l2,r2,v2][o[1]],[l1,r1][o[0]]+[l2,r2][o[1]===0?1:0],v1+v2,v+1,v-1,v+2,v-2,v+3];const g=pic(-4,4,-2.6,3.6,{w:520,h:400});g.ax();
 for(let k=-3;k<=3;k++)if(k)g.tx(k,0,k,0,20);for(let k=-2;k<=3;k++)if(k)g.tx(0,k,k,-14,5);
 for(const [x,u,w] of [[a,l1,r1],[b,l2,r2]])g.ln(x,Math.min(0,u,w),x,Math.max(0,u,w),'thin');
 g.ln(-4,y0,a,l1).ln(a,r1,b,l2).ln(b,r2,4,y3);for(const [x,y] of [[a,l1],[a,r1],[b,l2],[b,r2]])g.pt(x,y,'hol');g.pt(a,v1).pt(b,v2);
 return {q:T`함수 $y=f(x)$의 그래프가 그림과 같을 때, $\lim_{x\to${a}${o[0]?'+':'-'}}f(x)+${o[1]===2?`f(${b})`:T`\lim_{x\to${b}${o[1]?'+':'-'}}f(x)`}$의 값은?`,c:opt(`${v}`,L.map(String)),svg:g.end(),alt:`x=${a}와 x=${b}에서 끊어진 함수 y=f(x)의 그래프`,why:T`$x$가 $${a}$에 ${o[0]?'오른쪽':'왼쪽'}에서 다가가면 그래프는 높이 $${[l1,r1][o[0]]}$${jo([l1,r1][o[0]],'을')} 향해. ${o[1]===2?T`$f(${b})$${jo(b,'은')} $x=${b}$에 찍힌 까만 점의 높이라 $${v2}$.`:T`$x$가 $${b}$에 ${o[1]?'오른쪽':'왼쪽'}에서 다가가면 높이 $${[l2,r2][o[1]]}$${jo([l2,r2][o[1]],'을')} 향해.`}
더하면 $${[l1,r1][o[0]]}+${par([l2,r2,v2][o[1]])}=${v}$. 빈 점은 그 높이로 다가간다는 표시고, 까만 점은 함숫값이라 극한을 물을 때 까만 점을 읽으면 틀려.`,p:{a,b,Y,o}}},
r=>{let c,m,l,n;do{c=r.int(1,5);m=r.int(-6,8);l=r.int(-9,9);n=m-l+c*c}while(n<1||!m||!l);
 return {q:T`함수 $$f(x)=\begin{cases}x^2+ax+b & (|x|<${c})\\ ${poly([m,l])} & (|x|\ge${c})\end{cases}$$가 실수 전체의 집합에서 연속일 때, $a-b$의 값은? (단, $a,\ b$는 상수)`,n,why:T`식이 바뀌는 곳은 $x=-${c}$와 $x=${c}$ 두 곳이야. 각각에서 두 식의 값이 같아야 해.
$x=${c}$: $${c*c}+${co(c)}a+b=${m*c+l}$. $x=-${c}$: $${c*c}-${co(c)}a+b=${-m*c+l}$.
빼면 $${2*c}a=${2*m*c}$, $a=${m}$. 더하면 $${2*c*c}+2b=${2*l}$, $b=${l-c*c}$. 따라서 $a-b=${n}$. 경계 하나만 보면 미지수 두 개를 정할 수 없어.`,p:{c,m,l}}},
r=>{const k=r.int(1,4),z=r.int(0,1),n=r.int(1,9);let a,c,b,d;b=r.int(-5,9);d=r.int(-5,9);c=z?r.int(-6,6):0;a=2*k*n+c;const K=k===1?'':k*k,A=poly([k*k,a,b]),B=z?T`\sqrt{${poly([k*k,c,d])}}`:`${co(k)}x`;if(z&&!c&&!d)return m6.gens[4](r);
 return {q:T`$\lim_{x\to\infty}\left(\sqrt{${A}}-${B}\right)$의 값은?`,n,why:T`$\infty-\infty$ 꼴이라 유리화해. 분자와 분모에 $\sqrt{${A}}+${B}$${z&&d?jo(d,'을'):'를'} 곱하면 분자는 $${z?`(${A})-(${poly([k*k,c,d])})=${poly([a-c,b-d])}`:`(${A})-${K}x^2=${poly([a,b])}`}$.
분모와 분자를 $x$로 나누면 분자는 $${a-c}$에, 분모는 $${k}+${k}=${2*k}$에 가까워져. 극한값은 $\frac{${a-c}}{${2*k}}=${n}$. 두 식이 모두 커진다고 차를 0으로 보면 틀려.`,p:{k,z,a,b,c,d}}},
r=>{const z=r.int(0,1);if(z){let a,m,l,n;do{a=r.pick([-4,-3,-2,-1,1,2,3,4,5]);m=r.int(-4,6);l=r.int(-9,20);n=m*a+l}while(n<1||m===2*a||m===-2*a);const lo=poly([-1,m+2*a,l-a*a]),hi=poly([1,m-2*a,l+a*a]);
 return {q:T`함수 $f(x)$가 모든 실수 $x$에 대하여 $$${lo}\le f(x)\le ${hi}$$${/x$/.test(hi)?'를':jo(hi,'을')} 만족시킬 때, $\lim_{x\to${a}}f(x)$의 값은?`,n,why:T`$f(x)$의 식을 모르니 양 끝의 극한을 봐. $x=${a}$를 넣으면 왼쪽은 $${n}$, 오른쪽도 $${n}$.
두 다항함수는 연속이라 $x\to${a}$일 때 양쪽이 모두 $${n}$에 가까워지고, 사이에 낀 $f(x)$도 같은 값에 가까워져. $\lim_{x\to${a}}f(x)=${n}$.`,p:{z,a,L:[-1,m+2*a,l-a*a],H:[1,m-2*a,l+a*a]}}}
 let a,m,k;do{a=r.int(2,9);m=r.int(2,6);k=r.int(2,6)}while(k*a%m||k===m);const b=r.int(1,9),c=r.int(1,9),d=r.int(1,9),n=k*a/m;
 return {q:T`함수 $f(x)$가 모든 양수 $x$에 대하여 $$${a}x^2-${co(b)}x<f(x)<${a}x^2+${co(c)}x$$를 만족시킬 때, $\lim_{x\to\infty}\frac{${k}f(x)}{${m}x^2+${d}}$의 값은?`,n,why:T`각 변을 $x^2$(양수)으로 나누면 $${a}-\frac{${b}}{x}<\frac{f(x)}{x^2}<${a}+\frac{${c}}{x}$. 양 끝이 모두 $${a}$에 가까워지니 $\lim_{x\to\infty}\frac{f(x)}{x^2}=${a}$.
구하는 식의 위아래를 $x^2$으로 나누면 $\frac{${k}\cdot\frac{f(x)}{x^2}}{${m}+\frac{${d}}{x^2}}\to\frac{${k}\times${a}}{${m}}=${n}$.`,p:{z,a,b,c,k,m,d}}},
r=>{const n=r.int(1,8),p=r.int(1,20),f=x=>x**3+p*x,q=r.int(f(n)+1,f(n+1)-1);
 return {q:T`방정식 $x^3+${co(p)}x-${q}=0$이 열린구간 $(n,\ n+1)$에서 실근을 가질 때, 자연수 $n$의 값은?`,n,why:T`$f(x)=x^3+${co(p)}x-${q}$로 놓으면 $f$는 연속이고 $x$가 커질수록 계속 커져. 그래서 실근은 하나뿐이고, 부호가 바뀌는 곳을 찾으면 돼.
$f(${n})=${f(n)}-${q}=${f(n)-q}<0$, $f(${n+1})=${f(n+1)}-${q}=${f(n+1)-q}>0$. 사잇값 정리에 의하여 실근은 열린구간 $(${n},\ ${n+1})$에 있어. $n=${n}$.`,p:{p,q}}},
r=>{let c,a,b,m,L,R;do{c=r.int(-3,5);a=r.int(-6,9);b=r.int(-6,9);m=r.pick([-2,-1,2,3]);L=c+a;R=m*c+b}while(L===R||L+R<1||!a||!b);
 return {q:T`함수 $$f(x)=\begin{cases}x${sg(a)} & (x<${c})\\ ${poly([m,b])} & (x\ge${c})\end{cases}$$에 대하여 함수 $f(x)\{f(x)-k\}$가 실수 전체의 집합에서 연속이 되도록 하는 상수 $k$의 값은?`,n:L+R,why:T`$x=${c}$ 말고는 이미 연속이니 $x=${c}$만 봐. $f$의 왼쪽 극한은 $${L}$, 오른쪽 극한과 함숫값은 $${R}$.
곱한 함수의 왼쪽 극한과 오른쪽 극한이 같으려면 $${L}(${L}-k)=${par(R)}(${R}-k)$. 전개하면 $${L*L}${L<0?'+':'-'}${co(Math.abs(L))}k=${R*R}${R<0?'+':'-'}${co(Math.abs(R))}k$, $${co(L-R)}k=${L*L-R*R}$이므로 $k=${L+R}$.
$f$가 끊어져 있어도 곱한 값이 같아지면 연속이 돼. $k$는 두 극한값의 합이라고 기억해도 좋아.`.replace(/([-+])0k/g,''),p:{c,a,m,b}}},
r=>{let a,b,k;do{a=r.int(-4,6);b=r.int(-5,6);k=r.int(1,6)}while(a===b||2*k*Math.abs(a-b)>99);const s=a+b,P=a*b,n=2*k*Math.abs(a-b),F=T`\frac{${co(k)}|${poly([1,-s,P])}|}{x${a?sg(-a):''}}`;
 return {q:T`$\lim_{x\to${a}+}${F}-\lim_{x\to${a}-}${F}$의 값은?`,n,why:T`$|${poly([1,-s,P])}|=|x${a?sg(-a):''}|\,|x${b?sg(-b):''}|$로 쪼개. 분모와 관계된 건 $|x${a?sg(-a):''}|$이야.
$x>${a}$이면 $\frac{|x${a?sg(-a):''}|}{x${a?sg(-a):''}}=1$, $x<${a}$이면 $-1$. 그리고 $x\to${a}$일 때 $${co(k)}|x${b?sg(-b):''}|\to${k*Math.abs(a-b)}$.
오른쪽 극한은 $${k*Math.abs(a-b)}$, 왼쪽 극한은 $-${k*Math.abs(a-b)}$이므로 차는 $${n}$. 절댓값을 그냥 떼고 두 극한이 같다고 하면 0이 나와서 틀려.`,p:{a,b,k}}}],
hard:[
r=>{let a,A,B,t,s,n;do{a=r.int(-2,3);A=r.int(-4,5);B=r.int(-6,12);t=a+r.int(1,5);s=B-a*a-(A+a)*a;n=(t-a)*(t*t+(A+a)*t+s)}while(n<1||n>999||!a||!A||!B);
 return {q:T`다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(${t})$의 값은?
(가) $\lim_{x\to\infty}\frac{f(x)-x^3}{x^2}=${A}$
(나) $\lim_{x\to${a}}\frac{f(x)}{x${sg(-a)}}=${B}$`,n,why:T`(가)에서 $f(x)-x^3$은 최고차항이 $${co(A)}x^2$인 이차함수야. 그래서 $f(x)=x^3${A<0?'-':'+'}${co(Math.abs(A))}x^2+\cdots$.
(나)에서 분모가 0으로 가는데 극한값이 있으니 $f(${a})=0$. $f(x)=(x${sg(-a)})(x^2+px+q)$로 놓을 수 있어. 전개했을 때 $x^2$의 계수는 $p${sg(-a)}=${A}$이므로 $p=${A+a}$.
(나)의 극한값은 $${a*a}+p\cdot${par(a)}+q=${B}$이므로 $q=${s}$.
$f(${t})=${t-a}\times(${t*t}${sg((A+a)*t)}${sg(s)})=${n}$.`,p:{a,A,B,t}}},
r=>{let a,k,s,n;do{a=r.int(1,4);k=r.int(0,6);s=r.int(k+a*a+1,k+a*a+9);n=(s-k)*(s-k-a*a)}while(n>999);const g=pic(-1.6,2*a+1.6,0,k+a*a*1.9+1.2,{w:560,h:340});g.ax().cv(x=>Math.abs(x*x-2*a*x)+k,-1.6,2*a+1.6,'ln',400).ln(-1.6,k+a*a*.55,2*a+1.6,k+a*a*.55,'red').tx(a,k+a*a*.55,'y=t',0,22);
 return {q:T`실수 $t$에 대하여 곡선 $y=|x^2-${2*a}x|${k?'+'+k:''}$과 직선 $y=t$가 만나는 점의 개수를 $g(t)$라 하자. 최고차항의 계수가 1인 이차함수 $h(t)$에 대하여 함수 $h(t)g(t)$가 실수 전체의 집합에서 연속일 때, $h(${s})$의 값은?`.replace(k?/\$과 직선 \$y=t/:/^$/,k?`$${jo(k,'과')} 직선 $y=t`:''),n,svg:g.end(),alt:'절댓값이 씌워진 이차함수의 그래프와 직선 y=t',why:T`$y=x^2-${2*a}x$의 꼭짓점은 $(${a},\ -${a*a})$이고 접어 올린 뒤 ${k?`$${k}$만큼 위로 옮겼으니`:'보면'} 가운데 봉우리의 높이는 $${k+a*a}$, 바닥의 높이는 $${k}$.
$g(t)$는 $t<${k}$에서 0, $t=${k}$에서 2, $${k}<t<${k+a*a}$에서 4, $t=${k+a*a}$에서 3, $t>${k+a*a}$에서 2. 그래서 $t=${k}$와 $t=${k+a*a}$에서만 끊어져.
$t=${k}$에서 $h(t)g(t)$의 왼쪽 극한은 $0$, 오른쪽 극한은 $4h(${k})$이므로 $h(${k})=0$. $t=${k+a*a}$에서는 $4h(${k+a*a})=2h(${k+a*a})$이므로 $h(${k+a*a})=0$.
$h(t)=${fx(k,'t')}(t-${k+a*a})$이고 $h(${s})=${s-k}\times${s-k-a*a}=${n}$.`,p:{a,k,s}}},
r=>{let a,c;do{a=r.int(1,12);c=r.int(2,30)}while(c<=a||c===2*a);const g=pic(-.4,6,-.4,3.6,{w:540,h:320}),f=x=>Math.sqrt(1.6*x);g.ax().cv(f,0,6,'ln',400).ln(0,0,4.4,f(4.4),'red').ln(1.7,0,4.4,f(4.4),'red').ln(4.4,0,4.4,f(4.4),'dash').pt(4.4,f(4.4)).pt(1.7,0).pt(4.4,0).tx(4.4,f(4.4),'P',0,-13).tx(1.7,0,'A',0,22).tx(4.4,0,'H',0,22);
 return {q:T`그림과 같이 곡선 $y=\sqrt{${c}x}$ 위의 점 $P(t,\ \sqrt{${c}t})$에서 $x$축에 내린 수선의 발을 $H$라 하고, 점 $A$의 좌표를 $(${a},\ 0)$이라 하자. $\lim_{t\to\infty}(\overline{OP}+\overline{PA}-2\,\overline{OH})$의 값은? (단, $O$는 원점이다.)`.replace(`(${a},\\ 0)$이라`,`(${a},\\ 0)$이라`),n:c-a,svg:g.end(),alt:'무리함수 그래프 위의 점 P와 원점 O, x축 위의 점 A, H',why:T`길이를 모두 $t$로 써. $\overline{OP}=\sqrt{t^2+${c}t}$, $\overline{PA}=\sqrt{(t-${a})^2+${c}t}=\sqrt{t^2${sg(c-2*a).replace(/^([+-])1$/,'$1')}t+${a*a}}$, $\overline{OH}=t$.
$2t$를 하나씩 나눠 주면 $(\sqrt{t^2+${c}t}-t)+(\sqrt{t^2${sg(c-2*a).replace(/^([+-])1$/,'$1')}t+${a*a}}-t)$.
각각 유리화하면 첫 부분은 $\frac{${c}t}{\sqrt{t^2+${c}t}+t}\to${fr(c,2)}$, 둘째 부분은 $\frac{${co(c-2*a)}t+${a*a}}{\sqrt{t^2${sg(c-2*a).replace(/^([+-])1$/,'$1')}t+${a*a}}+t}\to${fr(c-2*a,2)}$.
합은 $${c-a}$. $2\overline{OH}$를 반씩 나눠 묶는 게 요령이야.`,p:{a,c}}},
r=>{const [b,c,m,l,X,Y]=r.pick(M6A),n=X[0]+X[1]+Y[0]+Y[1],R=poly([m,l]);
 return {q:T`실수 $a$에 대하여 함수 $f(x)$를 $$f(x)=\begin{cases}${poly([1,b,c])} & (x<a)\\ ${R} & (x\ge a)\end{cases}$$라 하자. 함수 $|f(x)|$가 실수 전체의 집합에서 연속이 되도록 하는 모든 실수 $a$의 값의 합은?`,n,why:T`$|f(x)|$는 $x=a$에서만 확인하면 돼. $|${poly([1,b,c],'a')}|=|${poly([m,l],'a')}|$이어야 하고, 절댓값이 같은 경우는 두 가지야.
(i) 두 값이 같을 때: $${poly([1,b,c],'a')}=${poly([m,l],'a')}$, $${poly([1,b-m,c-l],'a')}=0$, $a=${X[0]}$ 또는 $a=${X[1]}$. 이때는 $f(x)$ 자체가 이어져.
(ii) 부호만 반대일 때: $${poly([1,b,c],'a')}=-(${poly([m,l],'a')})$, $${poly([1,b+m,c+l],'a')}=0$, $a=${Y[0]}$ 또는 $a=${Y[1]}$. $f(x)$는 끊어지지만 $|f(x)|$는 이어져.
네 값의 합은 $${n}$. (ii)를 빼먹으면 답이 $${X[0]+X[1]}$로 나와.`,p:{b,c,m,l}}},
r=>{const t=mask(r),pm=r.pick([1,-1]),sd=r.int(0,1),at=r.pick([1,-1]);let l1,r1,v1,l2,r2,v2,A,B,ok=0,i=0;const w=()=>r.int(-2,2);do{l1=w();r1=w();v1=w();l2=w();r2=w();v2=w();A=[r2+pm*l1,l2+pm*r1,v2+pm*v1];B=[r2*l1,l2*r1,v2*v1];ok=l1!==r1&&l2!==r2&&(A[0]===A[1]&&A[1]===A[2])===t[1]&&(B[0]===B[1]&&B[1]===B[2])===t[2]}while(!ok&&i++<4000);if(!ok)return m6.hard[4](r);
 const tr=at===1?[l2,r2][sd]:[l1,r1][sd],fa=at===1?[l2,r2][1-sd]:[l1,r1][1-sd],u=t[0]?tr:fa,g=pic(-3,3,-2.6,2.7,{w:480,h:400});g.ax();for(const k of [-2,-1,1,2]){g.tx(k,0,k,0,20);g.tx(0,k,k,-14,5)}
 for(const [x,a,b] of [[-1,l1,r1],[1,l2,r2]])g.ln(x,Math.min(0,a,b),x,Math.max(0,a,b),'thin');g.ln(-3,0,-1,l1).ln(-1,r1,1,l2).ln(1,r2,3,0);for(const [x,y] of [[-1,l1],[-1,r1],[1,l2],[1,r2]])g.pt(x,y,'hol');g.pt(-1,v1).pt(1,v2);
 const F=x=>T`f(x)${pm>0?'+':'-'}f(-x)`;
 return {q:T`함수 $y=f(x)$의 그래프가 그림과 같을 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. $\lim_{x\to${at}${sd?'+':'-'}}f(x)=${u}$
ㄴ. 함수 $f(x)${pm>0?'+':'-'}f(-x)$는 $x=1$에서 연속이다.
ㄷ. 함수 $f(x)f(-x)$는 $x=1$에서 연속이다.`,c:bogi(r,t),svg:g.end(),alt:'x=-1과 x=1에서 끊어진 함수 y=f(x)의 그래프',why:T`그래프에서 먼저 여섯 값을 읽어. $x=1$: 왼쪽 $${l2}$, 오른쪽 $${r2}$, 함숫값 $${v2}$. $x=-1$: 왼쪽 $${l1}$, 오른쪽 $${r1}$, 함숫값 $${v1}$.
ㄱ. 이 극한은 $${tr}$. ${t[0]?'맞아.':'반대쪽 극한을 읽은 값이야. 틀렸어.'}
$x\to1+$이면 $-x\to-1-$이고, $x\to1-$이면 $-x\to-1+$이야. 좌우가 바뀌는 게 핵심이지.
ㄴ. 오른쪽 극한 $${r2}${pm>0?'+':'-'}${par(l1)}=${A[0]}$, 왼쪽 극한 $${l2}${pm>0?'+':'-'}${par(r1)}=${A[1]}$, 함숫값 $${v2}${pm>0?'+':'-'}${par(v1)}=${A[2]}$. ${t[1]?'모두 같아서 맞아.':'모두 같지는 않아서 틀렸어.'}
ㄷ. 오른쪽 극한 $${par(r2)}\times${par(l1)}=${B[0]}$, 왼쪽 극한 $${par(l2)}\times${par(r1)}=${B[1]}$, 함숫값 $${par(v2)}\times${par(v1)}=${B[2]}$. ${t[2]?'모두 같아서 맞아.':'모두 같지는 않아서 틀렸어.'}`.replace(/(-?\d+)-0\b/g,'$1-0'),p:{l1,r1,v1,l2,r2,v2,at,sd,u,pm}}},
r=>{let x,m,l,A,B,C,z,lo,n;do{x=r.int(-2,3);m=r.pick([-3,-2,-1,1,2,3]);l=r.int(-4,5);lo=r.int(-4,6);A=lo-r.int(0,4);C=lo;if(r.int(0,1))[A,C]=[C,A];B=lo+r.int(3,12);z=r.int(0,1);n=z?sum(lo+1,B-1,k=>k):B-lo-1}while(n<1||A===C);const Y=i=>m*(x+i)+l,F=(V,i)=>{const c=Y(i)-V;return c?`k${sg(c)}`:'k'};
 return {q:T`실수 전체의 집합에서 연속인 함수 $f(x)$가 $f(${x})=${F(A,0)}$, $f(${x+1})=${F(B,1)}$, $f(${x+2})=${F(C,2)}$를 만족시킨다. 사잇값 정리를 이용하여 방정식 $f(x)=${poly([m,l])}$${l?jo(l,'이'):'가'} 두 열린구간 $(${x},\ ${x+1})$, $(${x+1},\ ${x+2})$에서 각각 적어도 하나의 실근을 가짐을 보일 수 있도록 하는 모든 정수 $k$의 ${z?'값의 합은':'개수는'}?`,n,why:T`$g(x)=f(x)-(${poly([m,l])})$로 놓으면 $g$도 연속이고, 구하는 근은 $g(x)=0$의 근이야.
$g(${x})=${A?`k${sg(-A)}`:'k'}$, $g(${x+1})=${B?`k${sg(-B)}`:'k'}$, $g(${x+2})=${C?`k${sg(-C)}`:'k'}$.
두 구간에서 모두 양 끝의 부호가 달라야 해. $g(${x+1})>0$이면 $k>${B}$인데 그러면 $g(${x})>0$이라 안 돼. 그래서 $g(${x+1})<0$, $g(${x})>0$, $g(${x+2})>0$이어야 하고 $${lo}<k<${B}$.
정수 $k$는 ${lo+1}부터 ${B-1}까지 ${B-lo-1}개${z?T`이고 합은 $${n}$.`:'야.'} $f$의 부호를 그대로 비교하면 틀려.`,p:{x,m,l,a:Y(0)-A,b:Y(1)-B,c:Y(2)-C,z}}},
r=>{const a=r.int(1,12),c=r.pick([-1,1])*r.int(1,15),n=3+c*c+2*a*a;
 return {q:T`실수 $t$에 대하여 $x$에 대한 방정식 $tx^2-${2*a}x+t${sg(c)}=0$의 서로 다른 실근의 개수를 $f(t)$라 하자. 함수 $f(t)$가 $t=\alpha$에서 불연속인 모든 실수 $\alpha$의 개수를 $N$, 이 $\alpha$의 제곱의 합을 $S$라 할 때, $N+S$의 값은?`,n,why:T`이차항의 계수가 $t$라서 $t=0$일 때를 따로 봐야 해.
(i) $t=0$이면 $-${2*a}x${sg(c)}=0$으로 일차방정식이라 $f(0)=1$.
(ii) $t\ne0$이면 $\frac D4=${a*a}-t(t${sg(c)})=-(t^2${sg(c).replace(/^([+-])1$/,'$1')}t-${a*a})$. $t^2${sg(c).replace(/^([+-])1$/,'$1')}t-${a*a}=0$의 두 근을 $\alpha_1<\alpha_2$라 하면 곱이 $-${a*a}<0$이라 $\alpha_1<0<\alpha_2$. $f(t)$는 두 근 사이에서 2, 두 근에서 1, 바깥에서 0이야.
$t=0$ 근처에서는 2인데 $f(0)=1$이니 여기서도 끊어져. 불연속인 곳은 $\alpha_1,\ 0,\ \alpha_2$로 $N=3$.
$S=\alpha_1^2+\alpha_2^2=${c>0?`(-${c})`:-c}^2+2\times${a*a}=${c*c+2*a*a}$. 합은 $${n}$. $t=0$을 놓치면 1이 모자라.`,p:{a,c}}}]};
/* ───── m7 미분계수와 도함수 ───── */
const P7=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
const D7=cs=>cs.slice(0,-1).map((c,i)=>c*(cs.length-1-i));
const m7={
notes:[
['평균에서 순간으로',T`$x$가 $a$에서 $b$까지 변할 때의 평균변화율 $\frac{f(b)-f(a)}{b-a}$는 두 점을 이은 직선의 기울기야. 여기서 $b$를 $a$에 한없이 가깝게 보내면 두 점을 지나는 직선이 한 점에서의 접선으로 바뀌고, 기울기도 한 값으로 다가가.
그 값이 미분계수 $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$. 두 식은 $x=a+h$로 바꿔 쓴 같은 식이야.
예: $f(x)=x^2$에서 $1$부터 $1+h$까지의 평균변화율은 $\frac{2h+h^2}{h}=2+h$. $h\to0$이면 2, 그래서 $f'(1)=2$야.`],
['극한 모양을 미분계수로 맞추기',T`정의에서 중요한 건 "분자에서 $x$가 변한 양"과 "분모"가 같은 모양이라는 거야. 다르면 맞춰 줘야 해.
$\lim_{h\to0}\frac{f(a+3h)-f(a)}{h}=\lim_{h\to0}\frac{f(a+3h)-f(a)}{3h}\times3=3f'(a)$. 양쪽이 다 움직이면 가운데에 $f(a)$를 넣었다 빼. $\frac{f(a+2h)-f(a-h)}{h}=\frac{f(a+2h)-f(a)}{h}-\frac{f(a-h)-f(a)}{h}\to2f'(a)+f'(a)=3f'(a)$.
$\lim_{x\to a}\frac{xf(a)-af(x)}{x-a}$처럼 섞인 꼴도 $af(a)$를 빼고 더하면 $f(a)-af'(a)$로 풀려.`],
['극한 조건 하나에 정보가 두 개',T`$\lim_{x\to2}\frac{f(x)-5}{x-2}=3$이라는 조건에는 두 가지가 숨어 있어. 분모가 0으로 가는데 극한값이 있으니 분자도 0으로 가야 해서 $f(2)=5$ (연속일 때). 그러면 식이 $\frac{f(x)-f(2)}{x-2}$가 되니 $f'(2)=3$.
"값"과 "기울기"를 함께 적어 두는 게 습관이 되면 뒤의 계산이 줄어들어.
예: 이때 $g(x)=x^2f(x)$라면 $g'(2)=2\cdot2\cdot f(2)+2^2f'(2)=20+12=32$. 식을 몰라도 구할 수 있어.`],
['미분가능하면 연속, 거꾸로는 아니다',T`미분가능하다는 건 확대하면 직선처럼 보일 만큼 매끄럽다는 뜻이라 끊어질 수 없어. 식으로는 $f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\times(x-a)\to f'(a)\times0=0$.
하지만 이어져 있어도 뾰족하면 미분할 수 없어. $y=|x|$는 $x=0$에서 왼쪽 기울기가 $-1$, 오른쪽 기울기가 $1$이라 하나로 정해지지 않아.
$g(x)$가 $x=a$에서 연속이면 $|x-a|g(x)$는 $x=a$에서 왼쪽 기울기가 $-g(a)$, 오른쪽 기울기가 $g(a)$야. 그래서 $g(a)=0$일 때만 미분가능해. 뾰족한 곳을 0으로 눌러 펴는 셈이지. 4점 문제의 단골이야.`],
['도함수와 계산 규칙',T`모든 점의 미분계수를 모아 함수로 만든 게 도함수 $f'(x)$야. $(x+h)^n-x^n$을 전개하면 $nx^{n-1}h$ 다음 항은 모두 $h^2$이 붙어 있어서, $h$로 나누고 $h\to0$으로 보내면 $nx^{n-1}$만 남아. 그래서 $(x^n)'=nx^{n-1}$, 상수의 도함수는 0.
합과 상수배는 따로 미분해도 되지만 곱은 $(fg)'=f'g+fg'$. 가로와 세로가 함께 늘어나는 직사각형의 넓이를 떠올려. 늘어난 부분이 두 띠로 나뉘지.
예: $f(x)=(x-2)(x^2+3x+1)$의 $f'(2)$는 앞의 인수가 0이라 $1\times(4+6+1)=11$로 바로 나와.`],
['접선의 방정식 세 가지 상황',T`접선은 "지나는 점"과 "기울기"만 있으면 돼. 곡선 위의 점 $(a,f(a))$에서의 접선은 $y=f'(a)(x-a)+f(a)$.
(1) 접점을 알면 그대로 대입. (2) 기울기를 알면 $f'(t)=m$을 풀어 접점을 찾아. (3) 곡선 밖의 점을 지나면 접점을 $(t,f(t))$로 놓고 접선에 그 점을 대입해 $t$를 구해.
예: 점 $(0,-2)$에서 $y=x^3$에 그은 접선은 $y=3t^2(x-t)+t^3$에 대입하면 $-2t^3=-2$, $t=1$, $y=3x-2$. 접점을 모르면 무조건 $t$로 놓는 것이 첫 줄이야.`],
['접선과 곡선이 다시 만나는 점',T`삼차함수 $y=f(x)$와 $x=a$에서의 접선 $y=l(x)$를 빼면 $f(x)-l(x)$는 $x=a$에서 값도 기울기도 0이라 $(x-a)^2$을 인수로 가져. 남는 인수는 일차식이니 $f(x)-l(x)=(x-a)^2(x-b)$이고, $b$가 다시 만나는 점의 $x$좌표야.
$f(x)=x^3+px^2+\cdots$이면 $x^2$의 계수를 비교해 $-(2a+b)=p$, 즉 $b=-p-2a$. 연립방정식을 풀지 않아도 돼.
예: $y=x^3-3x$의 $x=1$에서의 접선은 $p=0$이라 $b=-2$에서 다시 만나.`],
['이어 붙인 함수의 미분가능',T`$x=a$에서 식이 바뀌는 함수가 미분가능하려면 두 가지를 확인해. (1) 높이가 같다(연속). (2) 기울기가 같다.
미지수가 두 개면 이 두 식으로 딱 풀려. $x<1$에서 $x^2+px$, $x\ge1$에서 $qx^3-1$이면 $1+p=q-1$, $2+p=3q$. 풀면 $q=0,\ p=-2$야.
기울기만 맞추고 높이를 빼먹는 실수가 많아. 평행한 두 조각은 기울기가 같아도 끊어져 있으니 미분할 수 없어. 순서를 "높이 먼저, 기울기 다음"으로 정해 둬.`]],
gens:[
r=>{let a,b,k,d,n;do{a=r.int(-3,3);b=a+r.int(1,5);k=r.int(-6,9);d=r.int(-3,4);n=3*d*d+k}while(n<1||!k);const K=a*a+a*b+b*b+k;
 return {q:T`함수 $f(x)=x^3+kx$에서 $x$의 값이 $${a}$에서 $${b}$까지 변할 때의 평균변화율이 $${K}$일 때, $f'(${d})$의 값은? (단, $k$는 상수)`,n,why:T`평균변화율은 $\frac{f(${b})-f(${a})}{${b}-${par(a)}}=${b-a===1?'':'\\frac{'}${b?`(${b**3}${sg(b).replace(/^([+-])1$/,'$1')}k)`:'0'}-${a?`(${a**3}${sg(a).replace(/^([+-])1$/,'$1')}k)`:'0'}${b-a===1?'':`}{${b-a}}`}=${(b**3-a**3)/(b-a)}+k$.
이 값이 $${K}$이므로 $k=${k}$. $f'(x)=3x^2${sg(k)}$이고 $f'(${d})=3\times${par(d)}^2${sg(k)}=${n}$. 평균변화율은 두 점 사이의 기울기, $f'(${d})$는 한 점에서의 기울기라 서로 다른 값이야.`,p:{a,b,K,d}}},
r=>{let a,B,C,k,n;do{a=r.int(1,4);B=r.int(-6,12);C=r.int(-5,9);k=r.int(-5,7);n=2*a*B+(a*a+k)*C}while(n<1||n>300||!B||!C||!k);
 return {q:T`다항함수 $f(x)$에 대하여 $\lim_{x\to${a}}\frac{f(x)${sg(-B)}}{x-${a}}=${C}$일 때, 함수 $g(x)=(x^2${sg(k)})f(x)$에 대하여 $g'(${a})$의 값은?`,n,why:T`분모가 0으로 가는데 극한값이 있으니 분자도 0으로 가. $f$는 다항함수라 연속이니까 $f(${a})=${B}$이고, 극한식은 $\frac{f(x)-f(${a})}{x-${a}}$ 꼴이라 $f'(${a})=${C}$.
곱의 미분법으로 $g'(x)=2xf(x)+(x^2${sg(k)})f'(x)$.
$g'(${a})=2\cdot${a}\cdot${par(B)}+(${a*a}${sg(k)})\cdot${par(C)}=${n}$. 조건 하나에서 함숫값과 미분계수를 모두 꺼내는 게 핵심이야.`,p:{a,B,C,k}}},
r=>{let b,c,d,a,m,k,n;do{b=r.int(-4,4);c=r.int(-6,9);d=r.int(-9,9);a=r.int(-2,3);m=r.int(1,4);k=r.int(1,4);n=(m+k)*(3*a*a+2*b*a+c)}while(n<1||n>300||m===k&&m===1);const w=(s,v)=>`${a||''}${s>0?(a?'+':''):'-'}${co(v)}h`;
 return {q:T`함수 $f(x)=${poly([1,b,c,d])}$에 대하여 $\lim_{h\to0}\frac{f(${w(1,m)})-f(${w(-1,k)})}{h}$의 값은?`,n,why:T`가운데에 $f(${a})$를 넣었다 빼면 $\frac{f(${w(1,m)})-f(${a})}{h}-\frac{f(${w(-1,k)})-f(${a})}{h}$.
변화량을 분모와 맞추면 앞은 $${co(m)}f'(${a})$, 뒤는 $-${co(k)}f'(${a})$. 그래서 전체는 $${co(m)}f'(${a})-(-${co(k)}f'(${a}))=${m+k}f'(${a})$.
$f'(x)=${poly([3,2*b,c])}$이고 $f'(${a})=${3*a*a+2*b*a+c}$이므로 $${m+k}\times${3*a*a+2*b*a+c}=${n}$.`,p:{cs:[1,b,c,d],a,m,k}}},
r=>{let a,b,c,q,n;do{a=r.pick([-3,-2,-1,2,3]);b=r.int(-4,5);c=r.int(-6,6);q=r.int(-20,40);n=q-2*a**3-b*a*a}while(n<1||!q||!c);const F=a**3+b*a*a+c*a+q,G=3*a*a+2*b*a+c;
 return {q:T`함수 $f(x)=${poly([1,b,c,q])}$에 대하여 $\lim_{x\to${a}}\frac{xf(${a})${a<0?'+':'-'}${co(Math.abs(a))}f(x)}{x${sg(-a)}}$의 값은?`,n,why:T`$x=${a}$를 넣으면 $\frac00$ 꼴이야. 분자에서 $${co(a)}f(${a})$를 빼고 더하면 $(x${sg(-a)})f(${a})${a<0?'+':'-'}${co(Math.abs(a))}\{f(x)-f(${a})\}$.
$x${sg(-a)}$로 나누고 극한을 보내면 $f(${a})${a<0?'+':'-'}${co(Math.abs(a))}f'(${a})$.
$f(${a})=${F}$, $f'(x)=${poly([3,2*b,c])}$에서 $f'(${a})=${G}$. 구하는 값은 $${F}${a<0?'+':'-'}${Math.abs(a)===1?'':Math.abs(a)+'\\times'}${par(G)}=${n}$.`,p:{a,cs:[1,b,c,q]}}},
r=>{let a,b,c,n;do{a=r.int(-6,7);b=r.int(-9,20);c=r.pick([-3,-2,-1,1,2,3]);n=a+b}while(n<1||!a||!b);const d=c**3+a*c*c+b,m=3*c*c+2*a*c;
 return {q:T`곡선 $y=x^3+ax^2+b$ 위의 점 $(${c},\ ${d})$에서의 접선의 기울기가 $${m}$일 때, 두 상수 $a,\ b$에 대하여 $a+b$의 값은?`,n,why:T`$f(x)=x^3+ax^2+b$라 하면 $f'(x)=3x^2+2ax$. 접선의 기울기는 접점에서의 미분계수니까 $f'(${c})=${3*c*c}${sg(2*c)}a=${m}$에서 $a=${a}$.
점 $(${c},\ ${d})$${jo(d,'이')} 곡선 위에 있으므로 $${c**3}${sg(c*c).replace(/^\+1$/,'+')}a+b=${d}$, $b=${b}$. 따라서 $a+b=${n}$. "곡선 위의 점"이라는 말도 식 하나라는 걸 놓치지 마.`,p:{c,d,m}}},
r=>{let a,m,q,p,F,n;do{a=r.pick([-4,-3,-2,-1,1,2,3,4,5,6]);m=r.pick([1,-1,a,-a]);p=m-2*a;q=r.int(-9,20);F=a*a+p*a+q;n=F+a/m}while(n<1||n>200||!q);
 return {q:T`곡선 $y=${poly([1,p,q])}$ 위의 점 $(${a},\ ${F})$${jo(F,'을')} 지나고 이 점에서의 접선과 수직인 직선의 $y$절편은?`,n,why:T`$y'=${poly([2,p])}$이므로 $x=${a}$에서의 접선의 기울기는 $${m}$. 수직인 두 직선은 기울기의 곱이 $-1$이라 구하는 직선의 기울기는 $${fr(-1,m)}$.
직선의 방정식은 $y=${fr(-1,m)==='1'?'':fr(-1,m)==='-1'?'-':fr(-1,m)}(x${sg(-a)})${F?sg(F):''}$. $x=0$을 넣으면 $${F}${a/m<0?'-':'+'}${Math.abs(a/m)}=${n}$. 접선의 기울기를 그대로 쓰면 접선의 $y$절편이 나와서 틀려.`,p:{a,p,q}}},
r=>{let a,F,k,n;do{a=r.int(1,4);const s=r.pick([-3,-2,-1,1,2,3]);F=r.int(1,7);k=F-s*a;n=2*a*F+a*(F-k)}while(n<1||k===0||Math.abs(k)>8);const s=(F-k)/a,y1=Math.max(F,k,1)+2,y0=Math.min(k,0)-1.5,cv=s>0?.35:-.35,g=pic(-1.5,a+2.2,y0,y1,{w:480,h:360});g.ax().cv(x=>F+s*(x-a)+cv*(x-a)**2,-1.5,a+2.2,'ln',300).cv(x=>k+s*x,-1.5,a+2.2,'red',200).ln(a,0,a,F,'dash').ln(0,F,a,F,'dash').pt(a,F).pt(0,k).tx(0,k,`${k}`,18,s>0?22:-8).tx(a,0,a,0,F>0?20:-8).tx(0,F,F,-14,5);
 return {q:T`그림과 같이 다항함수 $y=f(x)$의 그래프 위의 점 $(${a},\ ${F})$에서의 접선이 점 $(0,\ ${k})$${jo(k,'을')} 지난다. 함수 $g(x)=x^2f(x)$에 대하여 $g'(${a})$의 값은?`,n,svg:g.end(),alt:`y=f(x)의 그래프와 점 (${a}, ${F})에서의 접선이 점 (0, ${k})를 지나는 개형`,why:T`그림에서 두 가지를 읽어. 접점의 높이 $f(${a})=${F}$, 접선의 기울기 $f'(${a})=\frac{${F}-${par(k)}}{${a}-0}=${s}$.
$g'(x)=2xf(x)+x^2f'(x)$이므로 $g'(${a})=2\cdot${a}\cdot${F}+${a}^2\cdot${par(s)}=${n}$.
접선이 지나는 점 $(0,\ ${k})$${jo(k,'은')} 곡선 위의 점이 아니라 접선 위의 점이야. $f(0)=${k}$${jo(k,'이')}라고 읽으면 안 돼.`.replace('가라고 읽','라고 읽'),p:{a,F,k}}},
r=>{let A,b,t,k,n,d;do{A=r.int(1,3);b=r.int(-3,5);t=r.int(-3,4);d=r.int(1,9);k=A+b;n=3*A*t*t-2*k*t+3*b}while(n<1||n>200||t===1||!b||!k);
 return {q:T`다항함수 $f(x)$가 모든 실수 $x$에 대하여 $$f(x)=${co(A)}x^3-f'(1)x^2${sg(3*b)}x+${d}$$를 만족시킬 때, $f'(${t})$의 값은?`,n,why:T`$f'(1)$은 정해진 수라서 $f'(1)=k$로 놓으면 $f(x)=${co(A)}x^3-kx^2${sg(3*b)}x+${d}$.
미분하면 $f'(x)=${3*A}x^2-2kx${sg(3*b)}$. $x=1$을 넣으면 $k=${3*A}-2k${sg(3*b)}$, $3k=${3*A+3*b}$, $k=${k}$.
따라서 $f'(x)=${poly([3*A,-2*k,3*b])}$이고 $f'(${t})=${n}$. $f'(1)$을 함수처럼 다시 미분하면 안 돼.`,p:{A,b,d,t}}},
r=>{let a,p,q,n;do{a=r.int(-3,6);p=r.int(-5,7);q=r.int(-9,12);n=a*a+p*a+q}while(n<1||!a||!p||!q);
 return {q:T`함수 $f(x)=(x${sg(-a)})(${poly([1,p,q])})$에 대하여 $\lim_{x\to${a}}\frac{f(x)}{x${sg(-a)}}+f'(${a})$의 값은?`,n:2*n,why:T`$f(${a})=0$이므로 $\lim_{x\to${a}}\frac{f(x)}{x${sg(-a)}}=\lim_{x\to${a}}\frac{f(x)-f(${a})}{x${sg(-a)}}=f'(${a})$. 두 부분이 같은 값이라 구하는 값은 $2f'(${a})$야.
곱의 미분법으로 $f'(x)=(${poly([1,p,q])})+(x${sg(-a)})(${poly([2,p])})$이고 $x=${a}$를 넣으면 뒷부분은 0. $f'(${a})=${n}$이므로 $${2*n}$. 전부 전개해서 미분해도 되지만 0이 되는 인수를 먼저 보면 훨씬 빨라.`,p:{a,p,q}}}],
hard:[
r=>{let a,b,q,c,p,n,cs;do{a=r.pick([-2,-1,0,1,2]);b=r.int(-5,5);p=-(b+2*a);q=r.int(-6,9);c=r.int(-9,9);n=3*b*b+2*p*b+q;cs=[1,p,q,c]}while(n<1||n>300||a===b||!c||!p);const m=3*a*a+2*p*a+q,F=P7(cs,a);
 const lo=Math.min(a,b)-.7,hi=Math.max(a,b)+.7,L=x=>m*(x-a)+F;let y0=1/0,y1=-1/0;for(let i=0;i<=60;i++){const x=lo+(hi-lo)*i/60,y=P7(cs,x);y0=Math.min(y0,y,L(x));y1=Math.max(y1,y,L(x))}const e=(y1-y0)*.03,g=pic(lo,hi,y0-e,y1+e,{w:520,h:340});g.cv(x=>P7(cs,x),lo,hi,'ln',300).cv(L,lo,hi,'red',60).pt(a,F).pt(b,P7(cs,b)).tx(a,F,'A',a<b?-4:4,a<b?-14:26).tx(b,P7(cs,b),'B',m<0?(a<b?-2:2):a<b?16:-16,m<0?(a<b?-14:26):a<b?16:-6);
 return {q:T`그림은 곡선 $y=${poly(cs)}$ 위의 점 $A(${a},\ ${F})$에서의 접선이 이 곡선과 점 $B$에서 다시 만나는 것을 나타낸 것이다. 곡선 위의 점 $B$에서의 접선의 기울기는?`,n,svg:g.end(),alt:'삼차함수의 그래프와 점 A에서의 접선이 점 B에서 다시 만나는 그림',why:T`$f(x)=${poly(cs)}$, 점 $A$에서의 접선을 $y=l(x)$라 하자. $f(x)-l(x)$는 $x=${a}$에서 값과 기울기가 모두 0이라 $${a?`(x${sg(-a)})^2`:'x^2'}$을 인수로 가져.
점 $B$의 $x$좌표를 $b$라 하면 $f(x)-l(x)=${a?`(x${sg(-a)})^2`:'x^2'}(x-b)$. $l(x)$는 일차식이라 $x^2$의 계수에 영향을 주지 않으니 $x^2$의 계수를 비교하면 $${a?`-(${2*a}+b)`:'-b'}=${p}$, $b=${b}$.
$f'(x)=${poly([3,2*p,q])}$이므로 $f'(${b})=${n}$. 접선의 방정식을 구해 삼차방정식을 풀어도 되지만 계수 비교가 훨씬 빨라.`,p:{cs,a}}},
r=>{let a,b,t,n;do{a=r.int(-3,5);b=r.int(-3,6);t=r.int(-4,9);n=(t-a)**2*(t-b)}while(a===b||n<1||n>600||t===a);
 return {q:T`최고차항의 계수가 1인 삼차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(${t})$의 값은?
(가) 함수 $|x${a?sg(-a):''}|f(x)$는 실수 전체의 집합에서 미분가능하다.
(나) 함수 $|f(x)|$는 $x=${b}$에서만 미분가능하지 않다.`,n,why:T`(가) $x=${a}$에서 왼쪽 미분계수는 $-f(${a})$, 오른쪽 미분계수는 $f(${a})$야. 같아야 하니 $f(${a})=0$.
(나) $|f(x)|$는 $f$가 0을 지나며 부호를 바꾸는 곳에서 기울기가 0이 아니면 뾰족해져. $x=${b}$에서만 뾰족하므로 $f(${b})=0$, $f'(${b})\ne0$이고 $x=${a}$에서는 뾰족하지 않아야 해.
$f(${a})=0$인데 $|f(x)|$가 $x=${a}$에서 미분가능하려면 $f'(${a})=0$, 즉 $${a?`(x${sg(-a)})^2`:'x^2'}$이 인수야. 삼차함수이므로 $f(x)=${a?`(x${sg(-a)})^2`:'x^2'}${fx(b)}$.
$f(${t})=${par(t-a)}^2\times${par(t-b)}=${n}$. 두 근의 역할을 바꿔 $${fx(b)}^2$으로 놓으면 (나)에서 $x=${a}$가 뾰족해져서 틀려.`,p:{a,b,t}}},
r=>{let t,c,d,a,b,z,m,s,n;do{z=r.int(0,1);t=r.pick([-3,-2,-1,1,2,3]);c=z?r.pick([1,-1])-2*t:r.int(-6,8);d=r.int(-5,9);m=2*t+c;a=(z?-m:m)-3*t*t;b=t*t+c*t+d-t**3-a*t;s=r.int(-4,5);n=s**3+a*s+b}while(n<1||n>400||!c||!d||s===t||m===0||s===0);
 return {q:T`두 곡선 $y=x^3+ax+b$, $y=${poly([1,c,d])}$가 $x$좌표가 $${t}$인 점에서 만나고, 이 점에서의 두 곡선의 접선이 서로 ${z?'수직이다':'일치한다'}. $f(x)=x^3+ax+b$라 할 때, $f(${s})$의 값은? (단, $a,\ b$는 상수)`,n,why:T`$g(x)=${poly([1,c,d])}$라 하면 $g'(x)=${poly([2,c])}$이고 $g(${t})=${t*t+c*t+d}$, $g'(${t})=${m}$.
${z?T`수직이면 기울기의 곱이 $-1$이라 $f'(${t})=${-m}$.`:T`접선이 일치하면 기울기가 같으니 $f'(${t})=${m}$.`} $f'(x)=3x^2+a$에서 $${3*t*t}+a=${z?-m:m}$, $a=${a}$.
같은 점을 지나므로 $f(${t})=${t**3}${sg(a*t)}+b=${t*t+c*t+d}$, $b=${b}$.
$f(x)=${poly([1,0,a,b])}$이고 $f(${s})=${n}$. 만나는 조건과 접선의 조건, 식 두 개로 미지수 두 개를 정하는 구조야.`,p:{t,c,d,z,s}}},
r=>{let A,B,d,s,n;do{A=r.int(1,3);B=r.int(1,8);d=r.int(-5,8);s=r.int(-4,7);n=A*s*s+B*s+d}while(n<1||n>400||s===0||!d||B*B-4*A*d===0);const c=B*B-4*A*d;
 return {q:T`다항함수 $f(x)$가 다음 조건을 만족시킬 때, $f(${s})$의 값은?
(가) 모든 실수 $x$에 대하여 $\{f'(x)\}^2=${4*A}f(x)${sg(c)}$
(나) $f(0)=${d}$, $f'(0)>0$`,n,why:T`먼저 차수를 정해. $f$의 차수를 $n$이라 하면 왼쪽은 $2(n-1)$차, 오른쪽은 $n$차야. $n\ge1$이면 $2n-2=n$에서 $n=2$. 상수함수는 $f'(0)>0$에 맞지 않아서 안 돼.
$f(x)=ax^2+bx+c$로 놓으면 $(2ax+b)^2=4a^2x^2+4abx+b^2$이고 오른쪽의 $x^2$의 계수는 $${4*A}a$. $4a^2=${4*A}a$, $a\ne0$이므로 $a=${A}$.
$x=0$을 넣으면 $b^2=${4*A}\times${par(d)}${sg(c)}=${B*B}$이고 $f'(0)=b>0$이므로 $b=${B}$. $c=f(0)=${d}$.
$f(x)=${poly([A,B,d])}$이고 $f(${s})=${n}$. 차수를 정하지 않으면 식을 놓을 수 없어.`,p:{k:4*A,c,d,s}}},
r=>{const t=r.int(1,6),h=r.int(-3,4),e=r.int(-5,9),q=r.int(-9,9),z=h||!q?q||1:q,cs=[1,-3*h,3*h*h+e,-(h**3)-e*h+z],m=3*t*t+e;if(!m)return m7.hard[4](r);const C=cs;
 return {q:T`곡선 $y=${poly(C)}$에 접하고 기울기가 $${m}$인 두 직선의 $y$절편의 차는? (단, 큰 값에서 작은 값을 뺀다.)`,n:4*t**3,why:T`$f(x)=${poly(C)}$라 하면 $f'(x)=${poly(D7(C))}$. $f'(x)=${m}$을 정리하면 $${poly([3,C[1]*2,C[2]-m])}=0$, $3${fx(h-t)}${fx(h+t)}=0$이므로 접점의 $x$좌표는 $${h-t}$, $${h+t}$.
$f(${h-t})=${P7(C,h-t)}$, $f(${h+t})=${P7(C,h+t)}$.
접선의 $y$절편은 (접점의 $y$좌표)$-$(기울기)$\times$(접점의 $x$좌표)라서 $${P7(C,h-t)}-${par(m)}\times${par(h-t)}=${P7(C,h-t)-m*(h-t)}$, $${P7(C,h+t)}-${par(m)}\times${par(h+t)}=${P7(C,h+t)-m*(h+t)}$.
두 값의 차는 $${4*t**3}$. 기울기가 같은 접선이 두 개인 건 $f'(x)=${m}$이 이차방정식이기 때문이야.`,p:{cs:C,m}}},
r=>{let k,s,a,c,b;do{k=r.int(1,3);s=r.int(1,7);a=r.int(-5,6);c=r.int(-5,9);b=k*(a*a-s*s)+c}while(2*k*s**3>900||!a||Math.abs(b)>150);const g=pic(-2,2.6,-1.6,4.9,{w:480,h:380}),f=x=>x*x,A=.5,S=1.3,u=A-S,v=A+S;g.cv(f,-2,2.2,'ln',300).raw(`<path d="M${g.X(A)} ${g.Y(A*A-S*S)}L${g.X(u)} ${g.Y(u*u)}L${g.X(v)} ${g.Y(v*v)}Z" class="red nf"/>`).pt(A,A*A-S*S).pt(u,u*u).pt(v,v*v).tx(A,A*A-S*S,'A',0,24).tx(u,u*u,'P',-18,4).tx(v,v*v,'Q',18,6);
 return {q:T`점 $A(${a},\ ${b})$에서 곡선 $y=${poly([k,0,c])}$에 그은 두 접선의 접점을 각각 $P,\ Q$라 할 때, 삼각형 $APQ$의 넓이는?`,n:2*k*s**3,svg:g.end(),alt:'포물선 밖의 점 A에서 그은 두 접선과 두 접점 P, Q로 만든 삼각형의 개형',why:T`접점을 $(t,\ ${co(k)}t^2${c?sg(c):''})$로 놓으면 접선은 $y=${2*k}t(x-t)+${co(k)}t^2${c?sg(c):''}=${2*k}tx-${co(k)}t^2${c?sg(c):''}$.
점 $A(${a},\ ${b})$를 지나므로 $${b}=${2*k*a}t-${co(k)}t^2${c?sg(c):''}$, 정리하면 $${poly([1,-2*a,a*a-s*s],'t')}=0$, $${fx(a-s,'t')}${fx(a+s,'t')}=0$. $t=${a-s}$ 또는 $t=${a+s}$.
$P(${a-s},\ ${k*(a-s)**2+c})$, $Q(${a+s},\ ${k*(a+s)**2+c})$. 선분 $PQ$의 중점의 $x$좌표가 $${a}$로 점 $A$와 같으니, 직선 $x=${a}$로 삼각형을 반으로 잘라.
중점의 $y$좌표는 $${k*(a*a+s*s)+c}$이고 점 $A$까지의 거리는 $${k*(a*a+s*s)+c}-${par(b)}=${2*k*s*s}$. 넓이는 $\frac12\times${2*k*s*s}\times(${a+s}-${par(a-s)})=${2*k*s**3}$.`.replace(`$A(${a},\\ ${b})$를 지나`,`$A(${a},\\ ${b})$${jo(b,'을')} 지나`),p:{k,c,a,b}}},
r=>{const t=mask(r);let a,u,v;do{a=r.int(-3,4);u=r.int(-4,5);v=r.int(-4,5);if(t[1])u=a}while(u===v||(a===u||a===v)!==t[1]||2*a===u+v);const ga=(a-u)*(a-v),d=2*a-u-v,G=poly([1,-u-v,u*v]),A=a?`(${a}+h)`:'(h)',B=a?`(${a}-h)`:'(-h)';
 return {q:T`두 함수 $f(x)=|x${a?sg(-a):''}|$, $g(x)=${G}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?
<보기>
ㄱ. 함수 ${t[0]?'$f(x)g(x)$는 $x='+a+'$에서 연속이다.':'$f(x)$는 $x='+a+'$에서 미분가능하다.'}
ㄴ. 함수 $f(x)g(x)$는 $x=${a}$에서 미분가능하다.
ㄷ. $\lim_{h\to0}\frac{f${A}g${A}-f${B}g${B}}{h}=${t[2]?0:2*d}$`,c:bogi(r,t),why:T`ㄱ. ${t[0]?T`$f$와 $g$가 모두 연속이니 곱도 연속이야. 맞아.`:T`$f(x)$는 $x=${a}$에서 왼쪽 기울기가 $-1$, 오른쪽 기울기가 $1$이라 뾰족해. 틀렸어.`}
ㄴ. $x=${a}$에서 $f(x)g(x)$의 왼쪽 미분계수는 $-g(${a})$, 오른쪽 미분계수는 $g(${a})$야. $g(${a})=${ga}$이므로 ${t[1]?'둘 다 0으로 같아. 맞아.':'서로 달라. 틀렸어.'}
ㄷ. $f${A}=f${B}=|h|$이므로 식은 $\frac{|h|}{h}\{g${A}-g${B}\}$. $g${A}-g${B}=${co(2*d)}h$라서 전체는 $${co(2*d)}|h|\to0$. ${t[2]?'맞아.':T`$|h|$를 $h$처럼 약분하면 $${2*d}$${jo(2*d,'이')} 나오는데 그건 틀린 계산이야. 틀렸어.`} 미분가능하지 않아도 이런 모양의 극한값은 있을 수 있어.`,p:{a,u,v,k:t[0]?1:0,L:t[2]?0:2*d}}}]};
/** 숫자가 바뀌면 따라 바뀌어야 하는 조사를 고친다. 화면의 josa가 못 보는 f(3)$를, (x+3)$$을, 7$라 같은 자리까지 */
const J=s=>s.replace(/([a-z]|10)\^\{1\}/g,"$1").replace(/(\^\{?|\\frac\d?)?(\d+)(\}?\)\${1,2}|\${1,2})(을|를|이|가|은|는|과|와|으로|로|이라|라|이야|야)(?=[\s.,]|$)/g,(m,e,d,z,j)=>{if(e)return m;const b='013678'.includes(d.at(-1));if(/로$/.test(j))return d+z+(b&&!'178'.includes(d.at(-1))?'으로':'로');if(/라$/.test(j))return d+z+(b?'이라':'라');if(/야$/.test(j))return d+z+(b?'이야':'야');return d+z+({을:'을를',를:'을를',이:'이가',가:'이가',은:'은는',는:'은는',과:'과와',와:'과와'})[j][b?0:1]});
const wrap=g=>r=>{const x=g(r);x.q=J(x.q);x.why=J(x.why);return x};
for(const u of [m1,m2,m3,m4,m5,m6,m7])for(const k of ['gens','hard'])u[k]=u[k].map(wrap);
export default {m1,m2,m3,m4,m5,m6,m7};
