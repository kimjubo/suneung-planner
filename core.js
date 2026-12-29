// 2028학년도 수능 계획 계산. DOM을 쓰지 않아 브라우저와 Node 어디서나 돈다.
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const diff=(a,b)=>Math.round((a-b)/864e5);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const md=d=>(d.getMonth()+1)+'월 '+d.getDate()+'일';
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const EXAM=D('2027-11-18'),W0=D('2026-12-28'),NW=47;
const nowW=()=>Math.max(0,Math.min(NW-1,Math.floor(diff(today(),W0)/7)));

const SUB={k:'국어',m:'수학',e:'영어',s:'통합사회',c:'통합과학'};
const NAME={...SUB,h:'한국사',n:'내신',w:'논술',x:'일정',u:'직접 추가',a:'지난 시험 약점'};
const BASE={k:1,m:1.3,e:.7,s:.6,c:.7};
const PH=[
 {n:'개념',from:0,len:13,goal:'전 과목 개념을 한 바퀴 돌고 빈 단원을 찾습니다.',gate:'교과서 예제를 풀이 없이 풀고, 단원 핵심을 말로 설명할 수 있으면 다음 단계로 가세요.'},
 {n:'유형과 기출',from:13,len:10,goal:'기출로 출제 방식을 익히고 6월 모의평가로 전국 위치를 봅니다.',gate:'자주 나오는 유형을 보고 풀이 방향이 바로 떠오르면 됩니다.'},
 {n:'약점 보완',from:23,len:12,goal:'6월 결과에서 틀린 단원만 집중해서 메우고 8월 모의평가로 확인합니다.',gate:'8월 모의평가에서 6월에 틀린 유형을 다시 틀리지 않는 것이 기준입니다.'},
 {n:'실전',from:35,len:8,goal:'시간을 재고 풀면서 점수를 안정시키고 수시 원서를 냅니다.',gate:'실전 모의고사 3회 연속으로 시간 안에 끝까지 풀면 됩니다.'},
 {n:'마무리',from:43,len:4,goal:'새 문제를 줄이고, 틀렸던 것과 시험 당일 리듬에 집중합니다.',gate:'수능 시간표대로 하루를 보내도 지치지 않게 만드세요.'}];
const phase=w=>PH.findIndex(p=>w<p.from+p.len);
const EV=[
 ['2027-03-24','','3월 학력평가','edu'],['2027-05-11','','5월 학력평가','edu'],['2027-06-03','','6월 모의평가 (평가원)','kice'],
 ['2027-07-08','','7월 학력평가','edu'],['2027-08-25','','8월 모의평가 (평가원)','kice'],['2027-09-20','2027-09-23','수시 원서접수','su'],
 ['2027-10-19','','10월 학력평가','edu'],['2027-11-18','','수능','exam'],['2027-12-10','','수능 성적 통지',''],
 ['2027-12-22','2027-12-24','수시 합격자 등록',''],['2028-01-03','2028-01-06','정시 원서접수','']];
const EXAMT=[['국어','화법과 언어, 독서와 작문, 문학','45문항 80분','상대'],['수학','대수, 미적분Ⅰ, 확률과 통계','30문항 100분','상대'],['영어','영어Ⅰ, 영어Ⅱ','3월 확인','절대'],['한국사','한국사 (필수)','3월 확인','절대'],['사회탐구','통합사회','25문항 40분','상대'],['과학탐구','통합과학','25문항 40분','상대']];
const WHO={g3:'고3 재학',n:'N수·검정고시'},ROUTE={gy:'수시 교과',jh:'수시 종합',ns:'수시 논술',js:'정시'};

