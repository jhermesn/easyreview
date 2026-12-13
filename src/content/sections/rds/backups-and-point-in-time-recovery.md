---
title: Backups and point-in-time recovery
level: associate
order: 30
facts:
  - id: backup-scope
    text: "RDS backups and manual DB snapshots cover the DB instance storage, rather than only a selected database."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups
  - id: pitr-window
    text: RDS point-in-time recovery restores a DB instance to an available time within its backup
      retention period.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: restore-new
    text: With RDS point-in-time recovery, the restored DB instance is new and the source remains unchanged.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: log-upload
    text: RDS uploads DB instance transaction logs to Amazon S3 every five minutes.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: latest-time
    text: LatestRestorableTime reports the latest available recovery time for an RDS DB instance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: retention-range
    text: An RDS DB instance backup retention period can be 0 to 35 days; 0 disables automated backups.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html#USER_WorkingWithAutomatedBackups.BackupRetention
  - id: retention-defaults
    text: For a newly created RDS DB instance, backup retention defaults to one day through the API or
      CLI and seven days through the console.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html#USER_WorkingWithAutomatedBackups.BackupRetention
  - id: cluster-retention
    text: A Multi-AZ DB cluster backup retention period can be 1 to 35 days.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html#USER_WorkingWithAutomatedBackups.BackupRetention
  - id: retention-outage
    text: Changing RDS DB instance backup retention between 0 and a nonzero value causes an outage.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html#USER_WorkingWithAutomatedBackups.BackupRetention
  - id: manual-snapshots
    text: Manual and final RDS snapshots survive deletion of the DB instance independently of automated
      backups.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups
  - id: retain-automated
    text: Deleting an RDS DB instance deletes automated backups unless the user chooses to retain them
      for the retention period.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups
  - id: regional-backups
    text: Supported RDS DB instances can replicate snapshots and transaction logs to another Region;
      this automated backup replication is not supported for Multi-AZ DB clusters.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html#USER_ReplicateBackups
  - id: standby-replicates
    text: RDS Multi-AZ DB instance replication copies database changes synchronously to the standby.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html#Concepts.MultiAZSingleStandby
  - id: free-backup-storage
    text: "RDS includes free backup storage up to 100 percent of the total provisioned database storage in the account for each Region, covering DB snapshots and DB cluster snapshots."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups
  - id: aurora-no-disable
    text: "Aurora automated backups cannot be turned off; the cluster keeps continuous, incremental backups for its retention period (by default 1 day when the cluster is created through the CLI or API, 7 days through the console)."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.Backup
  - id: mysql-s3-import
    text: "RDS for MySQL can create a new DB instance from backup files that you upload to Amazon S3."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html#MySQL.Procedural.Importing
  - id: snapshot-incremental
    text: "The first snapshot of a DB instance holds the full database; later snapshots of it store only the data changed since the most recent snapshot."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html
  - id: snapshots-outlive-instance
    text: "Final and manual DB snapshots are kept after the DB instance is deleted, independent of the backup retention period; automated backups are deleted with the instance unless you choose to retain them."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html
  - id: snapshot-lazy-loading
    text: "An RDS snapshot restore can become available while data still loads in the background; accessing data not yet loaded downloads it from Amazon S3."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html#restore_snapshot
  - id: backup-s3-storage
    text: "Automated RDS backups and manually created DB snapshots use Amazon S3 for backup storage."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupStorage
  - id: cross-region-copy-duration
    text: "An RDS cross-Region DB snapshot copy can take hours, depending on the Regions and amount of data."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html
  - id: cluster-pitr
    text: "RDS DB cluster point-in-time recovery (RestoreDBClusterToPointInTime) creates a new DB cluster restored to an available time within its backup retention period."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_RestoreDBClusterToPointInTime.html
  - id: aurora-snapshot-export
    text: Aurora can export data from automated or manual DB cluster snapshots to Amazon S3.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html
  - id: aurora-export-no-restore
    text: Aurora cannot restore exported snapshot data from S3 into a new DB cluster.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.Considerations.html
  - id: aurora-pitr-writer
    text: "For an Aurora point-in-time restore, the console creates the writer; CLI and API restores require a separate primary DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-pitr.html
  - id: dms-ongoing
    text: "AWS DMS ongoing replication applies changes from a source database to a target database."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: aws-backup-scheduled
    text: "AWS Backup can schedule periodic RDS snapshot backups under a backup plan."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/rds-backup.html
  - id: aws-backup-retention
    text: "AWS Backup snapshot retention can exceed the 35-day maximum for continuous backups."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: mysql-standby-snapshot
    text: "For a Multi-AZ RDS for MySQL DB instance, snapshots use the standby without suspending I/O on the primary."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateSnapshot.html
