// <suneung-game> 웹 컴포넌트. 화면과 스타일은 shadow DOM 안에만 있다.
import katex from './vendor/katex.js';
import * as X from './engine.js';
import {CAST,OPEN,PHASE,END,PAST} from './data/story.js';import {EASY} from './data/easy/index.js';
import {W} from './data/index.js';
import {LABS} from './labs.js';import * as Q from './exam-ui.js';
import {iso,today,diff,EXAM,nowW,md,D,EV} from '../core.js';

const IMG=n=>new URL('./img/'+n,import.meta.url).href;
const FONT='https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/** $수식$은 MathML로, 나머지는 글자로 */
/** 긴 식은 등호 앞에서 나눠 좁은 화면에서도 줄이 바뀌게 한다 */
const cut=s=>s.replace(/(\$\$[^$]+\$\$)|\$([^$]{45,})\$/g,(m,d,t)=>{if(d||/\\left|\\begin/.test(t))return m;let n=0,o='';for(const c of t){if('{(['.includes(c))n++;if('})]'.includes(c))n--;o+=c==='='&&!n&&o?'$ $=':c}return `$${o}$`});
const rich=s=>cut(String(s)).replace(/\n?(\$\$[^$]+\$\$)\n?/g,'$1').split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map(p=>{if(p[0]!=='$'||p.length<3)return esc(p).replace(/(^|[^_])__([^_]+)__(?!_)/g,'$1<u>$2</u>').replace(/\n/g,'<br>');const d=p.startsWith('$$');try{return (d?'<span class="disp">':'')+katex.renderToString(p.replace(/^\$+|\$+$/g,''),{output:'mathml',displayMode:d,throwOnError:true})+(d?'</span>':'')}catch{return esc(p)}}).join('');

