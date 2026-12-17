---
title: Amazon EFS operations and troubleshooting
level: associate
order: 50
facts:
  - id: efs-encryption-all
    text: "Every Amazon EFS file system created from December 2026 on is encrypted at rest."
    source: https://docs.aws.amazon.com/efs/latest/ug/security_iam_id-based-policy-examples.html#using-iam-to-enforce-encryption-at-rest
  - id: efs-percent-io-limit
    text: "The EFS PercentIOLimit metric shows how close a file system is to the General Purpose performance mode I/O limit."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
cards:
  - id: efs-030
    q: "Does Amazon EFS require explicit encryption when creating a file system through the CLI?"
    a: "No. Starting in December 2026, new EFS file systems are encrypted regardless of the creation interface."
    facts: [efs-encryption-all]
  - id: efs-032
    q: "Which CloudWatch metric shows an Amazon EFS file system approaching the General Purpose I/O limit?"
    a: "PercentIOLimit."
    facts: [efs-percent-io-limit]
---
Amazon EFS operational checks include creation-time encryption behavior and monitoring proximity to the General Purpose performance mode I/O limit.

### How it works

1. Account for encryption at rest when creating an EFS file system: every file system created from December 2026 on is encrypted.
2. Monitor PercentIOLimit to see how close the file system is to the General Purpose performance mode I/O limit.

### Exam cues

- If the question says create an EFS file system through the CLI from December 2026 on, think encryption at rest, because all new file systems are encrypted regardless of the creation interface.
- If the question says monitor proximity to the General Purpose I/O limit, think PercentIOLimit, because it measures how close the file system is to that limit.

### Remember

- Every EFS file system created from December 2026 on is encrypted at rest.
- PercentIOLimit tracks proximity to the General Purpose I/O limit.

> **Trap:** Using the CLI does not bypass encryption for an EFS file system created from December 2026 on.
