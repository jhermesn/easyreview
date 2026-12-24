---
title: RDS operations and troubleshooting
level: associate
order: 900
facts:
  - id: aurora-pitr-writer
    text: "For an Aurora point-in-time restore, the console creates the writer; CLI and API restores require a separate primary DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-pitr.html
  - id: rds-pg-force-ssl
    text: "For RDS for PostgreSQL, requiring TLS means setting rds.force_ssl to 1 in a custom DB parameter group that the instance uses."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Concepts.General.SSL.html
  - id: mandatory-optional-os
    text: "RDS applies mandatory operating system updates after their apply date during a maintenance window; optional operating system updates are installed only when the customer chooses to apply them."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
  - id: reboot-failover
    text: "A Multi-AZ RDS DB instance can be rebooted with failover to simulate a failure or move back to the original Availability Zone; the reboot still causes a brief outage."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html
  - id: deletion-protection
    text: "An RDS DB instance with deletion protection turned on cannot be deleted until the protection is turned off by modifying the instance, which causes no outage. Console-created instances have it on by default."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html
  - id: rds-eventbridge
    text: "EventBridge rules can match Amazon RDS events, such as DB instance state changes, and send them to targets for automated responses."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-cloud-watch-events.html
  - id: restore-new-instance
    text: "Restoring an RDS DB snapshot creates a new DB instance with its own name, so applications must be pointed at the new instance endpoint."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
  - id: single-az-snapshot-io
    text: "A DB snapshot of a Single-AZ RDS DB instance briefly suspends I/O; the pause lasts seconds to minutes, based on the size and class of the instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateSnapshot.html
  - id: autoscaling-trigger
    text: "RDS storage autoscaling grows storage when free space falls to 10 percent or less of the allocated size, the previous storage optimization has finished, and fewer than four storage changes happened in the past 24 hours."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html
  - id: mysql-replica-writes
    text: Writing to tables on an RDS for MySQL read replica can break replication.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html
  - id: mysql-replica-engine
    text: RDS for MySQL read replicas need a transactional storage engine such as InnoDB; tables in a nontransactional engine such as MyISAM can stop replication.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html
  - id: backup-needs-available
    text: RDS automated backups run only while the DB instance is in the available state; in a state such as storage_full they do not occur.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html
  - id: insights-retention
    text: CloudWatch Database Insights keeps detailed database and per-query metrics for up to 7 days free in Standard mode, with paid retention of 1 to 24 months; Advanced mode includes 1 to 24 months at no extra charge.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html
  - id: insights-metrics
    text: Detailed per-query and counter metrics are on by default in Database Insights Advanced mode and can be turned on in Standard mode, with no downtime.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Enabling.html
