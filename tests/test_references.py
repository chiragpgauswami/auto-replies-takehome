# Regression: ISSUE-002 — partial references must prevent drafting.
# Found by /qa on 2026-12-20.
import json
import unittest
from main.inbox import ROOT, queue


class TicketTest(unittest.TestCase):
    def test_mixed_references(self):
        data = json.loads((ROOT / 'data/client-inbox.json').read_text())
        data['inbox'] = data['inbox'][4:5]
        for other in ('SR-4011', 'sr 123456', 'SR-12345X'):
            with self.subTest(ref=other):
                data['inbox'][0]['body'] = 'Status SR-40087 or ' + other
                self.assertEqual(queue(data)[0][0], 'Check')
