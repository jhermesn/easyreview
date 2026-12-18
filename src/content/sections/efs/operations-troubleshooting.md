---
title: Amazon EFS operations and troubleshooting
level: associate
order: 50
facts:
  - id: efs-percent-io-limit
    text: "The EFS PercentIOLimit metric shows how close a file system is to the General Purpose performance mode I/O limit."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
cards:
  - id: efs-032
    q: "Which CloudWatch metric shows an Amazon EFS file system approaching the General Purpose I/O limit?"
    a: "PercentIOLimit."
    facts: [efs-percent-io-limit]
revised:
  - date: 2026-12-18
    note: "Creation-time encryption coverage moved to EFS basics."
    cards: []
---
Amazon EFS provides the PercentIOLimit metric to monitor proximity to the General Purpose performance mode I/O limit.

### How it works

1. Monitor PercentIOLimit to see how close the file system is to the General Purpose performance mode I/O limit.

### Exam cues

- If the question says monitor proximity to the General Purpose I/O limit, think PercentIOLimit, because it measures how close the file system is to that limit.

### Remember

- PercentIOLimit tracks proximity to the General Purpose I/O limit.

> **Trap:** PercentIOLimit refers specifically to the General Purpose performance mode I/O limit.
