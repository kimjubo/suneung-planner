// 게임과 학습의 규칙. DOM을 쓰지 않는다.
import {K,M,H,TOP,E,S,C} from './data/index.js';
import {rng} from './data/rng.js';
import {D,add,diff,iso,W0,NW,nowW,PH,phase} from '../core.js';

export const SUBJ={k:{n:'국어',t:'mun',U:K},m:{n:'수학',t:'pyo',U:M},e:{n:'영어',t:'oh',U:E},s:{n:'사회',t:'ji',U:S},c:{n:'과학',t:'no',U:C}};
export const UNITS={};for(const k in SUBJ)SUBJ[k].U.forEach((u,i)=>UNITS[u.id]={...u,sub:k,i,fixed:[...(u.sets||[]).flatMap((s,g)=>s.qs.map(q=>({...q,s:s.txt,src:s.src,g}))),...(u.qs||[])],gens:u.gens||[],hard:H[u.id]||[],top:TOP[u.id]||[]});
export const ids=k=>SUBJ[k].U.map(u=>u.id);
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));

/** 문항 id는 '단원:종류:번호:seed'. 같은 id면 언제나 같은 문제가 나온다. */
const PAIR={를:'을를',을:'을를',가:'이가',이:'이가',는:'은는',은:'은는',와:'과와',과:'과와'};
/** 숫자를 읽는 소리에 맞춰 조사를 고친다: 6를 → 6을 */
export const josa=s=>s.replace(/(\\frac\d|\^)?(\d)(\$?)(으로|[를을가이는은와과로])(?=[\s.,]|$)/g,(m,f,d,e,j)=>{if(f)return m;const end='013678'.includes(d);return d+e+(/로$/.test(j)?(end&&!'178'.includes(d)?'으로':'로'):PAIR[j][end?0:1])});
// 번호, 기호, (A)-(C)-(B) 같은 선지는 시험지처럼 차례로 놓고 나머지는 섞는다
const ordered=c=>[/^[①-⑤]$/,/^[㉠-㉭ⓐ-ⓔ㉮-㉲]$/,/^\([a-e]\)$/,/^[ㄱ-ㅁ](, ?[ㄱ-ㅁ])*$/,/^\([A-D]\)( ?[-–] ?\([A-D]\))+$/].some(r=>c.every(x=>r.test(x)));
export function item(id){
 const [uid,kind,i,seed]=id.split(':'),u=UNITS[uid];if(!u)return null;
 const r=rng(+seed||1),x=kind==='q'?u.fixed[+i]:(kind==='t'?u.top:kind==='h'?u.hard:u.gens)[+i]?.(r);if(!x)return null;
 const it={id,unit:uid,sub:u.sub,hard:kind==='h'||kind==='t',top:kind==='t',...x};if(kind!=='q'){it.q=josa(it.q);it.why=josa(it.why);if(it.hint)it.hint=josa(it.hint)}
 if(x.c){const c=ordered(x.c)?[...x.c].sort((a,b)=>/^[ㄱ-ㅎ]/.test(a)&&a.length-b.length||(a<b?-1:1)):rng((+seed||1)*31+7).shuffle(x.c);it.c=c;it.a=c.indexOf(x.c[0])}
 return it;
}
export const grade=(it,v)=>it.c?+v===it.a:String(v).trim()!==''&&Number(String(v).trim().replace('−','-'))===it.n;

export const fresh=(p={})=>({v:1,name:p.name||'나',goal:p.goal||'',turn:0,hp:80,will:60,m:{},bond:{},heard:{},rev:{},seen:{},past:[],focus:{},tests:[],wd:{},log:[],ch:0,skip:{},diag:{},run:{},...p});
const STEP=[1,3,7,14];
export const due=(G,d=iso(new Date()))=>Object.keys(G.rev).filter(i=>G.rev[i].d<=d&&item(i));

