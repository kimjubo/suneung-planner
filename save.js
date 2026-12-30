// 저장 파일: 게임 기록과 플래너 기록을 파일 하나에 담고, 다시 읽을 때 검사한다. DOM을 쓰지 않는다.
import {fresh} from './game/engine.js';
const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),copy=x=>JSON.parse(JSON.stringify(x));
const type=x=>Array.isArray(x)?'array':x===null?'null':typeof x;
const bad=()=>{throw new Error('bad')};
/** 화면에 태그로 끼어들 수 있는 글자를 모양이 같은 글자로 바꾼다 */
const clean=x=>typeof x==='string'?x.replace(/</g,'＜').replace(/>/g,'＞').replace(/"/g,'”'):Array.isArray(x)?x.map(clean):obj(x)?Object.fromEntries(Object.entries(x).filter(([k])=>k!=='__proto__').map(([k,v])=>[clean(k),clean(v)])):x;

/** 파일에 담을 글. uid는 계정 번호라서 뺀다 */
export function pack(game,plan,at=Date.now()){
 const g=game?copy(game):null,p=plan?copy(plan):null;if(g)delete g.uid;if(p?.S)delete p.S.uid;
 return JSON.stringify({app:'suneung28',v:1,at,game:g?.v?g:null,plan:p?.S?.at?p:null});
}
/** 파일 내용을 읽는다. 이 게임의 저장 파일이 아니거나 모양이 다르면 오류를 낸다 */
export function unpack(text){
 let x;try{x=clean(JSON.parse(String(text).replace(/^\uFEFF/,'')))}catch{bad()}
 if(!obj(x)||x.app!=='suneung28'||x.v!==1)bad();
 const {game:g=null,plan:p=null}=x;if(!g&&!p)bad();
 if(g){
  if(!obj(g)||g.v!==1)bad();
  const f=fresh();for(const k in f)if(k in g&&type(g[k])!==type(f[k]))bad();
  if(!Number.isInteger(g.turn)||g.turn<0)bad();
  if(!Object.values(g.m||{}).every(m=>obj(m)&&Number.isFinite(m.v)))bad();
  if(!Object.values(g.rev||{}).every(r=>obj(r)&&typeof r.d==='string'))bad();
  if(!(g.past||[]).every(r=>obj(r)&&'kmesc'.includes(r.k)&&r.k)||!(g.tests||[]).every(obj))bad();
  delete g.uid;
 }
 if(p){
  if(!obj(p)||!obj(p.S)||!(p.S.P==null||obj(p.S.P)))bad();
  for(const [k,t] of [['done','object'],['mine','object'],['tests','array']])if(k in p.S&&type(p.S[k])!==t)bad();
  if(p.draft&&!(obj(p.draft)&&obj(p.draft.cur)&&obj(p.draft.tar)))bad();
  if(p.T&&!(obj(p.T)&&['g','w','u'].every(k=>!(k in p.T)||obj(p.T[k]))))bad();
  delete p.S.uid;
 }
 return {at:Number.isFinite(x.at)?x.at:0,game:g,plan:p};
}
