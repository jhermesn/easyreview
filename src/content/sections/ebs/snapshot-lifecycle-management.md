---
title: Snapshot lifecycle management
level: associate
order: 40
facts:
  - id: responsibility
    text: AWS does not automatically back up EBS data; create snapshots or configure snapshot automation.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html#ebs-snapshots
  - id: dlm
    text: Data Lifecycle Manager (DLM) automates the lifecycle of EBS snapshots and EBS-backed AMIs. It
      creates them on a schedule, keeps them as long as the policy says and deletes them afterward.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html#snapshot-lifecycle
  - id: tags
    text: A custom DLM snapshot policy selects source volumes or instances using matching tag key-value
      pairs.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#create-snap-policy
  - id: target-instance
    text: A DLM policy targeting an instance creates a multi-volume snapshot set; targeting a volume
      snapshots that volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#create-snap-policy
  - id: retention
    text: DLM snapshot retention can use snapshot count or age; all schedules in a policy share the
      retention type.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#create-snap-policy
  - id: schedule
    text: DLM custom policies support daily, weekly, monthly, yearly or cron schedules; the first run
      begins within an hour after its scheduled UTC time.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#create-snap-policy
  - id: copy-fsr
    text: DLM snapshot policies can configure cross-Region copies, cross-account sharing and FSR in
      selected AZs.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html#create-snap-policy
  - id: owned-only
    text: DLM cannot manage snapshots or AMIs created by other means, and does not manage
      instance-store-backed AMIs.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html#snapshot-lifecycle
  - id: fee
    text: DLM has no additional service charge; storage and other enabled features can still incur
      charges.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html#snapshot-lifecycle
  - id: backup
    text: AWS Backup centrally configures, schedules and monitors backups for EBS and other supported
      AWS services.
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html#backup-and-restore
  - id: app-consistent
    text: DLM pre and post scripts can pause application I/O and flush buffered data before snapshots,
      then resume normal I/O after creation.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/automate-app-consistent-backups.html#automate-app-consistent-backups
  - id: instance-scripts
    text: DLM application-consistent pre and post scripts require snapshot policies targeting instances
      and run through Systems Manager command documents.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/automate-app-consistent-backups.html#automate-app-consistent-backups
  - id: recycle-bin
    text: "Recycle Bin keeps deleted EBS volumes, EBS snapshots and EBS-backed AMIs for a retention period you set, so they can be restored before they are permanently deleted."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html#recycle-bin
  - id: snapshot-archive
    text: "EBS Snapshots Archive costs up to 75 percent less for snapshots kept 90 days or longer and rarely accessed; an archived snapshot must be restored to the standard tier before it can be used."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive.html#snapshot-archive
  - id: volume-error
    text: "An EBS volume in the error state has suffered underlying hardware failure and its data is unrecoverable."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-describing-volumes.html
  - id: restore-backup
    text: "An EBS snapshot can be used to create a replacement volume."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html
  - id: dlm-copy-encryption
    text: "A DLM cross-Region copy rule can encrypt copies of unencrypted snapshots with a KMS key that you choose for the destination Region; the DLM role must have access to that key."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html
  - id: dlm-min-interval
    text: "The shortest interval of a DLM snapshot schedule is one hour."
    source: https://docs.aws.amazon.com/dlm/latest/APIReference/API_CreateRule.html
  - id: archive-tier-place
    text: "Archiving an EBS snapshot moves it to the EBS Snapshots Archive tier; to use it again, you restore it to the standard tier."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive.html
  - id: snapshot-buckets
    text: "EBS snapshots are stored in S3 buckets that you can't access directly, so the S3 console and API don't show them."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html
