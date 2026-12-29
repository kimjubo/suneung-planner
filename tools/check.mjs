// 문항 자료 형식 검사: node tools/check.mjs <파일> ...
import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';import katex from '../game/vendor/katex.js';import {rng} from '../game/data/rng.js';
const G={read:[1300,2300],lit:[900,2400],e1:[120,190],e2:[120,190],e3:[120,190],e4:[120,200],e7:[230,420],e8:[110,220],say:[90,230]};
let err=0,warn=0,n=0;const E=m=>{err++;console.log('오류',m)},W=m=>{warn++;console.log('경고',m)};
const words=s=>s.split(/\s+/).filter(w=>/[a-z]/i.test(w)).length;
function tex(id,s){if(s==null)return;s=String(s);if((s.match(/\$/g)||[]).length%2)E(id+' $ 짝이 안 맞음: '+s.slice(0,60));for(const m of s.matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g))try{katex.renderToString(m[1]||m[2],{output:'mathml',throwOnError:true,strict:false})}catch(e){E(id+' 수식 '+e.message)}
 if(/undefined|NaN|\[object/.test(s))E(id+' 값 빠짐: '+s.slice(0,80));if((s.match(/__/g)||[]).length%2)E(id+' 밑줄 짝')}
function q(id,x,st){n++;for(const k of ['q','why'])if(!x[k])E(id+' '+k+' 없음');[x.s,x.q,x.why,...(x.c||[])].forEach(t=>tex(id,t));
 if(x.c){if(x.c.length!==5)E(id+' 선택지 '+x.c.length+'개');if(new Set(x.c.map(String)).size!==x.c.length)E(id+' 선택지 중복');
  if(!/^[①-⑤ㄱ-ㅎ(]/.test(x.c[0])&&x.c[0].length>8){st.t++;if(x.c.slice(1).every(o=>o.length<x.c[0].length))st.l++}}
 else if(!Number.isFinite(x.n))E(id+' 답 없음');else if(!Number.isInteger(x.n))E(id+' 단답이 정수가 아님 '+x.n);
 if(/[①-⑤]번|\d번 선|첫 번째 선|마지막 선지/.test(x.why||'')&&!/^[①-⑤]/.test(x.c?.[0]||''))W(id+' 해설이 선지 번호를 가리킴');
 if((x.why||'').length<30)W(id+' 해설이 짧음');if(x.svg&&!x.alt)E(id+' 그림 설명 없음');if(x.svg&&(/<script|href|on\w+=|foreignObject/i.test(x.svg)||!/^<svg [^>]*viewBox/.test(x.svg)))E(id+' 그림 형식');
 if(x.tbl&&new Set(x.tbl.map(r=>r.length)).size>1)E(id+' 표 칸 수')}
for(const f of process.argv.slice(2)){const D=(await import(pathToFileURL(resolve(f)))).default;
 for(const u in D){const d=D[u],st={t:0,l:0};const n0=n;(d.notes||[]).forEach(([h,b],i)=>{tex(u+' 노트'+i,h);tex(u+' 노트'+i,b)});if(!d.notes?.length)W(u+' 개념 정리 없음');
  (d.sets||[]).forEach((s,i)=>{const en=u[0]==='e',L=en?words(s.txt):s.txt.length,g=en?G[u]:/^k[1-6]$/.test(u)?G.read:G.lit;tex(u+' 지문'+i,s.txt);if(g&&(L<g[0]||L>g[1]))W(`${u} 지문${i} 길이 ${L} (기준 ${g})`);if(s.qs.length<4||s.qs.length>6)W(`${u} 지문${i} 문항 ${s.qs.length}개`);s.qs.forEach((x,j)=>q(`${u}-지문${i}-${j}`,x,st))});
  (d.qs||[]).forEach((x,i)=>{q(`${u}-${i}`,x,st);const t=x.say?x.say.map(y=>y[1]).join(' '):x.s,g=x.say?G.say:u[0]==='e'&&x.s?G[u]:null;if(g&&(words(t)<g[0]||words(t)>g[1]))W(`${u}-${i} 길이 ${words(t)} (기준 ${g})`)});
  (d.gens||[]).forEach((g,i)=>{const S=new Set,A={};for(let s=1;s<=200;s++){let x;try{x=g(rng(s*7919))}catch(e){E(`${u}-틀${i} ${e.message}`);break}if(s<=60)q(`${u}-틀${i}`,x,st);if(x.p==null)E(`${u}-틀${i} p 없음`);S.add(x.q);const a=x.c?x.c[0]:x.n;A[a]=(A[a]||0)+1;if(!x.c&&x.n<1){W(`${u}-틀${i} 자연수가 아닌 답 ${x.n}`);break}}if(S.size<15)W(`${u}-틀${i} 서로 다른 문제 ${S.size}개뿐`);if(Math.max(...Object.values(A))>110)W(`${u}-틀${i} 같은 답이 너무 잦음`)});
  if(st.t>7&&st.l/st.t>.35)W(`${u} 정답이 가장 긴 선지인 비율 ${Math.round(100*st.l/st.t)}%`);
  console.log(u,'노트',d.notes?.length||0,'지문',(d.sets||[]).map(s=>u[0]==='e'?words(s.txt):s.txt.length).join('/')||'-','문항',(d.sets||[]).reduce((a,s)=>a+s.qs.length,0)+(d.qs||[]).length,'틀',(d.gens||[]).length)}}
console.log(`검사 ${n}개, 오류 ${err}, 경고 ${warn}`);process.exit(err?1:0);