const U={r:['인문','사회','과학','기술','예술','주제 통합'],l:['현대시','고전시가','현대소설','고전소설','극·수필'],g:['음운','단어','문장','담화','국어의 역사'],
 m:['지수와 로그','지수·로그함수','삼각함수','등차·등비수열','수열의 합과 귀납법','함수의 극한과 연속','미분계수와 도함수','도함수의 활용','부정적분과 정적분','정적분의 활용','경우의 수','확률','통계'],
 e:['빈칸 추론','순서 배열','문장 삽입','주제·제목','어법·어휘'],
 s:['행복과 통합적 관점','자연환경과 인간','생활공간과 사회','문화와 다양성','인권 보장과 헌법','사회 정의와 불평등','시장경제와 지속가능발전','세계화와 평화','미래와 지속가능한 삶'],
 c:['과학의 기초','원소와 물질의 규칙성','자연의 구성 물질','지구 시스템','역학 시스템','생명 시스템','지질 시대와 생물 다양성','화학 변화','환경과 에너지','과학과 미래 사회']};
const lv=g=>g<=2?0:g<=4?1:2;

function tasks(sub,w,h,l){
 const p=phase(w),i=w-PH[p].from,N=(min,share=.5)=>Math.max(1,Math.round(h*60*share/min));
 const u=a=>p===0?a[Math.floor(i*a.length/PH[0].len)]:a[i%a.length];
 const v=a=>a[i%a.length];
 const hard=['고난도','중간 난도','기본'][l];
 if(sub==='k')return [
  [`독서 ${v(U.r)} 지문 ${N(25,.45)}개, 문단마다 핵심 한 줄 적기`,`문학 ${v(U.l)} 작품 ${N(25,.4)}개, 화자·상황·표현 정리`,`언어 문법 '${v(U.g)}' 개념 정리`],
  [`기출 독서 ${v(U.r)} 지문 ${N(25,.5)}개, 정답 근거 문장에 밑줄`,`기출 문학 ${v(U.l)} ${N(20,.35)}세트, 틀린 선지 이유 적기`],
  [`가장 많이 틀린 독서 영역 지문 ${N(25,.5)}개`,`문학 ${v(U.l)} ${N(20,.3)}세트, 갈래별 낯선 작품 위주`,`언어 문법 오답 단원 다시 보기`],
  [`80분 재고 국어 모의고사 ${N(140,.8)}회 풀고 바로 채점`,`시간이 넘친 지문 다시 풀고 원인 한 줄 적기`],
  [`6월·8월 모의평가 국어 지문 ${N(25,.6)}개 다시 읽기`,`매일 아침 첫 공부로 독서 지문 1개`]][p];
 if(sub==='m')return [
  [`'${u(U.m)}' 개념 정리하고 예제 ${N(8,.4)}문제`,`'${u(U.m)}' ${hard} 유형 ${N(7,.45)}문제`,`틀린 문제는 풀이 덮고 다시 풀기`],
  [`기출 '${v(U.m)}' ${hard} ${N(8,.6)}문제`,`막힌 문제마다 필요했던 개념 한 줄 적기`,...(l===2?[`'${v(U.m)}' 교과서 개념 다시 보기`]:[])],
  [`모의평가에서 틀린 단원 하나 골라 ${N(8,.5)}문제`,l===0?`고난도 문제 ${N(20,.35)}개, 10분은 혼자 고민하기`:`계산 실수 모아 유형별로 다시 풀기`,`'${v(U.m)}' 개념 빈틈 점검`],
  [`100분 재고 수학 모의고사 ${N(160,.8)}회 풀고 바로 채점`,`맞힐 문제와 넘길 문제 순서 정해 보기`],
  [`오답 노트에서 ${N(8,.6)}문제 다시 풀기`,`공식과 자주 하는 실수 한 장으로 정리`]][p];
 if(sub==='e')return [
  [`단어 하루 ${[40,50,60][l]}개, 주 5일`,`${v(U.e)} 지문 ${N(12,.5)}개 끊어 읽고 해석`],
  [`기출 ${v(U.e)} ${N(8,.5)}문제, 근거 문장 표시`,`듣기 1회분 풀고 놓친 문장 받아쓰기`],
  [`가장 약한 유형 ${N(8,.5)}문제`,`모의평가 지문에서 모르는 단어 전부 정리`],
  [`시간 재고 영어 모의고사 ${N(110,.75)}회`,`틀린 지문 구문 분석하기`],
  [`듣기 감각 유지, 하루 1회분씩 주 3일`,`외운 단어장에서 틀린 단어만 다시 보기`]][p];
 const n=SUB[sub],a=U[sub],q=sub==='s'?'자료와 그래프':'실험과 자료';
 return [
  [`'${u(a)}' 개념 읽고 백지에 다시 써 보기`,`'${u(a)}' 확인 문제 ${N(3,.5)}개`],
  [`${n} '${v(a)}' 유형 문제 ${N(3,.6)}개`,`${q} 해석 문제만 따로 모아 풀기`],
  [`틀린 단원 하나 골라 개념부터 다시`,`여러 단원이 섞인 문제 ${N(4,.5)}개`],
  [`40분 재고 25문항 모의고사 ${N(70,.8)}회`,`찍어서 맞힌 문항까지 오답으로 정리`],
  [`헷갈리는 개념 한 장으로 정리`,`오답 ${N(3,.5)}문제 다시 풀기`]][p];
}
function hours(P,w){
 const p=phase(w),tot=Math.round((P.wd*5+P.we*2)*2),r={};let left=tot;
 const take=(k,n)=>{n=Math.min(n,left);if(n>0){r[k]=n;left-=n}};
 if(P.who==='g3'&&(P.route==='gy'||P.route==='jh')&&w>=9&&w<=27)take('n',Math.round(tot*.35));
 if(P.route==='ns'&&w>=23)take('w',Math.round(tot*.12));
 if(p>=2)take('h',Math.min(2,Math.max(1,Math.round(tot*.04))));
 const we=Object.keys(SUB).map(k=>{const c=P.cur[k],g=Math.max(0,c-P.tar[k]);return [k,BASE[k]*(1+.35*g+.1*(c-1))]});
 const sum=we.reduce((a,x)=>a+x[1],0),fl=we.map(([k,x])=>{const e=left*x/sum;return [k,Math.floor(e),e%1]});
 let rest=left-fl.reduce((a,x)=>a+x[1],0);
 fl.sort((a,b)=>b[2]-a[2]).forEach(x=>{if(rest>0){x[1]++;rest--}});
 fl.forEach(([k,n])=>r[k]=n);
 const o={};for(const k of ['k','m','e','s','c','h','n','w'])if(r[k])o[k]=r[k]/2;return o;
}
function plan(P,w,tests=[]){
 const mon=add(W0,w*7),sun=add(mon,6),H=hours(P,w),G=[];
 const ev=[];
 for(const [a,b,t,k] of EV){const d=D(a);if(d<mon||d>sun)continue;
  if(k==='edu')ev.push(P.who==='n'?`${t} (${md(d)}) 문제지를 구해 같은 시간표로 풀기`:`${t} (${md(d)}) 실전처럼 보기`,'틀린 문항을 개념·실수·시간 부족으로 나누기');
  if(k==='kice')ev.push(`${t} (${md(d)}) 실전처럼 보기`,'틀린 문항을 개념·실수·시간 부족으로 나누기','목표 대학과의 등급 차이 다시 계산하기');
  if(k==='su'&&P.route!=='js')ev.push(`수시 원서접수 (${md(d)}~${md(D(b))}), 대학별 마감 시각 확인하고 제출`);
  if(k==='exam')ev.push('수험표·신분증·시계 챙기기','시험장 가는 길 미리 확인하기')}
 if(w===21&&P.who==='n')ev.push('6월 모의평가 응시 접수를 했는지 확인하기');
 if(w===25&&P.route!=='js')ev.push('6월 모의평가 결과로 수시 지원 후보 6곳 정하기');
 if(w===34)ev.push('수능 원서접수 기간 공고 확인하기');
 if(ev.length)G.push(['x',0,ev]);
 const wk=weakTasks(P,w,H,tests);if(wk.length)G.push(['a',0,wk]);
 for(const k in H){
  if(SUB[k])G.push([k,H[k],tasks(k,w,H[k],lv(P.cur[k]))]);
  if(k==='h')G.push([k,H[k],['한국사 시대 하나 정리하고 확인 문제 풀기']]);
  if(k==='n')G.push([k,H[k],['학교 진도 복습하고 필기 정리',P.route==='jh'?'수행평가와 탐구 활동 기록 남기기':'다음 지필평가 범위 문제 풀기']]);
  if(k==='w')G.push([k,H[k],['지원 대학 기출 논제 1개 써 보고 예시 답안과 비교']]);}
 return G;
}


