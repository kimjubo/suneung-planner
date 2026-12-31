// 내 등급 재기(기출 채점)와 실전 모의고사 화면. g는 게임 요소, G는 저장 상태, H는 글과 그림을 그리는 도구다.
import * as X from './engine.js';
import {PAPER} from './data/past.js';
import {FORM,mark,focus,start,alive,finish} from './paper.js';
import {iso,today} from '../core.js';
const N={k:'국어',m:'수학',e:'영어',s:'통합사회',c:'통합과학'},CIR=['①','②','③','④','⑤'];
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const unit=u=>u?X.UNITS[u].t:'독서 방법';
/** 틀린 단원 표. 많이 틀린 순서 */
const weak=by=>{const L=Object.entries(by).filter(([,b])=>b.x).sort((a,b)=>b[1].x-a[1].x||b[1].x/b[1].n-a[1].x/a[1].n);return L.length?`<ul class="units">${L.map(([u,b])=>`<li><span>${unit(u)}</span><span class="small">${b.n}개 중 ${b.x}개 틀림</span>${u?`<button data-a="study|${u}">수업</button>`:'<span></span>'}</li>`).join('')}</ul>`:'<p>틀린 문항이 없어.</p>'};
export const measured=G=>Object.keys(PAPER).filter(k=>G.diag?.[k]?.g);
const clock=(g,el,end,over)=>{let warn=0;const t=()=>{if(!el.isConnected)return clearInterval(g.tm);const s=(end-Date.now())/1e3;el.textContent=mmss(s);el.classList.toggle('late',s<=600);if(s<=0&&!warn){warn=1;clearInterval(g.tm);over()}};clearInterval(g.tm);g.tm=setInterval(t,500);t()};

