// 정답을 가린 문제지를 만든다: node tools/blind.mjs <자료.js> <문제지.txt> <정답.json> [단원,단원]
import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';import fs from 'node:fs';import {rng} from '../game/data/rng.js';
const [f,out,key,only]=process.argv.slice(2);let D=(await import(pathToFileURL(resolve(f)))).default;if(Array.isArray(D))D=Object.fromEntries(D.map(u=>[u.id,u]));
const U=only?only.split(','):Object.keys(D),L=[],K={};let sd=20270;
const one=(id,x)=>{const r=rng(sd+=7919),o=[];let c=x.c;if(c){c=/^[①-⑤]$/.test(c[0])||c.every(v=>/^[①-⑤]/.test(v))?[...c].sort():r.shuffle([...c]);K[id]={a:c.indexOf(x.c[0])+1,t:x.c[0],why:x.why}}else K[id]={n:x.n,why:x.why};
 L.push(`\n### ${id}`);if(x.say)L.push('[듣기 대본]\n'+x.say.map(([w,t])=>w+': '+t).join('\n'));if(x.s)L.push(x.s);L.push('발문: '+x.q);if(x.tbl)L.push((x.cap?x.cap+'\n':'')+x.tbl.map(r=>r.join(' | ')).join('\n'));if(x.svg)L.push('[그림] '+x.alt+'\n'+x.svg);L.push(c?c.map((v,i)=>`(${i+1}) ${v}`).join('\n'):'단답: 자연수');};
for(const u of U){const d=D[u];let n=0;(d.sets||[]).forEach((s,g)=>{L.push(`\n======== ${u} 지문 ${g+1}\n${s.txt}\n(${s.src||''})`);s.qs.forEach(x=>one(`${u}-${n++}`,x))});(d.qs||[]).forEach(x=>one(`${u}-${n++}`,x));
 for(const k of ['gens','hard'])(d[k]||[]).forEach((g,i)=>one(`${u}-${k[0]}${i}`,g(rng(4243+i))))}
fs.writeFileSync(out,L.join('\n'));fs.writeFileSync(key,JSON.stringify(K,null,1));console.log(Object.keys(K).length+'문항');
