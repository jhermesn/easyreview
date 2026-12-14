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

### Remember

- Aurora console restores create the writer automatically; CLI and API restores require a separate primary DB instance.
- Optional RDS operating system updates require customer action.

> **Trap:** Restoring an Aurora cluster through the CLI does not create its primary DB instance.
