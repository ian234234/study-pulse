const assert=require('node:assert/strict'),{calculate}=require('./engine');
const r=calculate([{weight:60,grade:4.9},{weight:40,grade:null}],4);assert(Math.abs(r.required-2.65)<1e-8);assert.equal(r.current,4.9);assert.throws(()=>calculate([{weight:101,grade:null}],4));assert.equal(calculate([{weight:100,grade:6}],4).final,6);console.log('StudyPulse smoke tests passed');