cards:
  - id: rds-134
    q: "An Aurora point-in-time restore uses the CLI. How is its writer created?"
    a: "Create the primary DB instance separately. The console creates it automatically."
    facts: [aurora-pitr-writer]
  - id: rds-136
    q: "How can a team require TLS for RDS for PostgreSQL connections?"
    a: "Set rds.force_ssl to 1 in a custom DB parameter group and associate that group with the instance."
    facts: [rds-pg-force-ssl]
  - id: rds-140
    q: "How do mandatory and optional RDS operating system updates differ?"
    a: "RDS applies a mandatory update after its apply date during a maintenance window. Optional updates are installed only if the customer chooses to apply them."
    facts: [mandatory-optional-os]
  - id: rds-152
    q: "An operator must test that an Amazon RDS Multi-AZ DB instance fails over correctly. Which action simulates the failure?"
    a: "Reboot the DB instance with failover. Expect a brief outage while the standby takes over."
    facts: [reboot-failover]
  - id: rds-153
    q: "An attempt to delete an Amazon RDS DB instance fails although the operator has permission. Which setting should be checked?"
    a: "Deletion protection. Turn it off by modifying the instance, then delete it; console-created instances have it on by default."
    facts: [deletion-protection]
  - id: rds-154
    q: "A team wants a Lambda function to run whenever an Amazon RDS DB instance changes state. How can the events reach the function?"
    a: "Create an EventBridge rule that matches the RDS events and targets the function."
    facts: [rds-eventbridge]
  - id: rds-155
    q: "An application still reaches the old database after an operator restores an Amazon RDS DB snapshot. What did the operator miss?"
    a: "The restore created a new DB instance with its own endpoint. Point the application at that endpoint."
    facts: [restore-new-instance]
  - id: rds-156
    q: "Users of a Single-AZ Amazon RDS DB instance see a short stall every time a manual snapshot starts. What explains it?"
    a: "Snapshots of a Single-AZ DB instance briefly suspend I/O, from seconds to minutes depending on size and class."
    facts: [single-az-snapshot-io]
  - id: rds-157
    q: "Amazon RDS storage autoscaling is enabled, but a second large data load in the same day leaves the instance short of space. What limits autoscaling?"
    a: "Autoscaling needs free space at or below 10 percent, a finished storage optimization from the previous change, and fewer than four storage changes in 24 hours."
    facts: [autoscaling-trigger]
  - id: rds-197
    q: Replication to an Amazon RDS for MySQL read replica stopped after a team changed the `read_only` parameter and wrote to the replica. What is the likely cause?
    a: "The writes on the replica conflict with the replicated changes.\nWrite only to the source instance."
    facts: [mysql-replica-writes]
  - id: rds-192
    q: An Amazon RDS for MySQL database has MyISAM tables, and its read replica fails. What is the fix?
    a: "Convert the tables to InnoDB.\nRead replicas need a transactional storage engine."
    facts: [mysql-replica-engine]
  - id: rds-193
    q: An Amazon RDS instance has backup retention of 7 days, but no automated backup was made last night. Which state of the instance explains it?
    a: Any state other than available, such as storage_full.
    facts: [backup-needs-available]
  - id: rds-194
    q: A team needs a year of query performance history for Amazon RDS in CloudWatch Database Insights. Must it use Advanced mode?
    a: "No. Standard mode offers paid retention of up to 24 months.\nAdvanced mode includes that retention and adds more features."
    trap: true
    facts: [insights-retention, insights-metrics]
---
RDS operations include completing Aurora restores, configuring encrypted connections and scheduling operating system updates.

### How it works

1. For an Aurora point-in-time restore through the CLI or API, create the primary DB instance separately. The console creates the writer automatically.
2. Require TLS for RDS for PostgreSQL by setting `rds.force_ssl` to `1` in the DB parameter group.
3. Plan for mandatory operating system updates after their apply date during a maintenance window. Apply optional updates through customer action.

### Exam cues

- If the question says an Aurora CLI restore needs a writer, think create the primary DB instance separately, because the CLI restore does not create it.
- If the question says require TLS for RDS for PostgreSQL, think `rds.force_ssl=1`, because that DB parameter requires TLS connections.
- If the question says an optional RDS operating system update is pending, think customer action, because RDS automatically applies mandatory updates after their apply date during a maintenance window.
- If the question says test a Multi-AZ failover, think reboot with failover, because it simulates a failure of the primary.
- If the question says an RDS DB instance cannot be deleted, think deletion protection, because it blocks deletion until turned off.
- If the question says react to RDS instance state changes, think an EventBridge rule, because it matches RDS events and invokes targets.
- If the question says an app still uses the old database after a snapshot restore, think the new instance endpoint, because a restore creates a new DB instance.
- If the question says a Single-AZ database stalls when a snapshot starts, think the brief snapshot I/O suspension.
- If the question says storage autoscaling did not grow storage again, think its limits, because it waits for storage optimization and allows fewer than four changes in 24 hours.
- If the question says automated backups are missing, think the instance state, because RDS backs up only an available instance.
- If the question says keep query metrics for months, think Database Insights retention, because the free period is 7 days.

### Remember

- Aurora console restores create the writer automatically; CLI and API restores require a separate primary DB instance.
- Optional RDS operating system updates require customer action.

> **Trap:** Restoring an Aurora cluster through the CLI does not create its primary DB instance.
