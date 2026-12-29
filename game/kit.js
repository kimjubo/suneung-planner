// 손으로 만지는 문제. mount(el, done)은 SVG 실험판을 그리고, 과제를 해내면 done()을 부른다.
const N='http://www.w3.org/2000/svg';
export const f1=(n,d=1)=>(Math.round(n*10**d)/10**d).toFixed(d).replace(/\.0+$/,'').replace('-','−');
/** 과제 한 줄, 그림, 조절 막대, 읽은 값으로 된 틀 */
export function frame(el,{task,view='0 0 600 300',label,ctrls,btn,draw,check}){
 el.innerHTML=`<div class="lab"><p class="task-l"><b>과제</b> ${task}</p><svg viewBox="${view}" role="img" aria-label="${label}"></svg><div class="ctrls"></div><p class="read" aria-live="polite"></p><p class="labok" role="status"></p></div>`;
 const svg=el.querySelector('svg'),box=el.querySelector('.ctrls'),read=el.querySelector('.read'),ok=el.querySelector('.labok'),v={};let fin=false;
 for(const c of ctrls||[]){v[c.k]=c.v;const l=document.createElement('label');l.innerHTML=`<span>${c.t} <output></output></span><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}">`;const i=l.querySelector('input'),o=l.querySelector('output');const up=()=>{v[c.k]=+i.value;o.textContent=(c.f||f1)(v[c.k])+(c.u||'')};i.oninput=()=>{up();paint()};up();box.append(l)}
 let run;if(btn){const b=document.createElement('button');b.type='button';b.textContent=btn.t;b.onclick=()=>btn.go({v,paint,b,pass});box.append(b)}
 function pass(m){if(fin)return;fin=true;ok.textContent=m;run?.()}
 function paint(x={}){const r=draw(v,x);svg.innerHTML=r.svg;read.innerHTML=r.read||'';const m=check?.(v,x);if(m)pass(m)}
 paint();return {onDone:g=>{run=g}};
}
export const ln=(x1,y1,x2,y2,c='ln')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
export const tx=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
export const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/** t를 0에서 end까지 움직이며 그린다. 동작 줄이기면 마지막 장면만 보여 준다. */
export function play(end,ms,step,after){if(still()){step(end);after?.();return}const s=performance.now();const go=n=>{const p=Math.min(1,(n-s)/ms);step(p*end);p<1?requestAnimationFrame(go):after?.()};requestAnimationFrame(go)}

