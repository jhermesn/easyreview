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
cards:
  - id: ebs-095
    q: "A custom EBS snapshot cleanup runs as a Lambda function on an EventBridge schedule. Which EC2 API does the function call to delete each selected snapshot?"
    a: "DeleteSnapshot, with the selected snapshot ID. EventBridge only invokes the function on the schedule."
    facts: [scheduled-lambda, delete-snapshot-api]
  - id: ebs-084
    q: "What is the tradeoff of enabling Auto-Enabled I/O for an impaired EBS volume?"
    a: "I/O resumes automatically, although the volume data may be inconsistent."
    facts: [auto-enable-io]
---
Amazon EBS operations can use automatic I/O recovery for impaired volumes and scheduled Lambda functions for custom snapshot tasks.

### How it works

1. Consider the consistency risk before enabling Auto-Enabled I/O on an impaired volume. It restores access even when the data may be inconsistent.
2. Use an EventBridge schedule to invoke a Lambda function for custom snapshot logic.

### Exam cues

- If the question says an impaired EBS volume resumed I/O automatically, think Auto-Enabled I/O, because it restores access even when the data may be inconsistent.
- If the question says run custom snapshot logic on a schedule, think EventBridge invoking Lambda, because the schedule starts the function that runs the logic.

### Remember

- Auto-Enabled I/O can restore access to inconsistent data.
- An EventBridge schedule can invoke Lambda to run custom logic.

> **Trap:** Resumed I/O does not establish that the volume data is consistent.
