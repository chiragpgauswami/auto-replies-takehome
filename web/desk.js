const $ = id => document.getElementById(id)
const key = 'kelvin-review-v1'
function warn(message){
  $('warning').textContent = message
  $('warning').hidden = false
}
function readLog(){
  const data = JSON.parse(localStorage.getItem(key) || '[]')
  if(!Array.isArray(data) || !data.every(e=>e && typeof e.id==='string' && typeof e.status==='string')){
    throw new Error('Invalid log')
  }
  return data
}
let log = []
try { log = readLog() }
catch { warn('Saved reviews could not be loaded. Check browser storage or reset the demo.') }
let locked = false
let filter = 'Inbox', current
const reviewed = m => log.some(entry => entry.id === m[0])
const filters = {
  Inbox: () => true,
  Urgent: m => ['Immediate','Escalate'].includes(m[6]) && !reviewed(m),
  Drafts: m => m[6] === 'Draft' && !reviewed(m),
  Manual: m => !['Immediate','Escalate','Draft'].includes(m[6]) && !reviewed(m),
  Reviewed: reviewed
}
function element(type, text, parent, cls='') {
  const el = document.createElement(type)
  el.textContent = text
  el.className = cls
  parent.append(el)
  return el
}
function badge(el, m) {
  const last = log.filter(e => e.id === m[0]).at(-1)
  el.dataset.kind = el.textContent = last ? last.status : m[6]
}
function renderList() {
  document.querySelector('nav').replaceChildren()
  for (const [name,test] of Object.entries(filters)) {
    const b = element('button',name,document.querySelector('nav'),name===filter?'active':'')
    element('strong',messages.filter(test).length,b)
    b.onclick = () => {filter=name; $('search').value=''; refresh()}
  }
  const query = $('search').value.trim().toLowerCase()
  const rows = messages.filter(m => filters[filter](m) && m.join(' ').toLowerCase().includes(query))
  $('list').replaceChildren()
  for (const m of rows) {
    const b = element('button','',$('list'),current===m?'active':'')
    b.id = m[0]
    const top = element('div','',b,'bar')
    badge(element('b','',top),m)
    element('small',m[0]+' · '+m[1],top)
    b.append(m[2])
    b.onclick = () => select(m)
  }
  if (!rows.length) element('p','　No matching emails',$('list'))
  return rows
}
function refresh() {
  document.body.classList.remove('reading')
  current = null
  const rows = renderList()
  document.querySelector('article').hidden = !rows.length
  if (rows.length) select(rows[0],false)
}
function select(m, open=true, revising=false) {
  current=m
  if(open) document.body.classList.add('reading')
  const [id,time,title,body,fact,why,lane,result]=m
  const draft=lane==='Draft'
  const entries=log.filter(e=>e.id===id)
  locked = entries.length > 0 && !revising
  $('completion').hidden = !locked
  $('saved').textContent = locked ? entries.at(-1).status + ' · Saved locally' : ''
  $('buttons').hidden = $('note').hidden = locked
  $('reply').disabled = locked
  const article=document.querySelector('article')
  article.hidden=false
  article.classList.remove('animate')
  void article.offsetWidth
  article.classList.add('animate')
  renderList()
  $(id)?.scrollIntoView({block:'nearest'})
  $('meta').textContent=id+'  /  '+time+' IST'
  badge($('tag'),m)
  $('subject').textContent=title
  $('body').textContent=body
  $('why').textContent=why
  $('record').textContent=fact ? '07:00 export · '+fact : ''
  $('related').replaceChildren()
  for(const peer of messages.filter(p=>p!==m && fact && p[4]===fact)){
    element('button','View '+peer[0],$('related')).onclick=()=>{
      filter='Inbox'; $('search').value=''; select(peer)
    }
  }
  $('heading').textContent=draft ? (locked ? 'Saved draft' : 'Suggested reply · editable') : 'Recommended next step'
  $('reply').hidden=$('checks').hidden=$('reject').hidden=!draft
  $('checks').hidden = locked || !draft
  $('reply').value=draft ? (entries.at(-1)?.reply ?? result) : ''
  $('action').textContent=draft?'':result
  $('note').value=''
  $('note').placeholder = draft ? 'Reviewer note (required to reject)' : 'Reviewer note (optional)'
  $('identity').checked=$('live').checked=false
  $('accept').textContent=draft?'Approve draft':'Mark reviewed'
  $('history').replaceChildren()
  for(const e of entries.reverse()){
    element('p',e.status+' · '+new Date(e.at).toLocaleString()+(e.note ? ' · '+e.note : ''),$('history'))
  }
  validate()
}
function validate(){
  $('accept').disabled = locked || current[6]==='Draft' && !($('identity').checked && $('live').checked && $('reply').value.trim())
  $('reject').disabled = locked || !$('note').value.trim()
}
function save(status){
  if(!current || locked) return
  validate()
  if($(status==='Rejected'?'reject':'accept').disabled) return
  const entry={id:current[0],at:new Date().toISOString(),status,note:$('note').value.trim(),
    reply:$('reply').value,original:current[7],identity:$('identity').checked,live:$('live').checked}
  try {
    const latest = readLog()
    if(JSON.stringify(latest)!==JSON.stringify(log)){
      warn('The review log changed in another tab. Reload before saving.')
      return
    }
    const next = [...log,entry]
    localStorage.setItem(key,JSON.stringify(next))
    log = next
  } catch {
    warn('Review not saved. Check browser storage and try again.')
    return
  }
  $('warning').hidden = true
  if(!filters[filter](current) && status!=='Reviewed') refresh()
  else select(current)
}
$('revise').onclick=()=>select(current,true,true)
$('response').oninput=validate
$('reject').onclick=()=>save('Rejected')
$('accept').onclick=()=>save(current[6]==='Draft'?'Approved':'Reviewed')
$('search').oninput=refresh
$('back').onclick=()=>document.body.classList.remove('reading')
$('reset').onclick=()=>{
  if(confirm('Clear all local review history and edits?')){
    try { localStorage.removeItem(key); location.reload() }
    catch { warn('Reset failed. Browser storage is unavailable.') }
  }
}
$('exportLog').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:'application/json'}))
  link.download='kelvin-review.json'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
refresh()
