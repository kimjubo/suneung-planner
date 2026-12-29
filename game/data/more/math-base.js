// 기초 수학 b1~b10. 중학 수학부터 고1 공통수학까지. 모양은 ../math.js의 단원과 같고 notes가 더 있다.
// 도우미는 math-base-2.js, 내용은 -3(b1~b3) -4(b4~b6) -5(b7~b8) -6(b9~b10)에 나눠 두었다.
import A from './math-base-3.js';import B from './math-base-4.js';import C from './math-base-5.js';import D from './math-base-6.js';
const PAIR={를:'을를',을:'을를',가:'이가',이:'이가',는:'은는',은:'은는',와:'과와',과:'과와'};
/** 괄호, 근호, 분수, 거듭제곱으로 끝나는 식 뒤의 조사를 읽는 소리에 맞춘다. 숫자로 바로 끝나는 식은 engine.js의 josa가 맡는다 */
const josa=s=>s.replace(/(\\frac\{[^{}]*(\d)\}\{[^{}]*\}|\^\{?\d+\}?|(\d)[)}|]+)(\$)(으로|[로를을가이는은와과])(?=[\s.,]|$)/g,(m,e,n,d,z,j)=>{const x=n||d||'제곱',end='013678제곱'.includes(x);return e+z+(/로$/.test(j)?(end&&!'178'.includes(x)?'으로':'로'):PAIR[j][end?0:1])});
export default [...A,...B,...C,...D].map(u=>({...u,gens:u.gens.map(g=>r=>{const x=g(r);return {...x,q:josa(x.q),why:josa(x.why)}})}));
