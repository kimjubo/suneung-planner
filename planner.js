// <suneung-planner> 웹 컴포넌트. 화면과 스타일은 shadow DOM 안에만 있어 붙인 페이지와 섞이지 않는다.
import {D,add,diff,iso,md,today,EXAM,W0,NW,nowW,SUB,NAME,PH,phase,EV,EXAMT,WHO,ROUTE,UN,CAUSE,FIX,sorted,weak,hours,plan,taskId} from './core.js';

const FONT='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap';
const VIEWS=['week','roadmap','scores','check'];
const CSS=`:host{display:block;container-type:inline-size;color-scheme:light dark;--bg:light-dark(#fff,#1c1115);--tint:light-dark(#fde8ee,#33202a);--ink:light-dark(#17141a,#f8eef1);--sub:light-dark(#5f5359,#c9b3bb);--rose:light-dark(#c2255c,#ff8fb0);--line:light-dark(#eda9bf,#74485a);--head:light-dark(#f7b3c8,#6b2440)}
:host([theme=light]){color-scheme:light}:host([theme=dark]){color-scheme:dark}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
.app{background:var(--bg);color:var(--ink);font:16px/1.6 "IBM Plex Sans KR","Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:break-word;overflow-x:clip}
h1,h2,h3,p,ol,ul{margin:0;padding:0}ul,ol{list-style:none}
h1,h2{text-wrap:balance;letter-spacing:-.02em;line-height:1.2}
h1{font-size:clamp(28px,4.4cqi,42px)}h2{font-size:24px}h3{font-size:18px;line-height:1.4}
.in{max-width:1080px;margin:auto;padding-inline:max(16px,3cqi)}
header{background:var(--head)}
.top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding-block:24px 20px}
.top p{font-weight:600}
#dday{font-size:clamp(44px,9cqi,80px);font-weight:700;line-height:1;letter-spacing:-.04em;white-space:nowrap}
nav{display:flex;gap:4px}
nav a{padding:10px 16px;min-height:44px;color:var(--ink);text-decoration:none;font-weight:600;border-radius:8px 8px 0 0}
nav a[aria-current]{background:var(--bg)}
main{padding-block:32px 64px}
/* 답안지: 왼쪽 검은 타이밍 마크 */
.sheet{border:1.5px solid var(--line);padding:4px 20px 4px 36px;background:repeating-linear-gradient(var(--ink) 0 5px,transparent 5px 22px) 10px 12px/12px calc(100% - 24px) no-repeat}
.sub{color:var(--sub)}
.small{font-size:14px}
.row{border-top:1px solid var(--line);padding-block:14px}.row:first-child{border:0}
.grade{display:grid;grid-template-columns:130px minmax(0,1fr);gap:4px 16px;align-items:center}
.marks{display:grid;grid-template-columns:40px repeat(9,minmax(0,44px));align-items:center;border:0;margin:0;padding:0}
.marks>span{font-size:14px;color:var(--sub)}
.marks label{display:grid;place-items:center;height:44px;cursor:pointer;position:relative}
.marks input,.task input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}
.oval{display:grid;place-items:center;width:20px;height:32px;border:1.5px solid var(--rose);border-radius:50%;color:var(--rose);font-size:14px;line-height:1;font-weight:600;flex:none}
input:checked+.oval{background:var(--ink);border-color:var(--ink);color:var(--bg)}
input:focus-visible+*,a:focus-visible,button:focus-visible{outline:3px solid var(--rose);outline-offset:2px}
.opts{display:flex;flex-wrap:wrap;gap:4px 20px;border:0;margin:0;padding:0}
.opts legend{padding:0;font-weight:600;float:left;width:100%}
.opts label{display:flex;align-items:center;gap:8px;min-height:44px;position:relative;cursor:pointer}
.opts input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.opts .oval{width:14px;height:24px}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px}
.fields label{font-weight:600;display:grid;gap:4px}
input[type=text],input[type=number],select{font:inherit;font-size:16px;width:100%;min-height:44px;padding:8px 12px;border:1.5px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
input[type=text]:focus-visible,input[type=number]:focus-visible{outline:3px solid var(--rose);outline-offset:1px}
button{font:inherit;font-weight:600;min-height:44px;padding:8px 18px;border:1.5px solid var(--ink);border-radius:6px;background:var(--bg);color:var(--ink);cursor:pointer}
button.main{background:var(--ink);color:var(--bg)}button:disabled{opacity:.35;cursor:default}
.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.err{color:var(--rose);font-weight:600}
.lead{display:grid;gap:8px;margin-bottom:24px}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:40px;align-items:start}
aside{display:grid;gap:36px}
.task{display:flex;gap:12px;align-items:center;min-height:44px;padding-block:5px;position:relative;cursor:pointer}
.task .oval{width:16px;height:27px}
.task input:checked~.t{color:var(--sub);text-decoration:line-through}
.line{display:flex;align-items:center}.line .task{flex:1}
.line button{border:0;font-size:14px;padding:8px;color:var(--sub);background:none}
.sh{display:flex;justify-content:space-between;gap:12px;font-weight:700}
.sh span{font-weight:400;color:var(--sub);white-space:nowrap}
.hrs li{display:grid;grid-template-columns:76px minmax(0,1fr) 62px;gap:8px;align-items:center;padding-block:5px;font-size:15px}
.hrs i{display:block;height:14px;background:var(--ink);border-radius:7px}
.hrs b{text-align:right;font-weight:600;white-space:nowrap}
.ev li{display:grid;grid-template-columns:136px minmax(0,1fr);gap:8px;padding-block:8px;border-top:1px solid var(--line)}
.ev li:first-child{border:0}.ev b{white-space:nowrap;font-weight:600}
.ev .past{color:var(--sub);text-decoration:line-through}
.stage{display:grid;grid-template-columns:200px minmax(0,1fr);gap:8px 32px;padding-block:28px;border-top:1.5px solid var(--line)}
.stage.now{background:var(--tint);box-shadow:0 0 0 100vmax var(--tint);clip-path:inset(0 -100vmax)}
.stage h2 small{display:block;font-size:15px;letter-spacing:0;color:var(--rose);margin-bottom:4px}
.stage .body{display:grid;gap:12px}
.wk{display:flex;flex-wrap:wrap}
.wk button{border:0;background:none;padding:0;width:34px;min-height:48px;display:grid;place-items:center}
.wk .oval{width:22px;height:36px;font-size:13px;background:linear-gradient(to top,var(--line) var(--p),transparent var(--p))}
.wk .full{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.wk .cur{outline:3px solid var(--rose);outline-offset:2px}
.info{margin-top:48px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:40px}
table{width:100%;border-collapse:collapse;font-size:15px}
td,th{text-align:left;padding:9px 8px 9px 0;border-top:1px solid var(--line);vertical-align:top}
.info a,footer a{color:var(--rose)}
.note{background:var(--tint);padding:14px 18px;margin-bottom:24px}
footer{border-top:1.5px solid var(--line);padding-block:20px 40px}
@container(max-width:760px){.cols,.stage{grid-template-columns:minmax(0,1fr)}.grade{grid-template-columns:minmax(0,1fr)}.sheet{padding:4px 12px 4px 28px;background-position:7px 12px;background-size:10px calc(100% - 24px)}.marks{grid-template-columns:36px repeat(9,minmax(0,1fr))}nav a{padding-inline:12px}table{font-size:14px}}
.subj{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:8px 40px;border-top:1.5px solid var(--line);padding-block:24px}
.subj svg{display:block;width:100%;height:220px;overflow:visible}
.subj text{font:600 13px "IBM Plex Sans KR","Malgun Gothic",sans-serif;fill:var(--sub)}
.subj .pt text{fill:var(--bg);font-size:14px}.subj .pt ellipse{fill:var(--ink);stroke:var(--bg);stroke-width:2}
.subj .body{display:grid;gap:10px;align-content:start}
#t-form{margin-top:48px}#t-form>h2,#recs h2{margin-bottom:12px}
summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600;color:var(--rose)}summary::before{content:'+';width:20px}details[open]>summary::before{content:'−'}
summary:focus-visible{outline:3px solid var(--rose)}
.miss{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:420px}.miss label{font-size:14px;font-weight:600}
input[type=date]{font:inherit;font-size:16px;width:100%;min-height:44px;padding:8px 12px;border:1.5px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
#recs{margin-top:48px}#recs button{border:0;background:none;padding:0 14px 0 0;font-size:14px;color:var(--rose)}#recs td:not(:first-child),#recs th:not(:first-child){text-align:center;padding-right:0}
@container(max-width:760px){.subj{grid-template-columns:minmax(0,1fr)}nav a{padding-inline:10px}}`;
const HTML=`<header><div class="in">
<div class="top"><div><p>2028학년도 수능까지</p><p class="small" id="who">2027년 11월 18일 목요일</p></div><div id="dday">D-day</div></div>
<nav aria-label="화면"><a href="#week">이번 주</a><a href="#roadmap">로드맵</a><a href="#scores">성적</a><a href="#check">진단</a></nav>
</div></header>
<main class="in">

<section id="v-check" hidden>
<div class="lead"><h1>지금 위치부터 마킹하세요</h1><p class="sub">최근 모의고사 등급을 기준으로 하고, 없으면 어림해서 고르세요. 언제든 다시 바꿀 수 있어요.</p></div>
<form id="form" novalidate>
<div class="sheet"><div id="grades"></div>
<div class="row"><fieldset class="opts" id="o-who"><legend>지금 신분</legend></fieldset></div>
<div class="row"><fieldset class="opts" id="o-route"><legend>주력 전형</legend></fieldset></div>
<div class="row fields">
<label>평일 하루 공부 시간<input type="number" id="wd" min="0" max="16" step="0.5" inputmode="decimal"></label>
<label>주말 하루 공부 시간<input type="number" id="we" min="0" max="16" step="0.5" inputmode="decimal"></label>
<label>목표 대학·학과 (선택)<input type="text" id="goal" maxlength="40" autocomplete="off"></label></div>
<p class="small sub" style="padding-bottom:14px">학교 수업과 학원 강의를 뺀, 혼자 공부하는 시간만 적으세요.</p></div>
<div class="bar" style="margin-top:20px"><button class="main" type="submit">내 계획 만들기</button><span class="err" id="err" role="alert"></span></div>
</form></section>

<section id="v-week" hidden>
<div id="w-empty"><div class="lead"><h1>진단을 마치면 주간 계획이 나와요</h1><p class="sub">과목별 등급과 공부 시간만 마킹하면 됩니다. 1분이면 충분해요.</p></div><div class="bar"><button class="main" id="go">진단 시작</button></div></div>
<div id="w-full">
<div class="lead"><h1 id="w-title"></h1><p class="sub" id="w-sub"></p>
<div class="bar"><button id="prev">지난주</button><button id="next">다음 주</button><button id="tonow">이번 주로</button><strong id="count" aria-live="polite"></strong></div></div>
<p class="note" id="carry"></p>
<div class="cols"><div><div class="sheet" id="tasks"></div>
<form id="addf" class="bar" style="margin-top:16px;flex-wrap:nowrap"><input type="text" id="addt" aria-label="추가할 할 일" placeholder="직접 할 일 추가" maxlength="80" autocomplete="off"><button style="flex:none">추가</button></form></div>
<aside><div><h2>과목별 시간</h2><p class="small sub" id="h-sub"></p><ul class="hrs" id="hrs"></ul></div>
<div><h2>다가오는 일정</h2><ul class="ev" id="soon"></ul></div></aside></div>
</div></section>

<section id="v-scores" hidden>
<div class="lead"><h1>등급 추이와 약점</h1><p class="sub" id="s-sub"></p></div>
<div class="note bar" id="apply"><span id="apply-t"></span><button type="button" class="main" id="apply-b">이 등급으로 계획 다시 짜기</button></div>
<div id="subjs"></div>
<form id="t-form" novalidate><h2 id="t-h">시험 결과 기록</h2>
<div class="sheet"><div class="row fields">
<label>시험<select id="t-exam"></select></label>
<label id="t-nl">시험 이름<input type="text" id="t-name" maxlength="30" placeholder="예: 10월 학력평가" autocomplete="off"></label>
<label id="t-dl">시험 날짜<input type="date" id="t-date"></label></div>
<div id="t-rows"></div></div>
<div class="bar" style="margin-top:20px"><button class="main" type="submit">결과 저장</button><button type="button" id="t-cancel">취소</button><span class="err" id="t-err" role="alert"></span></div></form>
<div id="recs"><h2>기록한 시험</h2><div id="rec-t"></div><div class="bar" id="undo" role="status"><span>기록을 삭제했어요.</span><button type="button" id="undo-b">되돌리기</button></div></div>
</section>

<section id="v-roadmap" hidden>
<div class="lead"><h1>수능까지 다섯 단계</h1><p class="sub" id="r-sub"></p></div>
<div id="stages"></div>
<div class="info"><div><h2>2027년 주요 일정</h2><ul class="ev" id="all"></ul><p class="small sub">수능 원서접수일은 아직 확인되지 않았어요. 시행 공고가 나오면 꼭 확인하세요. 대학별 수시·정시 접수일은 위 기간 안에서 서로 달라요.</p></div>
<div><h2>2028 수능, 이렇게 바뀌어요</h2><p style="margin-block:8px">국어·수학·탐구의 선택과목이 없어지고, 탐구는 사회와 과학을 모두 봅니다. 재수생도 같은 시험을 봐요.</p>
<table><thead><tr><th>영역</th><th>범위</th><th>시험</th><th>평가</th></tr></thead><tbody id="exam"></tbody></table>
<p class="small sub" style="margin-top:8px">세부 사항은 2027년 3월 시행기본계획에서 확정될 예정이에요. 표에 없는 문항 수와 시간도 그때 확인하세요.</p></div></div>
</section>
</main>
<footer class="in small sub"><p id="saved" role="status">이 브라우저에 저장돼요.</p>
<p>일정은 2026년 12월 29일에 확인했어요. 접수 전에 공식 공고를 다시 보세요. 출처: <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148942032">정책브리핑</a>, <a href="https://dhnews.co.kr/news/view/1065582138689771">대학저널</a>, <a href="https://www.megastudy.net/mobile/smart/main3.asp">메가스터디</a>, <a href="https://sanedu.com/%ec%9e%85%ec%8b%9c%eb%a6%ac%ed%8f%ac%ed%8a%b8-2028%ed%95%99%eb%85%84%eb%8f%84-%eb%8c%80%ed%95%99%ec%9e%85%ec%8b%9c-%ec%a3%bc%ec%9a%94-%ec%a0%84%ed%98%95-%ec%9d%bc%ec%a0%95/">산에듀</a></p>
<p>시간 배분과 과제량은 등급 차이로 계산한 출발점이에요. 해 보고 버거우면 공부 시간을 줄여서 다시 만드세요.</p></footer>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const copy=x=>JSON.parse(JSON.stringify(x));
const EMPTY=()=>({P:null,done:{},mine:{},tests:[],at:0}),T0=()=>({exam:'',name:'',date:'',g:{},w:{},u:{}});

/** 기본 저장소: 이 브라우저의 localStorage */
export const localStore=(key='suneung28')=>({
 load(){return JSON.parse(localStorage.getItem(key))},
 save(data){localStorage.setItem(key,JSON.stringify(data))}
});

function mount(host,root,store){
const $=i=>root.getElementById(i);
const hash=host.getAttribute('routing')==='hash';
let page=host.getAttribute('view'),S=EMPTY(),T=T0(),draft={cur:{},tar:{}},ready=false,timer,chain=Promise.resolve();
root.innerHTML='<style>'+CSS+'</style><div class="app">'+HTML+'</div>';
const mine=!host.storage;

/* 저장: 읽기에 성공한 뒤에만 쓴다. 쓰기는 한 번에 하나씩 순서대로. */
function flush(){
 clearTimeout(timer);timer=null;if(!ready)return;const data=copy({S,draft,T});
 chain=chain.then(()=>store.save(data)).then(()=>{$('saved').textContent=mine?'이 브라우저에 저장돼요.':'저장됐어요.'},()=>{$('saved').textContent='저장하지 못했어요. 페이지를 닫으면 바뀐 내용이 사라질 수 있어요.'});
}
const keep=()=>{clearTimeout(timer);timer=setTimeout(flush,mine?0:600)};
const save=()=>{S.at=Date.now();keep();host.dispatchEvent(new CustomEvent('planner-change',{detail:copy(S),bubbles:true,composed:true}))};
const top=()=>host.scrollIntoView({block:'start'});
const go=v=>{if(hash&&location.hash!=='#'+v)location.hash=v;else{page=v;show()}};

/* 진단 */
$('grades').innerHTML=Object.entries(SUB).map(([k,n])=>`<div class="row grade"><h3>${n}</h3><div>${[['cur','현재'],['tar','목표']].map(([t,l])=>`<div class="marks" role="radiogroup" aria-label="${n} ${l} 등급"><span>${l}</span>${[1,2,3,4,5,6,7,8,9].map(g=>`<label><input type="radio" id="${t}-${k}-${g}" name="${t}-${k}" value="${g}" aria-label="${g}등급"><span class="oval">${g}</span></label>`).join('')}</div>`).join('')}</div></div>`).join('');
const opt=(id,o)=>$('o-'+id).insertAdjacentHTML('beforeend',Object.entries(o).map(([k,n])=>`<label><input type="radio" id="${id}-${k}" name="${id}" value="${k}"><span class="oval"></span>${n}</label>`).join(''));
opt('who',WHO);opt('route',ROUTE);
function fill(){
 root.querySelectorAll('#form input[type=radio]').forEach(e=>{const [a,b]=e.name.split('-');e.checked=String(b?draft[a]?.[b]:draft[a])===e.value});
 $('wd').value=draft.wd??'';$('we').value=draft.we??'';$('goal').value=draft.goal??'';
}
$('form').addEventListener('input',e=>{const t=e.target;
 if(t.type==='radio'){const [a,b]=t.name.split('-');if(b)draft[a][b]=+t.value;else draft[a]=t.value}
 else draft[t.id]=t.type==='number'?(t.value===''?'':+t.value):t.value;
 $('err').textContent='';keep()});
$('form').addEventListener('submit',e=>{e.preventDefault();
 const bad=(m,id)=>{$('err').textContent=m;$(id).focus()};
 for(const k in SUB)for(const [t,l] of [['cur','현재'],['tar','목표']])if(!draft[t][k])return bad(`${SUB[k]} ${l} 등급을 마킹하세요.`,`${t}-${k}-1`);
 if(!draft.who)return bad('지금 신분을 고르세요.','who-g3');
 if(!draft.route)return bad('주력 전형을 고르세요.','route-gy');
 for(const i of ['wd','we'])if(typeof draft[i]!=='number'||draft[i]<0||draft[i]>16)return bad('공부 시간은 0~16시간으로 적으세요.',i);
 if(draft.wd*5+draft.we*2<5)return bad('한 주에 5시간은 있어야 계획을 나눌 수 있어요.','wd');
 S.P=JSON.parse(JSON.stringify(draft));save();view=nowW();go('roadmap');top()});

/* 이번 주 */
let view=nowW();
function ids(w){const a=[];if(S.P)plan(S.P,w,S.tests).forEach(([k,,t])=>t.forEach((_,i)=>a.push(taskId(w,k,i))));(S.mine[w]||[]).forEach(m=>a.push(m.id));return a}
const stat=w=>{const a=ids(w);return [a.filter(i=>S.done[i]).length,a.length]};
const range=(a,b)=>md(D(a))+(b?'~'+(b.slice(5,7)===a.slice(5,7)?D(b).getDate()+'일':md(D(b))):'');
const evli=(L)=>L.map(([a,b,t])=>{const past=D(b||a)<today();return `<li class="${past?'past':''}"><b>${a.startsWith('2028')&&L.length>5?'’28년 ':''}${range(a,b)}</b><span>${t}</span></li>`}).join('');
function count(){const [a,b]=stat(view);$('count').textContent=`${b}개 중 ${a}개 완료`}
const li=(id,t,mine)=>`<div class="line"><label class="task"><input type="checkbox" id="${esc(id)}" ${S.done[id]?'checked':''}><span class="oval"></span><span class="t">${esc(t)}</span></label>${mine?`<button type="button" data-del="${esc(id)}" aria-label="${esc(t)} 삭제">삭제</button>`:''}</div>`;
function week(){
 $('w-empty').hidden=!!S.P;$('w-full').hidden=!S.P;if(!S.P)return;
 const mon=add(W0,view*7),p=PH[phase(view)],n=nowW(),G=plan(S.P,view,S.tests),H=hours(S.P,view);
 $('w-title').textContent=`${md(mon)}~${md(add(mon,6))} 할 일`;
 $('w-sub').textContent=`${phase(view)+1}단계 ${p.n}, ${view-p.from+1}주차. ${p.goal}`;
 $('prev').disabled=view===0;$('next').disabled=view===NW-1;$('tonow').hidden=view===n;
 $('prev').textContent=view===n?'지난주':'이전 주';
 let miss=0;if(view===n&&view>0&&S.start<view){const [a,b]=stat(view-1);miss=b-a}
 $('carry').hidden=!miss;$('carry').textContent=miss?`지난주에 못 끝낸 일이 ${miss}개 있어요. 전부 따라잡으려 하지 말고 수학과 국어부터 고르세요.`:'';
 const M=S.mine[view]||[];
 $('tasks').innerHTML=G.map(([k,h,t])=>`<div class="row"><h3 class="sh">${NAME[k]}<span>${h?h+'시간':''}</span></h3>${t.map((x,i)=>li(taskId(view,k,i),x)).join('')}</div>`).join('')+(M.length?`<div class="row"><h3>${NAME.u}</h3>${M.map(m=>li(m.id,m.t,1)).join('')}</div>`:'');
 const mx=Math.max(...Object.values(H)),sum=Object.values(H).reduce((a,b)=>a+b,0);
 $('h-sub').textContent=`이번 계획은 한 주 ${sum}시간 기준이에요.`;
 $('hrs').innerHTML=Object.entries(H).map(([k,h])=>`<li><span>${NAME[k]}</span><i style="width:${h/mx*100}%"></i><b>${h}시간</b></li>`).join('');
 $('soon').innerHTML=evli(EV.filter(e=>D(e[1]||e[0])>=today()).slice(0,4));
 count();
}
$('tasks').addEventListener('change',e=>{if(e.target.type!=='checkbox')return;if(e.target.checked)S.done[e.target.id]=1;else delete S.done[e.target.id];save();count()});
$('tasks').addEventListener('click',e=>{const id=e.target.dataset.del;if(!id)return;S.mine[view]=S.mine[view].filter(m=>m.id!==id);delete S.done[id];save();week();$('addt').focus()});
$('addf').addEventListener('submit',e=>{e.preventDefault();const t=$('addt').value.trim();if(!t)return;(S.mine[view]??=[]).push({id:'u'+Date.now(),t});$('addt').value='';save();week()});
$('prev').onclick=()=>{view--;week()};$('next').onclick=()=>{view++;week()};$('tonow').onclick=()=>{view=nowW();week()};$('go').onclick=()=>go('check');

/* 로드맵 */
function advice(P){
 const a=Object.keys(SUB).map(k=>({k,g:P.cur[k]-P.tar[k],h:hours(P,nowW())[k]||0})).sort((x,y)=>y.h-x.h);
 const big=a.filter(x=>x.g>=4).map(x=>SUB[x.k]);
 const zero=a.filter(x=>x.g<=0).map(x=>SUB[x.k]);
 let s=`지금은 ${SUB[a[0].k]}에 가장 많은 시간(주 ${a[0].h}시간)을 두고, 그다음이 ${SUB[a[1].k]}입니다.`;
 if(big.length)s+=` 목표까지 4등급 이상 남은 과목은 ${big.join(', ')}입니다. 6월 모의평가에서 2등급 올리는 것을 중간 목표로 잡으세요.`;
 if(zero.length)s+=` 이미 목표 등급이라 유지만 하면 되는 과목은 ${zero.join(', ')}입니다.`;
 return s;
}
function road(){
 const n=nowW(),np=phase(n);
 $('r-sub').textContent=S.P?advice(S.P):'진단을 마치면 내 등급에 맞춘 시간 배분과 주간 할 일이 채워져요.';
 $('stages').innerHTML=PH.map((p,i)=>{const a=add(W0,p.from*7),b=i===4?EXAM:add(W0,(p.from+p.len)*7-1);
  const ev=EV.filter(e=>D(e[0])>=a&&D(e[0])<=b).map(e=>`${e[2]} ${range(e[0],e[1])}`).join(', ');
  return `<div class="stage ${i===np?'now':''}"><h2><small>${i+1}단계${i===np?', 지금 여기':''}</small>${p.n}</h2><div class="body"><p class="sub">${md(a)}~${md(b)}, ${p.len}주</p><p>${p.goal}</p><p><b>넘어가는 기준</b> ${p.gate}</p><p><b>일정</b> ${ev||'없음'}</p><div class="wk">${Array.from({length:p.len},(_,j)=>{const w=p.from+j,[x,y]=stat(w),r=y?x/y:0;return `<button data-w="${w}" aria-label="${md(add(W0,w*7))} 주, ${Math.round(r*100)}% 완료"><span class="oval ${r===1?'full':''} ${w===n?'cur':''}" style="--p:${r*100}%">${j+1}</span></button>`}).join('')}</div></div></div>`}).join('');
 $('all').innerHTML=evli(EV);
 $('exam').innerHTML=EXAMT.map(r=>'<tr>'+r.map(c=>`<td>${c}</td>`).join('')+'</tr>').join('');
}
$('stages').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;view=+b.dataset.w;go('week');top()});

/* 성적 */
function chart(svg){
 const k=svg.dataset.k,W=svg.clientWidth;if(!W)return;
 const L=sorted(S.tests).filter(t=>t.g[k]).slice(-8),x0=30,x1=W-64,y=g=>18+(g-1)*20.5,x=i=>L.length<2?(x0+x1)/2:x0+16+i*(x1-x0-32)/(L.length-1);
 const tar=S.P?.tar[k];let h='';
 for(const g of [1,3,5,7,9])h+=`<line x1="${x0}" x2="${x1}" y1="${y(g)}" y2="${y(g)}" stroke="var(--line)" opacity=".6"/><text x="0" y="${y(g)+5}">${g}</text>`;
 if(tar)h+=`<line x1="${x0}" x2="${x1}" y1="${y(tar)}" y2="${y(tar)}" stroke="var(--rose)" stroke-width="2" stroke-dasharray="6 5"/><text x="${x1+8}" y="${y(tar)+5}">목표 ${tar}</text>`;
 h+=`<polyline fill="none" stroke="var(--ink)" stroke-width="2" points="${L.map((t,i)=>x(i)+','+y(t.g[k])).join(' ')}"/>`;
 h+=L.map((t,i)=>{const d=D(t.date);return `<g class="pt"><title>${esc(t.name)}, ${d.getFullYear()}년 ${md(d)}, ${+t.g[k]}등급</title><rect x="${x(i)-20}" y="${y(t.g[k])-22}" width="40" height="44" fill="transparent"/><ellipse cx="${x(i)}" cy="${y(t.g[k])}" rx="11" ry="17"/><text x="${x(i)}" y="${y(t.g[k])+5}" text-anchor="middle">${+t.g[k]}</text></g><text x="${x(i)}" y="216" text-anchor="middle">${d.getMonth()+1}/${d.getDate()}</text>`}).join('');
 svg.innerHTML=h;
}
const ro=new ResizeObserver(L=>L.forEach(e=>chart(e.target)));
const latest=()=>sorted(S.tests).reduce((o,t)=>{for(const k in SUB)if(t.g[k])o[k]=t.g[k];return o},{});
function scores(){
 const L=sorted(S.tests),n=L.length;
 $('s-sub').textContent=n?'위로 갈수록 좋은 등급이에요. 약점은 과목별 최근 시험 세 번을 모아서 계산하고, 시험 다음 주 계획부터 들어갑니다.':'시험을 한 번 기록하면 등급 추이가, 오답을 나눠 적으면 약점이 나와요. 지난 시험부터 적어 보세요.';
 const now=latest(),ch=S.P?Object.keys(now).filter(k=>now[k]!==S.P.cur[k]):[];
 $('apply').hidden=!ch.length;$('apply-t').textContent=ch.length?'지금 계획과 최근 성적이 달라요: '+ch.map(k=>`${SUB[k]} ${S.P.cur[k]}→${now[k]}`).join(', '):'';
 ro.disconnect();
 $('subjs').innerHTML=Object.keys(SUB).filter(k=>L.some(t=>t.g[k])).map(k=>{
  const G=L.filter(t=>t.g[k]).map(t=>t.g[k]),c=G.at(-1),d=G.length>1?G.at(-2)-c:null,gap=S.P?c-S.P.tar[k]:null,w=weak(k,S.tests),sum=w.w.c+w.w.s+w.w.t,mx=Math.max(...Object.values(w.w));
  return `<div class="subj"><div><h2>${SUB[k]}</h2><svg data-k="${k}" role="img" aria-label="${SUB[k]} 등급 추이: ${G.join(', ')}"></svg></div><div class="body"><p><b>${d===null?'첫 기록이에요.':d>0?`지난 시험보다 ${d}등급 올랐어요.`:d<0?`지난 시험보다 ${-d}등급 떨어졌어요.`:'지난 시험과 같은 등급이에요.'}</b> ${gap===null?'':gap>0?`목표까지 ${gap}등급 남았어요.`:'목표 등급에 도달했어요.'}</p>${sum?`<ul class="hrs">${Object.entries(CAUSE).map(([a,b])=>`<li><span>${b}</span><i style="width:${w.w[a]/mx*100}%"></i><b>${w.w[a]}문항</b></li>`).join('')}</ul><p>${w.top.length>1?w.top.map(a=>CAUSE[a]).join(', ')+' 비중이 같아요. '+FIX[w.top[0]]:FIX[w.top[0]]}</p>`:'<p class="sub">오답 원인을 적으면 무엇부터 고칠지 알려 드려요.</p>'}${w.units.length?`<p><b>약한 단원</b> ${esc(w.units.slice(0,5).join(', '))}</p>`:''}</div></div>`}).join('');
 root.querySelectorAll('.subj svg').forEach(e=>{chart(e);ro.observe(e)});
 $('recs').hidden=!n&&!gone;$('undo').hidden=!gone;
 $('rec-t').innerHTML=n?`<table><thead><tr><th>시험</th>${['국','수','영','사','과'].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${[...L].reverse().map(t=>`<tr><td><b>${esc(t.name)}</b><br><span class="small sub">${D(t.date).getFullYear()}년 ${md(D(t.date))}</span><br><button type="button" data-ed="${esc(t.id)}" aria-label="${esc(t.name)} 수정">수정</button><button type="button" data-rm="${esc(t.id)}" aria-label="${esc(t.name)} 삭제">삭제</button></td>${Object.keys(SUB).map(k=>`<td>${t.g[k]?+t.g[k]:'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
 form();
}
let gone=null;
const EX=()=>EV.filter(e=>e[3]==='edu'||e[3]==='kice');
$('t-rows').innerHTML=Object.entries(SUB).map(([k,n])=>`<div class="row"><div class="grade"><h3>${n}</h3><div class="marks" role="radiogroup" aria-label="${n} 등급"><span>등급</span>${[1,2,3,4,5,6,7,8,9].map(g=>`<label><input type="radio" id="tg-${k}-${g}" name="tg-${k}" value="${g}" aria-label="${g}등급"><span class="oval">${g}</span></label>`).join('')}</div></div><details id="td-${k}"><summary>틀린 문항 나누기 (선택)</summary><div class="miss">${Object.entries(CAUSE).map(([c,l])=>`<label>${l}<input type="number" id="tw-${k}-${c}" min="0" max="45" step="1" inputmode="numeric" placeholder="0"></label>`).join('')}</div><fieldset class="opts" style="margin-top:12px"><legend>틀린 단원·유형</legend>${UN[k].map((u,i)=>`<label><input type="checkbox" id="tu-${k}-${i}" value="${u}"><span class="oval"></span>${u}</label>`).join('')}</fieldset></details></div>`).join('');
function form(){
 const t=iso(today());
 $('t-exam').innerHTML='<option value="">직접 입력</option>'+EX().map(e=>`<option value="${e[0]}" ${e[0]>t?'disabled':''}>${e[2]}${e[0]>t?', '+range(e[0]):''}</option>`).join('');
 $('t-exam').value=T.exam;$('t-name').value=T.name;$('t-date').value=T.date;$('t-date').max=t;
 $('t-nl').hidden=$('t-dl').hidden=!!T.exam;$('t-h').textContent=T.id?'시험 결과 수정':'시험 결과 기록';$('t-cancel').hidden=!T.id;
 for(const k in SUB){for(let g=1;g<10;g++)$(`tg-${k}-${g}`).checked=T.g[k]===g;for(const c in CAUSE)$(`tw-${k}-${c}`).value=T.w[k]?.[c]??'';UN[k].forEach((u,i)=>$(`tu-${k}-${i}`).checked=!!T.u[k]?.includes(u));}
}
$('t-rows').addEventListener('click',e=>{const t=e.target;if(t.type!=='radio')return;const k=t.name.slice(3),g=+t.value;if(T.g[k]===g){t.checked=false;delete T.g[k]}else T.g[k]=g;$('t-err').textContent='';keep()});
$('t-form').addEventListener('input',e=>{const t=e.target,[a,k,c]=t.id.split('-');$('t-err').textContent='';
 if(a==='tw'){const n=Math.max(0,Math.min(45,Math.round(+t.value||0)));(T.w[k]??={})[c]=n}
 else if(a==='tu'){const s=new Set(T.u[k]);t.checked?s.add(t.value):s.delete(t.value);T.u[k]=[...s]}
 else if(t.id==='t-exam'){T.exam=t.value;const v=EX().find(x=>x[0]===t.value);T.name=v?v[2]:'';T.date=v?v[0]:'';form()}
 else if(t.id==='t-name')T.name=t.value;else if(t.id==='t-date')T.date=t.value;
 keep()});
$('t-form').addEventListener('submit',e=>{e.preventDefault();
 const bad=(m,id)=>{$('t-err').textContent=m;$(id).focus()};
 const name=T.name.trim();if(!name)return bad('시험 이름을 적으세요.','t-name');
 if(!/^\d{4}-\d\d-\d\d$/.test(T.date))return bad('시험 날짜를 고르세요.','t-date');
 if(T.date>iso(today()))return bad('아직 보지 않은 시험이에요. 날짜를 확인하세요.','t-date');
 if(!Object.keys(T.g).length)return bad('한 과목 이상 등급을 마킹하세요.','tg-k-1');
 if(S.tests.some(t=>t.id!==T.id&&t.name===name&&t.date===T.date))return bad('이미 기록한 시험이에요. 아래 목록에서 수정하세요.','t-exam');
 const t=JSON.parse(JSON.stringify({...T,name,id:T.id||'t'+Date.now()})),i=S.tests.findIndex(x=>x.id===t.id);
 if(i<0)S.tests.push(t);else S.tests[i]=t;
 T=T0();gone=null;root.querySelectorAll('#t-rows details').forEach(d=>d.open=false);save();scores();top()});
$('t-cancel').onclick=()=>{T=T0();keep();$('t-err').textContent='';form()};
$('rec-t').addEventListener('click',e=>{const b=e.target.dataset,id=b.ed||b.rm;if(!id)return;const i=S.tests.findIndex(t=>t.id===id);if(i<0)return;
 if(b.rm){gone=S.tests.splice(i,1)[0];if(T.id===id)T=T0();save();scores();$('undo-b').focus()}
 else{T={...T0(),...JSON.parse(JSON.stringify(S.tests[i]))};keep();form();for(const k in SUB)$('td-'+k).open=!!(T.u[k]?.length||T.w[k]);$('t-form').scrollIntoView();$('t-exam').focus({preventScroll:true})}});
$('undo-b').onclick=()=>{if(gone)S.tests.push(gone);gone=null;save();scores()};
$('apply-b').onclick=()=>{Object.assign(S.P.cur,latest());draft=JSON.parse(JSON.stringify(S.P));fill();save();view=nowW();go('week');top()};

function show(){
 const h=hash?location.hash.slice(1):page,v=VIEWS.includes(h)?h:(S.P?'week':'check');
 for(const x of ['week','roadmap','scores','check'])$('v-'+x).hidden=x!==v;
 root.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const d=diff(EXAM,today());$('dday').textContent=d>0?'D-'+d:d===0?'D-day':'D+'+-d;
 $('who').textContent=(S.P&&S.P.goal?'목표 '+S.P.goal+', ':'')+'2027년 11월 18일 목요일';
 if(S.P&&S.start==null){S.start=nowW();keep()}
 if(v==='week')week();if(v==='roadmap')road();if(v==='scores')scores();
}

root.querySelector('nav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||hash)return;e.preventDefault();go(a.hash.slice(1))});
if(hash)addEventListener('hashchange',show);
(async()=>{
 try{const x=await store.load();if(x){S={...S,...x.S};draft={...draft,...x.draft};T={...T,...x.T}}ready=true}
 catch{$('saved').textContent='저장된 기록을 불러오지 못했어요. 덮어쓰지 않도록 지금은 저장하지 않아요.'}
 view=nowW();fill();show();
})();
return {go:v=>{if(VIEWS.includes(v))go(v)},state:()=>copy(S),destroy(){if(timer)flush();ro.disconnect();removeEventListener('hashchange',show)}};
}

export class SuneungPlanner extends HTMLElement{
 #app=null;
 connectedCallback(){
  if(!document.querySelector('link[data-suneung-font]')){const l=document.createElement('link');l.rel='stylesheet';l.href=FONT;l.dataset.suneungFont='';document.head.append(l)}
  this.#app=mount(this,this.shadowRoot||this.attachShadow({mode:'open'}),this.storage||localStore(this.getAttribute('storage-key')||undefined));
 }
 disconnectedCallback(){this.#app?.destroy();this.#app=null}
 /** 화면 이동: week, roadmap, scores, check */
 go(view){this.#app?.go(view)}
 /** 현재 기록의 복사본 */
 get state(){return this.#app?.state()??null}
}
if(!customElements.get('suneung-planner'))customElements.define('suneung-planner',SuneungPlanner);
