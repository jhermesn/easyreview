---
title: Cross-Region copies and PITR limits
level: associate
order: 40
facts:
  - id: regional-copy
    text: AWS Backup can copy supported backups to other Regions on demand or through backup plan copy
      actions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html
  - id: regional-support
    text: Cross-Region and cross-account copy support depends on resource type and Region.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-feature-availability.html#features-by-resource
  - id: regional-incremental
    text: The first copy to a new Region is full; later copies are generally incremental if the service
      supports incremental backups.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html
  - id: ebs-copy-key
    text: For EBS, changing the destination vault encryption key causes a full copy; subsequent copies
      to the same vault and key remain incremental.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html
  - id: copy-encryption
    text: Cross-Region and cross-account copies of resources fully managed by AWS Backup use the destination vault key. A same-account cross-Region EBS copy into an aws/backup vault uses the destination Region's default EBS key, which can be changed. Copies of unencrypted Aurora, DocumentDB and Neptune clusters stay unencrypted.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html#copy-encryption
  - id: continuous-copy
    text: A continuous backup rule with a supported copy action produces periodic snapshot copies at the
      rule frequency.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery-copying.html
  - id: copy-no-pitr
    text: Cross-Region and cross-account copies of continuous backups are snapshots without destination PITR; SQL Server and Oracle database cloud copies must be copied back to the local vault for PITR.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery-copying.html
  - id: no-on-demand-continuous
    text: AWS Backup does not support on-demand copies of continuous backups.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery-copying.html
  - id: cold-region-limit
    text: Backups in cold storage cannot be copied across Regions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/recov-point-create-a-copy.html
  - id: aurora-replication-limit
    text: Native automated replication across Regions is unavailable for Aurora DB cluster snapshots and transaction logs.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.Retaining.html#Aurora.Managing.Backups.Retaining.Limits
  - id: aurora-backup-copy
    text: AWS Backup supports cross-Region Aurora snapshot copies, including simultaneous cross-account
      and cross-Region copy.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-feature-availability.html#features-by-resource
  - id: aurora-copy-delay
    text: Cross-Region Aurora snapshot copies can take hours and RDS can queue copy requests when many are in progress.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-copy-snapshot.html#aurora-copy-snapshot.Limitations
  - id: rds-option-group
    text: AWS Backup does not copy or set an RDS option group in a cross-Region copy, and an existing
      destination group does not help; if the source group has persistent or permanent options such as
      TDE, the copy job fails, so use RDS CopyDBSnapshot with a destination option group instead.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html
diagrams:
  - id: backup-continuous-copy
    title: Continuous source, snapshot destination
    width: 1000
    height: 230
    nodes:
      - id: source
        label: Continuous backup
        sub: Source Region
        icon: backup
        x: 25
        y: 90
        w: 250
        h: 86
        tone: storage
        info: The source provides point-in-time recovery within its retention period.
      - id: snapshot
        label: Snapshot copy
        sub: Destination Region
        icon: backup
        x: 375
        y: 90
        w: 250
        h: 86
        tone: storage
        info: A supported rule copy action creates a periodic snapshot without PITR history.
      - id: restore
        label: Restore job
        sub: Captured state
        icon: backup
        x: 725
        y: 90
        w: 250
        h: 86
        tone: storage
        info: Restore the copied snapshot to the state captured when it was created.
    edges:
      - from: source
        to: snapshot
        step: 1
        label: rule copy
      - from: snapshot
        to: restore
        step: 2
        label: restore
    steps:
      - The continuous rule creates and copies a snapshot at its configured frequency.
      - The destination restores the snapshot state, without point-in-time recovery.