cards:
  - id: rds-007
    q: An accidental table deletion is committed on an RDS Multi-AZ DB instance. Is failover sufficient
      to recover the earlier data?
    a: No. The deletion is copied to the standby. Use point-in-time recovery to create a new DB instance
      from an available time before the deletion.
    trap: true
    facts:
      - standby-replicates
      - pitr-window
      - restore-new
  - id: rds-021
    q: What are the automated backup retention defaults for a newly created RDS DB instance?
    a: One day through the API or CLI; seven days through the console. DB instance retention can be 0 to
      35 days, with 0 disabling automated backups.
    facts:
      - retention-defaults
      - retention-range
  - id: rds-022
    q: An RDS team wants to restore to the current second after an incident. Which value must it check
      first?
    a: LatestRestorableTime. RDS uploads transaction logs every five minutes, so the latest available
      recovery point can lag the current time. Recovery creates a new instance.
    facts:
      - latest-time
      - log-upload
      - restore-new
  - id: rds-023
    q: An RDS DB instance is about to be deleted, but a team needs a recovery copy afterwards. Which
      backups should it preserve?
    a: Create or keep a manual or final snapshot. These survive instance deletion. Explicitly retain
      automated backups if their recovery window is also needed.
    facts:
      - manual-snapshots
      - retain-automated
  - id: rds-024
    q: Can an RDS Multi-AZ DB cluster use the same native cross-Region automated backup replication
      feature as a supported RDS DB instance?
    a: No. That feature replicates DB instance snapshots and transaction logs, but does not support
      Multi-AZ DB clusters.
    trap: true
    facts:
      - regional-backups
  - id: rds-061
    q: "A team needs to choose an RDS backup retention period for point-in-time recovery. What determines the available recovery window?"
    a: "The backup retention period. Point-in-time recovery restores an instance to an available time within that period."
    facts: [pitr-window]
  - id: rds-068
    q: "Can you set the backup retention of an Aurora cluster to 0 to turn automated backups off?"
    a: "No. Aurora automated backups cannot be disabled; only RDS DB instances can set retention to 0."
    trap: true
    facts: [aurora-no-disable]
  - id: rds-069
    q: "A team needs to recover an RDS DB instance after an accidental change. What does point-in-time recovery create?"
    a: "A new DB instance restored to an available time within the backup retention period. The source is unchanged."
    facts: [pitr-window, restore-new]
  - id: rds-080
    q: "A team deletes an RDS DB instance without choosing to retain automated backups. What happens to its automated backups and to its manual DB snapshots?"
    a: "Automated backups are **deleted** with the instance. Manual and final snapshots are **kept** until you delete them."
    trap: true
    facts: [snapshots-outlive-instance]
  - id: rds-087
    q: "An Amazon RDS snapshot restore is available, but queries touching some data are slow. What recovery behavior should the team account for?"
    a: "Lazy loading. Data continues loading from Amazon S3 after the instance becomes available, and access to unloaded data triggers a download."
    facts: [snapshot-lazy-loading]
  - id: rds-091
    q: "Which AWS storage service holds Amazon RDS automated backups and manual DB snapshots?"
    a: "Amazon S3. RDS uses it for backup storage."
    facts: [backup-s3-storage]
  - id: rds-097
    q: "An Amazon RDS DB instance hosts several databases. Can a manual DB snapshot back up only one selected database?"
    a: "No. A DB snapshot covers the DB instance storage, including its databases."
    facts: [backup-scope]
  - id: rds-111
    q: "Does scheduling an RDS snapshot every hour guarantee an hourly recovery point in another Region?"
    a: "No. Cross-Region snapshot copies can take hours to complete."
    facts: [cross-region-copy-duration]
  - id: rds-125
    q: "How does Amazon RDS DB cluster point-in-time recovery (RestoreDBClusterToPointInTime) restore data?"
    a: "It creates a new DB cluster restored to an available time within the source cluster's backup retention period, leaving the source cluster unchanged."
    facts: [cluster-pitr]
  - id: rds-132
    q: Can an Aurora snapshot export to Amazon S3 be restored directly as a DB cluster?
    a: No. Aurora exports snapshot data for analysis, but the exported data cannot restore a DB cluster.
    trap: true
    facts: [aurora-snapshot-export, aurora-export-no-restore]
  - id: rds-134
    q: "An Aurora point-in-time restore uses the CLI. How is its writer created?"
    a: "Create the primary DB instance separately. The console creates it automatically."
    facts: [aurora-pitr-writer]
  - id: rds-135
    q: "Does AWS DMS ongoing replication replace a historical RDS backup for point-in-time recovery?"
    a: "No. Ongoing replication applies source changes to the target; use a backup for historical recovery."
    facts: [dms-ongoing, pitr-window]
  - id: rds-141
    q: "How can a team schedule Amazon RDS snapshots with AWS Backup?"
    a: "Configure periodic snapshots in an AWS Backup plan."
    facts: [aws-backup-scheduled]
  - id: rds-142
    q: "Can AWS Backup retain Amazon RDS snapshots longer than the continuous backup window?"
    a: "Yes. Snapshot retention can exceed the 35-day continuous backup maximum."
    facts: [aws-backup-retention]
  - id: rds-146
    q: "Does an RDS for MySQL Multi-AZ DB instance snapshot suspend primary I/O?"
    a: "No. The backup is taken from the standby."
    facts: [mysql-standby-snapshot]
