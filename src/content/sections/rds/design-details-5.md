---
title: Recovery points and snapshot behavior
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
---
RDS recovery uses backups and transaction logs to restore an instance to an available time, while snapshots provide copies for restore or export. Check the latest available recovery time and allow for snapshot copies or loading to finish when planning recovery.

### How it works

1. RDS uploads DB instance transaction logs to Amazon S3 every five minutes. `LatestRestorableTime` reports the latest available recovery time.
2. Point-in-time recovery creates a new DB instance and leaves the source unchanged.
3. Supported RDS DB instances can replicate snapshots and transaction logs to another Region. This automated backup replication does not support Multi-AZ DB clusters. A cross-Region DB snapshot copy can take hours, depending on the Regions and amount of data.
4. An RDS snapshot restore can become available while data continues loading from Amazon S3. Accessing data that has not loaded yet downloads it from S3.
5. Automated RDS backups and manual DB snapshots use Amazon S3 for backup storage.

### Exam cues

- If the question says restore an RDS DB instance to the latest available point after an incident, think `LatestRestorableTime`, because transaction logs upload every five minutes and the latest recovery time may not be the current time.
- If the question says replicate automated backups to another Region for a Multi-AZ DB cluster, think that native RDS DB instance backup replication is not supported for that cluster type.
- If the question says a cross-Region RDS snapshot copy must be ready quickly, think about copy duration, because a copy can take hours depending on the Regions and data size.
- If the question says an RDS snapshot restore is available but some queries are slow, think lazy loading, because data can still be downloading from S3 when accessed.

### Remember

- `LatestRestorableTime` is the latest available recovery time; transaction log uploads occur every five minutes.
- Point-in-time recovery creates a new DB instance and leaves the source unchanged.
- Cross-Region snapshot copies can take hours.
- RDS backups and DB snapshots use Amazon S3 for backup storage.

> **Trap:** Do not assume `LatestRestorableTime` is the current time; transaction logs upload every five minutes.
