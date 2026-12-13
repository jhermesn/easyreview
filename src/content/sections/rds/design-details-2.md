---
title: "PLACEHOLDER rds/design-details-2"
level: associate
order: 110
facts:
  - id: maintenance-status
    text: "The RDS console shows pending maintenance and its status for each DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
  - id: mysql-default-port
    text: "RDS for MySQL uses port 3306 by default, unless a different port is configured."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToInstance.Troubleshooting.html
  - id: memory-metric
    text: "FreeableMemory measures available random access memory for an RDS DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-metrics.html#rds-cw-metrics-instance
  - id: binlog-metric
    text: "BinLogDiskUsage measures the disk space used by binary logs on RDS for MySQL and MariaDB."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-metrics.html#rds-cw-metrics-instance
cards:
  - id: rds-143
    q: "Where can a team inspect pending maintenance for an Amazon RDS DB instance?"
    a: "In the RDS console, review the instance maintenance status."
    facts: [maintenance-status]
  - id: rds-147
    q: "What is the default port for an RDS for MySQL DB instance?"
    a: "3306, unless a different port is configured."
    facts: [mysql-default-port]
  - id: rds-144
    q: "Which Amazon RDS metric measures available memory?"
    a: "FreeableMemory."
    facts: [memory-metric]
  - id: rds-145
    q: "Which Amazon RDS metric measures disk space used by MySQL binary logs?"
    a: "BinLogDiskUsage."
    facts: [binlog-metric]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
