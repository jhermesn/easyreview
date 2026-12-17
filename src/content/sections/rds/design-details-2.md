---
title: Maintenance status, port and metrics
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
Amazon RDS provides maintenance status and metrics for a DB instance. RDS for MySQL also has a default connection port that can be changed.

### How it works

1. In the RDS console, review pending maintenance and its status for each DB instance.
2. For an RDS for MySQL connection, check the configured port. The default is 3306.
3. Use `FreeableMemory` to see available memory. Use `BinLogDiskUsage` to see disk space used by binary logs on RDS for MySQL and MariaDB.

### Exam cues

- If the question says inspect pending maintenance, think the RDS console, because it shows maintenance status for each DB instance.
- If the question says connect to RDS for MySQL using its default port, think 3306, because a different port must be configured to change it.
- If the question says available memory, think `FreeableMemory`, because it measures available random access memory.
- If the question says disk space used by MySQL binary logs, think `BinLogDiskUsage`, because it measures binary log disk usage.

### Remember

- RDS for MySQL uses port 3306 by default.
- `FreeableMemory` measures available memory; `BinLogDiskUsage` measures binary log disk usage.

> **Trap:** `BinLogDiskUsage` measures disk space used by binary logs, not available memory. Use `FreeableMemory` for available memory.
