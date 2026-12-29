// 같은 seed면 항상 같은 문제가 나온다. 오답 복습 때 틀린 문제를 그대로 다시 낼 수 있다.
export function rng(seed){
 let s=(seed>>>0)||1;const f=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const int=(a,b)=>a+Math.floor(f()*(b-a+1)),pick=a=>a[int(0,a.length-1)];
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
 return {f,int,pick,shuffle};
}
