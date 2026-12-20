# Kelvin support inbox

[Review all 24 results](queue.md) · [Client note](CLIENT.md)

Open [demo.html](demo.html) locally in a browser for an animated walkthrough. Try messages 5, 11 and 14. Rebuild with `python3 walkthrough.py` using the original fictional sample only. The explanations and masking are specific to this sample.

Run from the repository root with Python 3.9+.

```sh
python3 inbox.py
```

This overwrites queue.md from the supplied fictional client-inbox.json. Run tests with `python3 -m unittest -v`. No dependencies, credentials, model calls or outbound email. Built with Codex.

## How it works

1. Index the export by exact service reference. Accept case and a space in place of the hyphen. Count related messages across the full day so earlier messages also show later follow-ups.
2. Check subject and body for priority cases before looking up status. Hold multiple references, missing or duplicate records and repeat contacts for review.
3. Draft from a future visit window or a pending part. Compare dates with receipt time in the sample's local timezone. Agents use the message ID to open the original in their inbox, verify ownership and refresh the ticket before copying a draft.

This is a retrospective replay. The queue assigns work on paper only. It cannot enforce access controls, alert staff or detect every hazard. Keyword rules can miss unfamiliar phrasing and mixed requests. I’d change the broad status trigger to a narrow set of approved request forms validated against unseen mail before any live trial.

## At 1,800 messages a week

Use a mailbox webhook, persistent queue keyed by provider message ID, retry limits, restricted document handling and an alert for unclaimed safety items. Replace the full-day pass with thread history and a final live check before reply.

At an assumed 45 seconds of review per message, budget 22.5 team hours weekly before follow-up work. At an illustrative ₹300/hour that’s ₹6,750/week. Model fees are zero. Hosting, integration and helpdesk charges depend on Kelvin’s existing systems. One day is too little to forecast savings.
