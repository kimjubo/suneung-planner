// 단원마다 쉬운 설명이 든 파일. 개념을 열 때 불러온다.
const G=[[()=>import('./kor-1.js'),'k1 k2 k3 k4 k5 k6'],[()=>import('./kor-2.js'),'k7 k8 k9 k10 k11 k12 k13'],
[()=>import('./math-1.js'),'b1 b2 b3 b4 b5'],[()=>import('./math-2.js'),'b6 b7 b8 b9 b10'],[()=>import('./math-3.js'),'m1 m2 m3 m4 m5 m6'],[()=>import('./math-4.js'),'m7 m8 m9 m10 m11 m12 m13'],
[()=>import('./eng.js'),'e1 e2 e3 e4 e5 e6 e7 e8'],
[()=>import('./soc-1.js'),'s1 s2 s3 s4 s5'],[()=>import('./soc-2.js'),'s6 s7 s8 s9 s10'],[()=>import('./sci-1.js'),'c1 c2 c3 c4 c5'],[()=>import('./sci-2.js'),'c6 c7 c8 c9 c10']];
export const EASY=Object.fromEntries(G.flatMap(([f,s])=>s.split(' ').map(id=>[id,f])));