/** 내 등급 재기: 첫 화면 */
export function diag(g,G,H){
 const D=G.diag,row=k=>{const d=D[k],r=D.run?.k===k;return `<li><span><b>${N[k]}</b> <span class="small sub">${PAPER[k].min}분</span></span><span class="small">${d?`${d.sc}점, ${d.g}등급쯤`:'아직 안 쟀어'}</span><button ${r||!d&&!D.run?'class="go"':''} data-a="go|${k}">${r?'이어서':d?'다시 재기':'재기'}</button></li>`};
 g.view(`<main class="in"><section class="study"><div class="head"><h1>내 등급 재기</h1><button data-a="back">나가기</button></div>
 <p>${PAPER.n} 시험지를 그대로 풀고 답만 여기 적어. 채점하고, 등급을 어림하고, 약한 단원을 찾아 줄게.</p>
 <ul class="units wide3">${['k','m','e'].map(row).join('')}</ul>
 <p class="note">통합사회와 통합과학은 2028학년도에 처음 생기는 시험이라 지난 기출이 없어. 실전 모의고사로 약한 단원을 먼저 찾아.</p>
 <div class="bar"><button data-a="mock">실전 모의고사로 가기</button></div>
 <p class="small sub">하루에 한 과목씩 재도 돼. 이미 풀어 본 시험지라면 점수가 실제보다 높게 나와.</p></section></main>`,
 {back:()=>g.hub(),mock:()=>mock(g,G,H),go:k=>D.run?.k===k?sheet(g,G,H,k):ready(g,G,H,k)});
}
const ready=(g,G,H,k)=>{const P=PAPER[k];
 g.view(`<main class="in"><section class="study"><div class="head"><h1>${N[k]} 재기</h1><button data-a="back">뒤로</button></div>
 <ol class="steps"><li><b>시험지를 열어.</b> <a href="${P.q}" target="_blank" rel="noopener">${PAPER.n} ${N[k]} 시험지(PDF)</a><br><span class="sub">${P.page} 꼭 <b>홀수형</b>으로 풀어. 짝수형은 답이 달라.</span></li>
 <li><b>${P.pick}을 풀어.</b> 할 수 있으면 종이로 뽑고, 답안지는 휴대폰에 띄워 둬.${k==='e'?`<br><a href="${PAPER.list}" target="_blank" rel="noopener">평가원 기출 목록(듣기 음원)</a>`:''}</li>
 <li><b>${P.min}분 안에 끝내.</b> 시간이 다 되면 알려 줄게. 검색이나 해설은 보지 마.</li></ol>
 ${G.diag.run?`<p class="pit"><b>주의</b> 풀던 ${N[G.diag.run.k]} 답안지는 지워져.</p>`:''}
 <div class="bar"><button class="go" data-a="start">시간 재기 시작</button><button data-a="quiet">이미 풀었어. 답만 적을래</button></div></section></main>`,
 {back:()=>diag(g,G,H),start:()=>go(Date.now()+P.min*6e4),quiet:()=>go(0)});
 const go=end=>{G.diag.run={k,ans:P.a.map(()=>null),end};g.save();sheet(g,G,H,k)};
};
/** 답안지 */
const sheet=(g,G,H,k)=>{const P=PAPER[k],R=G.diag.run,num=i=>P.num?.includes(i+1);
 const e=g.view(`<main class="in"><section class="study"><div class="omrbar"><h1>${N[k]} 답안지</h1>${R.end?'<b id="ck" role="timer"></b>':''}<button data-a="back">나가기</button></div>
 <p class="sub">적는 대로 저장돼. 나갔다 와도 이어져. <a href="${P.q}" target="_blank" rel="noopener">시험지 열기</a></p><p id="er" role="status"></p>
 <div class="omr">${P.a.map((_,i)=>`<div role="group" aria-label="${i+1}번"><b>${i+1}</b>${num(i)?`<input type="text" inputmode="numeric" maxlength="3" data-i="${i}" aria-label="${i+1}번 답" value="${H.esc(R.ans[i]??'')}">`:CIR.map((c,j)=>`<button data-a="p|${i}|${j+1}" aria-label="${j+1}" aria-pressed="${+R.ans[i]===j+1}">${j+1}</button>`).join('')}</div>`).join('')}</div>
 <div class="bar"><button class="go" data-a="done">채점하기</button><span class="sub" id="left"></span></div><div id="ask"></div></section></main>`,
 {back:()=>diag(g,G,H),p:(i,v,b)=>{const on=+R.ans[i]===+v;R.ans[i]=on?null:+v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',!on&&x===b));g.save();left()},
  done:()=>{const n=blank();if(!n)return end();e.querySelector('#ask').innerHTML=`<p class="pit"><b>빈칸이 ${n}개 있어.</b> 빈칸은 틀린 걸로 채점해.</p><div class="bar"><button class="go" data-a="end">그대로 채점</button><button data-a="no">더 적기</button></div>`;e.querySelector('[data-a=end]').focus()},no:()=>{e.querySelector('#ask').innerHTML=''},end:()=>end()});
 const blank=()=>R.ans.filter(a=>a==null||a==='').length,left=()=>{e.querySelector('#left').textContent=`${R.ans.length-blank()} / ${R.ans.length}개 적음`};left();
 e.querySelectorAll('.omr input').forEach(x=>x.oninput=()=>{x.value=x.value.replace(/\D/g,'');R.ans[+x.dataset.i]=x.value||null;g.save();left()});
 if(R.end)clock(g,e.querySelector('#ck'),R.end,()=>{e.querySelector('#er').innerHTML='<b class="mk2">시간 끝. 지금까지 푼 것만 적고 채점해.</b>'});
 const end=()=>{const r=mark(k,R.ans);G.diag[k]={sc:r.sc,g:r.g,wrong:r.wrong,ans:R.ans,d:iso(today())};delete G.diag.run;focus(G,r.by);
  G.past.push({k,n:PAPER.n,w:r.wrong.length,u:Object.keys(r.by).filter(u=>u&&r.by[u].x),d:iso(today()),sc:r.sc,g:r.g});if(G.past.length>200)G.past.shift();g.save();result(g,G,H,k)};
};
const result=(g,G,H,k)=>{const P=PAPER[k],d=G.diag[k],r=mark(k,d.ans);
 g.view(`<main class="in"><section class="study"><p class="sub">${PAPER.n} ${N[k]}</p><h1>${r.sc}점, ${r.low?r.g+'등급 아래':r.g+'등급'}${P.est?'쯤':''}</h1>
 <p>${r.g<=2?'2등급 안이야. 다른 시험지에서도 이렇게 나오는지 한 번 더 확인해.':`2등급까지 <b>${r.gap}점</b> 남았어. 3점짜리로 치면 ${Math.ceil(r.gap/3)}문제야.`}</p>
 <p class="small sub">${P.est?`등급은 EBSi가 가채점으로 어림한 점수(1등급 ${P.cut[0]}, 2등급 ${P.cut[1]}, 3등급 ${P.cut[2]}점)로 봤어. 2028학년도에는 선택과목이 없어져서 기준이 달라질 수 있어.`:'영어는 절대평가라 90점부터 1등급, 80점부터 2등급이야.'}</p>
 <h2>먼저 볼 단원</h2>${weak(r.by)}<p class="small sub">단원은 내가 시험지를 보고 나눴어. 틀린 단원은 교실 과목 목록 맨 앞에 올려 뒀어.</p>
 ${r.wrong.length?`<details><summary><span>틀린 문항 ${r.wrong.length}개와 정답</span></summary><div class="tb"><table><thead><tr><th>번호</th><th>내 답</th><th>정답</th><th>배점</th><th>단원</th></tr></thead><tbody>${r.wrong.map(n=>`<tr><th scope="row">${n}</th><td>${H.esc(d.ans[n-1]??'빈칸')}</td><td>${P.a[n-1]}</td><td>${P.p[n-1]}</td><td>${unit(P.u[n-1])}</td></tr>`).join('')}</tbody></table></div></details>`:''}
 <div class="bar"><button class="go" data-a="hub">교실로</button><button data-a="diag">다른 과목 재기</button></div></section></main>`,{hub:()=>g.hub(),diag:()=>diag(g,G,H),study:u=>g.lesson(u,false)});
};

/** 실전 모의고사: 고르는 화면 */
export function mock(g,G,H){
 if(G.run.k&&!alive(G.run)){G.run={};g.save()}const R=G.run,T=G.tests.filter(t=>t.k);
 g.view(`<main class="in"><section class="study"><div class="head"><h1>실전 모의고사</h1><button data-a="back">나가기</button></div>
 <p>진짜 수능과 같은 문항 수, 같은 시간으로 풀어. 끝날 때까지 정답은 안 보여 줘.</p>
 ${R.k?`<p class="pit"><b>풀던 시험이 있어.</b> ${N[R.k]}, ${R.end>Date.now()?`${mmss((R.end-Date.now())/1e3)} 남았어. 나와 있어도 시간은 가.`:'시간이 끝났어. 채점만 하면 돼.'}</p><div class="bar"><button class="go" data-a="cont">${R.end>Date.now()?'이어서 풀기':'채점하기'}</button><button class="txt" data-a="drop">버리기</button></div>`:
 `<ul class="units wide3">${Object.entries(FORM).map(([k,f])=>`<li><span><b>${N[k]}</b></span><span class="small">${f.n}문항, ${f.min}분</span><button class="go" data-a="go|${k}">시작</button></li>`).join('')}</ul>`}
 <p class="note">문제는 AI가 만들었어. 점수는 연습용이고 등급이 아니야. 등급은 <button class="txt" data-a="diag">내 등급 재기</button>에서 봐.</p>
 ${T.length?`<h2>지난 점수</h2><ul class="units wide3">${[...T].reverse().slice(0,10).map(t=>`<li><span><b>${N[t.k]}</b> <span class="small sub">${H.esc(t.d)}</span></span><span>${H.esc(t.sc)} / ${FORM[t.k].full}점</span><span class="small sub">${Math.round(t.t/60)}분</span></li>`).join('')}</ul>`:''}</section></main>`,
 {back:()=>g.hub(),diag:()=>diag(g,G,H),go:k=>{G.run=start(G,k);g.save();paper(g,G,H)},cont:()=>R.end>Date.now()?paper(g,G,H):done(g,G,H),drop:b=>{if(b.dataset.sure){G.run={};g.save();mock(g,G,H)}else{b.dataset.sure=1;b.textContent='정말 버리기(답이 지워져)'}}});
}
const paper=(g,G,H)=>{const R=G.run,L=R.ids.map(X.item);let q0='',top=0;
 const show=()=>{const i=R.at,it=L[i],long=(it.s||'').length>600,same=long&&it.s===q0,since=Date.now();top=g.shadowRoot.querySelector('.rd')?.scrollTop||0;q0=it.s||'';let gone=false;
  // 문항마다 쓴 시간을 모은다
  const leave=()=>{if(gone)return;gone=true;R.sec[i]+=Math.min(600,(Date.now()-since)/1e3);R.sec[i]=Math.round(R.sec[i])},to=n=>{leave();R.at=n;g.save();show()},hd=R.heard??={},done1=()=>R.ans.filter(a=>a!=null&&a!=='').length;
  const e=g.view(`<main class="in"><section class="study ${long?'wide':''}"><div class="omrbar"><h1 class="mini">${N[R.k]} 모의고사</h1><b id="ck" role="timer"></b><button data-a="pal" aria-expanded="false">${i+1} / ${L.length}</button></div>
  <div id="pal" hidden><div class="pal">${L.map((_,j)=>`<button data-a="to|${j}" class="${R.ans[j]!=null&&R.ans[j]!==''?'on':''}" ${j===i?'aria-current="true"':''} aria-label="${j+1}번${R.ans[j]!=null&&R.ans[j]!==''?', 답 적음':''}">${j+1}</button>`).join('')}</div><div class="bar"><button data-a="out">잠깐 나가기</button><button class="go" data-a="end">시험 끝내기</button></div></div>
  ${it.img?`<img class="pic" src="${H.IMG(it.img+'.jpg')}" alt="${H.esc(it.alt)}" width="672" height="384">`:''}
  ${it.say?`<div class="bar"><button data-a="play" ${hd[H.key(it)]>=(i>14?2:1)?'disabled':''}>${hd[H.key(it)]?'한 번 더 듣기':'듣기'}</button><span class="small sub" id="sm" role="status">${i>14?'두 번':'한 번'}만 들려줘.</span></div><div class="passage en" id="scr" lang="en" hidden>${it.say.map(([w,t])=>`<p><b>${w}</b> ${H.esc(t)}</p>`).join('')}</div>`:''}
  ${long?`<div class="split"><div class="rd" tabindex="0" role="region" aria-label="지문">${H.read(it)}</div><div class="qa">`:H.read(it)}
  <div class="q"><b>${i+1}.</b> ${H.rich(it.q.replace(/\s*\[3점\]/,''))} <span class="small sub">[${R.p[i]}점]</span></div>${H.table(it.tbl,it.cap)}${H.fig(it)}
  ${it.c?`<div class="ch">${it.c.map((c,j)=>`<button data-a="pick|${j}" aria-pressed="${R.ans[i]===j}"><i>${j+1}</i><span ${/^[A-Za-z(]/.test(c)?'class="en"':''}>${H.rich(c)}</span></button>`).join('')}</div>`:`<div class="num"><label><span class="small">답(정수)</span><input type="text" inputmode="numeric" id="ans" autocomplete="off" value="${H.esc(R.ans[i]??'')}"></label></div>`}
  <div id="ask"></div><div class="bar"><button data-a="to|${i-1}" ${i?'':'disabled'}>이전</button>${i+1<L.length?`<button class="go" data-a="to|${i+1}">다음</button>`:'<button class="go" data-a="end">시험 끝내기</button>'}</div>${long?'</div><button class="jump" data-a="jump">지문 보기</button></div>':''}</section></main>`,
  {to:n=>to(+n),pal:b=>{const p=e.querySelector('#pal');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)},out:()=>{leave();g.save();mock(g,G,H)},
   pick:j=>{R.ans[i]=R.ans[i]===+j?null:+j;e.querySelectorAll('.ch button').forEach((b,x)=>b.setAttribute('aria-pressed',x===R.ans[i]));g.save()},
   jump:b=>{const q=e.querySelector('.q'),on=q.getBoundingClientRect().top<innerHeight*.75;(on?e.querySelector('.rd'):q).scrollIntoView({block:'start'});b.textContent=on?'문제 보기':'지문 보기'},
   play:async b=>{const m=e.querySelector('#sm'),id=H.key(it);b.disabled=true;m.textContent='재생 중';try{await g.spk.speak(it.say,.92);hd[id]=(hd[id]||0)+1;g.save();if(m.isConnected){m.textContent='';b.disabled=hd[id]>=(i>14?2:1);b.textContent='한 번 더 듣기'}}catch{if(m.isConnected){m.textContent='이 기기에서 영어 음성을 낼 수 없어서 대본을 열었어.';e.querySelector('#scr').hidden=false}}},
   end:()=>{const n=L.length-done1(),a=e.querySelector('#ask');a.innerHTML=`<p class="pit"><b>${n?`안 푼 문제가 ${n}개 있어.`:'다 풀었어.'}</b> 끝내면 바로 채점하고 다시 고칠 수 없어.</p><div class="bar" style="margin-bottom:14px"><button class="go" data-a="fin">끝내고 채점</button><button data-a="no">더 풀기</button></div>`;a.scrollIntoView({block:'center'});a.querySelector('button').focus({preventScroll:true})},
   no:()=>{e.querySelector('#ask').innerHTML=''},fin:()=>{leave();done(g,G,H)}});
  const a=e.querySelector('#ans');if(a){a.oninput=()=>{R.ans[i]=a.value.trim()||null;g.save()};a.onkeydown=k=>{if(k.key==='Enter'&&i+1<L.length)to(i+1)}}
  if(same){e.querySelector('.rd').scrollTop=top;if(g.clientWidth<940)e.querySelector('.q').scrollIntoView({block:'start'})}
  clock(g,e.querySelector('#ck'),R.end,()=>{leave();done(g,G,H,true)});
 };show()};