/** 문제를 고른다. 지문 묶음이 있으면 한 묶음을 통째로, 아니면 복습할 때가 된 것 → 안 푼 것 → 오래전에 푼 것 순서. */
export function session(G,uid,n=5,d=iso(new Date()),seed=Date.now()){
 const u=UNITS[uid],r=rng(seed),s=()=>r.int(1,2**31-1),at=k=>G.seen[uid+':'+k]||'';
 if(u.sets?.length){const g=u.sets.map((_,g)=>{const q=u.fixed.flatMap((x,i)=>x.g===g?[i]:[]);return {q,t:q.map(i=>at('q:'+i)).sort()[0]}});
  return g.sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:0)[0].q.map(i=>`${uid}:q:${i}:${s()}`)}
 const old=(k,L)=>r.shuffle(L.map((_,i)=>i)).sort((a,b)=>at(k+':'+a)<at(k+':'+b)?-1:at(k+':'+a)>at(k+':'+b)?1:0);
 const out=due(G,d).filter(i=>i.startsWith(uid+':')).slice(0,Math.ceil(n*.4));
 const push=i=>{if(out.length<n&&!out.some(x=>x.split(':').slice(0,3).join()===i.split(':').slice(0,3).join()))out.push(i)};
 const lv=G.m[uid]?.v||0;
 if(u.top.length&&lv>=75)old('t',u.top).slice(0,Math.max(1,Math.round(n*.2))).forEach(i=>push(`${uid}:t:${i}:${s()}`));
 if(u.hard.length&&lv>=50)old('h',u.hard).slice(0,Math.max(2,Math.round(n*(lv>=75?.8:.5)))).forEach(i=>push(`${uid}:h:${i}:${s()}`));
 const g=old('g',u.gens).map(i=>`${uid}:g:${i}:${s()}`),f=old('q',u.fixed).map(i=>`${uid}:q:${i}:${s()}`);
 (u.sub==='m'?g:[...g.slice(0,Math.ceil(n/5)),...f]).forEach(push);
 if(u.gens.length&&out.length<n&&u.sub==='m')for(let i=0;out.length<n;i++)out.push(`${uid}:g:${i%u.gens.length}:${s()}`);
 // 기초 단원은 쉬운 틀부터 차례로 푼다
 return u.base?out.sort((a,b)=>a.split(':')[2]-b.split(':')[2]):out;
}
/** 수학 4점 훈련. 안 푼 틀부터, 단원이 겹치지 않게 고른다 */
export function tops(G,uid,n=3,seed=Date.now()){
 const r=rng(seed),at=k=>G.seen[k]||'',L=r.shuffle((uid?[uid]:ids('m')).flatMap(u=>UNITS[u].top.map((_,i)=>`${u}:t:${i}`))).sort((a,b)=>at(a)<at(b)?-1:at(a)>at(b)?1:0),out=[],us=new Set;
 for(const strict of [1,0])for(const k of L){const u=k.split(':')[0];if(out.length>=n||out.includes(k)||strict&&us.has(u))continue;us.add(u);out.push(k)}
 return out.map(k=>`${k}:${r.int(1,2**31-1)}`);
}
/** 채점 결과를 기록한다. res는 [{id, ok}] */
export function record(G,res,d=iso(new Date())){
 const by={};for(const x of res){const {ok}=x,id=x.id.split(':')[1]==='q'?x.id.split(':').slice(0,3).join(':')+':1':x.id;
  const uid=id.split(':')[0],key=id.split(':').slice(0,3).join(':');(by[uid]??=[]).push({ok,h:'ht'.includes(id.split(':')[1])});
  G.seen[key]=d;
  const p=G.rev[id];
  if(!ok||x.hint)G.rev[id]={b:0,d:iso(add(D(d),1))};
  else if(p){const b=p.b+1;if(b>=STEP.length)delete G.rev[id];else G.rev[id]={b,d:iso(add(D(d),STEP[b]))}}
 }
 for(const u in by){const w=by[u].reduce((a,x)=>a+(x.h?1.4:1),0),s=100*by[u].reduce((a,x)=>a+(x.ok?(x.h?1.4:1):0),0)/w,o=G.m[u],k=Math.min(.6,by[u].length*.12);
  // 처음에는 최대 70까지만. 다른 날 다시 맞혀야 더 오른다.
  G.m[u]={v:Math.round(clamp(o?o.v+(s-o.v)*k:s*.7)),n:(o?.n||0)+by[u].length,ok:(o?.ok||0)+by[u].filter(x=>x.ok).length,d};
  if(G.focus[u]&&s>=80&&--G.focus[u]<=0)delete G.focus[u]}
 const now=Object.keys(G.rev);if(now.length>300)now.sort((a,b)=>G.rev[a].d<G.rev[b].d?-1:1).slice(300).forEach(i=>delete G.rev[i]);
 return G;
}
export const live=(G,k)=>ids(k).filter(u=>!G.skip?.[u]);
export const power=(G,k)=>{const L=live(G,k);return Math.round(L.reduce((a,u)=>a+(G.m[u]?.v||0),0)/L.length)};
/** 47주 과정에서 단원이 처음 나오는 주 */
export const unitWeek=uid=>{const u=UNITS[uid],n=SUBJ[u.sub].U.length;return Math.floor(u.i*PH[0].len/n)};
/** 다음에 할 단원. 기출에서 틀린 단원 → 과정에서 밀린 단원 → 가장 약한 단원 */
export function next(G,k,w=nowW()){
 const L=live(G,k),f=L.filter(u=>G.focus[u]).sort((a,b)=>G.focus[b]-G.focus[a]);if(f.length)return f[0];
 const n=L.find(u=>!G.m[u]);if(n)return n;
 return [...L].sort((a,b)=>G.m[a].v-G.m[b].v||(G.m[a].d<G.m[b].d?-1:1))[0];
}
/** 주차별 과정 */
export function course(w){
 const p=phase(w),i=w-PH[p].from,sub=['m','k','e','c','s'],a=sub[i%5],b=sub[(i+2)%5],o={week:w,start:iso(add(W0,w*7)),phase:PH[p].n,goal:PH[p].goal,units:[],past:[]};
 if(p===0)o.units=Object.keys(UNITS).filter(u=>unitWeek(u)===w);
 if(p===1)o.past=[`${SUBJ[a].n} 기출 1회분을 과목 시간의 1.5배로 풀기`,`${SUBJ[b].n} 기출 절반, 틀린 단원 기록`,'영어 듣기 1회분'];
 if(p===2)o.past=[`${SUBJ[a].n} 기출 1회분을 실제 시간으로 풀기`,'기출에서 틀린 단원 수업을 다시 듣고 80% 넘기기',i<3?'6월 모의평가 오답 정리':'지난 기출 오답만 다시 풀기'];
 if(p===3)o.past=['수능 시간표대로 전 과목 1회분','시간이 넘친 문항 번호와 까닭 적기','오답노트 비우기'];
 if(p===4)o.past=['최근 기출 1회분을 같은 시각에 풀기','오답노트 비우기, 새 문제는 줄이기'];
 return o;
}
/** 모의시험 문항. 배운 단원에서 고르고, 없으면 과정 앞쪽에서 고른다. */
export function exam(G,per,seed=Date.now()){
 const r=rng(seed),out=[];for(const k in SUBJ){let L=ids(k).filter(u=>G.m[u]);if(!L.length)L=ids(k).slice(0,2);L=r.shuffle(L);
  for(let i=0;i<per;i++){const u=UNITS[L[i%L.length]],s=r.int(1,2**31-1);
   // 긴 지문은 한 편에서 이어서 낸다
   if(u.sets?.length){const g=r.int(0,u.sets.length-1),q=u.fixed.flatMap((x,j)=>x.g===g?[j]:[]).slice(0,per-i);q.forEach(j=>out.push(`${u.id}:q:${j}:${s}`));i+=q.length-1;continue}
   if(u.gens.length&&(k==='m'||!u.fixed.length))out.push(k==='m'&&i%2&&u.hard.length?`${u.id}:h:${r.int(0,u.hard.length-1)}:${s}`:`${u.id}:g:${r.int(0,u.gens.length-1)}:${s}`);
   else {const L2=u.fixed.map((_,j)=>j).filter(j=>!out.some(x=>x.startsWith(`${u.id}:q:${j}:`)));out.push(`${u.id}:q:${r.pick(L2.length?L2:[0])}:${s}`)}}}
 return out;
}
/* 게임 달력: 한 주에 두 번(평일, 주말) 움직인다 */
export const TURNS=(NW-1)*2;
const EX=[['2027-03-24','3월 모의시험'],['2027-05-11','5월 모의시험'],['2027-06-03','6월 모의시험'],['2027-07-08','7월 모의시험'],['2027-08-25','8월 모의시험'],['2027-10-19','10월 모의시험']].map(([d,n])=>({t:Math.floor(diff(D(d),W0)/7)*2+1,n}));
export const when=t=>{const w=Math.floor(t/2),d=add(W0,w*7);return {w,d,label:`${d.getFullYear()}년 ${d.getMonth()+1}월 ${Math.ceil(d.getDate()/7)}주 ${t%2?'주말':'평일'}`,left:NW-1-w}};
export const examAt=t=>EX.find(e=>e.t===t);
export const nextExam=t=>EX.find(e=>e.t>=t);
export const COST={study:[-14,-2],past:[-20,6],review:[-8,3],rest:[38,-4],walk:[14,16]};
export function act(G,kind,score=null){
 const [h,w]=COST[kind];G.hp=clamp(G.hp+h);G.will=clamp(G.will+w+(score===null?0:score>=.8?6:score>=.4?1:-3));G.turn++;return G;
}
export const canWork=G=>G.hp>=15&&G.will>=10;
export function bond(G,who,n){G.bond[who]=(G.bond[who]||0)+n}
export const LEVEL=[2,6,12];
export const talk=(G,who)=>{const h=G.heard[who]||0;return h<3&&(G.bond[who]||0)>=LEVEL[h]?h:-1};
export function ending(rate){return rate>=.85?'top':rate>=.6?'mid':'low'}
/** 낱말 열 개. 틀린 것과 복습할 때가 된 것 먼저 */
export function words(G,W,n=10,d=iso(new Date()),seed=Date.now()){
 const r=rng(seed),a=W.filter(([w])=>G.wd[w]&&G.wd[w].d<=d),b=W.filter(([w])=>!G.wd[w]);const L=[...r.shuffle(a),...r.shuffle(b)].slice(0,n);
 return L.map(([w,m])=>{const c=r.shuffle([m,...r.shuffle(W.filter(x=>x[0]!==w&&!x[1].split(', ').some(t=>m.split(', ').includes(t)))).slice(0,3).map(x=>x[1])]);return {w,c,a:c.indexOf(m)}});
}
export function markWord(G,w,ok,d=iso(new Date())){const b=ok?Math.min(3,(G.wd[w]?.b??-1)+1):0;G.wd[w]={b,d:iso(add(D(d),ok?[1,3,7,21][b]:0))}}
