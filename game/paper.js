// 기출 채점과 실전 모의고사. DOM을 쓰지 않는다.
import {UNITS,SUBJ,ids,item,grade} from './engine.js';
import {rng} from './data/rng.js';
import {PAPER} from './data/past.js';

/** 원점수로 등급을 어림한다. 컷보다 낮으면 컷 개수 + 1 */
export const level=(sc,cut)=>{const i=cut.findIndex(c=>sc>=c);return i<0?cut.length+1:i+1};
/** 답안을 채점한다. ans는 문항 순서대로 적은 값(빈칸은 null) */
export function mark(k,ans){
 const P=PAPER[k],wrong=[],by={};let sc=0;
 P.a.forEach((a,i)=>{const ok=ans[i]!=null&&ans[i]!==''&&Number(ans[i])===a,u=P.u[i],b=by[u]??={n:0,x:0,p:0};b.n++;if(ok)sc+=P.p[i];else{wrong.push(i+1);b.x++;b.p+=P.p[i]}});
 const g=level(sc,P.cut);return {sc,g,wrong,by,gap:Math.max(0,P.cut[1]-sc),low:P.cut.length<8&&g>P.cut.length};
}
/** 틀린 단원을 앞세워 다시 배우게 한다 */
export function focus(G,by){for(const u in by)if(u&&by[u].x)G.focus[u]=Math.max(G.focus[u]||0,Math.min(3,by[u].x))}

