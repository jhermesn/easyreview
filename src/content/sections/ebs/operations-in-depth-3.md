---
title: "PLACEHOLDER ebs/operations-in-depth-3"
level: professional
order: 90
facts:
  - id: dlm-error-age
    text: "Snapshots that expire while an age-based DLM policy is in error are retained until manually deleted."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html
  - id: snapshot-completion-event
    text: "EBS emits a createSnapshot event when a snapshot creation operation completes, with a succeeded or failed result."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-cloud-watch-events.html
  - id: snapshot-event-copy
    text: "An EventBridge rule can route a completed EBS snapshot event to a Lambda function that copies it to another Region."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/using_lambda.html
  - id: snapshot-s3
    text: "EBS snapshots are stored in S3 buckets that customers cannot access through the S3 console or API."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html
cards:
  - id: ebs-089
    q: "An age-based DLM policy entered error while EBS snapshots expired. What happens to those snapshots?"
    a: "They remain until manually deleted, even after the policy resumes."
    facts: [dlm-error-age]
  - id: ebs-090
    q: "How can an EBS snapshot be copied to another Region after its creation completes?"
    a: "Match the successful createSnapshot event in EventBridge and invoke a Lambda function that copies the snapshot."
    facts: [snapshot-completion-event, snapshot-event-copy]
  - id: ebs-091
    q: "Can an EBS snapshot be accessed through the Amazon S3 API?"
    a: "No. EBS stores snapshots in S3 buckets that customers cannot access through the S3 API."
    facts: [snapshot-s3]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
