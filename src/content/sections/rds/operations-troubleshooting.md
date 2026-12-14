---
title: RDS operations and troubleshooting
level: associate
order: 900
facts:
  - id: aurora-pitr-writer
    text: "For an Aurora point-in-time restore, the console creates the writer; CLI and API restores require a separate primary DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-pitr.html
  - id: rds-pg-force-ssl
    text: "For RDS for PostgreSQL, setting rds.force_ssl to 1 in the DB parameter group requires TLS connections."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Concepts.General.SSL.html
  - id: mandatory-optional-os
    text: "RDS applies mandatory operating system updates after their apply date during a maintenance window; optional operating system updates require customer action."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
  - id: dms-ongoing
    text: "AWS DMS ongoing replication applies changes from a source database to a target database."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
cards:
  - id: rds-134
    q: "An Aurora point-in-time restore uses the CLI. How is its writer created?"
    a: "Create the primary DB instance separately. The console creates it automatically."
    facts: [aurora-pitr-writer]
  - id: rds-136
    q: "How can a team require TLS for RDS for PostgreSQL connections?"
    a: "Set rds.force_ssl to 1 in the DB parameter group."
    facts: [rds-pg-force-ssl]
  - id: rds-140
    q: "How do mandatory and optional RDS operating system updates differ?"
    a: "RDS applies a mandatory update after its apply date during a maintenance window. Customers must apply optional updates."
    facts: [mandatory-optional-os]
  - id: rds-152
    q: "A team is configuring AWS DMS ongoing replication between databases. What does the replication task apply to the target?"
    a: "Changes from the source database. AWS DMS ongoing replication applies source changes to the target database."
    facts: [dms-ongoing]
---
RDS operations include completing Aurora restores, configuring encrypted connections, scheduling operating system updates and applying database changes with AWS DMS.

### How it works

1. For an Aurora point-in-time restore through the CLI or API, create the primary DB instance separately. The console creates the writer automatically.
2. Require TLS for RDS for PostgreSQL by setting `rds.force_ssl` to `1` in the DB parameter group.
3. Plan for mandatory operating system updates after their apply date during a maintenance window. Apply optional updates through customer action.
4. Use AWS DMS ongoing replication to apply source database changes to a target database.

### Exam cues

- If the question says an Aurora CLI restore needs a writer, think create the primary DB instance separately, because the CLI restore does not create it.
- If the question says require TLS for RDS for PostgreSQL, think `rds.force_ssl=1`, because that DB parameter requires TLS connections.
- If the question says an optional RDS operating system update is pending, think customer action, because RDS automatically applies mandatory updates after their apply date during a maintenance window.
- If the question says apply ongoing source database changes to a target, think AWS DMS ongoing replication, because it applies those changes.

### Remember

- Aurora console restores create the writer automatically; CLI and API restores require a separate primary DB instance.
- Optional RDS operating system updates require customer action.

> **Trap:** Restoring an Aurora cluster through the CLI does not create its primary DB instance.
