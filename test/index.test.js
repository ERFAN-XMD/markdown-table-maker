const test=require('node:test');const assert=require('node:assert/strict');const{markdownTable}=require('../src');
test('makes table',()=>{const t=markdownTable([{name:'Erfan',city:'Jampur'}]);assert.match(t,/\| name \| city \|/);assert.match(t,/Erfan/);});
test('escapes pipes',()=>assert.match(markdownTable([{a:'x|y'}]),/x\\\|y/));
