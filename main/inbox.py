"""Replay Kelvin's inbox into a Markdown review queue."""
import json
import re
from collections import Counter, defaultdict
from datetime import date, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REFERENCE = re.compile(r"\bsr[- ](\d{5})\b", re.I)
RULES = [
    ("burning|smoke|electric shock|fire", "Immediate", "Product safety • Call now using the safety protocol."),
    ("aadhaar|passport|\\d{4} \\d{4} \\d{4}", "Restricted", "Privacy lead • Secure documents before warranty review."),
    ("rude|extra in cash|consumer forum|leaking", "Escalate", "Supervisor • Investigate complaint even if closed."),
    ("cancel", "Action", "Dispatch • Verify identity and stop visit if authorized."),
    ("refund|money back", "Action", "Returns • Check pickup and payment records."),
    ("payment reminder|overdue", "Route", "Accounts payable • Verify invoice independently."),
    ("partnership|sales pitch", "Route", "Sales outreach • Remove from support queue."),
    ("installation", "Action", "Bookings • Check installation eligibility."),
]


def classify(text, refs, tickets, today, repeated):
    for pattern, lane, action in RULES:
        if re.search(pattern, text):
            return lane, action
    if len(refs) != 1 or re.search(r"\bsr[- ]*\d", REFERENCE.sub("", text)):
        return "Check", "Ask for one complete service reference. Never guess digits."
    matches = tickets[refs[0]]
    if len(matches) != 1:
        return "Check", "Reconcile missing or duplicate record in live system."
    ticket = matches[0]
    if repeated:
        if ticket["visit_date"] == today.isoformat():
            return "Escalate", "Dispatch • Check today's arrival and coordinate one callback."
        return "Check", "Verify thread and latest schedule before replying once."
    if not re.search(r"status|any update|when|kab |confirm|scheduled|service date", text):
        return "Check", "Read request manually."
    if ticket["status"] == "awaiting_part":
        return "Draft", f"Your service request {refs[0]} is waiting for a part. We don’t have a visit date yet."
    if ticket["status"] != "scheduled":
        return "Action", "Dispatch • Check assignment and next steps."
    try:
        visit = date.fromisoformat(ticket["visit_date"])
        start, end = ticket["slot"].split("-")
        times = [datetime.strptime(t, "%H:%M") for t in (start, end)]
        if visit <= today or times[0] >= times[1]:
            raise ValueError
    except (ValueError, TypeError, AttributeError, KeyError):
        return "Check", "Confirm visit window with dispatch."
    day = visit.strftime("%d %b %Y")
    if "kab " in text:
        return "Draft", f"Aapke ticket {refs[0]} ke liye visit {day} ko {start} se {end} IST ke beech scheduled hai."
    return "Draft", f"Your visit for {refs[0]} is scheduled for {day}, between {start} and {end} IST."


def queue(data):
    tickets = defaultdict(list)
    for ticket in data["open_tickets_export"]["tickets"]:
        tickets[ticket["ticket"]].append(ticket)
    messages = []
    related = defaultdict(list)
    for m in data["inbox"]:
        text = (m["subject"] + " " + m["body"]).lower()
        refs = sorted({"SR-" + n for n in REFERENCE.findall(text)})
        messages.append((m, text, refs))
        for ref in refs:
            related[ref].append(m["id"])
    rows = []
    for m, text, refs in messages:
        peers = sorted({i for ref in refs for i in related[ref]} - {m["id"]})
        received = datetime.fromisoformat(m["received"])
        lane, action = classify(text, refs, tickets, received.date(), bool(peers))
        rows.append((lane, m["id"], received.strftime("%H:%M"), ", ".join(refs),
                     ", ".join(peers), action))
    order = "Immediate Restricted Escalate Action Check Draft Route".split()
    return sorted(rows, key=lambda row: order.index(row[0]))


if __name__ == "__main__":
    data = json.loads((ROOT / "data/client-inbox.json").read_text(encoding="utf8"))
    rows = queue(data)
    counts = Counter(row[0] for row in rows)
    lines = ["# Kelvin | Inbox review", "",
             f"**{len(rows)} messages · {counts['Draft']} drafts · 0 sent**", "",
             "Ticket snapshot " + data["open_tickets_export"]["exported_at"], "",
             "Verify sender and live record before using any draft. Related IDs share a reference only.", "",
             "| Queue | ID | IST | Reference | Related | Next step or proposed reply |",
             "|---|---|---|---|---|---|"]
    lines.extend("| " + " | ".join(row) + " |" for row in rows)
    output = ROOT / "docs/queue.md"
    output.write_text("\n".join(lines) + "\n", encoding="utf8")
    print(output, dict(counts))
