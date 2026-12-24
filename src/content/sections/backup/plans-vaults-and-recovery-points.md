---
title: Plans, vaults, and recovery points
level: associate
order: 10
facts:
  - id: plan-purpose
    text: A backup plan defines when AWS Backup backs up assigned resources and how long it retains
      their backups.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/about-backup-plans.html
  - id: rule-settings
    text: A backup rule specifies a schedule, start and completion windows, target vault, lifecycle, and
      optional copy actions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/creating-a-backup-plan.html
  - id: resource-selection
    text: Backup plan resource assignments can select resource types or use tags and conditions; local
      assignments can target individual resource ARNs.
    source: https://docs.aws.amazon.com/aws-backup/latest/APIReference/API_BackupSelection.html
  - id: vault-container
    text: A backup vault is a container that stores and organizes backups, also called recovery points.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/vaults.html
  - id: vault-encryption
    text: The vault KMS key encrypts backups with independent AWS Backup encryption; other backups
      inherit encryption from the source service.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html#independent-encryption
  - id: incremental-backups
    text: For supported resource types, the first backup is full and later incremental backups contain
      changes; other resource types use full backups.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/about-backup-plans.html
  - id: snapshot-pitr
    text: Continuous backups support point-in-time recovery, which restores to a chosen time; snapshot
      backups restore the captured state.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: continuous-retention
    text: Continuous backup retention ranges from 1 to 35 days.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: cold-minimum
    text: Backups transitioned to cold storage must remain there for at least 90 days, so deletion must
      be scheduled at least 90 days after transition.
    source: https://docs.aws.amazon.com/aws-backup/latest/APIReference/API_BackupRule.html#Backup-Type-BackupRule-Lifecycle
  - id: overlap-retention
    text: When backup rule start windows overlap, AWS Backup optimizes backups using the rule with the
      longer retention period.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: on-demand
    text: "AWS Backup creates backups automatically through backup plans or manually as on-demand backups."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/creating-a-backup.html
  - id: frequency
    text: "A backup rule can run snapshot backups every hour, 12 hours, day, week or month, or on a cron expression as often as hourly."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html#backup-frequency
  - id: start-window-timing
    text: A backup rule's cron schedule opens the backup start window, and AWS Backup can begin the job at any time during that window.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html#backup-window
  - id: s3-versioning-required
    text: AWS Backup requires Versioning on the source S3 bucket.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/s3-backups.html#s3-backup-versioning
  - id: s3-continuous
    text: Continuous S3 backups provide recovery to a selected time within retention, up to 35 days.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/s3-backups.html#s3-backup-types
  - id: s3-periodic
    text: Periodic S3 backups capture snapshots that can be retained beyond the continuous recovery window.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/s3-backups.html#s3-backup-types
  - id: s3-restore-selection
    text: AWS Backup can restore a whole S3 bucket or selected items into the source, another existing bucket, or a new bucket.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-s3.html#s3-restore-console
  - id: s3-restore-versioning
    text: The destination bucket for an AWS Backup S3 restore must have Versioning enabled.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-s3.html#s3-restore-console
  - id: s3-restore-overwrite
    text: AWS Backup skips existing S3 objects during restore rather than replacing them.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-s3.html#s3-restore-considerations
  - id: ec2-no-reboot
    text: "AWS Backup does not restart EC2 instances during backups."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/working-with-supported-services.html
  - id: organization-policies
    text: "AWS Organizations backup policies centrally create backup plans in accounts throughout an organization."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html#cross-account-management-overview
  - id: pitr-resources
    text: "AWS Backup lists the resource types that support continuous backup and point-in-time recovery, such as Amazon S3, Amazon RDS and Aurora. Amazon EFS is not on the list, so it gets periodic backups."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery.html
  - id: ec2-restore
    text: "One EC2 recovery point restores the whole instance: an AMI, the root and data EBS volumes and settings such as the instance type and key pair. User data is not backed up."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-ec2.html
  - id: snapshot-max
    text: "AWS Backup can store snapshot backups for up to 100 years."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery.html
