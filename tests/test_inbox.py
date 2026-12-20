import json
import unittest

from main.inbox import ROOT, queue


class InboxTest(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((ROOT / "data/client-inbox.json").read_text(encoding="utf8"))

    def test_replay(self):
        rows = queue(self.data)
        self.assertCountEqual([r[1] for r in rows], [f"m{i:02}" for i in range(1, 25)])
        self.assertEqual([r[1] for r in rows if r[0] == "Draft"],
                         ["m05", "m09", "m10", "m17", "m19", "m24"])
        self.assertEqual(rows[0][:2], ("Immediate", "m11"))
        self.assertNotIn("4521 8890", str(rows))
        self.assertNotIn("90000 11223", str(rows))
        self.assertIn("12 Dec 2026, between 14:00 and 17:00", str(rows))

    def test_status_does_not_override_risk(self):
        message = self.data["inbox"][4]
        self.data["inbox"] = [message]
        for body, expected in [("Status SR-40087 burning smell", "Immediate"),
                               ("Status SR-40087 Aadhaar", "Restricted"),
                               ("Status SR-40087 and SR-40118", "Check")]:
            message["body"] = body
            self.assertEqual(queue(self.data)[0][0], expected)

    def test_bad_schedule_or_duplicate_record(self):
        self.data["inbox"] = [self.data["inbox"][4]]
        tickets = self.data["open_tickets_export"]["tickets"]
        ticket = tickets[0]
        for slot in [None, "17:00-14:00", "bad"]:
            ticket["slot"] = slot
            self.assertEqual(queue(self.data)[0][0], "Check")
        ticket["slot"] = "14:00-17:00"
        tickets.append(ticket)
        self.assertEqual(queue(self.data)[0][0], "Check")

    def test_dashboard_matches_queue_without_sample_personal_numbers(self):
        script = (ROOT / "web/sample.js").read_text(encoding="utf8")
        rows = json.loads(script.removeprefix("const messages = ").strip().removesuffix(";"))
        self.assertCountEqual([(row[0], row[6], row[7]) for row in rows],
                              [(r[1], r[0], r[-1]) for r in queue(self.data)])
        for number in ("4521 8890 1234", "90000 11223"):
            self.assertNotIn(number, script)

    def test_related_emails_are_held_even_before_last_followup(self):
        rows = {r[1]: r for r in queue(self.data)}
        self.assertEqual(rows["m01"][4], "m07, m15")
        for key in ("m01", "m07", "m15", "m12", "m22"):
            self.assertNotEqual(rows[key][0], "Draft")
