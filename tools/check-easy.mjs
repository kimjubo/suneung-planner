// 쉬운 설명 검사: node tools/check-easy.mjs game/data/easy/soc-2.js [단원 ...]
import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';import katex from '../game/vendor/katex.js';import {UNITS} from '../game/engine.js';
const [f,...only]=process.argv.slice(2),D=(await import(pathToFileURL(resolve(f)))).default;let err=0,warn=0,n=0;
const E=(i,m)=>{err++;console.log('오류',i,m)},W=(i,m)=>{warn++;console.log('경고',i,m)};
const len=s=>String(s).replace(/\$[^$]+\$/g,'수식수식').length;
const tex=(i,s)=>{s=String(s??'');if((s.match(/\$/g)||[]).length%2)E(i,'$ 짝 '+s);for(const m of s.matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g))try{katex.renderToString(m[1]||m[2],{output:'mathml',throwOnError:true})}catch(x){E(i,'수식 '+x.message)}if(/undefined|NaN|\[object|<\/?[a-z]/i.test(s))E(i,'이상한 글자 '+s.slice(0,60));if(/\*\*/.test(s))E(i,'별표 강조는 안 보임')};
const A=(s,k)=>+(s.match(new RegExp(' '+k+'="(-?[\\d.]+)"'))?.[1]??NaN);
const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
export const width=(s,z)=>[...s].reduce((a,c)=>a+(/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef①-⑳]/.test(c)?.92:/\s/.test(c)?.26:/[A-Z0-9+=×÷−→←<>%]/.test(c)?.64:/[.,:;'!|il]/.test(c)?.3:.56),0)*z;
function pic(i,s){if(!/^<svg viewBox="0 0 360 (\d+)">/.test(s||''))return E(i,'그림은 svg(h,...)로 만들어');if(/undefined|NaN/.test(s))E(i,'그림 좌표가 비었어');const H=+s.match(/0 0 360 (\d+)/)[1];if(H<110||H>320)W(i,'그림 높이 '+H);
 const T=[...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map(m=>{const a=' '+m[1],c=a.match(/class="([^"]*)"/)?.[1]||'',z=/\bs\b/.test(c)?14:/\bb\b/.test(c)?22:16,w=width(un(m[2]),z),x=A(a,'x'),y=A(a,'y'),k=a.match(/text-anchor="(\w+)"/)?.[1];const l=k==='start'?x:k==='end'?x-w:x-w/2;return{s:un(m[2]),l,r:l+w,t:y-z*.45,b:y+z*.45,z}}).filter(o=>o.s.trim());
 if(T.length>26)W(i,'그림 글자가 많아 '+T.length);
 for(const a of T)if(a.l<2||a.r>358||a.t<1||a.b>H-1)E(i,`그림 밖으로 나감 "${a.s}" ${Math.round(a.l)}~${Math.round(a.r)}`);
 T.forEach((a,p)=>T.slice(p+1).forEach(b=>{if(Math.min(a.r,b.r)-Math.max(a.l,b.l)>1&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>1)E(i,`글자끼리 겹침 "${a.s}" / "${b.s}"`)}));
 const S=[];for(const m of s.matchAll(/<line ([^>]*)\/>/g)){const a=' '+m[1];S.push([A(a,"x1"),A(a,"y1"),A(a,"x2"),A(a,"y2")])}
 for(const m of s.matchAll(/<rect ([^>]*)\/>/g)){const a=' '+m[1];if(/none/.test(a))continue;const x=A(a,'x'),y=A(a,'y'),w=A(a,'width'),h=A(a,'height');if(x<0||x+w>360||y<0||y+h>H)E(i,`네모가 그림 밖 ${x},${y},${w},${h}`);S.push([x,y,x+w,y],[x,y+h,x+w,y+h],[x,y,x,y+h],[x+w,y,x+w,y+h])}
 for(const m of s.matchAll(/<(?:circle) ([^>]*)\/>/g)){const a=' '+m[1],x=A(a,'cx'),y=A(a,'cy'),R=A(a,'r');for(let k=0;k<24;k++)S.push([x+R*Math.cos(k*Math.PI/12),y+R*Math.sin(k*Math.PI/12),x+R*Math.cos((k+1)*Math.PI/12),y+R*Math.sin((k+1)*Math.PI/12)])}
 for(const m of s.matchAll(/<path d="([^"]*)" class="([^"]*)"/g)){let x=0,y=0,x0=0,y0=0;for(const k of m[1].matchAll(/([MLHVQTCSAZ])([^MLHVQTCSAZ]*)/gi)){const v=(k[2].match(/-?[\d.]+/g)||[]).map(Number),C=k[1],px=x,py=y;if(C==='H')x=v[0];else if(C==='V')y=v[0];else if(C==='Z'){x=x0;y=y0}else{for(let q=0;C==='L'&&q+3<v.length;q+=2){S.push([x,y,v[q],v[q+1]]);x=v[q];y=v[q+1]}const a=x,b=y;[x,y]=v.slice(-2);if(C==='M'){x0=x;y0=y}if(C==='L'){S.push([a,b,x,y])}continue}S.push([px,py,x,y])}}
 for(const a of T){const hit=S.find(([x1,y1,x2,y2])=>{for(let k=0;k<=40;k++){const x=x1+(x2-x1)*k/40,y=y1+(y2-y1)*k/40;if(x>a.l+2&&x<a.r-2&&y>a.t+1&&y<a.b-1)return true}return false});if(hit)E(i,`선이 글자를 지나감 "${a.s}" 선 ${hit.map(Math.round)}`)}}
for(const id of only.length?only:Object.keys(D)){const d=D[id],u=UNITS[id];if(!u){E(id,'없는 단원');continue}if(!d){E(id,'빠짐');continue}
 for(const [k,m] of [['hi',110],['pit',120]]){if(!d[k])E(id,k+' 없음');else{tex(id,d[k]);if(len(d[k])>m)W(id,`${k} 길이 ${len(d[k])}`)}}
 if(d.cards?.length!==u.notes.length)E(id,`개념 ${u.notes.length}개인데 ${d.cards?.length}개`);
 d.cards?.forEach((c,j)=>{n++;const i=`${id}[${j}]`;for(const k of ['s','svg','alt','r'])if(!c[k])E(i,k+' 없음');[c.s,c.r,c.ex,...(c.p||[])].forEach(x=>x!=null&&tex(i,x));
  if(len(c.s)>60)W(i,'s가 길어 '+len(c.s));if(len(c.r)>60)W(i,'r이 길어 '+len(c.r));if(!(c.p?.length>=2&&c.p.length<=5))E(i,'p는 2~5줄');for(const x of c.p||[]){if(len(x)>130)W(i,'한 줄이 길어 '+len(x)+' '+x.slice(0,20));for(const q of x.split(/[.?!]\s/))if(len(q)>70)W(i,'한 문장이 길어 '+q.slice(0,30))}if(len(c.ex||'')>220)W(i,'예가 길어');if((c.alt||'').length<10)W(i,'그림 설명이 짧아');pic(i,c.svg)});
 const S=d.cards?.map(c=>c.svg)||[];if(new Set(S).size!==S.length)E(id,'같은 그림을 두 번 씀')}
console.log(`개념 ${n}개, 오류 ${err}, 경고 ${warn}`);process.exitCode=err?1:0;
