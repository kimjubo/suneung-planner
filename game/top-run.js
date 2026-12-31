// 시험지 뒤쪽 4점형 검산. 답을 문제의 조건만으로 다시 구해 맞춰 본다.
import test from 'node:test';import assert from 'node:assert/strict';
import {rng} from './data/rng.js';import katex from './vendor/katex.js';import D from './data/more/math-top.js';import V from './data/more/math-top.check.js';
export const run=L=>L.split(' ').forEach(u=>D[u].forEach((g,i)=>test(`${u} 4점 ${i+1}`,()=>{const S=new Map;assert.equal(V[u].length,D[u].length);
 for(let s=1;s<=150&&S.size<18;s++){const x=g(rng(s*7919));if(S.has(x.q))continue;S.set(x.q,x.n);
  assert.ok(Number.isInteger(x.n)&&x.n>0&&x.n<1000,`${x.n}\n${x.q}`);let v;try{v=V[u][i](x.p)}catch(e){v=e.message}assert.ok(Math.abs(v-x.n)<1e-3,`답 ${x.n}, 검산 ${v}\n${x.q}`);
  for(const t of [x.q,x.why,x.hint,...(x.tbl||[]).flat()]){assert.ok(t&&!/undefined|NaN|\[object|\+-|--|\.0000|\d\.\d{5}/.test(t),t);assert.equal((t.match(/\$/g)||[]).length%2,0,t);for(const m of t.match(/\$\$[^$]+\$\$|\$[^$]+\$/g)||[])katex.renderToString(m.replace(/^\$+|\$+$/g,''),{output:'mathml',throwOnError:true})}}
 assert.ok(S.size>=8,'종류 '+S.size);assert.ok(new Set(S.values()).size>=4,'답 종류')})));