const UN={k:[...U.r.map(x=>'독서 '+x),...U.l,'언어 문법'],m:U.m,e:[...U.e,'듣기'],s:U.s,c:U.c};
const CAUSE={c:'개념 부족',s:'실수',t:'시간 부족'};
const FIX={c:'새 문제보다 틀린 단원의 개념을 먼저 다시 보세요.',s:'풀이 양은 그대로 두고, 틀린 줄을 표시하며 검산 습관을 만드세요.',t:'아는 문제부터 푸는 순서를 정하고 매번 시간을 재세요.'};
const sorted=tests=>[...tests].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
/* 최근 세 번의 시험으로 과목별 원인과 단원을 모은다 */
function weak(k,tests,before){
 const L=sorted(tests).filter(t=>(!before||D(t.date)<before)&&(t.g[k]||t.w[k]||t.u[k]?.length)).slice(-3),w={c:0,s:0,t:0},u={};
 L.forEach((t,i)=>{for(const c in w)w[c]+=t.w[k]?.[c]||0;(t.u[k]||[]).forEach(x=>u[x]=(u[x]||0)+1+i/10)});
 const mx=Math.max(...Object.values(w)),top=mx?Object.keys(w).filter(c=>w[c]===mx):[];
 return {n:L.length,w,top,units:Object.keys(u).sort((a,b)=>u[b]-u[a])};
}
function weakTasks(P,w,H,tests){
 const mon=add(W0,w*7);
 return Object.keys(SUB).map(k=>({k,...weak(k,tests,mon)})).filter(x=>x.units.length||x.top.length)
  .sort((a,b)=>(P.cur[b.k]-P.tar[b.k])-(P.cur[a.k]-P.tar[a.k])||H[b.k]-H[a.k]).slice(0,3).map(x=>{
   const c=x.top[0]||'c',u=x.units.length?x.units[w%Math.min(3,x.units.length)]:'',n=SUB[x.k]+(u?" '"+u+"'":'');
   return c==='c'?n+' 개념부터 다시 보고 기본 문제로 확인':c==='s'?n+' 오답 다시 풀며 실수한 줄에 표시':n+' 문제를 시간 재고 풀기'});
}

const taskId=(w,k,i)=>iso(add(W0,w*7))+'_'+k+'_'+i;

/** 한 주 계획을 읽기 쉬운 객체로 돌려준다. week는 0~46, tests는 기록한 시험 목록. */
function weekPlan(profile,week=nowW(),tests=[]){
 if(!Number.isInteger(week)||week<0||week>=NW)throw new RangeError('week는 0~'+(NW-1)+' 사이 정수여야 합니다.');
 const mon=add(W0,week*7),p=phase(week);
 return {week,start:iso(mon),end:iso(add(mon,6)),phase:p+1,phaseName:PH[p].n,
  groups:plan(profile,week,tests).map(([code,hours,t])=>({code,name:NAME[code],hours,tasks:t.map((text,i)=>({id:taskId(week,code,i),text}))}))};
}
export {D,add,diff,iso,md,today,EXAM,W0,NW,nowW,SUB,NAME,PH,phase,EV,EXAMT,WHO,ROUTE,UN,CAUSE,FIX,sorted,weak,hours,plan,taskId,weekPlan};
