import test from 'node:test';
import assert from 'node:assert/strict';
import {weekPlan,hours,NW} from './core.js';

const base={cur:{k:3,m:5,e:2,s:3,c:4},tar:{k:1,m:1,e:2,s:2,c:2},wd:4,we:8};
const exam={id:'t1',name:'시험',date:'2027-01-10',g:{m:5},w:{m:{c:5,s:1,t:0}},u:{m:['삼각함수']}};

test('모든 신분·전형에서 47주 계획이 빠짐없이 나온다',()=>{
 for(const who of ['g3','n'])for(const route of ['gy','jh','ns','js'])for(let w=0;w<NW;w++){
  const P={...base,who,route},p=weekPlan(P,w,[exam]);
  assert.doesNotMatch(JSON.stringify(p),/undefined|NaN|null/);
  assert.equal(Object.values(hours(P,w)).reduce((a,b)=>a+b,0),36);
 }
});
test('시험 약점은 시험 다음 주부터 들어간다',()=>{
 const P={...base,who:'g3',route:'js'},has=w=>weekPlan(P,w,[exam]).groups.find(g=>g.code==='a');
 assert.equal(has(1),undefined);
 assert.match(has(2).tasks[0].text,/삼각함수.*개념/);
});
test('기간 밖의 주는 거부한다',()=>{
 for(const w of [-1,NW,1.5])assert.throws(()=>weekPlan({...base,who:'g3',route:'js'},w),RangeError);
});