cards:
  - id: ebs-004
    q: Does AWS automatically create backups for an EBS volume with no configured backup policy?
    a: No. Create snapshots yourself or configure DLM or AWS Backup.
    trap: true
    facts:
      - responsibility
  - id: ebs-006
    q: What does EBS Data Lifecycle Manager automate?
    a: Creating, keeping and deleting EBS snapshots and EBS-backed AMIs on a schedule. Snapshot policies can
      select tagged resources, copy across Regions, share across accounts and enable FSR.
    facts:
      - dlm
      - tags
      - copy-fsr
  - id: ebs-007
    q: Can DLM apply its lifecycle policy to EBS snapshots created manually or by AWS Backup?
    a: No. DLM cannot manage snapshots created by other means.
    trap: true
    facts:
      - owned-only
  - id: ebs-015
    q: Tagged EBS volumes need nightly snapshots, a fixed number of retained snapshots and a copy in
      another Region. Which tool fits?
    a: A DLM custom snapshot policy targeting the resource tags, with a nightly schedule, count-based
      retention and a cross-Region copy rule.
    facts:
      - tags
      - schedule
      - retention
      - copy-fsr
  - id: ebs-029
    q: An AWS backup requirement covers EBS, EFS and databases under one centrally managed plan. Should
      the team use only DLM?
    a: Use AWS Backup for supported services. DLM focuses on EBS snapshots and EBS-backed AMIs.
    facts:
      - backup
      - dlm
  - id: ebs-032
    q: A database needs scheduled EBS snapshots with buffered writes flushed before capture. Which DLM
      feature fits?
    a: Pre and post scripts for application-consistent snapshots. Prepare application I/O before the
      snapshot and resume it afterward.
    facts:
      - app-consistent
      - instance-scripts
  - id: ebs-045
    q: "An admin deleted critical EBS snapshots by mistake. Which feature, enabled beforehand, would have allowed restoring them?"
    a: "**Recycle Bin** with a retention rule for EBS snapshots."
    facts: [recycle-bin]
  - id: ebs-046
    q: "Compliance snapshots must be kept for years and are almost never restored. How can their storage cost drop?"
    a: "Move them to the EBS Snapshots Archive tier, up to 75 percent cheaper for snapshots kept 90 days or more; restore one to the standard tier before using it."
    facts: [snapshot-archive]
  - id: ebs-088
    q: "An EBS volume enters the error state after a hardware failure. How can the data be recovered?"
    a: "The volume data is unrecoverable. Create a replacement volume from a suitable snapshot."
    facts: [volume-error, restore-backup]
  - id: ebs-145
    q: "A workload on EBS may lose at most five minutes of data. Can Amazon Data Lifecycle Manager snapshots meet this recovery point?"
    a: "No. The shortest schedule interval is one hour, so a snapshot can be an hour old."
    trap: true
    facts: [dlm-min-interval]
  - id: ebs-146
    q: "Unencrypted EBS snapshots must reach a second Region encrypted with a customer managed key. How can Amazon Data Lifecycle Manager do it?"
    a: "Turn on encryption in the cross-Region copy rule and choose a KMS key of the destination Region.\nThe DLM role needs access to that key."
    facts: [dlm-copy-encryption]
  - id: ebs-147
    q: "After an EBS snapshot is archived, in which S3 bucket can you find it?"
    a: "In none that you can open. It moves to the EBS Snapshots Archive tier, and you manage it through Amazon EC2."
    trap: true
    facts: [archive-tier-place, snapshot-buckets]
---
Data Lifecycle Manager (DLM) automates EBS snapshot and EBS-backed Amazon Machine Image (AMI) management. An AMI is the machine image used to launch an EC2 instance. DLM applies a schedule and retention rules, which decide how long backups remain.

### How it works

1. Select source volumes or instances with tags, resource labels written as key-value pairs. An instance target creates a multi-volume snapshot set; a volume target backs up that volume.
2. Choose a schedule and retention by count or age. The first run begins within an hour after its scheduled time in UTC, the reference time zone used by the schedule.
3. For application-consistent snapshots, use an instance-targeted policy and Systems Manager pre and post scripts to pause application I/O, flush buffered data and resume normal I/O.
4. Configure copies in another Region, sharing with other accounts or fast snapshot restore (FSR), which prepares snapshot restores for immediate volume performance.

| Need | Mechanism | Scope |
|---|---|---|
| Scheduled EBS snapshots and cleanup | DLM policy | DLM-created resources |
| One backup plan across supported services | AWS Backup | EBS and other supported services |

### Exam cues

- If the question says an EBS volume is in error, think restore from a backup, because the volume data is unrecoverable.
- If the question says tagged EBS volumes need scheduled snapshots, cleanup and regional copies, think DLM, because its policy covers that lifecycle.
- If the question says one backup plan spans storage and databases, think AWS Backup, because it supports multiple services.

### Remember

- Configure backups; volume replication is not an automatic snapshot policy.
- DLM manages only resources it created, including EBS-backed AMIs.
- Retention can use count or age, with one retention type across a policy's schedules.
- DLM has no additional service fee. Snapshot storage, copies and FSR can incur charges.
- DLM: shortest interval one hour.

> **Trap:** A DLM policy cannot clean up snapshots created manually or by AWS Backup. Manage those through the mechanism that owns them.
