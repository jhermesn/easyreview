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
  - id: retention-range
    text: An RDS DB instance backup retention period can be 0 to 35 days; 0 disables automated backups but cannot be set on an instance with read replicas.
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
  - id: cluster-pitr
    text: "RDS DB cluster point-in-time recovery (RestoreDBClusterToPointInTime) creates a new DB cluster restored to an available time within its backup retention period."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_RestoreDBClusterToPointInTime.html
  - id: aws-backup-scheduled
    text: "AWS Backup can schedule periodic RDS snapshot backups under a backup plan."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/rds-backup.html
  - id: aws-backup-retention
    text: "AWS Backup snapshot retention can exceed the 35-day maximum for continuous backups."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: backup-instance-engine
    text: "For Multi-AZ SQL Server deployments, RDS takes automated backups from the primary."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ManagingAutomatedBackups.html
  - id: backup-standby-engines
    text: "For Multi-AZ RDS DB instances running MariaDB, MySQL, Oracle or PostgreSQL, automated backups use the standby without suspending primary I/O."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ManagingAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow
  - id: daily-backup-window
    text: "Amazon RDS runs automated backups daily in a preferred backup window. If no window is specified when the database is created, RDS assigns one; a backup can continue beyond the window until it completes."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ManagingAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow
  - id: aurora-manual-retention
    text: "An Aurora DB cluster snapshot can preserve data beyond the automated backup retention period, has no expiration, and can be restored to a new DB cluster."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.Backup
  - id: aurora-retention-range
    text: "The automated backup retention of an Aurora DB cluster can be set from 1 to 35 days."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html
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
      35 days, with 0 disabling automated backups. An instance with read replicas cannot use 0.
    facts:
      - retention-defaults
      - retention-range
  - id: rds-023
    q: An RDS DB instance is about to be deleted, but a team needs a recovery copy afterwards. Which
      backups should it preserve?
    a: Create or keep a manual or final snapshot. These survive instance deletion. Explicitly retain
      automated backups if their recovery window is also needed.
    facts:
      - manual-snapshots
      - retain-automated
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
  - id: rds-097
    q: "An Amazon RDS DB instance hosts several databases. Can a manual DB snapshot back up only one selected database?"
    a: "No. A DB snapshot covers the DB instance storage, including its databases."
    facts: [backup-scope]
  - id: rds-125
    q: "How does Amazon RDS DB cluster point-in-time recovery (RestoreDBClusterToPointInTime) restore data?"
    a: "It creates a new DB cluster restored to an available time within the source cluster's backup retention period, leaving the source cluster unchanged."
    facts: [cluster-pitr]
  - id: rds-141
    q: "How can a team schedule Amazon RDS snapshots with AWS Backup?"
    a: "Configure periodic snapshots in an AWS Backup plan."
    facts: [aws-backup-scheduled]
  - id: rds-142
    q: "Can AWS Backup retain Amazon RDS snapshots longer than the continuous backup window?"
    a: "Yes. Snapshot retention can exceed the 35-day continuous backup maximum."
    facts: [aws-backup-retention]
  - id: rds-158
    q: "Where does Amazon RDS take automated backups for Multi-AZ DB instances running SQL Server, MariaDB, MySQL, Oracle or PostgreSQL?"
    a: "SQL Server backups come from the primary. MariaDB, MySQL, Oracle and PostgreSQL backups use the standby without suspending primary I/O."
    facts: [backup-instance-engine, backup-standby-engines]
  - id: rds-164
    q: "An Amazon Aurora application must retain a recovery copy beyond its automated backup retention period. What should the team create?"
    a: "A manual DB cluster snapshot. It does not expire and can restore a new DB cluster."
    facts: [aurora-manual-retention]
  - id: rds-200
    q: "What is the longest automated backup retention of an Aurora DB cluster?"
    a: "35 days. The shortest is 1 day."
    facts: [aurora-retention-range]
revised:
  - date: 2026-12-17
    note: An RDS DB instance with read replicas cannot set backup retention to zero.
    cards: [rds-021]
  - date: 2026-12-17
    note: "Multi-AZ automated backup behavior is scoped to DB instances and distinguishes standby-backed engines from SQL Server."
    cards: [rds-158]
---

RDS backups provide earlier copies of a database for recovery after a data error. Point-in-time recovery (PITR) combines backups and transaction logs, which record database changes, to recover to an available time within the retention window. The backup guide describes backups of the whole DB instance.

### How it works

1. Set automated backup retention and the preferred daily backup window. RDS assigns a window if none is chosen at creation. A running backup can finish after the window ends. A retention value of 0 disables automated backups for a DB instance, but cannot be set while it has read replicas; changing between 0 and a nonzero value causes an outage.
2. Use PITR to restore to an available time before the error. RDS restores to a new DB instance or DB cluster (`RestoreDBClusterToPointInTime`) without altering the source.
3. Preserve a manual or final snapshot when deleting an instance if you need a lasting recovery copy. Automated backups require an explicit retain choice to survive deletion for their retention period.
4. Aurora keeps continuous, incremental automated backups that cannot be disabled. For retention beyond that window, create a manual DB cluster snapshot; it does not expire and restores to a new cluster.
5. For Multi-AZ DB instances running MariaDB, MySQL, Oracle or PostgreSQL, automated backups use the standby without suspending primary I/O. SQL Server backups use the primary.

### Exam cues

- If the question says keep an Aurora recovery copy beyond automated backup retention, think a manual DB cluster snapshot, because these snapshots do not expire.
- If the question says compare automated backups for Multi-AZ SQL Server and MySQL, think primary for SQL Server and standby for MySQL, because RDS selects the backup source by engine.
- If the question says can AWS Backup retain Amazon RDS snapshots longer than the continuous backup window, think yes. Snapshot retention can exceed the 35-day continuous backup maximum, because aWS Backup snapshot retention can exceed the 35-day maximum for continuous backups.
- If the question says how can a team schedule Amazon RDS snapshots with AWS Backup, think configure periodic snapshots in an AWS Backup plan, because aWS Backup can schedule periodic RDS snapshot backups under a backup plan.
- If the question says an accidental deletion has reached the Multi-AZ standby, think PITR before the deletion, because synchronous replication also copies unwanted changes.
- If the question says recover a deleted DB instance after its automated backups are gone, think a retained manual or final snapshot, because those copies are independent of instance deletion.
- If the question says restore without overwriting the source, think PITR, because it creates another DB instance.

### Remember

- DB instance retention: 0 to 35 days, except that an instance with read replicas cannot use 0. Multi-AZ DB cluster retention: 1 to 35 days.
- New DB instance defaults: one day through API/CLI, seven days through the console.
- Automated backups and manual DB snapshots cover DB instance storage, rather than a selected table or database.

> **Trap:** Multi-AZ availability does not supply an earlier database state. A committed mistake is copied to the standby; restore a backup from before the mistake.
