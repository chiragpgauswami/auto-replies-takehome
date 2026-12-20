# ✉️ Kelvin Support Desk

Three agents handle 1,800 emails a week. Kelvin wanted automatic replies by Monday. The first message in this review queue explains why I’d start with a person in the loop. A microwave smelled of burning plastic and the customer asked if it was safe to use.

**[🚀 Open the dashboard](https://chiragpgauswami.github.io/auto-replies-takehome/)** · **[▶ Watch the 85-second demo](https://chiragpgauswami.github.io/auto-replies-takehome/docs/watch.html)** · [📝 Client note](docs/CLIENT.md) · [All 24 decisions](docs/queue.md)

[![Animated preview of Ask inbox finding refunds and opening a related email. Click for the full narrated walkthrough.](media/flow.gif)](https://chiragpgauswami.github.io/auto-replies-takehome/docs/watch.html)

*Click the preview for the chapter player with English captions, or [open the MP4](https://chiragpgauswami.github.io/auto-replies-takehome/media/review.mp4).*

## 📊 What happened to the 24 emails?

| Starting queue | Count | Example |
| --- | ---: | --- |
| Urgent | 6 | One safety report and five escalations, including repeated requests about today's technician |
| Drafts | 6 | A matching ticket provides a scheduled window or a pending part status |
| Manual | 12 | Sensitive documents, missing records, refunds, cancellations and non-support mail |
| Sent | **0** | There is no connection to an email provider |

The inbox has no sender identifiers. The 13 ticket records are a snapshot from 7 am and even include closed cases. Neither a correct ticket number nor a booked time proves who is writing or whether a technician has arrived.

## 🎬 Follow one decision

[Play the animated step-by-step walkthrough](https://chiragpgauswami.github.io/auto-replies-takehome/demo.html) and choose m05, m11 or m14.

```mermaid
flowchart TD
    A[24 emails + 13 tickets] --> B[Check for risks and special requests]
    B -->|Safety or sensitive data| C[Human review]
    B -->|Routine status question| D[Match the full ticket number]
    D -->|Missing, ambiguous or repeated| C
    D -->|One supported record| E[Prepare a draft]
    E --> F[Edit and check sender and live booking]
    F --> G[Approve locally or reject with a reason]
    C --> H[Record the next step]
    H --> I[Export review log]
    G --> I
```

1. **Triage.** Python checks subject and body for high-priority terms before offering a draft. The sample's phone and identity numbers are masked in the browser view.
2. **Match.** The lookup accepts casing and spacing variants like `sr 40133`. It never fills in missing digits. Messages mentioning the same ticket are linked for review without assuming the senders are identical.
3. **Draft.** A future visit requires a valid time window. A pending part gets no invented date. Times are interpreted against the historical email date. This is a full-day replay, so early messages can reference later follow-ups.
4. **Review.** Edit m05 in **Drafts** and tick both simulated checks. Approve it, then reject another draft with a reason. **Reviewed** shows saved decisions. **Export review log** downloads the originals, edits, timestamps and notes as JSON. Changes stay in this browser. Unsubmitted edits disappear when changing messages.
5. **Reset.** Reset demo clears the saved local history. No action sends mail, alerts a supervisor or updates a real ticket.

## 💬 Ask inbox

Click **✦ Ask inbox** for a summary, then try these questions. Each source opens its original review card.

| Ask | What to check |
| --- | --- |
| Which emails need urgent review? | Six messages, with m11 first |
| Show refund requests | m02 and m18. Payment dates are unavailable |
| What happened on SR-40112? | Three emails, one scheduled window and no proof of arrival |
| Which of these are drafts? | Narrows the previous results |
| SR-99999 | No matching record |

The chat searches masked text and ticket fields in the browser. It combines exact references, topic rules, keyword matches and quoted evidence. No API key or language model is needed. Counts describe the original sample, independent of saved decisions. Compound questions and unfamiliar phrasing can give incomplete results. Use source links to check an answer.

## 🛠 Run and test

Run from the repository root with Python 3.9+ and no third-party Python packages.

```sh
python3 main/inbox.py
```

This rewrites [the result for every message](docs/queue.md). Open `index.html` directly for the prebuilt dashboard. To rebuild the browser data and interactive walkthrough from the supplied fictional sample, run `python3 main/walkthrough.py`.

```sh
python3 -m unittest -v
node --test tests/chat.test.js
```

The second command needs Node.js 18+. Tests cover risk precedence, bad schedules, duplicate records, follow-ups, masked sample values, dashboard consistency and retrieval across all 24 IDs.

| Folder | Contents |
| --- | --- |
| [main](main/) | Python triage and browser data generator |
| [data](data/) | Original fictional inbox and ticket export |
| [web](web/) | Dashboard, search logic, generated data and animation template |
| [docs](docs/) | Client note, review queue and chapter player |
| [media](media/) | Video, captions and animated preview |
| [tests](tests/) | Python and JavaScript checks |

## 🔒 Pilot limits and costs

Only use the supplied fictional sample. Source data is public. The masking and some explanations are specific to this fixture. Browser storage provides no access controls or shared audit history. Keyword rules can miss hazards and mixed requests.

At 45 seconds per review, 1,800 messages would take 22.5 agent hours a week before follow-up. At an illustrative ₹300 per hour that is ₹6,750 weekly. The inbox engine has no model fees. Hosting, integration and helpdesk costs depend on the existing systems. One day cannot establish savings.

**Next change:** connect verified sender identity and a read-only live ticket lookup. Run alongside agents and track missed risks, edits and handling time before considering automatic replies. For weekly operation, add message-ID deduplication, retries, restricted document access and alerts for unclaimed safety cases.

Built with Codex. The video uses a Chrome screen recording edited with HyperFrames, local Kokoro narration and a MusicGen Small instrumental. Audio generation is separate from email processing.
