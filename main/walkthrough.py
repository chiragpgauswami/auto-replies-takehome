"""Build an offline demo using the same decisions as the Markdown queue."""
from inbox import ROOT, queue
import json
import re

data = json.loads((ROOT / 'data/client-inbox.json').read_text())
messages = {m['id']: m for m in data['inbox']}
tickets = {t['ticket']: t for t in data['open_tickets_export']['tickets']}
examples = []
for lane, key, time, ref, related, result in queue(data):
    m = messages[key]
    body = re.sub(r'\+91 90000 11223|4521 8890 1234', '[hidden]', m['body'])
    t = tickets.get(ref)
    fact = ' · '.join(filter(None, [ref, t['status'].replace('_', ' '), t['visit_date'], t['slot']])) if t else ref
    if lane == 'Draft':
        why = 'One matching ticket. We can suggest a status reply using the recorded details.'
    elif related:
        why = 'Other emails mention this ticket (' + related + '). Check who sent them before replying twice.'
    elif key == 'm14':
        why = 'The ticket number is one digit short. Guessing could expose another customer’s booking.'
    elif key == 'm21':
        why = 'This ticket is missing from the morning export.'
    elif key == 'm04':
        why = 'The customer asks when the technician will arrive. Nobody has been assigned yet.'
    else:
        why = {'Immediate':'A burning smell could mean danger. A person needs to respond immediately.',
               'Restricted':'The email contains a personal ID number. Keep it out of the shared queue.',
               'Escalate':'A closed ticket does not resolve this complaint.',
               'Action':'A booking record alone cannot complete this request.',
               'Route':'This is business correspondence. Skip the customer reply.'}[lane]
    examples.append([key, time, m['subject'], body, fact, why, lane, result])
template = (ROOT / 'web/demo.html.in').read_text()
(ROOT / 'demo.html').write_text(template.replace('__DATA__', json.dumps(sorted(examples)).replace('<', r'\u003c')))

# Share the same masked sample and decisions with the static dashboard.
(ROOT / 'web/sample.js').write_text('const messages = ' + json.dumps(examples, indent=2) + ';\n')