/** 쉬운 설명은 필요한 단원 묶음만 불러온다. 못 불러오면 원래 개념 정리를 보여 준다 */
const easy=async id=>{const f=EASY[id];try{return f&&(await f()).default[id]}catch{return null}};
/** 문항의 표와 그림 */
const table=(t,cap)=>t?`<div class="tb"><table>${cap?`<caption>${rich(cap)}</caption>`:''}<thead><tr>${t[0].map(c=>`<th scope="col">${rich(c)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${rich(c)}</td>`:`<th scope="row">${rich(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const fig=it=>it.svg?`<div class="fig ${+(it.svg.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/)?.[1]||0)>=520?'big':''}" tabindex="0" role="img" aria-label="${esc(it.alt)}">${it.svg}</div>`:'';
/** 긴 줄은 문단으로 보고 첫 줄을 들여쓴다. 짧은 줄(시, 대본)은 그대로 둔다 */
const para=s=>String(s).split('\n').map(l=>l.length>60&&!/^[^:.]{1,12}: /.test(l)?`<div class="pa">${rich(l)}</div>`:l?`<div>${rich(l)}</div>`:'<br>').join('');
const read=(it,en=it.sub==='e')=>it.s?`<div class="passage ${en?'en':''}" ${en?'lang="en"':''}>${para(it.s)}${it.src?`<p class="small sub">${esc(it.src)}</p>`:''}</div>`:'';
const KIT={esc,rich,table,fig,read,IMG,key:it=>it.say.map(x=>x[1]).join('').slice(0,60)};
/** 기본 저장: 브라우저 localStorage */
export const gameStore=(key='suneung28-game')=>({load(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}},save(s){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}});
/** 기본 음성: 브라우저에 들어 있는 영어 목소리 */
export const webSpeaker={
 ok:()=>'speechSynthesis' in window,
 speak(lines,rate=.92,on){return new Promise((res,rej)=>{const S=speechSynthesis;S.cancel();const go=()=>{const V=S.getVoices().filter(v=>/^en[-_]/i.test(v.lang));if(!V.length)return rej(Error('no voice'));
  const f=V.filter(v=>/female|zira|aria|jenny|samantha|victoria|karen|susan|hazel|google us/i.test(v.name)),m=V.filter(v=>/(^|\W)male|david|guy|mark|daniel|alex|george|ryan/i.test(v.name)&&!f.includes(v));
  const pick={W:f[0]||V[0],W2:f[1]||f[0]||V[0],M:m[0]||V[0],M2:m[1]||m[0]||V[0]};
  lines.forEach(([w,t],i)=>{const u=new SpeechSynthesisUtterance(t);u.voice=pick[w];u.lang=pick[w].lang;u.rate=rate;u.pitch={W:1.1,W2:1.3,M:.8,M2:.6}[w];u.onstart=()=>on?.(w);if(i===lines.length-1)u.onend=()=>res();u.onerror=e=>e.error==='canceled'||e.error==='interrupted'?res():rej(e);S.speak(u)})};
  if(S.getVoices().length)go();else{let t=0;const h=()=>{if(t)return;t=1;go()};S.addEventListener('voiceschanged',h,{once:true});setTimeout(h,1200)}})},
 stop(){window.speechSynthesis?.cancel()}};

const CSS=`:host{display:block;container-type:inline-size;color-scheme:light dark;--bg:light-dark(#fff,#16161a);--ink:light-dark(#111114,#f1f1f3);--sub:light-dark(#55555e,#b4b4bf);--line:light-dark(#111114,#8a8a96);--thin:light-dark(#c9c9d1,#44444e);--tone:light-dark(#ececf0,#25252c);--red:light-dark(#c8102e,#ff7484)}
:host([theme=light]){color-scheme:light}:host([theme=dark]){color-scheme:dark}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
.app{background:var(--bg);color:var(--ink);font:17px/1.65 "IBM Plex Sans KR","Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:break-word;min-height:100%;overflow-x:clip}
h1,h2,h3,p,ul,ol{margin:0;padding:0}ul,ol{list-style:none}
h1,h2{font-family:"Black Han Sans","IBM Plex Sans KR","Malgun Gothic",sans-serif;font-weight:400;line-height:1.2;text-wrap:balance}
h1{font-size:clamp(28px,5cqi,44px)}h2{font-size:26px}h3{font-size:18px;font-weight:700}
h1:focus,h2:focus{outline:none}
button,input,select{font:inherit;color:inherit}
button{min-height:44px;cursor:pointer;background:var(--bg);border:2px solid var(--line);padding:8px 18px;font-weight:700;border-radius:3px}
button:hover{background:var(--tone)}button:disabled{opacity:.4;cursor:default}
button.go{background:var(--ink);color:var(--bg);border-color:var(--ink)}button.go:hover{opacity:.85}
button.txt{border:0;padding:8px 4px;text-decoration:underline;text-underline-offset:4px;background:none}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--red);outline-offset:2px}
a{color:var(--red)}.sub{color:var(--sub)}.small{font-size:15px}
.in{max-width:1040px;margin:auto;padding-inline:max(16px,3cqi)}
.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
/* 만화 칸. 그림은 언제나 종이 위의 먹이라 어두운 화면에서도 그대로 둔다 */
.stage{position:relative;color-scheme:light;background:#111 center/cover no-repeat;border-bottom:4px solid var(--line);height:clamp(400px,58cqi,560px);overflow:hidden;color:#111}
.stage .who{position:absolute;bottom:0;right:4%;height:88%;aspect-ratio:1;max-width:none}
.stage .cap{position:absolute;left:0;top:0;background:#fff;border:solid #111;border-width:0 3px 3px 0;padding:8px 16px;font-weight:700;display:flex;gap:4px 18px;flex-wrap:wrap;max-width:100%}
.stage .cap b{color:#c8102e}
.say{position:absolute;left:max(16px,3cqi);bottom:22px;width:min(58%,560px);background:#fff;border:3px solid #111;padding:14px 20px 16px;border-radius:3px}
.say .nm{font-family:"Black Han Sans","IBM Plex Sans KR",sans-serif;font-size:20px}.say .nm small{font:400 15px "IBM Plex Sans KR",sans-serif;margin-left:8px;color:#55555e}
.say p{font-size:18px;min-height:3.2em}
.say button{background:#111;color:#fff;border-color:#111;margin-top:8px}
.say .txt{background:none;color:#111;margin-left:12px}
.title .stage{height:clamp(460px,66cqi,680px)}
.title .plate{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:4px solid #111;padding:20px max(16px,3cqi) 22px}
.title h1{font-size:clamp(34px,7.4cqi,68px);letter-spacing:-.02em}
main.in{padding-block:28px 56px}
.hub{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:36px;align-items:start}
.sub5{display:grid;border-top:3px solid var(--line)}
.sub5 button{display:grid;grid-template-columns:64px minmax(0,1fr) 116px;gap:14px;align-items:center;text-align:left;border:0;border-bottom:1px solid var(--thin);border-radius:0;padding:12px 6px;font-weight:400}
.sub5 strong{font-family:"Black Han Sans","IBM Plex Sans KR",sans-serif;font-weight:400;font-size:24px}
.sub5 .m{font-size:15px;text-align:right}
.meter{display:block;height:12px;border:2px solid var(--line);background:var(--bg);overflow:hidden}
.meter i{display:block;height:100%;background:var(--ink)}.meter.low i{background:var(--red)}
.cmds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:20px}
.cmds button{text-align:left;padding:12px 16px;line-height:1.35}.cmds small{display:block;font-weight:400;color:var(--sub);font-size:15px}
aside{display:grid;gap:22px}aside li{display:grid;gap:4px;margin-bottom:12px}aside li span{display:flex;justify-content:space-between;font-size:16px}
.links{display:grid}.links button{text-align:left;border:0;border-top:1px solid var(--thin);border-radius:0;padding:10px 4px}
.links small{color:var(--sub);font-weight:400;font-size:15px;float:right}
.note{border-left:0;background:var(--tone);padding:14px 18px}
.head{display:flex;justify-content:space-between;align-items:start;gap:16px;margin-bottom:20px}.head>button{flex:none;white-space:nowrap}
.study{max-width:760px;margin:auto}
.lesson{counter-reset:l;display:grid;gap:14px;margin:18px 0}
.teach{display:grid;grid-template-columns:108px minmax(0,1fr);gap:20px;align-items:center;margin-bottom:8px}
.face{width:108px;height:108px;border:3px solid var(--line);background:#fff top center/170% no-repeat;border-radius:3px}
.pit{border:2px solid var(--red);padding:12px 16px}.pit b{color:var(--red)}
.passage{border:solid var(--line);border-width:2px 0;padding:16px 0;margin-bottom:18px;line-height:1.85}
.pa{text-indent:1em}.split{display:grid;gap:0}.jump{position:sticky;bottom:12px;justify-self:end;z-index:2}
@container(min-width:940px){.study.wide{max-width:1240px}.split{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:36px;align-items:start}.split>.rd{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow-y:auto;padding-right:14px}.jump{display:none}}
u{text-underline-offset:5px;text-decoration-thickness:2px}
.tb{overflow-x:auto;margin:12px 0}table{border-collapse:collapse;font-size:16px;width:100%}caption{text-align:left;font-weight:700;padding-bottom:6px}th,td{border:1px solid var(--thin);padding:8px 10px;text-align:center}thead th{background:var(--tone);border-bottom:2px solid var(--line)}tbody th{font-weight:600}
.fig{border:2px solid var(--line);background:#fff;color-scheme:light;padding:8px;margin:12px 0}.fig svg{display:block;width:100%;height:auto;max-height:420px}
@container(max-width:560px){.fig.big{overflow-x:auto}.fig.big svg{width:540px;max-width:none}}
.fig .ln,.lab .ln{stroke:#111;stroke-width:3;fill:none}.fig .nf{fill:none}.fig .thin{stroke:#aaa;stroke-width:1.5}.fig .dash{stroke:#111;stroke-width:2;stroke-dasharray:6 5;fill:none}.fig .red{stroke:#c8102e;stroke-width:4}.fig .dot{fill:#111}.fig .hol{fill:#fff;stroke:#111;stroke-width:3}.fig .area{fill:#c8102e}
.fig text{font:600 17px "IBM Plex Sans KR","Malgun Gothic",sans-serif;fill:#111}.fig text.s{font-size:15px}
.fig .soft{fill:#ececf0}.fig .pink{fill:#fbdfe4}.fig .gr{fill:#aaa}.fig .ink{fill:#111}.fig .bx{fill:#fff;stroke:#111;stroke-width:2}.fig .bx.soft{fill:#ececf0}.fig .bx.pink{fill:#fbdfe4}.fig .bx.ink{fill:#111}.fig .bx.redl{stroke:#c8102e;stroke-width:3}.fig .bx.none{stroke:none}.fig .bx.cell{stroke-width:1.2}
.fig.card{max-width:600px;margin-inline:auto;padding:6px}.fig.card text{font-size:16px}.fig.card text.s{font-size:14px}.fig.card text.b{font-size:22px;font-weight:700}.fig.card text.r{fill:#c8102e}.fig.card text.inv{fill:#fff}.fig.card text.g{fill:#666}
.menu{border-top:3px solid var(--line);counter-reset:c}.menu button{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;width:100%;text-align:left;align-items:center;border:0;border-bottom:1px solid var(--thin);border-radius:0;padding:12px 6px;font-weight:600}.menu button::before{counter-increment:c;content:counter(c);color:var(--sub);font-weight:400}.menu small{color:var(--sub);font-weight:400;font-size:15px}
.easy{font-size:19px;line-height:1.75;display:grid;gap:12px}.easy p{overflow-x:auto;overflow-y:hidden}.ex{background:var(--tone);padding:14px 18px;overflow-x:auto}.key{font-size:20px;font-weight:700;border-top:3px solid var(--red);padding-top:12px;overflow-x:auto}
.card h1{font-size:clamp(26px,4.4cqi,38px)}.notes details>p,.notes details>div{padding:0 0 16px;overflow-x:auto}
.en{font-family:Georgia,"Times New Roman",serif;font-size:18px;word-break:normal}
.q{font-size:19px;font-weight:600;line-height:1.75;overflow-x:auto;overflow-y:hidden;padding-block:4px}
.disp{display:block;overflow-x:auto;padding:8px 0}@container(max-width:520px){.disp{font-size:.74em}}
math{font-size:1.08em;font-family:"Cambria Math","STIX Two Math","Noto Sans Math",math}
.ch{display:grid;gap:4px;margin:16px 0}
.ch button{display:grid;grid-template-columns:22px minmax(0,1fr);gap:14px;align-items:center;text-align:left;font-weight:400;border:0;padding:8px 6px;min-height:48px}
.ch i{display:grid;place-items:center;width:22px;height:34px;border:2px solid var(--line);border-radius:50%;font:600 15px/1 "IBM Plex Sans KR",sans-serif}
.ch [aria-pressed=true] i{background:var(--ink);color:var(--bg)}
.ch .right i{border-color:var(--red);color:var(--red);background:var(--bg);box-shadow:0 0 0 3px var(--red)}
.ch button:disabled{opacity:1}
.num{display:flex;gap:10px;margin:16px 0}.num input{width:150px;font-size:22px;font-weight:700}
input[type=text],input[type=number],select{min-height:48px;padding:8px 12px;border:2px solid var(--line);background:var(--bg);border-radius:3px;font-size:17px;width:100%}
label.f{display:grid;gap:4px;font-weight:700}
.fb p{overflow-x:auto;overflow-y:hidden}.fb{border-top:2px solid var(--line);padding-top:16px;display:grid;gap:10px}
.fb .mk{font-family:"Black Han Sans","IBM Plex Sans KR",sans-serif;font-size:24px;color:var(--red)}
.prog{display:flex;gap:6px}.prog i{width:14px;height:22px;border:2px solid var(--line);border-radius:50%}.prog .o{background:var(--ink)}.prog .x{border-color:var(--red);background:linear-gradient(115deg,transparent 45%,var(--red) 45% 55%,transparent 55%)}.prog .n{background:var(--thin)}
.pic{display:block;width:100%;max-width:560px;height:auto;aspect-ratio:7/4;border:3px solid var(--line);margin-bottom:14px}
.lab{border:3px solid var(--line);padding:16px;margin:18px 0;display:grid;gap:10px}
.lab svg{width:100%;height:auto;background:#fff;color-scheme:light}
.lab .ln{stroke:#111;stroke-width:3;fill:none}.lab .nf{fill:none}.lab .thin{stroke:#aaa;stroke-width:1.5}.lab .dash{stroke:#111;stroke-width:2;stroke-dasharray:6 5}.lab .red{stroke:#c8102e;stroke-width:4}.lab .wh{stroke:#fff;stroke-width:3}
.lab .dot{fill:#111;stroke:#111;stroke-width:2}.lab .hol{fill:#fff;stroke:#111;stroke-width:3}.lab .ghost{fill:#999}.lab .area{fill:#c8102e}.lab .bar{fill:#ddd;stroke:#111;stroke-width:1.5}
.lab text{font:600 17px "IBM Plex Sans KR","Malgun Gothic",sans-serif;fill:#111}.lab text.inv{fill:#fff}.lab text.s{font-size:15px}
.lab label{display:grid;gap:2px;font-weight:600}.lab label span{display:flex;justify-content:space-between}
.lab input{width:100%;height:44px;accent-color:var(--ink)}.ctrls{display:grid;gap:6px}
.labok{color:var(--red);font-weight:700}.labok:empty{display:none}
.units li{display:grid;grid-template-columns:minmax(0,1fr) 92px 88px;gap:6px 14px;align-items:center;border-top:1px solid var(--thin);padding:10px 0}
.units button{padding:6px 10px}.units.wide3 li{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) 104px}
.steps{display:grid;gap:16px;counter-reset:s;margin:0 0 20px}.steps li{counter-increment:s;padding-left:44px;position:relative}.steps li::before{content:counter(s);position:absolute;left:0;top:0;font:400 28px/1.1 "Black Han Sans","IBM Plex Sans KR",sans-serif}
.omrbar{position:sticky;top:0;z-index:3;background:var(--bg);display:flex;align-items:center;gap:8px 16px;padding:8px 0;margin-bottom:14px;border-bottom:3px solid var(--line)}.omrbar h1{font-size:24px;flex:1}.omrbar #ck{font-size:22px;font-variant-numeric:tabular-nums}.omrbar .late,.mk2{color:var(--red)}
.omr{columns:290px;column-gap:32px;margin-bottom:20px}.omr>div{break-inside:avoid;display:grid;grid-template-columns:32px repeat(5,44px);gap:6px;align-items:center;border-bottom:1px solid var(--thin);padding:4px 0}.omr>div:nth-child(5n){border-bottom:2px solid var(--line)}
.omr button{width:34px;height:44px;min-height:44px;margin:auto;padding:0;border-radius:50%;font-weight:600}.omr [aria-pressed=true]{background:var(--ink);color:var(--bg)}.omr input{grid-column:2/5;min-height:44px}
.pal{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px;margin-bottom:12px}.pal button{padding:0}.pal .on{background:var(--ink);color:var(--bg)}.pal [aria-current]{outline:3px solid var(--red);outline-offset:1px}#pal{border-bottom:2px solid var(--line);padding-bottom:16px;margin-bottom:16px}
summary{cursor:pointer;min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;border-top:2px solid var(--line);list-style:none}
summary::-webkit-details-marker{display:none}summary::before{content:'+';width:16px}details[open]>summary::before{content:'−'}summary span{flex:1}
.wk{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 24px}
.clock{font-size:clamp(48px,12cqi,88px);font-weight:700;line-height:1;font-variant-numeric:tabular-nums}
.checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0 16px}.checks label{display:flex;gap:10px;align-items:center;min-height:44px}.checks input{width:20px;height:20px;accent-color:var(--red)}
section>*+*{margin-top:18px}
@container(max-width:760px){.hub{grid-template-columns:minmax(0,1fr)}.stage{height:560px}.stage .who{height:auto;width:min(88%,350px);right:0;bottom:128px}.lab text{font-size:27px}.lab text.s{font-size:21px}.lab{padding:12px}.say{left:12px;right:12px;width:auto;bottom:12px}.title .stage{height:560px;background-position:30% top;background-size:auto 70%}.sub5 button{grid-template-columns:56px minmax(0,1fr) 84px;gap:10px}.teach{grid-template-columns:76px minmax(0,1fr);gap:14px}.face{width:76px;height:76px}.grid2{grid-template-columns:minmax(0,1fr)}.units li{grid-template-columns:minmax(0,1fr) 88px}.units .meter{grid-column:1;grid-row:2}.units button{grid-row:1/3;grid-column:2}}
@container(max-width:400px){.cmds button{padding:10px 12px}}`;

export class SuneungGame extends HTMLElement{
 #G;#el;#st;#line=0;
 get state(){return structuredClone(this.#G)}
 async connectedCallback(){
  if(this.#el)return;
  if(!document.querySelector(`link[href="${FONT}"]`)){const l=document.createElement('link');l.rel='stylesheet';l.href=FONT;document.head.append(l)}
  const r=this.shadowRoot||this.attachShadow({mode:'open'});r.innerHTML=`<style>${CSS}</style><div class="app"></div>`;this.#el=r.querySelector('.app');
  this.#st=this.storage||gameStore(this.getAttribute('storage-key')||undefined);this.spk=this.speaker||webSpeaker;
  const s=await this.#st.load();if(s?.v)this.#G={...X.fresh(),...s};
  this.title_();
 }
 disconnectedCallback(){this.spk?.stop?.();clearInterval(this.tm)}
 /** 저장한 상태를 밖에서 바꿔 넣는다(다른 기기에서 불러온 경우) */
 restore(s){if(s?.v){this.#G={...X.fresh(),...s};this.title_()}}
 save(){this.#G.at=Date.now();this.#st.save(this.#G);this.dispatchEvent(new CustomEvent('game-change',{detail:this.state,bubbles:true,composed:true}))}
 /** 화면을 바꾸고 제목으로 초점을 옮긴다 */
 view(html,on={},focus=true){
  this.spk?.stop?.();clearInterval(this.tm);const e=this.#el;e.innerHTML=html;
  e.onclick=ev=>{const b=ev.target.closest('[data-a]');if(b&&!b.disabled){const [f,...a]=b.dataset.a.split('|');on[f]?.(...a,b)}};
  if(focus){e.querySelector('h1,h2')?.setAttribute('tabindex','-1');e.querySelector('h1,h2')?.focus({preventScroll:true});this.scrollIntoView({block:'start'})}
  return e;
 }
 stage(who,line,{bg='room',btn='다음',cap='',extra=''}={}){const c=CAST[who];
  return `<div class="stage" style="background-image:url('${IMG(bg+'.jpg')}')"><img class="who" src="${IMG(who+'.png')}" alt="" width="512" height="512">${cap?`<div class="cap">${cap}</div>`:''}<div class="say"><div class="nm">${c.n}<small>${c.r}</small></div><p>${esc(line)}</p>${btn?`<button data-a="next">${btn}</button>`:''}${extra}</div></div>`}
 /** 대사를 차례로 보여 준다 */
 script(lines,then,opt={}){let i=0;const show=()=>{const [w,t]=lines[i];this.view(this.stage(w,t,{...opt,extra:lines.length>3?'<button class="txt" data-a="skip">건너뛰기</button>':''}),{next:()=>{++i<lines.length?show():then()},skip:then},i===0);this.#el.querySelector('[data-a=next]')?.focus({preventScroll:true})};show()}

 title_(){const G=this.#G,left=diff(EXAM,today());
  this.view(`<div class="title"><div class="stage" style="background-image:url('${IMG('arcade.jpg')}')"><div class="cap">2028학년도 수능까지 <b>${left>0?left+'일':'끝'}</b></div><div class="plate"><h1>시장 2층 수능반</h1><p>학원도 문제집도 없이. 동네 어른 여섯이 가르치는 1년.</p><p class="small" style="margin-top:4px">문제와 해설은 AI가 만들었고 전문가 감수는 받지 않았어. 공식 기출과 함께 써.</p><div class="bar" style="margin-top:12px">${G?`<button class="go" data-a="cont">이어서 하기</button><button data-a="new">처음부터</button>`:`<button class="go" data-a="new">시작하기</button>`}</div></div></div></div>`,
  {cont:()=>this.hub(),new:()=>this.setup()});}
 setup(){const G=this.#G;
  this.view(`<main class="in"><section class="study"><h1>출석부에 이름을 적자</h1><label class="f">이름<input type="text" id="nm" maxlength="12" autocomplete="off" value="${esc(G?.name==='나'?'':G?.name)}"></label><label class="f">가고 싶은 대학과 학과<input type="text" id="gl" maxlength="40" autocomplete="off" value="${esc(G?.goal)}"></label>${G?'<p class="pit"><b>주의</b> 처음부터 하면 지금까지의 게임 진도와 오답노트가 지워져.</p>':''}<div class="bar"><button class="go" data-a="ok">${G?'지우고 새로 시작':'들어가기'}</button>${G?'<button data-a="back">돌아가기</button>':''}</div></section></main>`,
  {ok:()=>{const q=s=>this.#el.querySelector(s).value.trim();this.#G=X.fresh({name:q('#nm')||'나',goal:q('#gl')});this.save();this.script(OPEN,()=>this.hub(),{bg:'arcade'})},back:()=>this.title_()});}

 hub(msg){const G=this.#G,now=X.when(G.turn);
  if(G.turn>=X.TURNS&&!G.end)return this.finale();
  const ex=!G.end&&X.examAt(G.turn);if(ex&&G.lastEx!==ex.t)return this.script([['gu',`${ex.n} 날이다. 과목마다 세 문제씩, 열다섯 문제. 배운 데서만 낸다.`]],()=>this.mock(ex),{cap:now.label});
  const ph=[0,13,23,35,43].filter(x=>now.w>=x).length-1;if(ph>G.ch&&!G.end){G.ch=ph;this.save();return this.script([PHASE[ph]],()=>this.hub(),{cap:now.label})}
  for(const w in CAST){const h=X.talk(G,w);if(h>=0){G.heard[w]=h+1;this.save();return this.script(CAST[w].b[h].map(t=>[w,t]),()=>this.hub(),{bg:'arcade',cap:'수업이 끝난 뒤'})}}
  const can=X.canWork(G),nx=X.nextExam(G.turn),dn=X.due(G).length,sp=Object.keys(CAST),who=msg?.[0]||(can?sp[G.turn%6]:'gu'),line=msg?.[1]||(can?CAST[who].hi[G.turn%3]:'지금 상태로 더 하면 밑지는 장사다. 오늘은 쉬어.');
  this.view(this.stage(who,line,{btn:'',cap:G.end?'<span>졸업 후 자유 공부</span>':`<span>${now.label}</span><span>수능까지 <b>${now.left}주</b></span>${nx?`<span>${nx.n}까지 ${Math.ceil((nx.t-G.turn)/2)}주</span>`:''}`})+
  `<main class="in"><div class="hub"><section><h2>${G.end?'오늘은 뭘 할까?':(G.turn%2?'이번 주말, ':'이번 주, ')+'뭘 할까?'}</h2><div class="sub5">${Object.entries(X.SUBJ).map(([k,s])=>{const u=X.UNITS[X.next(G,k)],p=X.power(G,k);return `<button data-a="study|${u.id}" ${can?'':'disabled'}><strong>${s.n}</strong><span>${u.t}${G.focus[u.id]?'<br><span class="small" style="color:var(--red)">기출에서 틀린 단원</span>':G.m[u.id]?'<br><span class="small sub">다시 하기</span>':''}</span><span class="m">실력 ${p}<span class="meter"><i style="width:${p}%"></i></span></span></button>`}).join('')}</div>
  ${Q.measured(G).length?'':'<p class="note" style="margin-top:20px"><b>아직 네 등급을 안 쟀어.</b> 지금 어디쯤인지 알아야 뭘 먼저 할지 정할 수 있어.</p>'}<div class="cmds"><button class="${Q.measured(G).length?'':'go'}" data-a="diag">내 등급 재기<small>${Q.measured(G).length?Q.measured(G).map(k=>`${X.SUBJ[k].n} ${G.diag[k].g}`).join(', ')+'등급쯤':'2027 수능 풀고 채점하기'}</small></button><button data-a="mock">실전 모의고사<small>${G.run.k?'풀던 시험이 있어':'진짜 문항 수와 시간으로'}</small></button><button data-a="past" ${can?'':'disabled'}>기출 방<small>공식 기출을 시간 재고 풀기</small></button><button data-a="review" ${dn&&can?'':'disabled'}>오답노트 ${dn}개<small>${dn?'오늘 다시 볼 문제':'오늘은 비었어'}</small></button><button data-a="walk">시장 한 바퀴<small>의지가 오르고 친해져</small></button><button data-a="rest">푹 쉬기<small>체력이 돌아와</small></button></div></section>
  <aside><ul>${[['체력',G.hp],['의지',G.will]].map(([n,v])=>`<li><span>${n}<b>${v}</b></span><span class="meter ${v<30?'low':''}"><i style="width:${v}%"></i></span></li>`).join('')}</ul>
  <div class="links"><button data-a="map">전체 과정표<small>${Object.keys(G.m).length}/${Object.keys(X.UNITS).length}단원</small></button><button data-a="top4">수학 4점 훈련<small>${Object.keys(G.seen).filter(k=>/^m\d+:t:/.test(k)).length}/${X.ids('m').reduce((a,u)=>a+X.UNITS[u].top.length,0)}유형</small></button><button data-a="words">영어 낱말<small>${Object.values(G.wd).filter(x=>x.b>0).length}/${W.length}</small></button><button data-a="cast">선생님들</button><button data-a="title">첫 화면</button></div>
  <p class="small sub">${esc(G.name)}의 목표: ${esc(G.goal)||'아직 정하지 않음'}</p></aside></div></main>`,
  {study:u=>this.lesson(u,true),past:()=>this.past(),diag:()=>Q.diag(this,G,KIT),mock:()=>Q.mock(this,G,KIT),review:()=>this.review(),walk:()=>this.walk(),rest:()=>{X.act(G,'rest');this.save();this.hub(['gu','잘 쉬었나. 쉬는 것도 공부에 들어간다.'])},map:()=>this.map(),top4:()=>this.top4(),words:()=>this.words(),cast:()=>this.cast(),title:()=>this.title_()});}
 walk(){const G=this.#G,L=Object.keys(CAST).sort((a,b)=>(G.bond[a]||0)-(G.bond[b]||0)),w=L[0];X.act(G,'walk');X.bond(G,w,2);this.save();
  const P={gu:'시장 불 꺼지기 전에 한 바퀴 돌자. 셔터 내린 집이 몇인지 세어 봤나?',pyo:'여기 바닥, 제가 깔았어요. 스무 해째 안 들떴습니다.',mun:'밤공기에도 소리가 있어요. 오늘은 바람이 진행을 맡았네요.',oh:'저 가로등, 등대 같지 않아? 길 잃으면 저거 보고 와.',no:'저 오토바이 소리 들려? 셋째 실린더가 아프대.',ji:'막차 보내고 오는 길이에요. 한 정거장만 같이 걸을까요?'};
  this.script([[w,P[w]]],()=>this.hub(),{bg:'arcade',cap:'시장 골목'});}

 /** 수업. 쉬운 소개와 개념 메뉴. game이 참이면 게임 시간이 흐른다 */
 async lesson(uid,game,at){const u=X.UNITS[uid],w=X.SUBJ[u.sub].t,c=CAST[w],E=await easy(uid),seen=this.#G.note?.[uid]||{};
  const leave=()=>game?this.hub():this.map(),n=u.notes||[],L=u.sets?.length?[['지문 한 편 풀기',5]]:[['문제 5개 풀기',5],['10개',10],['20개',20]];
  const e=this.view(`<main class="in"><section class="study"><div class="head"><h1>${u.t}</h1><button data-a="back">나가기</button></div>
  <div class="teach"><div class="face" role="img" aria-label="${c.n}" style="background-image:url('${IMG(w+'.png')}')"></div><p><b>${c.n}</b><br>${rich(E?.hi||c.hi[u.i%3])}</p></div>
  ${n.length?`<h2>개념 정리</h2><p class="sub">하나씩 눌러서 봐. 한 장에 하나만 나와.</p><div class="menu">${n.map(([h],i)=>`<button data-a="card|${i}"><span>${rich(h)}</span><small>${seen[i]?'봤어':''}</small></button>`).join('')}</div>`:''}
  <p class="pit"><b>자주 틀리는 곳</b><br>${rich(E?.pit||u.pit)}</p>
  <div class="notes"><details><summary><span>시험 직전에 볼 요약</span></summary><div class="lesson">${u.lesson.map(t=>`<p>${rich(t)}</p>`).join('')}<p class="sub small">배우는 목표: ${u.goal}${u.code?`<br>교육과정 성취기준 ${u.code}`:''}</p></div></details></div><div id="labs"></div>
  <div class="bar">${L.map(([t,k],i)=>`<button ${i?'':'class="go"'} data-a="go|${k}">${t}</button>`).join('')}${u.top.length?'<button data-a="top">4점 문제 3개</button>':''}${u.base?`<button class="txt" data-a="skip">${this.#G.skip?.[uid]?'다시 과정에 넣기':'이미 아는 단원이라 건너뛰기'}</button>`:''}</div></section></main>`,{back:leave,card:i=>this.card(uid,game,+i),go:k=>this.quiz(X.session(this.#G,uid,+k),u.t,res=>this.after(uid,res,game)),top:()=>this.quiz(X.tops(this.#G,uid),u.t,res=>this.after(uid,res,game)),skip:()=>{const s=this.#G.skip??={};s[uid]?delete s[uid]:s[uid]=1;this.save();leave()}});
  (u.lab||'').split(',').filter(Boolean).forEach(k=>{const d=document.createElement('div');d.innerHTML=`<h2>${LABS[k].t}</h2><div></div>`;e.querySelector('#labs').append(d);LABS[k].mount(d.lastElementChild)});
  if(at!=null)e.querySelector(`[data-a="card|${at}"]`)?.focus()}
 /** 개념 한 장: 한 줄 설명, 그림, 쉬운 풀이, 예, 기억할 것 */
 async card(uid,game,i){const u=X.UNITS[uid],n=u.notes,[h,b]=n[i],E=await easy(uid),k=E?.cards?.[i];
  const N=this.#G.note??={};(N[uid]??={})[i]=1;this.save();
  this.view(`<main class="in"><section class="study card"><div class="head"><div><p class="sub">${u.t} ${i+1}/${n.length}</p><h1>${rich(h)}</h1></div><button data-a="menu">목록</button></div>
  ${k?`<div class="easy"><p><b>${rich(k.s)}</b></p></div><div class="fig card" role="img" aria-label="${esc(k.alt)}">${k.svg}</div><div class="easy">${k.p.map(t=>`<p>${rich(t)}</p>`).join('')}</div>${k.ex?`<div class="ex"><b>예를 들면</b><br>${rich(k.ex)}</div>`:''}<p class="key">${rich(k.r)}</p><div class="notes"><details><summary><span>시험에 나오는 만큼 자세히</span></summary><p>${rich(b)}</p></details></div>`:`<div class="easy"><p>${rich(b)}</p></div>`}
  <div class="bar">${i?'<button data-a="go|-1">이전</button>':''}${i<n.length-1?`<button class="go" data-a="go|1">다음 개념</button>`:`<button class="go" data-a="quiz">${u.sets?.length?'지문 한 편 풀기':'문제 5개 풀기'}</button>`}</div></section></main>`,{menu:()=>this.lesson(uid,game,i),go:d=>this.card(uid,game,i+ +d),quiz:()=>this.quiz(X.session(this.#G,uid,5),u.t,res=>this.after(uid,res,game))})}
 after(uid,res,game){const G=this.#G,u=X.UNITS[uid],w=X.SUBJ[u.sub].t,n=res.filter(r=>r.ok).length,o=G.m[uid]?.v||0;X.record(G,res);X.bond(G,w,n>=res.length*.8?2:1);if(game&&!G.end)X.act(G,'study',n/res.length);this.save();
  const wrong=res.length-n,v=G.m[uid].v;
  this.view(this.stage(w,n>=res.length*.8?CAST[w].ok:n>=res.length*.4?'반은 넘었어. 틀린 것만 다시 보면 돼.':CAST[w].no,{btn:'',cap:u.t})+`<main class="in"><section class="study"><h1>${res.length}문제 중 ${n}개 맞음</h1><p>${u.t} 실력 ${o} → <b>${v}</b></p>${wrong?`<p>틀린 ${wrong}문제는 오답노트에 넣었어. 내일부터 1일, 3일, 7일, 14일 간격으로 다시 나와.</p>`:''}${v<80?'<p class="sub">한 번에 다 오르지는 않아. 다른 날 다시 맞히면 더 올라.</p>':''}<div class="bar"><button class="go" data-a="hub">교실로</button><button data-a="more">한 번 더 풀기</button></div></section></main>`,{hub:()=>this.hub(),more:()=>this.lesson(uid,false)});}
 review(){const G=this.#G,L=X.due(G).slice(0,10);this.quiz(L,'오답노트',res=>{X.record(G,res);if(!G.end)X.act(G,'review',res.filter(r=>r.ok).length/res.length);this.save();this.hub(['gu',`${res.length}개 중 ${res.filter(r=>r.ok).length}개를 되찾았다. 이제 그만큼은 네 거다.`])});}

 /** 문제 풀이. quiet면 끝난 뒤에 한꺼번에 채점한다 */
 quiz(idl,name,done,quiet=false){const L=idl.map(X.item).filter(Boolean),R=[];let i=0,sel=null,last='',top=0;const t0=Date.now();
  if(!L.length)return this.hub();
  const show=()=>{const it=L[i],u=X.UNITS[it.unit],en=it.sub==='e',long=(it.s||'').length>600,same=long&&it.s===last;top=this.#el.querySelector('.rd')?.scrollTop||0;last=it.s||'';sel=null;let hinted=false;
   const e=this.view(`<main class="in"><section class="study ${long?'wide':''}"><div class="head"><div><h2>${esc(name)}</h2><p class="small sub">${i+1} / ${L.length}, ${X.SUBJ[it.sub].n} ${u.t}${it.top?', 4점':it.hard?', 고난도':''}, <span id="el">0:00</span></p></div><div class="prog" aria-hidden="true">${L.length>10?'':L.map((_,j)=>`<i class="${j<i?(quiet?'n':R[j].ok?'o':'x'):''}"></i>`).join('')}</div></div>
   ${it.img?`<img class="pic" src="${IMG(it.img+'.jpg')}" alt="${esc(it.alt)}" width="672" height="384">`:''}
   ${it.say?`<div class="bar"><button data-a="play">듣기</button><button class="txt" data-a="slow">천천히 듣기</button><button class="txt" data-a="scr">대본 보기</button></div><p class="small sub" id="sm" role="status"></p><div class="passage en" id="scr" lang="en" hidden>${it.say.map(([w,t])=>`<p><b>${w}</b> ${esc(t)}</p>`).join('')}</div>`:''}
   ${long?`<div class="split"><div class="rd" tabindex="0" role="region" aria-label="지문">${read(it)}</div><div class="qa">`:read(it)}
   <div class="q">${rich(it.q)}</div>${table(it.tbl,it.cap)}${fig(it)}
   ${it.c?`<div class="ch">${it.c.map((c,j)=>`<button data-a="pick|${j}" aria-pressed="false"><i>${j+1}</i><span ${/^[A-Za-z(]/.test(c)?'class="en"':''}>${rich(c)}</span></button>`).join('')}</div>`:`<div class="num"><label><span class="small">답(정수)</span><input type="text" inputmode="numeric" id="ans" autocomplete="off"></label></div>`}
   <div class="bar" id="act"><button class="go" data-a="ok">${quiet?'다음':'채점하기'}</button>${it.hint&&!quiet?'<button data-a="hint">첫 단추 보기</button>':''}<button class="txt" data-a="dk">모르겠어</button></div><div id="ht" role="status"></div><div id="fb" role="status"></div>${long?'</div><button class="jump" data-a="jump">지문 보기</button></div>':''}</section></main>`,
   {jump:b=>{const q=e.querySelector('.q'),on=q.getBoundingClientRect().top<innerHeight*.75;(on?e.querySelector('.rd'):q).scrollIntoView({block:'start'});b.textContent=on?'문제 보기':'지문 보기'},pick:j=>{sel=+j;e.querySelectorAll('.ch button').forEach((b,x)=>b.setAttribute('aria-pressed',x===sel))},
    ok:()=>{const v=it.c?sel:e.querySelector('#ans').value;if(v===null||v===''){e.querySelector('#fb').textContent='답을 먼저 골라 줘.';return}check(X.grade(it,v))},dk:()=>check(false),hint:b=>{hinted=true;b.remove();e.querySelector('#ht').innerHTML=`<p class="note">${rich(it.hint)}<br><span class="small sub">첫 단추를 보고 맞힌 문제는 내일 오답노트에서 다시 풀어.</span></p>`},
    play:()=>say(1),slow:()=>say(.75),scr:()=>{e.querySelector('#scr').hidden=false},next:()=>{++i<L.length?show():done(R)}});
   const el=e.querySelector('#el'),tick=()=>{const s=Math.round((Date.now()-t0)/1e3);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};tick();this.tm=setInterval(tick,1000);
   if(same){e.querySelector('.rd').scrollTop=top;if(this.clientWidth<940)e.querySelector('.q').scrollIntoView({block:'start'})}
   const a=e.querySelector('#ans');if(a)a.onkeydown=k=>{if(k.key==='Enter'&&!a.disabled)e.querySelector('[data-a=ok]').click()};
   const say=async r=>{const m=e.querySelector('#sm');m.textContent='재생 중';try{await this.spk.speak(it.say,r,w=>{if(m.isConnected)m.textContent=w[0]==='W'?'여자가 말하는 중':'남자가 말하는 중'});if(m.isConnected)m.textContent=''}catch{if(m.isConnected){m.textContent='이 기기에서 영어 음성을 낼 수 없어서 대본을 열었어.';e.querySelector('#scr').hidden=false}}};
   const check=ok=>{R.push({id:it.id,ok,...(hinted?{hint:1}:{})});if(quiet){++i<L.length?show():done(R);return}
    this.spk?.stop?.();e.querySelector('#act').remove();if(a)a.disabled=true;e.querySelector('#scr')?.removeAttribute('hidden');
    e.querySelectorAll('.ch button').forEach((b,x)=>{b.disabled=true;if(x===it.a){b.classList.add('right');b.setAttribute('aria-label','정답: '+b.textContent)}});
    const dot=e.querySelectorAll('.prog i')[i];if(dot)dot.className=ok?'o':'x';
    e.querySelector('#fb').innerHTML=`<div class="fb"><p class="mk">${ok?'맞았어':'틀렸어'}</p>${it.c?`<p>정답은 ${it.a+1}번.</p>`:`<p>정답은 <b>${it.n}</b></p>`}<p>${rich(it.why)}</p><div class="bar"><button class="go" data-a="next">${i+1<L.length?'다음 문제':'결과 보기'}</button></div></div>`;
    e.querySelector('[data-a=next]').focus({preventScroll:true});e.querySelector('#fb').scrollIntoView({block:'nearest'})};
  };show();}
 /** 시험 결과 표와 해설 */
 sheet(res){return `<div class="grid2">${Object.entries(X.SUBJ).map(([k,s])=>{const r=res.filter(x=>X.UNITS[x.id.split(':')[0]].sub===k);return `<p><b>${s.n}</b> ${r.filter(x=>x.ok).length} / ${r.length}</p>`}).join('')}</div>${res.some(r=>!r.ok)?`<h2>틀린 문제</h2>${res.filter(r=>!r.ok).map(r=>{const it=X.item(r.id);return `<details><summary><span>${X.SUBJ[it.sub].n} ${X.UNITS[it.unit].t}</span></summary>${read(it)}<div class="q">${rich(it.q)}</div>${table(it.tbl,it.cap)}${fig(it)}<p>정답: <b>${it.c?rich(it.c[it.a]):it.n}</b></p><p>${rich(it.why)}</p></details>`}).join('')}`:''}`}
 mock(ex){this.quiz(X.exam(this.#G,3),ex.n,res=>{const G=this.#G,n=res.filter(r=>r.ok).length;X.record(G,res);G.lastEx=ex.t;G.tests.push({n:ex.n,s:n,of:res.length});X.act(G,'past',n/res.length);this.save();
  this.view(`<main class="in"><section class="study"><h1>${ex.n} ${n} / ${res.length}</h1>${this.sheet(res)}<p class="note">이건 배운 단원 점검이야. 등급은 알 수 없어. 진짜 위치는 기출 방에서 평가원 시험지로 확인해.</p><div class="bar"><button class="go" data-a="hub">교실로</button><button data-a="past">기출 방으로</button></div></section></main>`,{hub:()=>this.hub(),past:()=>this.past()})},true);}
 finale(){this.script([['ji','첫차 왔습니다. 뒷자리 비워 뒀어요.'],['oh','수신 양호. 아는 문제부터 풀어.'],['gu','과목마다 여섯 문제, 모두 서른 문제다. 다녀와라.']],()=>this.quiz(X.exam(this.#G,6),'마지막 시험',res=>{
  const G=this.#G,r=res.filter(x=>x.ok).length/res.length,E=END[X.ending(r)];X.record(G,res);G.end=X.ending(r);G.tests.push({n:'마지막 시험',s:res.filter(x=>x.ok).length,of:res.length});this.save();
  this.script([[E[0],E[1]],[E[2],E[3]]],()=>this.view(`<main class="in"><section class="study"><h1>마지막 시험 ${res.filter(x=>x.ok).length} / ${res.length}</h1><p class="note">게임의 결과일 뿐 합격 예측이 아니야. 실제 수능은 ${diff(EXAM,today())>0?diff(EXAM,today())+'일 남았어.':'2027년 11월 18일이야.'}</p>${this.sheet(res)}<div class="bar"><button class="go" data-a="hub">자유 공부 계속하기</button></div></section></main>`,{hub:()=>this.hub()}),{bg:'arcade'})},true),{bg:'arcade',cap:'2027년 11월 18일 아침'});}

 map(w=nowW()){const G=this.#G,c=X.course(w),e=EV.filter(([a])=>{const d=diff(D(a),D(c.start));return d>=0&&d<7});
  this.view(`<main class="in"><section class="study"><div class="head"><h1>47주 과정표</h1><button data-a="back">나가기</button></div>
  <div class="wk"><button data-a="w|${w-1}" ${w?'':'disabled'} aria-label="이전 주">‹</button><h2>${w+1}주, ${md(D(c.start))}부터</h2><button data-a="w|${w+1}" ${w<46?'':'disabled'} aria-label="다음 주">›</button></div>
  <p><b>${c.phase}</b> ${c.goal}</p>${e.map(x=>`<p style="color:var(--red)"><b>${md(D(x[0]))} ${x[2]}</b></p>`).join('')}
  <ul class="units">${c.units.map(u=>this.unit(u,true)).join('')}${c.past.map(t=>`<li><span>${t}</span></li>`).join('')}<li><span>영어 낱말 하루 10개</span></li></ul>
  <h2>모든 단원</h2>${Object.entries(X.SUBJ).map(([k,s])=>`<details><summary><span>${s.n}</span><span class="small sub" style="flex:none">실력 ${X.power(G,k)}</span></summary><ul class="units">${X.ids(k).map(u=>this.unit(u)).join('')}</ul></details>`).join('')}
  <p class="small sub">여기서 푸는 수업은 게임 시간이 흐르지 않아. 수학, 사회, 과학은 2022 개정 교육과정 성취기준 번호를 함께 적었고, 국어와 영어는 시험 영역에 맞춰 나눴어.</p></section></main>`,{back:()=>this.hub(),w:n=>this.map(+n),study:u=>this.lesson(u,false)});}
 unit(id,sub){const u=X.UNITS[id],v=this.#G.m[id]?.v||0;return `<li><span>${sub?`<b>${X.SUBJ[u.sub].n}</b> `:''}${u.t}</span><span class="meter" role="img" aria-label="실력 ${v}"><i style="width:${v}%"></i></span><button data-a="study|${id}">수업</button></li>`}

 past(){const G=this.#G;let k='k',left=0;
  const show=()=>{const [n,h,min]=PAST.how[k],s=X.SUBJ[k];
  const e=this.view(`<main class="in"><section class="study"><div class="head"><h1>기출 방</h1><button data-a="back">나가기</button></div><p class="note">2027학년도 수능은 <button class="txt" data-a="diag">내 등급 재기</button>에서 풀면 채점까지 해 줘.</p>
  <p>평가원과 EBSi가 공개한 원본으로 풀어. 문항을 여기 옮겨 싣지는 않았어.</p>
  <ul class="units">${PAST.links.map(([t,u])=>`<li style="display:block"><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>
  <label class="f">과목<select id="sb">${Object.entries(PAST.how).map(([x,v])=>`<option value="${x}" ${x===k?'selected':''}>${v[0]} (${v[2]}분)</option>`).join('')}</select></label>
  <p class="note">${h}</p><p class="clock" id="ck" role="timer">${min}:00</p><div class="bar"><button class="go" data-a="start">시간 재기 시작</button></div>
  <h2>채점하고 적기</h2><div class="grid2"><label class="f">어떤 시험<input type="text" id="ex" maxlength="30" placeholder="예: 2027학년도 수능"></label><label class="f">틀린 문항 수<input type="number" id="wr" min="0" max="45" inputmode="numeric"></label></div>
  ${s?`<p><b>틀린 문항이 있는 단원</b></p><div class="checks">${X.ids(k).map(u=>`<label><input type="checkbox" value="${u}">${X.UNITS[u].t}</label>`).join('')}</div>`:''}
  <p id="er" role="status"></p><div class="bar"><button class="go" data-a="save">기록하고 약점에 넣기</button></div>
  ${G.past.length?`<h2>지난 기록</h2><ul class="units">${[...G.past].reverse().slice(0,10).map(p=>`<li style="display:block"><b>${PAST.how[p.k][0]}</b> ${esc(p.n)}, ${p.sc!=null?`${esc(p.sc)}점, `:''}틀린 문항 ${p.w}개 <span class="small sub">${p.d}</span></li>`).join('')}</ul>`:''}</section></main>`,
  {back:()=>this.hub(),diag:()=>Q.diag(this,G,KIT),start:b=>{clearInterval(this.tm);const end=Date.now()+min*6e4;b.textContent='처음부터 다시 재기';const t=()=>{left=Math.max(0,Math.round((end-Date.now())/1e3));const c=e.querySelector('#ck');if(!c)return clearInterval(this.tm);c.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(this.tm);e.querySelector('#er').textContent='시간 끝. 연필 놓고 채점하자.'}};t();this.tm=setInterval(t,500)},
   save:()=>{const w=e.querySelector('#wr').value;if(w===''||!(+w>=0&&+w<=45)||!Number.isInteger(+w)){e.querySelector('#er').textContent='틀린 문항 수를 0부터 45 사이로 적어 줘.';return}
    const us=[...e.querySelectorAll('.checks input:checked')].map(i=>i.value);us.forEach(u=>G.focus[u]=(G.focus[u]||0)+2);G.past.push({k,n:e.querySelector('#ex').value.trim()||'기출',w:+w,u:us,d:iso(today())});if(G.past.length>200)G.past.shift();if(!G.end)X.act(G,'past');this.save();
    this.hub(['gu',us.length?`적었다. ${X.UNITS[us[0]].t}부터 수업을 다시 듣자. 과목 목록 맨 앞에 올려 뒀어.`:'적었다. 진짜 시험지를 상대한 날은 장부에 별표를 친다.'])}});
  e.querySelector('#sb').onchange=ev=>{k=ev.target.value;show()}};show();}

 /** 수학 4점 훈련 */
 top4(){const G=this.#G,U=X.ids('m').map(u=>X.UNITS[u]).filter(u=>u.top.length),run=u=>this.quiz(X.tops(G,u,u?3:5),'수학 4점 훈련',res=>{X.record(G,res);X.bond(G,'pyo',1);this.save();const n=res.filter(r=>r.ok).length;
   this.view(`<main class="in"><section class="study"><h1>${res.length}문제 중 ${n}개 맞음</h1>${res.some(r=>r.hint)?'<p>첫 단추를 본 문제는 내일 오답노트에서 다시 나와.</p>':''}${n<res.length?'<p>틀린 문제도 오답노트에 넣었어. 풀이를 보기 전에 어디서 막혔는지 한 줄만 적어 둬.</p>':''}${n<res.length?`<h2>틀린 문제</h2>${res.filter(r=>!r.ok).map(r=>{const it=X.item(r.id);return `<details><summary><span>${X.UNITS[it.unit].t}</span></summary><div class="q">${rich(it.q)}</div>${table(it.tbl,it.cap)}<p>정답: <b>${it.n}</b></p><p>${rich(it.why)}</p></details>`}).join('')}`:''}<div class="bar"><button class="go" data-a="more">더 풀기</button><button data-a="hub">교실로</button></div></section></main>`,{more:()=>this.top4(),hub:()=>this.hub()})});
  this.view(`<main class="in"><section class="study"><div class="head"><h1>수학 4점 훈련</h1><button data-a="back">나가기</button></div><p>조건을 풀고 경우를 나눠야 하는 문제야. 대부분 쉬운 4점 수준이고, 가장 어려운 22번이나 30번 수준은 없어. 그건 기출로 연습해. 한 문제에 10분까지는 혼자 버텨 봐. 그래도 안 되면 첫 단추를 봐.</p><div class="bar"><button class="go" data-a="mix">골고루 5문제</button></div>
  <h2>단원 골라 풀기</h2><ul class="units wide3">${U.map(u=>`<li><span>${u.t}</span><span class="small">${u.top.filter((_,i)=>G.seen[`${u.id}:t:${i}`]).length}/${u.top.length}유형 풀어 봄</span><button data-a="u|${u.id}">3문제</button></li>`).join('')}</ul><p class="small sub">풀 때마다 숫자가 바뀌어. 쉬운 문제에서 자꾸 막히는 단원은 수업부터 다시 들어.</p></section></main>`,{back:()=>this.hub(),mix:()=>run(null),u:u=>run(u)});}
 words(){const G=this.#G,L=X.words(G,W);let i=0,n=0;if(!L.length)return this.hub(['oh','오늘 볼 낱말은 다 봤어. 내일 다시 출항하자.']);
  const show=()=>{const x=L[i],e=this.view(`<main class="in"><section class="study"><div class="head"><p class="sub">영어 낱말 ${i+1} / ${L.length}</p><button data-a="back">나가기</button></div><h1 lang="en" style="font-family:Georgia,serif;font-weight:700">${x.w}</h1><div class="bar"><button data-a="snd">발음 듣기</button></div><div class="ch">${x.c.map((c,j)=>`<button data-a="p|${j}"><i>${j+1}</i><span>${c}</span></button>`).join('')}</div><div id="fb" role="status"></div></section></main>`,
   {back:()=>this.hub(),snd:()=>this.spk.speak([['W',x.w]]).catch(()=>{e.querySelector('#fb').textContent='이 기기에서 영어 음성을 낼 수 없어.'}),
    p:j=>{const ok=+j===x.a;if(ok)n++;X.markWord(G,x.w,ok);this.save();e.querySelectorAll('.ch button').forEach((b,y)=>{b.disabled=true;if(y===x.a)b.classList.add('right')});e.querySelector('#fb').innerHTML=`<div class="fb"><p class="mk">${ok?'맞았어':'틀렸어'}</p><p><b lang="en">${x.w}</b> ${x.c[x.a]}</p><div class="bar"><button class="go" data-a="n">다음</button></div></div>`;e.querySelector('[data-a=n]').focus({preventScroll:true})},
    n:()=>{++i<L.length?show():this.hub(['oh',`${L.length}개 중 ${n}개 수신. 놓친 건 다시 나와.`])}})};show();}
 cast(){const G=this.#G;this.view(`<main class="in"><section class="study"><div class="head"><h1>선생님들</h1><button data-a="back">나가기</button></div>${Object.entries(CAST).map(([k,c])=>`<div class="teach"><div class="face" style="background-image:url('${IMG(k+'.png')}')"></div><div><h3>${c.n}</h3><p class="sub">${c.r}</p><p class="small">들은 이야기 ${G.heard[k]||0} / 3</p>${G.heard[k]?`<button class="txt" data-a="re|${k}">다시 듣기</button>`:''}</div></div>`).join('')}</section></main>`,{back:()=>this.hub(),re:k=>this.script(CAST[k].b.slice(0,G.heard[k]).flat().map(t=>[k,t]),()=>this.cast(),{bg:'arcade'})});}
}
if(!customElements.get('suneung-game'))customElements.define('suneung-game',SuneungGame);
