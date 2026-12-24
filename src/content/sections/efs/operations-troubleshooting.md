---
title: Amazon EFS operations and troubleshooting
level: associate
order: 50
facts:
  - id: efs-percent-io-limit
    text: "The EFS PercentIOLimit metric shows how close a file system is to the General Purpose performance mode I/O limit."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
  - id: efs-client-connections
    text: "The EFS ClientConnections metric counts client connections, normally one for each mounted EC2 instance; for a period over one minute, divide its Sum by the number of minutes to get the average."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
  - id: efs-total-io
    text: "The EFS TotalIOBytes metric is the number of bytes that EFS processed for file system operations."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
  - id: efs-average-throughput
    text: "To get the average throughput of an EFS file system for a period, divide the Sum of TotalIOBytes by the number of seconds in the period."
    source: https://docs.aws.amazon.com/efs/latest/ug/monitoring-metric-math.html
  - id: efs-burst-balance
    text: "The EFS BurstCreditBalance metric is the number of burst credits that a file system has to go above its baseline throughput."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-metrics.html
cards:
  - id: efs-032
    q: "Which CloudWatch metric shows an Amazon EFS file system approaching the General Purpose I/O limit?"
    a: "PercentIOLimit."
    facts: [efs-percent-io-limit]
  - id: efs-043
    q: "A CloudWatch graph of EFS `ClientConnections` uses Sum over five minutes and shows 50. How many instances are probably connected?"
    a: "About 10. Divide the Sum by the number of minutes, because each connection is counted every minute."
    trap: true
    facts: [efs-client-connections]
  - id: efs-044
    q: "An EFS file system slows down after a long period of heavy use. Which metrics show the traffic and the likely cause?"
    a: "`TotalIOBytes` shows the bytes processed.\nA falling `BurstCreditBalance` shows that the file system is using up its burst credits."
    facts: [efs-total-io, efs-burst-balance]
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
- `ClientConnections` average: Sum divided by the minutes in the period.
- `TotalIOBytes`: traffic; its Sum divided by the seconds in the period is the average throughput. `BurstCreditBalance`: credits left. `PercentIOLimit`: distance to the I/O limit.

> **Trap:** PercentIOLimit refers specifically to the General Purpose performance mode I/O limit.