/* ── 실전 모의고사 ── */
export const FORM={k:{n:45,min:80,full:100,cut:89},m:{n:30,min:100,full:100,cut:82},e:{n:45,min:70,full:100,cut:80},s:{n:25,min:40,full:50},c:{n:25,min:40,full:50}};
const E3=[12,14,15,21,30,33,34,37,39,42];
/** 문항 id와 배점을 시험지 순서대로 만든다. 안 푼 문제를 먼저 고른다. */
export function build(G,k,seed=Date.now()){
 const r=rng(seed),out=[],used=new Set,at=(u,t,i)=>G.seen[`${u}:${t}:${i}`]||'';
 const put=(u,t,i,p=2)=>{used.add(`${u}:${t}:${i}`);out.push({id:`${u}:${t}:${i}:${r.int(1,2**31-1)}`,p})};
 const old=(u,t,L)=>r.shuffle(L.filter(i=>!used.has(`${u}:${t}:${i}`))).sort((a,b)=>at(u,t,a)<at(u,t,b)?-1:at(u,t,a)>at(u,t,b)?1:0);
 const all=(u,t)=>(t==='q'?UNITS[u].fixed:t==='t'?UNITS[u].top:t==='h'?UNITS[u].hard:UNITS[u].gens).map((_,i)=>i);
 // 지문 하나를 골라 앞에서부터 n문항. 가장 오래전에 푼 지문이 먼저다
 const set=(u,n)=>{const F=UNITS[u].fixed,g=r.shuffle(UNITS[u].sets.map((_,g)=>g)).sort((a,b)=>{const m=g=>at(u,'q',F.findIndex(q=>q.g===g));return m(a)<m(b)?-1:m(a)>m(b)?1:0})[0],L=all(u,'q').filter(i=>F[i].g===g),
   three=L.filter(i=>/<보기>/.test(F[i].q)).slice(0,1),rest=L.filter(i=>!three.includes(i)),pick=[...rest.slice(0,n-three.length),...three].sort((a,b)=>a-b);pick.forEach(i=>put(u,'q',i,three.includes(i)?3:2))};
 if(k==='k'){
  set('k6',5);r.shuffle(['k1','k2','k3','k4','k5']).slice(0,3).forEach(u=>set(u,4));
  const L=['k7','k9','k10',r.pick(['k8','k11'])];r.shuffle(L).forEach((u,i)=>set(u,i?4:5));
  set('k13',5);old('k12','q',all('k12','q')).slice(0,FORM.k.n-out.length).forEach(i=>put('k12','q',i));
  // 3점은 꼭 10문항
  let n=out.filter(x=>x.p===3).length;for(const x of [...out].reverse()){if(n<10&&x.p===2){x.p=3;n++}else if(n>10&&x.p===3){x.p=2;n--}}
 }else if(k==='m'){
  const M=ids('m').filter(u=>u[0]==='m'),deal=(t,c)=>{const L=[];[[M.slice(0,5),c[0]],[M.slice(5,10),c[1]],[M.slice(10),c[2]]].forEach(([U,n])=>{const S=r.shuffle(U);for(let i=0;i<n;i++)L.push(S[i%S.length])});return L.sort((a,b)=>M.indexOf(a)-M.indexOf(b)).map(u=>[u,t])};
  deal('g',[6,6,5]).forEach(([u,t],i)=>put(u,t,old(u,t,all(u,t))[0],3));for(const [t,c] of [['h',[2,2,1]],['t',[3,3,2]]])deal(t,c).forEach(([u,t])=>put(u,t,old(u,t,all(u,t))[0],4));
  [0,6,12].forEach(i=>out[i].p=2);out.sort((a,b)=>a.p-b.p);
 }else if(k==='e'){
  const q=(u,re,no)=>{const F=UNITS[u].fixed;return old(u,'q',all(u,'q').filter(i=>re.test(F[i].q)&&!no?.test(F[i].q)))[0]??all(u,'q').find(i=>re.test(F[i].q))},one=(u,re,no)=>put(u,'q',q(u,re,no));
  const S=UNITS.e6.fixed,len=i=>S[i].say.reduce((a,x)=>a+x[1].length,0),say=f=>put('e6','q',old('e6','q',all('e6','q').filter(i=>/마지막 말/.test(S[i].q)&&f(len(i))))[0]);
  [/목적/,/의견/,/요지/,/그림/,/할 일/,/금액/,/이유|수 없는/].forEach(x=>one('e6',x));one('e6',/대화.*언급되지/);one('e6',/다음을.*일치하지/);one('e6',/표를 보면서/);
  say(n=>n<500);say(n=>n<500);say(n=>n>=500);say(n=>n>=500);one('e6',/상황 설명/);
  const a=q('e6',/말의 주제/),b=all('e6','q').find(i=>i!==a&&JSON.stringify(S[i].say)===JSON.stringify(S[a].say));put('e6','q',a);put('e6','q',b);
  one('e8',/목적/);one('e8',/심경/);one('e4',/주장/);one('e4',/밑줄 친/);one('e4',/요지/);one('e4',/주제/);one('e4',/제목/);one('e8',/표의/);one('e8',/에 관한 다음 글/);one('e8',/Workshop|모집|안내문/);one('e8',/Workshop|모집|안내문/);
  one('e5',/어법상 틀린/);one('e5',/문맥상 낱말/);old('e1','q',all('e1','q')).slice(0,4).forEach(i=>put('e1','q',i));one('e8',/전체 흐름/);old('e2','q',all('e2','q')).slice(0,2).forEach(i=>put('e2','q',i));old('e3','q',all('e3','q')).slice(0,2).forEach(i=>put('e3','q',i));one('e8',/요약/);
  const F=UNITS.e7.fixed,g=(re,n)=>{const G2=UNITS.e7.sets.map((_,g)=>g).filter(g=>F.some(q=>q.g===g&&re.test(q.q))),h=r.shuffle(G2).sort((a,b)=>at('e7','q',a*5)<at('e7','q',b*5)?-1:at('e7','q',a*5)>at('e7','q',b*5)?1:0)[0];all('e7','q').filter(i=>F[i].g===h).slice(0,n).forEach(i=>put('e7','q',i))};
  g(/문맥상 낱말/,2);g(/이어질 내용/,3);out.forEach((x,i)=>x.p=E3.includes(i+1)?3:2);
 }else{
  // 자료가 붙은 문항을 앞세운다. 한국사는 따로 보는 시험이라 뺀다
  const U=ids(k).filter(u=>u!=='s10'),rich=(u,i)=>{const q=UNITS[u].fixed[i];return q.tbl||q.svg||q.s||/<보기>/.test(q.q)?0:1},L=[];
  U.forEach(u=>L.push([u,old(u,'q',all(u,'q')).sort((a,b)=>(at(u,'q',a)?1:0)-(at(u,'q',b)?1:0)||rich(u,a)-rich(u,b))]));
  const S=r.shuffle(L);for(let i=0;out.length<25;i++){const [u,q]=S[i%S.length];put(u,'q',q[Math.floor(i/S.length)])}
  out.sort((a,b)=>U.indexOf(a.id.split(':')[0])-U.indexOf(b.id.split(':')[0]));
 }
 return out;
}
/** 시험 상태. 브라우저를 껐다 켜도 이어지도록 끝나는 시각을 적어 둔다 */
export const start=(G,k,now=Date.now())=>{const L=build(G,k,now);return {k,ids:L.map(x=>x.id),p:L.map(x=>x.p),ans:L.map(()=>null),sec:L.map(()=>0),at:0,t0:now,end:now+FORM[k].min*6e4,old:L.filter(x=>G.seen[x.id.split(':').slice(0,3).join(':')]).length}};
export const alive=R=>!!R?.ids?.length&&!!FORM[R.k]&&R.ids.every(i=>item(i));
export function finish(R,now=Date.now()){
 const res=R.ids.map((id,i)=>{const it=item(id),v=R.ans[i];return {id,ok:v!=null&&v!==''&&grade(it,v),blank:v==null||v===''}}),by={};let sc=0;
 res.forEach((x,i)=>{const u=x.id.split(':')[0],b=by[u]??={n:0,x:0};b.n++;if(x.ok)sc+=R.p[i];else b.x++});
 return {res,by,sc,full:FORM[R.k].full,ok:res.filter(x=>x.ok).length,blank:res.filter(x=>x.blank).length,used:Math.min(FORM[R.k].min*60,Math.round((Math.min(now,R.end)-R.t0)/1e3)),slow:R.sec.map((s,i)=>[i,s]).filter(x=>x[1]>=60).sort((a,b)=>b[1]-a[1]).slice(0,3)};
}