cards:
  - id: backup-002
    q: What does an AWS Backup plan define, and how are resources selected?
    a: Rules define the schedule, windows, lifecycle, vault, and optional copies. Resource assignments
      select types, tags, or individual resource ARNs.
    facts:
      - plan-purpose
      - rule-settings
      - resource-selection
  - id: backup-015
    q: An AWS Backup design needs recovery to a chosen time within the retention period. Which backup
      type should it use?
    a: Continuous backups for a supported resource type. Snapshot backups restore only their captured
      state.
    facts:
      - snapshot-pitr
  - id: backup-016
    q: Does every AWS Backup recovery point use the encryption key of its vault?
    a: No. Independently encrypted backups use the vault key; other resource types inherit
      source-service encryption.
    trap: true
    facts:
      - vault-encryption
  - id: backup-018
    q: What minimum cold-storage residence and continuous-backup retention should an AWS Backup plan
      account for?
    a: Cold storage requires at least 90 days after transition. Continuous backup retention is 1 to 35
      days.
    facts:
      - cold-minimum
      - continuous-retention
  - id: backup-035
    q: "What is the most frequent snapshot schedule an AWS Backup plan rule supports?"
    a: "Hourly, set as a frequency or with a cron expression. Use an on-demand backup for a one-off copy."
    facts: [frequency, on-demand]
  - id: backup-036
    q: An AWS Backup job started 20 minutes after the time in its rule's cron schedule, inside the rule's start window. Does that delay by itself show a misconfiguration?
    a: No. The cron schedule opens the start window, and AWS Backup can start the job at any point within that window.
    trap: true
    facts: [start-window-timing]
  - id: backup-037
    q: An AWS Backup plan must recover an S3 bucket to a chosen time. What prerequisite and backup type fit?
    a: Enable S3 Versioning and continuous backups. Recovery extends up to 35 days; periodic snapshots support longer retention.
    facts: [s3-versioning-required, s3-continuous, s3-periodic]
  - id: backup-038
    q: AWS Backup must recover selected S3 objects without replacing current objects. What restore options fit?
    a: Use item-level restore into a versioned source, existing, or new bucket. Existing objects are skipped.
    facts: [s3-restore-selection, s3-restore-versioning, s3-restore-overwrite]
  - id: backup-039
    q: "How does AWS Backup protect a running EC2 instance without interrupting it for a reboot?"
    a: "AWS Backup takes the backup without rebooting the instance."
    facts: [ec2-no-reboot]
  - id: backup-040
    q: "How can an organization centrally define AWS Backup plans for multiple accounts?"
    a: "Use AWS Organizations backup policies to create plans in member accounts."
    facts: [organization-policies]
  - id: backup-065
    q: "A design needs an Amazon EFS file system restored to any second in the last week with AWS Backup. Does continuous backup provide this?"
    a: "No. EFS is not a resource type with point-in-time recovery in AWS Backup.\nSchedule frequent periodic backups. The hourly minimum sets the best RPO."
    trap: true
    facts: [pitr-resources, frequency]
  - id: backup-066
    q: "An EC2 instance with several data volumes is lost. Must the team restore each EBS snapshot and rebuild the instance when AWS Backup protected the instance?"
    a: "No. One EC2 recovery point restores the instance with its root and data volumes and main settings.\nReapply user data, because it is not in the backup."
    facts: [ec2-restore]
  - id: backup-072
    q: "A database backup must be kept for years. Can an AWS Backup continuous backup do this?"
    a: "No. Continuous backups last up to 35 days.\nAdd a rule for snapshot backups, which can be kept for years."
    trap: true
    facts: [continuous-retention, snapshot-max]
---

AWS Backup schedules and retains backups for assigned AWS resources. A plan is the timetable, a vault is the storage container, and a recovery point is the saved backup you can restore.

### How it works

1. Create a plan with backup rules. Each rule sets the schedule, start window, completion window, destination vault, and lifecycle. Lifecycle means when a backup changes storage tier or expires. The schedule or cron expression sets when the start window opens, and the job can begin anytime within that window.
2. Assign resources by type, tags, or individual Amazon Resource Names (ARNs), which identify AWS resources. Tags are key-value labels.
3. Choose snapshots for the state captured by each backup, or continuous backups for point-in-time recovery (PITR), which restores to a chosen time within the retention period.
4. AWS Backup stores recovery points in the vault. For resource types that support incremental backups, it saves a full backup first and changes afterward. Other types use full backups.

| Rule setting | Meaning |
|---|---|
| Start window | Time allowed for a job to begin |
| Completion window | Time allowed for a started job to finish |
| Lifecycle | Storage transition and deletion timing |
| Copy action | Additional backup in a destination vault |

### Exam cues

- If the question says back up a running EC2 instance without a reboot, think AWS Backup, because it does not restart the instance.
- If the question says centrally manage backup plans across accounts, think AWS Organizations backup policies, because they create plans in affected accounts.

- If the question says S3 recovery to a chosen time, think Versioning plus continuous AWS Backup, because S3 protection requires Versioning. Use periodic snapshots for longer retention.
- If the question says recover selected S3 data, think item-level restore, because AWS Backup supports a subset of a bucket. Choose a versioned destination; existing objects are skipped.
- If the question says point-in-time recovery for EFS, think periodic backups only, because AWS Backup does not support continuous backup for it.
- If the question says recover a whole server with its disks, think an EC2 recovery point, because it restores the instance and its volumes together.
- If the question says two backup rule start windows overlap, think longer retention, because AWS Backup optimizes overlapping backups under that rule.
- If the question says a scheduled backup starts later than the cron minute, think start window, because the schedule sets when the window opens rather than an exact launch minute.
- If the question says restore to a chosen time, think continuous backups, because snapshots only preserve captured states.

### Remember

- Continuous retention: 1 to 35 days.
- S3 supports both continuous recovery and periodic snapshots. A restore destination also needs Versioning.
- Eligible cold backups must stay cold for at least 90 days. Schedule deletion at least 90 days after transition.
- Backups come from plans or on demand. Most frequent schedule: hourly.

> **Trap:** A vault key does not determine every backup's encryption. Independently encrypted backups use it; other resources inherit source-service encryption.
