const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const retrieve = require('../web/chat')
const data = fs.readFileSync('web/sample.js','utf8')
const rows = JSON.parse(data.slice(data.indexOf('['),data.lastIndexOf(']')+1))
const ids = query => retrieve(query,rows).map(m=>m[0])

test('Every message is directly retrievable',()=>{
  for(const m of rows) assert.deepEqual(ids(m[0]),[m[0]])
})
test('Exact reference, no guessed digits',()=>{
  assert.deepEqual(ids('What happened on sr 40112?'),['m01','m07','m15'])
  assert.deepEqual(ids('SR-4011'),['m14'])
  assert.deepEqual(ids('SR-99999'),[])
})
test('Topics and follow-up scope',()=>{
  assert.deepEqual(ids('refund requests'),['m02','m18'])
  assert.equal(ids('urgent').length,6)
  assert.equal(ids('summary').length,24)
  assert.deepEqual(retrieve('Which of these are drafts?',rows,retrieve('urgent',rows)),[])
  assert.deepEqual(ids('4521 8890 1234'),[])
})
