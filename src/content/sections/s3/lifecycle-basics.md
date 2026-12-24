---
title: "S3 Lifecycle basics"
level: foundational
order: 5
facts:
  - id: lifecycle-actions
    text: "S3 Lifecycle rules move objects to cheaper storage classes after a set time (transition actions) and delete them when they expire (expiration actions)."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html#object-lifecycle-mgmt
  - id: transition-cost
    text: "S3 Lifecycle transitions can incur per-request charges when objects move to another storage class."
    source: https://aws.amazon.com/s3/pricing/
  - id: age-from-creation
    text: "S3 Lifecycle counts the days of a transition or expiration rule from the creation of the object, not from its last read."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html
cards:
  - id: s3-172
    q: "Logs in S3 are read for 30 days, kept for a year, then deleted. How can costs drop automatically?"
    a: "An S3 Lifecycle rule: transition to a cheaper class after 30 days, archive later, and expire after a year."
    facts: [lifecycle-actions]
  - id: s3-220
    q: "Can an Amazon S3 Lifecycle transition incur a charge?"
    a: "Yes. Transition requests can have per-request charges."
    facts: [transition-cost]
  - id: s3-396
    q: "An Amazon S3 Lifecycle rule moves objects to a colder class after 30 days. An object is read every day. Does it stay in S3 Standard?"
    a: "No. The rule counts days from object creation, so reads do not delay it. Use S3 Intelligent-Tiering when access should decide the tier."
    trap: true
    facts: [age-from-creation, lifecycle-actions]
---
S3 Lifecycle rules manage objects over time, moving them to cheaper storage and deleting them when no longer needed.

### How it works

1. Write a rule for a bucket or a prefix.
2. Transition actions move objects to cheaper classes after a number of days.
3. Expiration actions delete objects at the end of their retention.

### Exam cues

- If the question says estimate lifecycle savings, think transition request charges, because moving objects can incur a per-request fee.
- If the question says move old data to cheaper storage or delete it automatically, think S3 Lifecycle.
- If the question says move objects that nobody has read for some time, think S3 Intelligent-Tiering, because a Lifecycle rule counts days since creation.

### Remember

- Transitions and expirations, by days since object creation.

> **Trap:** Lifecycle rules act on object age; they do not watch access patterns. S3 Intelligent-Tiering does that.
