// Extractive answers use only the masked browser dataset.
function retrieve(query, rows, previous = rows) {
  const q = query.toLowerCase().replace(/sr[ -]?(\d+)/g, 'sr-$1')
  const followUp = /\b(these|those|them|that ticket|this ticket)\b/.test(q)
  let scope = followUp ? previous : rows
  const refs = q.match(/\b(?:m\d+|sr-\d+|kh-\d+)\b/g)
  if (refs) scope = scope.filter(m => refs.some(ref =>
    [m[0],m[2],m[3],m[4]].join(' ').toLowerCase().replace(/sr (\d+)/g,'sr-$1')
      .split(/[^a-z0-9-]+/).includes(ref)))
  const topics = [
    [/urgent|priority/, m=>['Immediate','Escalate'].includes(m[6])],
    [/draft/, m=>m[6]==='Draft'],
    [/repeat|follow.up|duplicate/, m=>m[5].startsWith('Other emails')],
    [/privacy|sensitive|personal data/, m=>m[6]==='Restricted'],
    [/refund|money back/, m=>/refund|money back/i.test(m[2]+m[3])]
  ]
  const filters = topics.filter(([pattern])=>pattern.test(q))
  if(filters.length) return scope.filter(m=>filters.every(([,matches])=>matches(m)))
  if(refs || /summary|summari[sz]e|overview|all emails|that ticket|this ticket/.test(q)) return scope
  const ignore = new Set('what which who why where when did does how many are can you show find about email message ticket please have the for and need request with that this these those them from'.split(' '))
  const terms = (q.match(/[a-z0-9]+/g)||[]).map(t=>t.replace(/s$/,'')).filter(t=>t.length>2&&!ignore.has(t))
  return terms.length ? scope.filter(m=>terms.some(t=>m.slice(2,5).join(' ').toLowerCase().includes(t))) : []
}

if(typeof module !== 'undefined') module.exports = retrieve
if(typeof document !== 'undefined'){
  let previous = messages
  const chat = $('chat'), logBox = $('conversation')
  function answer(query){
    const rows = retrieve(query,messages,previous)
    previous=rows
    const bubble = element('p',query,logBox,'question')
    const count = lane=>rows.filter(m=>m[6]===lane).length
    let text = 'No matches. Try a ticket number, “refund” or “microwave”.'
    if(rows.length){
      const urgent=count('Immediate')+count('Escalate')
      text=rows.length+' matching emails · '+urgent+' urgent · '+count('Draft')+' drafts · '+(rows.length-urgent-count('Draft'))+' manual'
      if(rows.length===messages.length) text+='\nStart with m11, the burning smell. Verify every draft against live records.'
      else if(rows.every(m=>m[4] && m[4]===rows[0][4])) text+='\nTicket snapshot · '+rows[0][4]+'\n'+rows[0][5]
      else if(rows.every(m=>m[7].startsWith('Returns'))) text+='\nMatching orders need a payment check. The service export has no refund status.'
    }
    element('p',text,logBox)
    for(const row of rows){
      const source=element('button',row[0]+' · '+row[1]+' · '+row[2]+' ↗',logBox)
      if(rows.length<=6) element('div',row[3],source)
      source.onclick=()=>{
        chat.close()
        filter='Inbox'
        $('search').value=''
        select(row)
      }
    }
    logBox.scrollTop=bubble.offsetTop
    $('question').value=''
  }
  $('ask').onclick=()=>{
    chat.showModal()
    if(!logBox.children.length) answer('Inbox summary')
    $('question').focus()
  }
  $('closeChat').onclick=()=>chat.close()
  $('questionForm').onsubmit=e=>{
    e.preventDefault()
    const query=$('question').value.trim()
    if(query) answer(query)
  }
  for(const b of $('ideas').children) b.onclick=()=>answer(b.textContent)
}
