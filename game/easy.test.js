// 모든 단원의 모든 개념에 쉬운 설명과 그림이 있는지, 검사 도구를 통과하는지 본다.
import test from 'node:test';import assert from 'node:assert/strict';import {execFile} from 'node:child_process';import {readdirSync} from 'node:fs';
import {UNITS} from './engine.js';import {EASY} from './data/easy/index.js';
const dir=new URL('./data/easy/',import.meta.url),root=new URL('../',import.meta.url);
test('모든 개념에 쉬운 설명이 한 장씩 있다',async()=>{for(const id in UNITS){assert.ok(EASY[id],id);const d=(await EASY[id]()).default[id];assert.equal(d?.cards?.length,UNITS[id].notes.length,id)}});
for(const f of readdirSync(dir).filter(f=>f!=='index.js'))test('쉬운 설명 검사 '+f,{concurrency:true},()=>new Promise((ok,no)=>execFile(process.execPath,['tools/check-easy.mjs','game/data/easy/'+f],{cwd:root},(e,o)=>e?no(Error(o)):ok())));
