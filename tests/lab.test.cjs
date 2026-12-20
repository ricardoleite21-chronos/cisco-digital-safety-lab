const test = require('node:test');
const assert = require('node:assert/strict');
const {modules, evaluateAnswers} = require('../assets/questoes.js');
test('quatro módulos, nove questões e três práticas de dispositivos', () => {
  assert.equal(modules.length,4);
  assert.equal(modules[1].items.length,3);
  assert.equal(modules.flatMap(m=>m.items).length,9);
  for (const [prompt,options,key,feedback] of modules.flatMap(m=>m.items)) {
    assert.ok(prompt && feedback);
    assert.equal(options.length,3);
    assert.ok(Number.isInteger(key) && key>=0 && key<options.length);
  }
});
test('sem respostas, tudo fica em branco', () => {
  assert.ok(evaluateAnswers({}).every(x=>x.status==='blank'));
});
test('gabarito completo e explicações', () => {
  const answers={};
  modules.forEach((m,mi)=>m.items.forEach((item,qi)=>answers[mi+'-'+qi]=item[2]));
  assert.ok(evaluateAnswers(answers).every(x=>x.status==='correct' && x.explanation));
});
test('resposta incorreta, correta e inválida são distintas', () => {
  const rows=evaluateAnswers({'0-0':0,'0-1':0,'1-0':8,'1-1':'1'});
  assert.deepEqual(rows.slice(0,4).map(x=>x.status),['incorrect','correct','blank','blank']);
});
