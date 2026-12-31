// 과목별 단원과 추가 문항을 합친다. 문항 번호는 저장된 복습 기록과 이어지므로 순서를 바꾸지 않는다.
import K0 from './korean.js';import M0 from './math.js';import H0 from './math-hard.js';import E0 from './english.js';import S0 from './social.js';import C0 from './science.js';import W0 from './words.js';
import ka from './more/kor-a.js';import kb from './more/kor-b.js';import kc from './more/kor-c.js';import kd from './more/kor-d.js';import ke from './more/kor-e.js';
import ea from './more/eng-a.js';import eb from './more/eng-b.js';import ec from './more/eng-c.js';
import sci from './more/sci.js';import soc from './more/soc.js';import base from './more/math-base.js';import ma from './more/math-a.js';import mb from './more/math-b.js';import W1 from './more/words.js';import TOP from './more/math-top.js';
const X={...ka,...kb,...kc,...kd,...ke,...ea,...eb,...ec,...sci,...soc,...ma,...mb};
/** 앞 문항을 늘려 쓴 단원은 통째로 바꾸고, 나머지는 뒤에 붙인다 */
const NEW=new Set(['e1','e2','e3','e4','e6']);
const join=(L,p)=>[...L.map(u=>{const m=X[u.id]||{};return {...u,notes:m.notes||[],sets:m.sets||u.sets,qs:NEW.has(u.id)?m.qs:[...(u.qs||[]),...(m.qs||[])],gens:[...(u.gens||[]),...(m.gens||[])]}}),
 ...Object.keys(X).filter(i=>i[0]===p&&!L.some(u=>u.id===i)).map(i=>({id:i,...X[i]}))];
export const K=join(K0,'k'),E=join(E0,'e'),S=join(S0,'s'),C=join(C0,'c');
export const M=[...base.map(u=>({...u,base:true})),...join(M0,'m')];
/** 단원에 붙는 실험판 */
const LAB={b6:'line,quad',b8:'pyth',b10:'circ',m2:'explog',m10:'area',m13:'normal',k4:'wave',c4:'plate',c6:'osmosis',s7:'market',s9:'pop'};
for(const L of [K,M,E,S,C])for(const u of L)if(LAB[u.id])u.lab=[u.lab,LAB[u.id]].filter(Boolean).join();
export const H={};for(const id in H0)H[id]=[...H0[id],...(X[id]?.hard||[])];
/** 시험지 뒤쪽 4점형 */
export {TOP};
export const W=[...W0,...W1];
