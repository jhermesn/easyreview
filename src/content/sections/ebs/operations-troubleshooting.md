---
title: EBS operations and troubleshooting
level: associate
order: 110
facts:
  - id: scheduled-lambda
    text: "An EventBridge schedule can invoke a Lambda function to run custom logic."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-run-lambda-schedule.html
  - id: auto-enable-io
    text: "Auto-enabled I/O restores access to an impaired EBS volume even when its data may be inconsistent."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/volumeIO.html
  - id: delete-snapshot-api
    text: The EC2 DeleteSnapshot API deletes the EBS snapshot that its SnapshotId names.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html
  - id: auto-enable-io-attribute
    text: The EBS autoEnableIO attribute automatically restores I/O when a volume may have inconsistent data.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/volumeIO.html
  - id: raid1-write
    text: "AWS advises against RAID 1 with EBS because mirrored writes consume more EC2 to EBS bandwidth without improving write performance."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html#raid-config
  - id: dlm-error-retention
    text: Snapshots reaching their age limit during a Data Lifecycle Manager policy error stay retained and need manual deletion, even after the policy resumes.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#snapshot-considerations
  - id: snapshot-completion-event
    text: EBS reports snapshot creation completion to EventBridge as createSnapshot, with a result of succeeded or failed.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-cloud-watch-events.html#create-snapshot-complete
  - id: completion-lambda-copy
    text: An EventBridge rule can invoke Lambda on successful EBS snapshot creation so the function calls CopySnapshot in another Region.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/using_lambda.html
cards:
  - id: ebs-095
    q: "A custom EBS snapshot cleanup runs as a Lambda function on an EventBridge schedule. Which EC2 API does the function call to delete each selected snapshot?"
    a: "DeleteSnapshot, with the selected snapshot ID. EventBridge only invokes the function on the schedule."
    facts: [scheduled-lambda, delete-snapshot-api]
  - id: ebs-084
    q: "What is the tradeoff of enabling Auto-Enabled I/O for an impaired EBS volume?"
    a: "I/O resumes automatically, although the volume data may be inconsistent."
    facts: [auto-enable-io]
  - id: ebs-096
    q: What happens when an impaired Amazon EBS volume has autoEnableIO enabled?
    a: I/O is automatically restored even if the volume data may be inconsistent. Check consistency and replace the volume if needed.
    facts: [auto-enable-io-attribute]
  - id: ebs-083
    q: "An Amazon EBS workload uses more instance-to-volume bandwidth after enabling RAID 1, with no write performance gain. What explains this?"
    a: "RAID 1 mirrors each write. The mirrored writes consume extra EC2-to-EBS bandwidth without improving write performance."
    facts: [raid1-write]
  - id: ebs-097
    q: An age-based Amazon EBS Data Lifecycle Manager policy failed while snapshots expired. After recovery, how should the operator remove those expired snapshots?
    a: Delete them manually. Resuming the policy does not clean up snapshots that expired during its error state.
    trap: true
    facts: [dlm-error-retention]
  - id: ebs-098
    q: An EBS snapshot must be copied to another Region as soon as creation succeeds. How can EventBridge and Lambda automate the copy?
    a: Match createSnapshot with result succeeded in EventBridge and invoke Lambda to call CopySnapshot in the destination Region.
    facts: [snapshot-completion-event, completion-lambda-copy]
---
Amazon EBS operations can use automatic I/O recovery for impaired volumes and scheduled Lambda functions for custom snapshot tasks.

### How it works

1. Consider the consistency risk before enabling Auto-Enabled I/O on an impaired volume. It restores access even when the data may be inconsistent.
2. Use an EventBridge schedule to invoke a Lambda function for custom snapshot logic.

3. With `autoEnableIO`, an impaired volume can resume I/O even when its data may be inconsistent.
4. Account for RAID 1 mirrored writes: they consume more EC2-to-EBS bandwidth without improving write performance.

### Exam cues

- If the question says an impaired EBS volume resumed I/O automatically, think Auto-Enabled I/O, because it restores access even when the data may be inconsistent.
- If the question says run custom snapshot logic on a schedule, think EventBridge invoking Lambda, because the schedule starts the function that runs the logic.
- If the question says an impaired EBS volume resumes I/O with autoEnableIO, think possible data inconsistency, because automatic I/O restoration can expose inconsistent data.
- If the question says RAID 1 adds EC2-to-EBS traffic without improving writes, think mirrored writes, because each write consumes additional bandwidth.
- If the question says snapshots expired while an age-based DLM policy was in error, think manual deletion, because those snapshots remain retained after the policy resumes.
- If the question says copy an EBS snapshot after successful creation, think an EventBridge rule invoking Lambda, because the function can call CopySnapshot after receiving the completion event.

### Remember

- Auto-Enabled I/O can restore access to inconsistent data.
- An EventBridge schedule can invoke Lambda to run custom logic.

> **Trap:** Resumed I/O does not establish that the volume data is consistent.