---

RDS backups provide earlier copies of a database for recovery after a data error. Point-in-time recovery (PITR) combines backups and transaction logs, which record database changes, to recover to an available time within the retention window. The backup guide describes backups of the whole DB instance.

### How it works

1. Set automated backup retention. A value of 0 disables automated backups for a DB instance; changing between 0 and a nonzero value causes an outage.
2. RDS stores automated backups and manual DB snapshots in Amazon S3, and uploads transaction logs every five minutes. Check `LatestRestorableTime` before selecting a recovery point.
3. Use PITR to restore to an available time before the error. RDS restores to a new DB instance or DB cluster (`RestoreDBClusterToPointInTime`) without altering the source.
4. Preserve a manual or final snapshot when deleting an instance if you need a lasting recovery copy. Automated backups require an explicit retain choice to survive deletion for their retention period.
5. For supported DB instances, cross-Region automated backup replication copies snapshots and transaction logs to a destination Region. Multi-AZ DB clusters do not support this feature.
6. A snapshot restore can be available before all data has loaded from Amazon S3. Include this background loading and its effect on queries when assessing recovery readiness.

### Exam cues

- If the question says does an RDS for MySQL Multi-AZ DB instance snapshot suspend primary I/O, think no. The backup is taken from the standby, because for a Multi-AZ RDS for MySQL DB instance, snapshots use the standby without suspending I/O on the primary.

- If the question says can AWS Backup retain Amazon RDS snapshots longer than the continuous backup window, think yes. Snapshot retention can exceed the 35-day continuous backup maximum, because aWS Backup snapshot retention can exceed the 35-day maximum for continuous backups.

- If the question says how can a team schedule Amazon RDS snapshots with AWS Backup, think configure periodic snapshots in an AWS Backup plan, because aWS Backup can schedule periodic RDS snapshot backups under a backup plan.

- If the question says does AWS DMS ongoing replication replace a historical RDS backup for point-in-time recovery, think no. Ongoing replication applies source changes to the target; use a backup for historical recovery, because aWS DMS ongoing replication applies changes from a source database to a target database.

- If the question says an Aurora point-in-time restore uses the CLI. How is its writer created, think create the primary DB instance separately. The console creates it automatically, because for an Aurora point-in-time restore, the console creates the writer; CLI and API restores require a separate primary DB instance.

- If the question says restore an Aurora cluster, think a DB cluster snapshot, because exported snapshot data in S3 cannot restore a cluster.

- If the question says an hourly RDS snapshot schedule guarantees an hourly cross-Region recovery point, think copy completion time, because a copy can take hours.
- If the question says an accidental deletion has reached the Multi-AZ standby, think PITR before the deletion, because synchronous replication also copies unwanted changes.
- If the question says recover a deleted DB instance after its automated backups are gone, think a retained manual or final snapshot, because those copies are independent of instance deletion.
- If the question says restore without overwriting the source, think PITR, because it creates another DB instance.

### Remember

- DB instance retention: 0 to 35 days. Multi-AZ DB cluster retention: 1 to 35 days.
- New DB instance defaults: one day through API/CLI, seven days through the console.
- Transaction log upload interval: five minutes. Use the actual `LatestRestorableTime` for recovery.
- Automated backups and manual DB snapshots cover DB instance storage, rather than a selected table or database.

> **Trap:** Multi-AZ availability does not supply an earlier database state. A committed mistake is copied to the standby; restore a backup from before the mistake.
