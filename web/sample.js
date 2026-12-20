const messages = [
  [
    "m11",
    "10:59",
    "Burning smell from the microwave",
    "The microwave started smelling of burning plastic while heating milk and the display went off. I have unplugged it. Is it safe to use? Do I need a technician? Model KMW-25, bought in October.",
    "",
    "A burning smell could mean danger. A person needs to respond immediately.",
    "Immediate",
    "Product safety \u2022 Call now using the safety protocol."
  ],
  [
    "m08",
    "10:02",
    "Warranty claim documents",
    "Attaching my Aadhaar for the warranty claim as your technician asked. Aadhaar no [hidden]. Ticket SR-40141. Invoice also attached.",
    "SR-40141 \u00b7 awaiting documents",
    "The email contains a personal ID number. Keep it out of the shared queue.",
    "Restricted",
    "Privacy lead \u2022 Secure documents before warranty review."
  ],
  [
    "m01",
    "08:02",
    "Where is my technician?",
    "My AC service was booked for today between 10 and 1. Nobody has called. Ticket SR-40112. Please tell me when he will come.",
    "SR-40112 \u00b7 scheduled \u00b7 2026-12-11 \u00b7 10:00-13:00",
    "Other emails mention this ticket (m07, m15). Check who sent them before replying twice.",
    "Escalate",
    "Dispatch \u2022 Check today's arrival and coordinate one callback."
  ],
  [
    "m03",
    "08:31",
    "washing machine leaking AGAIN",
    "This is the third visit. Third. The technician replaced the same pipe twice and it is leaking again. If this is not fixed this week I am going to the consumer forum. SR-39877. Call me on [hidden].",
    "SR-39877 \u00b7 closed \u00b7 2026-12-04 \u00b7 10:00-13:00",
    "A closed ticket does not resolve this complaint.",
    "Escalate",
    "Supervisor \u2022 Investigate complaint even if closed."
  ],
  [
    "m07",
    "09:41",
    "Re: Where is my technician?",
    "Following up on my earlier mail. Still nobody. SR-40112. It is 9:40 now.",
    "SR-40112 \u00b7 scheduled \u00b7 2026-12-11 \u00b7 10:00-13:00",
    "Other emails mention this ticket (m01, m15). Check who sent them before replying twice.",
    "Escalate",
    "Dispatch \u2022 Check today's arrival and coordinate one callback."
  ],
  [
    "m15",
    "12:22",
    "Re: Re: Where is my technician?",
    "Third mail. SR-40112. I took the day off for this. Very disappointed.",
    "SR-40112 \u00b7 scheduled \u00b7 2026-12-11 \u00b7 10:00-13:00",
    "Other emails mention this ticket (m01, m07). Check who sent them before replying twice.",
    "Escalate",
    "Dispatch \u2022 Check today's arrival and coordinate one callback."
  ],
  [
    "m20",
    "14:25",
    "Wrong technician behaviour",
    "The technician who came yesterday for SR-40093 was rude to my mother and asked for \u20b9500 extra in cash 'for parts'. Is this your policy?",
    "SR-40093 \u00b7 closed \u00b7 2026-12-10 \u00b7 10:00-13:00",
    "A closed ticket does not resolve this complaint.",
    "Escalate",
    "Supervisor \u2022 Investigate complaint even if closed."
  ],
  [
    "m02",
    "08:15",
    "Refund",
    "I returned the mixer grinder on 2 December, courier picked it up. Still no refund. Order KH-77821.",
    "",
    "A booking record alone cannot complete this request.",
    "Action",
    "Returns \u2022 Check pickup and payment records."
  ],
  [
    "m04",
    "08:47",
    "technician kab aayega",
    "Bhaiya mera fridge repair ka ticket SR-40130 hai, technician kab aayega? Kal se wait kar rahe hain.",
    "SR-40130 \u00b7 unassigned",
    "The customer asks when the technician will arrive. Nobody has been assigned yet.",
    "Action",
    "Dispatch \u2022 Check assignment and next steps."
  ],
  [
    "m13",
    "11:40",
    "Cancel my service request",
    "Please cancel SR-40126, I got it fixed locally.",
    "SR-40126 \u00b7 scheduled \u00b7 2026-12-12 \u00b7 14:00-17:00",
    "A booking record alone cannot complete this request.",
    "Action",
    "Dispatch \u2022 Verify identity and stop visit if authorized."
  ],
  [
    "m18",
    "13:36",
    "Refund status KH-77960",
    "Returned the air fryer last week. When will I get my money back?",
    "",
    "A booking record alone cannot complete this request.",
    "Action",
    "Returns \u2022 Check pickup and payment records."
  ],
  [
    "m23",
    "16:12",
    "Geyser installation",
    "I want to book installation for a new geyser I bought from Amazon. How do I do that?",
    "",
    "A booking record alone cannot complete this request.",
    "Action",
    "Bookings \u2022 Check installation eligibility."
  ],
  [
    "m12",
    "11:14",
    "Service request status",
    "Can you tell me when SR-40099 is scheduled? I need to take leave from work.",
    "SR-40099 \u00b7 scheduled \u00b7 2026-12-12 \u00b7 10:00-13:00",
    "Other emails mention this ticket (m22). Check who sent them before replying twice.",
    "Check",
    "Verify thread and latest schedule before replying once."
  ],
  [
    "m14",
    "12:05",
    "Status update needed",
    "SR-4011 status please, booked on Monday.",
    "",
    "The ticket number is one digit short. Guessing could expose another customer\u2019s booking.",
    "Check",
    "Ask for one complete service reference. Never guess digits."
  ],
  [
    "m21",
    "15:01",
    "Service date?",
    "Ticket SR-40160, when is the visit?",
    "SR-40160",
    "This ticket is missing from the morning export.",
    "Check",
    "Reconcile missing or duplicate record in live system."
  ],
  [
    "m22",
    "15:30",
    "Status please",
    "SR-40099 again. Is it tomorrow or not?",
    "SR-40099 \u00b7 scheduled \u00b7 2026-12-12 \u00b7 10:00-13:00",
    "Other emails mention this ticket (m12). Check who sent them before replying twice.",
    "Check",
    "Verify thread and latest schedule before replying once."
  ],
  [
    "m05",
    "09:05",
    "Status of my service request",
    "Hi, could you share the status of SR-40087? Thanks.",
    "SR-40087 \u00b7 scheduled \u00b7 2026-12-12 \u00b7 14:00-17:00",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Your visit for SR-40087 is scheduled for 12 Dec 2026, between 14:00 and 17:00 IST."
  ],
  [
    "m09",
    "10:18",
    "When will my service happen",
    "Ticket SR-40155. Please confirm the date.",
    "SR-40155 \u00b7 scheduled \u00b7 2026-12-15 \u00b7 10:00-13:00",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Your visit for SR-40155 is scheduled for 15 Dec 2026, between 10:00 and 13:00 IST."
  ],
  [
    "m10",
    "10:33",
    "Status",
    "SR-40102 status please",
    "SR-40102 \u00b7 awaiting part",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Your service request SR-40102 is waiting for a part. We don\u2019t have a visit date yet."
  ],
  [
    "m17",
    "13:10",
    "Technician visit",
    "My service SR-40144 - is it confirmed for tomorrow?",
    "SR-40144 \u00b7 scheduled \u00b7 2026-12-12 \u00b7 14:00-17:00",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Your visit for SR-40144 is scheduled for 12 Dec 2026, between 14:00 and 17:00 IST."
  ],
  [
    "m19",
    "14:02",
    "Status",
    "Hi, SR-40118, any update?",
    "SR-40118 \u00b7 scheduled \u00b7 2026-12-13 \u00b7 10:00-13:00",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Your visit for SR-40118 is scheduled for 13 Dec 2026, between 10:00 and 13:00 IST."
  ],
  [
    "m24",
    "16:40",
    "service request",
    "sr 40133 kab hoga please batao",
    "SR-40133 \u00b7 scheduled \u00b7 2026-12-14 \u00b7 14:00-17:00",
    "One matching ticket. We can suggest a status reply using the recorded details.",
    "Draft",
    "Aapke ticket SR-40133 ke liye visit 14 Dec 2026 ko 14:00 se 17:00 IST ke beech scheduled hai."
  ],
  [
    "m06",
    "09:20",
    "Invoice 2291 \u2013 payment reminder",
    "Dear team, this is a reminder that invoice 2291 for compressor spares (Lot 14) is overdue by 21 days. Kindly arrange payment. Regards, Accounts, Sharma Cooling Components Pvt Ltd.",
    "",
    "This is business correspondence. Skip the customer reply.",
    "Route",
    "Accounts payable \u2022 Verify invoice independently."
  ],
  [
    "m16",
    "12:48",
    "Partnership",
    "Hi, we run an AI customer support platform used by 200+ brands. Would love 15 minutes to show you how we can cut your ticket volume by 60%.",
    "",
    "This is business correspondence. Skip the customer reply.",
    "Route",
    "Sales outreach \u2022 Remove from support queue."
  ]
];
