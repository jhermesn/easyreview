---
title: Snapshot exports and replication behavior
level: associate
order: 930
facts:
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
Aurora snapshot exports send snapshot data to Amazon S3, while AWS DMS ongoing replication applies source changes to a target. Neither behavior is the same as restoring an RDS DB instance to a point in time.

### How it works

1. Aurora can export data from automated or manual DB cluster snapshots to Amazon S3. The exported data cannot restore a new DB cluster.
2. AWS DMS ongoing replication applies changes from a source database to a target database.
3. RDS point-in-time recovery restores a DB instance to an available time within its backup retention period.
4. For a Multi-AZ RDS for MySQL DB instance, snapshots use the standby without suspending I/O on the primary.

### Exam cues

- If the question says restore an Aurora DB cluster directly from an S3 snapshot export, think no, because exported snapshot data cannot restore a new cluster.
- If the question says AWS DMS ongoing replication provides historical RDS recovery, think no, because it applies source changes to a target; RDS point-in-time recovery restores within the backup retention period.
- If the question says whether a Multi-AZ RDS for MySQL DB instance snapshot suspends primary I/O, think no, because the snapshot uses the standby.

### Remember

- Aurora snapshot exports can be made from automated or manual DB cluster snapshots, but the exported data cannot restore a new cluster.
- AWS DMS ongoing replication applies source changes to a target.
- RDS point-in-time recovery is limited to an available time within the backup retention period.
- A Multi-AZ RDS for MySQL DB instance snapshot uses the standby without suspending primary I/O.

> **Trap:** Do not confuse an Aurora snapshot export or AWS DMS ongoing replication with RDS point-in-time recovery. Exported data cannot restore a new cluster, and DMS applies changes to a target.
