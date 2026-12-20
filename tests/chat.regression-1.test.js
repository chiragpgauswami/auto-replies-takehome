// Regression: ISSUE-003 — keep follow-up scope, including empty results.
// Found by /qa on 2026-12-20.
const test = require('node:test')
const assert = require('node:assert/strict')
const retrieve = require('../web/chat')
const data = require('node:fs').readFileSync('web/sample.js','utf8')
const rows = JSON.parse(data.slice(data.indexOf('['),data.lastIndexOf(']')+1))
test('ticket follow-up uses the previous thread',()=>{
  const thread=retrieve('SR-40112',rows)
  assert.deepEqual(retrieve('What is the status of that ticket?',rows,thread),thread)
})
test('refund drafts must match both filters',()=>{
  assert.deepEqual(retrieve('Which refund emails have drafts?',rows),[])
})