const done=(g,G,H,late)=>{const R=G.run,f=finish(R),k=R.k;G.run={};X.record(G,f.res.map(({id,ok})=>({id,ok})));
 G.tests.push({n:'실전 모의고사',k,s:f.ok,of:R.ids.length,sc:f.sc,t:f.used,d:iso(today())});if(G.tests.length>200)G.tests.shift();if(!G.end)X.act(G,'past',f.sc/f.full);g.save();
 const bad=f.res.map((x,i)=>({...x,i})).filter(x=>!x.ok);
 g.view(`<main class="in"><section class="study"><p class="sub">${N[k]} 실전 모의고사${late?', 시간 끝':''}</p><h1>${f.sc} / ${f.full}점</h1>
 <p>${R.ids.length}문제 중 ${f.ok}개 맞음${f.blank?`, 안 푼 문제 ${f.blank}개`:''}. 걸린 시간 ${Math.round(f.used/60)}분.</p>
 ${f.blank>=3?'<p class="note">안 푼 문제가 많아. 막히면 2분 안에 넘기고, 아는 문제부터 다 푼 다음 돌아와.</p>':''}
 <p class="small sub">이 점수는 등급이 아니야.${FORM[k].cut?` 참고로 ${PAPER.n} ${N[k]} 2등급은 ${k==='e'?'80점':`${FORM[k].cut}점쯤`}이었어. 문제 난이도는 서로 달라.`:' 문항마다 2점으로 셌고, 진짜 시험은 배점이 문항마다 달라.'}${R.old?` 전에 푼 문제가 ${R.old}개 섞여 있어.`:''}</p>
 <h2>단원별</h2>${weak(f.by)}
 ${f.slow.length?`<p><b>오래 걸린 문제</b> ${f.slow.map(([i,s])=>`${i+1}번 ${mmss(s)}`).join(', ')}</p>`:''}
 ${bad.length?`<h2>틀린 문제 ${bad.length}개</h2><p class="sub">오답노트에도 넣었어. 내일부터 다시 나와.</p>${bad.map(({id,i})=>{const it=X.item(id),v=R.ans[i];return `<details><summary><span>${i+1}번 ${X.UNITS[it.unit].t}</span></summary>${it.say?`<div class="passage en" lang="en">${it.say.map(([w,t])=>`<p><b>${w}</b> ${H.esc(t)}</p>`).join('')}</div>`:''}${H.read(it)}<div class="q">${H.rich(it.q)}</div>${H.table(it.tbl,it.cap)}${H.fig(it)}<p>내 답: ${v==null||v===''?'빈칸':it.c?H.rich(it.c[v]):H.esc(v)}</p><p>정답: <b>${it.c?H.rich(it.c[it.a]):it.n}</b></p><p>${H.rich(it.why)}</p></details>`}).join('')}`:''}
 <div class="bar"><button class="go" data-a="hub">교실로</button><button data-a="more">다른 모의고사</button></div></section></main>`,{hub:()=>g.hub(),more:()=>mock(g,G,H),study:u=>g.lesson(u,false)});
};
