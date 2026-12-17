---
title: "PLACEHOLDER rds/design-details-5"
level: associate
order: 920
facts:
  - id: latest-time
    text: LatestRestorableTime reports the latest available recovery time for an RDS DB instance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: log-upload
    text: RDS uploads DB instance transaction logs to Amazon S3 every five minutes.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: restore-new
    text: With RDS point-in-time recovery, the restored DB instance is new and the source remains unchanged.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: regional-backups
    text: Supported RDS DB instances can replicate snapshots and transaction logs to another Region;
      this automated backup replication is not supported for Multi-AZ DB clusters.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html#USER_ReplicateBackups
  - id: snapshot-lazy-loading
    text: "An RDS snapshot restore can become available while data still loads in the background; accessing data not yet loaded downloads it from Amazon S3."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html#restore_snapshot
  - id: backup-s3-storage
    text: "Automated RDS backups and manually created DB snapshots use Amazon S3 for backup storage."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupStorage
  - id: cross-region-copy-duration
    text: "An RDS cross-Region DB snapshot copy can take hours, depending on the Regions and amount of data."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html
  - id: aurora-snapshot-export
    text: Aurora can export data from automated or manual DB cluster snapshots to Amazon S3.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html
  - id: aurora-export-no-restore
    text: Aurora cannot restore exported snapshot data from S3 into a new DB cluster.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.Considerations.html
  - id: dms-ongoing
    text: "AWS DMS ongoing replication applies changes from a source database to a target database."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: pitr-window
    text: RDS point-in-time recovery restores a DB instance to an available time within its backup
      retention period.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: mysql-standby-snapshot
    text: "For a Multi-AZ RDS for MySQL DB instance, snapshots use the standby without suspending I/O on the primary."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateSnapshot.html
cards:
  - id: rds-022
    q: An RDS team wants to restore to the current second after an incident. Which value must it check
      first?
    a: LatestRestorableTime. RDS uploads transaction logs every five minutes, so the latest available
      recovery point can lag the current time. Recovery creates a new instance.
    facts:
      - latest-time
      - log-upload
      - restore-new
  - id: rds-024
    q: Can an RDS Multi-AZ DB cluster use the same native cross-Region automated backup replication
      feature as a supported RDS DB instance?
    a: No. That feature replicates DB instance snapshots and transaction logs, but does not support
      Multi-AZ DB clusters.
    trap: true
    facts:
      - regional-backups
  - id: rds-087
    q: "An Amazon RDS snapshot restore is available, but queries touching some data are slow. What recovery behavior should the team account for?"
    a: "Lazy loading. Data continues loading from Amazon S3 after the instance becomes available, and access to unloaded data triggers a download."
    facts: [snapshot-lazy-loading]
  - id: rds-091
    q: "Which AWS storage service holds Amazon RDS automated backups and manual DB snapshots?"
    a: "Amazon S3. RDS uses it for backup storage."
    facts: [backup-s3-storage]
  - id: rds-111
    q: "Does scheduling an RDS snapshot every hour guarantee an hourly recovery point in another Region?"
    a: "No. Cross-Region snapshot copies can take hours to complete."
    facts: [cross-region-copy-duration]
  - id: rds-132
    q: Can an Aurora snapshot export to Amazon S3 be restored directly as a DB cluster?
    a: No. Aurora exports snapshot data for analysis, but the exported data cannot restore a DB cluster.
    trap: true
    facts: [aurora-snapshot-export, aurora-export-no-restore]
  - id: rds-135
    q: "Does AWS DMS ongoing replication replace a historical RDS backup for point-in-time recovery?"
    a: "No. Ongoing replication applies source changes to the target; use a backup for historical recovery."
    facts: [dms-ongoing, pitr-window]
  - id: rds-146
    q: "Does an RDS for MySQL Multi-AZ DB instance snapshot suspend primary I/O?"
    a: "No. The backup is taken from the standby."
    facts: [mysql-standby-snapshot]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
