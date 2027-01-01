// Copyright (c) 2027 Kerstin Schrapf. SPDX-License-Identifier: GPL-3.0-only
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = Array.from(html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi), m => m[1]);
assert.equal(scripts.length, 2);
for (let i=0;i<scripts.length;i++) new vm.Script(scripts[i], {filename:'inline-script-'+i+'.js'});
console.log('PASS: both inline scripts parse');
let app=scripts.at(-1);
assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendData|127\.0\.0\.1:8765/.test(app));
console.log('PASS: no live API path in application script');
assert.match(app,/const db='ks\.compass\.community\.v1'/);
console.log('PASS: independent browser storage key');
assert.match(app,/boot\(\)\s*$/);
app=app.replace(/boot\(\)\s*$/, '');
const element={src:'data:image/png;base64,',classList:{toggle(){}},focus(){},innerHTML:'',textContent:''};
const context=vm.createContext({console,document:{querySelector(){return element},addEventListener(){},body:element},window:{addEventListener(){},scrollTo(){}},location:{origin:'null'},localStorage:{getItem(){return null}},setTimeout,clearTimeout});
vm.runInContext(app,context);
const result=vm.runInContext(`
(()=>{
const checks=[];
function ok(name,cond){if(!cond)throw Error(name);checks.push(name)}
s=base(0);ok('unanswered assessment has no score',assess().total===null);
s.a.splice(0,10,...Array(10).fill(3));ok('maximal answers score 100',assess().total===100);
s=base(2);let x=assess();ok('example scoring and recommendation',x.total!==null&&x.rec.length>=1);
s.calc=[100,80,50,100,100,500,0,50,12,6,0];let m=money(1);ok('time and ROI arithmetic',m.time===20&&m.detail===5&&m.net===900&&m.year===10300);
s.trials=range(10).map(()=>[12,8,0,1]);ok('worse quality prevents success',outcome().decision.includes('Mehr Fehler'));
s.trials=range(10).map(()=>[12,8,0,0]);ok('paired trial totals',outcome().n===10&&outcome().diff===40);
s=base(0);ok('valid project import',clean({'0':s})[0].id===0);
let rejected=false;try{clean({'0':{id:0}})}catch{rejected=true};ok('malformed project rejected',rejected);
return checks
})()
`,context);
for (const name of result) console.log('PASS: '+name);
console.log('PASS: '+(result.length+3)+' checks total; no browser rendering claim');
