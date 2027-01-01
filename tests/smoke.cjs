// Copyright (c) 2027 Kerstin Schrapf. SPDX-License-Identifier: GPL-3.0-only
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const scripts=Array.from(html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi),m=>m[1]);assert.equal(scripts.length,2);
let count=0; function pass(msg){count++;console.log('PASS: '+msg)}
for(let i=0;i<scripts.length;i++)new vm.Script(scripts[i],{filename:'inline-script-'+i+'.js'});pass('both inline scripts parse');
let app=scripts.at(-1);assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendData|127\.0\.0\.1:8765/.test(app));pass('no live API path in either language');
assert.equal((app.match(/const db='ks\.compass\.community\.v1'/g)||[]).length,2);pass('existing Community Edition storage key retained in both languages');
assert.match(app,/switchLanguage\(pref,true\)\s*$/);app=app.replace(/switchLanguage\(pref,true\)\s*$/,'');
const element={src:'data:image/png;base64,',classList:{toggle(){},add(){}},focus(){},innerHTML:'',textContent:'',setAttribute(){},closest(){return null}};
const context=vm.createContext({console,document:{querySelector(){return element},querySelectorAll(){return[]},addEventListener(){},body:element,documentElement:{},activeElement:element},window:{addEventListener(){},scrollTo(){},scrollY:0},location:{origin:'null'},localStorage:{getItem(){return null},setItem(){}},setTimeout,clearTimeout});
vm.runInContext(app,context);
const result=vm.runInContext(`
(()=>{
const checks=[];function ok(name,cond){if(!cond)throw Error(name);checks.push(name)}
for(const lang of ['de','en']){
 const e=engines[lang],name=(t)=>lang+': '+t;
 s=e.base(0);ok(name('unanswered assessment has no score'),e.assess().total===null);
 s.a.splice(0,10,...Array(10).fill(3));ok(name('maximal answers score 100'),e.assess().total===100);
 s=e.base(2);let x=e.assess();ok(name('example scoring and recommendation'),x.total!==null&&x.rec.length>=1);
 s.calc=[100,80,50,100,100,500,0,50,12,6,0];let m=e.money(1);ok(name('time and ROI arithmetic'),m.time===20&&m.detail===5&&m.net===900&&m.year===10300);
 s.trials=e.range(10).map(()=>[12,8,0,1]);ok(name('worse quality prevents success'),/Mehr Fehler|More errors/i.test(e.outcome().decision));
 s.trials=e.range(10).map(()=>[12,8,0,0]);ok(name('paired trial totals'),e.outcome().n===10&&e.outcome().diff===40);
 s=e.base(0);ok(name('valid project import'),e.clean({'0':s})[0].id===0);
 let rejected=false;try{e.clean({'0':{id:0}})}catch{rejected=true};ok(name('malformed project rejected'),rejected);
}
s=engines.de.base(2); const before=JSON.stringify(s);
ok('language engines produce same sample score',engines.de.assess().total===engines.en.assess().total);
ok('switching calculation engine preserves project data',JSON.stringify(s)===before);
ok('language engine question labels differ',engines.de.qs[0][0]!==engines.en.qs[0][0]);
return checks;
})()
`,context);for(const n of result)pass(n);console.log('PASS: '+count+' checks total; no browser rendering claim');
