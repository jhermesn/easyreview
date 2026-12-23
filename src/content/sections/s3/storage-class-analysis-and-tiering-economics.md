---
title: Storage class analysis and lifecycle economics
level: professional
order: 320
facts:
  - id: analysis-scope
    text: S3 Storage Class Analysis observes access patterns and recommends only Standard to Standard-IA transitions, for a whole bucket or for filters by prefix, tags or both.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/analytics-storage-class.html
  - id: analysis-time
    text: "Storage Class Analysis shows its first data in the console after 24 to 48 hours, but watches a filtered data set for 30 days or longer before giving a result. It can export its data daily to an S3 bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/analytics-storage-class.html
  - id: per-object
    text: Each transitioned object is charged a transition request, so for small objects the transition cost can outweigh the storage savings.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html
  - id: overhead
    text: Each object archived to Glacier Flexible Retrieval or Deep Archive adds 32 KB of storage at that class's rate plus 8 KB billed at Standard rates.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html
  - id: aggregate
    text: AWS suggests aggregating many small objects into fewer large ones before archiving to reduce overhead costs.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html
  - id: early
    text: Deleting or overwriting an archived object before the minimum storage duration, 90 days for Glacier Flexible Retrieval and 180 for Deep Archive, incurs a prorated early deletion fee.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html
  - id: ia
    text: Standard-IA charges a per-GB retrieval fee, bills at least 128 KB per object and has a 30-day minimum storage duration.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
  - id: tiering
    text: Intelligent-Tiering charges a monitoring and automation fee per object and no retrieval fees; objects under 128 KB are not monitored and stay in Frequent Access.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
  - id: lens
    text: S3 Storage Lens shows incomplete multipart upload bytes and noncurrent versions across accounts and an organization, so buckets lacking lifecycle rules for them can be found.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-lens-optimize-storage.html
  - id: tiering-scope
    text: "The optional archive tiers of S3 Intelligent-Tiering are activated by a configuration that can cover a whole bucket or only objects that match a prefix, object tags, or both."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-intelligent-tiering.html
cards:
  - id: s3-354
    q: A team wants data to decide when objects under one S3 prefix should move to Standard-IA. Which feature fits?
    a: "S3 Storage Class Analysis with a prefix filter.\nIt watches access for 30 days or more and can export the results daily."
    facts: [analysis-scope, analysis-time]
  - id: s3-355
    q: Can S3 Storage Class Analysis tell a team when to move objects to Glacier Deep Archive?
    a: "No. It only recommends Standard to Standard-IA timing."
    trap: true
    facts: [analysis-scope]
  - id: s3-356
    q: A lifecycle rule would move a billion tiny log objects in S3 to Glacier Deep Archive. Why might the bill rise?
    a: "Every object costs a transition request and carries extra metadata storage.\nBundle the logs into larger objects first."
    facts: [per-object, overhead, aggregate]
  - id: s3-357
    q: How should a team estimate whether moving a set of S3 Standard objects to Standard-IA saves money?
    a: "Compare the storage saved per month with transition requests, retrieval fees and the 128 KB and 30-day minimums."
    facts: [per-object, ia]
  - id: s3-358
    q: A team archives S3 data to Deep Archive and deletes it after two months to save money. What is charged?
    a: "A prorated early deletion fee for the rest of the 180 days."
    trap: true
    facts: [early]
  - id: s3-359
    q: An S3 bucket holds millions of 20 KB objects with unknown access. Will Intelligent-Tiering move them to cheaper tiers?
    a: "No. Objects under 128 KB are not monitored and stay in Frequent Access."
    trap: true
    facts: [tiering]
  - id: s3-360
    q: S3 access to a dataset is unpredictable, objects are large, and retrieval fees are a concern. Which class avoids them?
    a: "Intelligent-Tiering.\nIt charges a per-object monitoring fee and no retrieval fee."
    facts: [tiering]
  - id: s3-361
    q: An organization suspects hidden S3 cost from unfinished multipart uploads and old versions across many accounts. Where should it look first?
    a: "S3 Storage Lens.\nIt shows those bytes by account and bucket, so lifecycle rules can be added where missing."
    facts: [lens]
  - id: s3-394
    q: "In one S3 Intelligent-Tiering bucket, only objects tagged as records may move to the asynchronous archive tiers. Do they need their own bucket?"
    a: "No. Add an Intelligent-Tiering archive configuration filtered by that tag.\nThe filter can be a prefix, tags, or both."
    facts: [tiering-scope]
---
A cheaper storage class saves money only when the storage saved is larger than what the move and later access cost. Measure access, then do the arithmetic per object, not only per gigabyte.

### How it works

1. Find hidden bytes: old versions and unfinished multipart uploads.
2. Measure access by prefix or tag with Storage Class Analysis.
3. Work out the break-even, then filter rules by prefix, tag or size.

Break-even for a move: monthly storage saved, times months kept, must exceed transition requests, retrieval fees, extra metadata and any early deletion fee.

| Situation | Choice | Watch |
|---|---|---|
| Age predicts access | Lifecycle rule | Request and minimum-duration charges |
| Access unknown or changing | Intelligent-Tiering | Per-object monitoring fee |
| Many tiny objects to archive | Aggregate first | Overhead per object |

### Exam cues

- If the question says analyze access before writing a rule, think Storage Class Analysis, but only for Standard-IA timing.
- If the question says no retrieval fees with unpredictable access, think Intelligent-Tiering.
- If the question says archive only part of an Intelligent-Tiering bucket, think an archive configuration with a prefix or tag filter.
- If the question says organization-wide waste, think Storage Lens.

### Remember

- Analysis: first data after 24 to 48 hours, a result after 30 days or more of observation.
- Standard-IA: 128 KB and 30 days minimum, retrieval fee.
- Glacier Flexible Retrieval 90 days, Deep Archive 180.
- Archived objects add 32 KB plus 8 KB of overhead.

> **Trap:** A lower price per GB can lose to transition requests when objects are small.