cards:
  - id: backup-001
    q: A team copies AWS Backup continuous backups to another Region and expects point-in-time recovery
      there. Is that supported?
    a: No. Supported copy actions create periodic snapshots without destination PITR. Check the resource
      and Region support before configuring the copy. For SQL Server and Oracle database cloud copies,
      copy back to the local vault for PITR.
    trap: true
    facts:
      - continuous-copy
      - copy-no-pitr
      - regional-support
  - id: backup-024
    q: An Aurora disaster recovery design proposes native RDS automated backup replication to another
      Region. What backup-copy approach fits Aurora?
    a: Use supported AWS Backup Aurora snapshot copies. Native automated replication across Regions is unavailable for Aurora cluster snapshots and logs.
    facts:
      - aurora-replication-limit
      - aurora-backup-copy
  - id: backup-025
    q: Why might an AWS Backup EBS copy become full after changing the destination encryption key?
    a: Changing the destination vault key causes a full EBS copy. Repeated copies to the same vault and
      key can remain incremental.
    facts:
      - ebs-copy-key
  - id: backup-027
    q: Can AWS Backup create an on-demand cross-Region copy of a continuous backup?
    a: No. Use a supported copy action in a continuous backup rule to create periodic snapshot copies.
    trap: true
    facts:
      - no-on-demand-continuous
      - continuous-copy
  - id: backup-033
    q: An Aurora recovery plan needs a fresh snapshot in another Region. Why must it account for copy delays?
    a: Cross-Region copies can take hours and may queue, delaying the availability of the newer recovery point.
    facts: [aurora-copy-delay]
revised:
  - date: 2026-12-17
    note: An EBS cross-Region copy into an aws/backup vault can use a changed default EBS key instead of aws/ebs.
    cards: []
  - date: 2026-12-03
    note: SQL Server and Oracle database cloud copies require copying back to the local vault for PITR, so the PITR restriction applies to the cloud copy.
    cards: [backup-001]
  - date: 2026-12-09
    note: An RDS cross-Region copy by AWS Backup fails when the source option group has persistent or permanent options such as TDE, even if a matching group exists in the destination; use RDS CopyDBSnapshot with a destination option group.
---

Cross-Region copies keep AWS Backup recovery points, or saved backups, outside the source Region. A cross-Region or cross-account copy of a continuous backup is a snapshot of the resource, without destination point-in-time recovery (PITR).

SQL Server and Oracle database continuous backups stay in the backup appliance's local vault. Their cloud copies are snapshots without cloud-vault PITR; to use PITR from a cloud copy, copy it back to the local vault first.

### How it works

1. Check copy support for the resource type and both Regions. Choose a destination vault and configure its encryption-key access.
2. Add a copy action to the backup rule, or copy an eligible existing snapshot on demand. Continuous backups require a rule copy action; on-demand continuous copies are unsupported.
3. For a continuous rule, AWS Backup takes and copies snapshots at the rule frequency. Destination copies restore to their captured state, without PITR.
4. The first regional copy is full. Later copies are generally incremental when supported. For EBS, changing the destination vault key causes another full copy.

### Exam cues

- If the question says a copied continuous backup must support PITR in another Region, think snapshot limitation, because the copied recovery point has no PITR history.
- If the question says Aurora needs backups in another Region, think supported AWS Backup snapshot copies, because native cross-Region automated snapshot-and-log replication is unsupported for Aurora clusters.
- If the question says a remote Aurora recovery point must be fresh, account for copy time and queues, because a newer snapshot is not available until its copy completes.
- If the question says an RDS copy fails because of persistent database options such as TDE, think RDS `CopyDBSnapshot` with an option group in the destination Region, because AWS Backup does not copy or specify an option group and a matching destination group does not prevent the failure.

### Remember

- Copy support varies by resource and Region.
- Backups already in cold storage cannot be copied across Regions.
- Copies generally use the destination vault key. Copies of unencrypted Aurora, DocumentDB, and Neptune clusters remain unencrypted.

> **Trap:** An Aurora AWS Backup copy and native RDS automated backup replication are different mechanisms. Aurora supports the snapshot-copy path; that copy does not gain PITR.
