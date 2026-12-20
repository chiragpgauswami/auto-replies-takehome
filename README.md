# Kelvin support inbox

[Open the live dashboard](https://chiragpgauswami.github.io/auto-replies-takehome/) · [Watch the 53-second demo](https://chiragpgauswami.github.io/auto-replies-takehome/review.mp4?v=kokoro) · [Review all 24 results](queue.md) · [Client note](CLIENT.md)

Kelvin asked for automatic replies by Monday. The sample contains a possible appliance hazard, a personal ID and repeated requests about the same visit. The desk puts safety first and prepares **6 drafts for 24 emails**. Nothing is sent.

## Try a review

1. Start with m11. The burning smell gets immediate attention. Search for SR-40112 to see three related emails without assuming they have the same sender.
2. Choose **Drafts**, edit m05 and tick both simulated checks to enable approval. Reject another draft with a reason.
3. Open **Reviewed** and export the JSON log to compare original and edited text. Reset demo clears saved decisions. Unsubmitted edits are discarded when switching emails.

Only use the fictional data. Saved decisions live in this browser, with no server or shared audit trail. The original fixture is public. Masking in this demo only hides the known sample values. The checks are illustrative and do not verify anyone’s identity.

## Run locally

Open [index.html](index.html) from disk for the dashboard. Open [demo.html](demo.html) locally in a browser for an animated walkthrough. Try messages 5, 11 and 14. Rebuild both the walkthrough and dashboard data with `python3 walkthrough.py` using the original fictional sample only. The explanations and masking are specific to this sample.

Run from the repository root with Python 3.9+.

```sh
python3 inbox.py
```

This overwrites queue.md from the supplied fictional client-inbox.json. Run tests with `python3 -m unittest -v`. No dependencies, credentials, model calls or outbound email. Built with Codex.

## How it works

1. Index the export by exact service reference. Accept case and a space in place of the hyphen. Count related messages across the full day so earlier messages also show later follow-ups.
2. Check subject and body for priority cases before looking up status. Hold multiple references, missing or duplicate records and repeat contacts for review.
3. Draft from a future visit window or a pending part. Compare dates with receipt time in the sample's local timezone. Agents use the message ID to open the original in their inbox, verify ownership and refresh the ticket before copying a draft.

This is a retrospective replay. Routing suggestions have no external effects. It cannot enforce access controls, alert staff or detect every hazard. Keyword rules can miss unfamiliar phrasing and mixed requests. I’d change the broad status trigger to a narrow set of approved request forms validated against unseen mail before any live trial.

## At 1,800 messages a week

Use a mailbox webhook, persistent queue keyed by provider message ID, retry limits, restricted document handling and an alert for unclaimed safety items. Replace the full-day pass with thread history and a final live check before reply.

At an assumed 45 seconds of review per message, budget 22.5 team hours weekly before follow-up work. At an illustrative ₹300/hour that’s ₹6,750/week. Model fees are zero. Hosting, integration and helpdesk charges depend on Kelvin’s existing systems. One day is too little to forecast savings.

## Recording

The video shows the actual dashboard in Chrome with simulated review actions. I edited it in HyperFrames with Kokoro TTS (af_heart) narration and a locally generated MusicGen Small instrumental. The audio model is only used for the video.
