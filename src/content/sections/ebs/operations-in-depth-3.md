---
title: Snapshot events and retention errors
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
    q: "An age-based Amazon EBS Data Lifecycle Manager policy was in error when snapshots expired. After the policy resumes, how should an operator enforce retention for those snapshots?"
    a: "Manually delete the snapshots that expired during the error. They remain retained after the policy resumes."
    facts: ["dlm-error-age"]
---
EBS snapshot operations can use completion events to start a copy to another Region. Retention also needs attention when an age-based Data Lifecycle Manager (DLM) policy enters an error state.

### How it works

1. When a snapshot creation operation completes, EBS emits a `createSnapshot` event with a succeeded or failed result.
2. An EventBridge rule can match the successful event and invoke a Lambda function to copy the snapshot to another Region.
3. If snapshots expire while an age-based DLM policy is in error, they remain until manually deleted.

### Exam cues

- If the question says copy a snapshot after creation, think EventBridge and Lambda, because a successful `createSnapshot` event can trigger the copy.
- If the question says snapshots expired while an age-based DLM policy was in error, think manual deletion, because those snapshots remain retained.
- If the question says access a snapshot through the S3 API, think no direct access, because the S3 buckets storing EBS snapshots are inaccessible to customers.

### Remember

- Snapshot creation completion events can report success or failure.
- EBS snapshots are stored in S3, but customers cannot access their buckets through the S3 console or API.

> **Trap:** Snapshots that expired while an age-based DLM policy was in error remain until manually deleted, even after the policy resumes.
