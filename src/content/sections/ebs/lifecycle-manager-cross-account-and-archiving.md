---
title: Data Lifecycle Manager copies, AMI policies and archive
level: professional
order: 170
facts:
  - id: schedules
    text: A custom Data Lifecycle Manager snapshot policy has up to four schedules, all using the same retention type (age or count), and each can turn on fast snapshot restore, cross-account sharing and copies to up to three other Regions, each with its own retention and KMS key.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html
  - id: share-key
    text: Only unencrypted snapshots or ones encrypted with a customer managed key can be shared; the default EBS key cannot. Sharing encrypted snapshots also means sharing the KMS key.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html
  - id: event-policy
    text: For cross-account copies, a snapshot policy in the source account creates and shares snapshots, and a cross-account copy event policy in the target account copies them, both created in the same Region.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/event-policy.html
  - id: ami
    text: An EBS-backed AMI policy can create AMIs with or without rebooting the instance, copy them to other Regions, and deletes the backing snapshots when it deregisters an AMI. Skipping the reboot can cause data consistency issues.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ami-policy.html
  - id: defaults
    text: Default policies back up volumes or instances that have no snapshot or AMI newer than the creation frequency, targeting all of them in the Region unless excluded.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/default-policies.html
  - id: stacksets
    text: CloudFormation StackSets can enable default policies across many accounts and Regions.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/dlm-stacksets.html
  - id: full-copy
    text: Archiving an incremental snapshot converts it to a full snapshot, so it can take more space than the increment did.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/archiving-guidelines.html
  - id: restore-time
    text: Restoring an archived snapshot to the standard tier can take up to 72 hours.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/restore-archived-snapshot.html
  - id: dlm-archive
    text: A Data Lifecycle Manager schedule can archive only with a monthly or yearly creation frequency, and keeps archived snapshots at least 90 days.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-ami-policy.html
  - id: scripts
    text: Pre and post scripts in instance-targeted snapshot policies use Systems Manager documents to freeze and flush I/O before the snapshot starts and thaw it afterwards.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/automate-app-consistent-backups.html
  - id: scope
    text: Data Lifecycle Manager has no additional cost and manages only the snapshots and AMIs it creates.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html
  - id: backup
    text: AWS Backup centralizes and automates data protection across AWS services.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html
cards:
  - id: ebs-129
    q: A Data Lifecycle Manager policy shares snapshots of volumes encrypted with the default `aws/ebs` key to a backup account, and it fails. What must change?
    a: "Encrypt with a customer managed KMS key and share that key.\nSnapshots under the default EBS key cannot be shared."
    trap: true
    facts: [share-key]
  - id: ebs-131
    q: A company must take EBS snapshots of every volume lacking a recent one, across all accounts, with little setup. What should it deploy?
    a: "Data Lifecycle Manager default policies for EBS snapshots through CloudFormation StackSets."
    facts: [defaults, stacksets]
  - id: ebs-132
    q: A team archives the daily incremental EBS snapshots of a large volume that changes little, expecting a lower bill. What can happen?
    a: "The cost can rise.\nEach archived snapshot becomes a full one, far bigger than its increment."
    trap: true
    facts: [full-copy]
  - id: ebs-133
    q: A recovery plan needs an EBS snapshot within one hour. Can the only copy be in the EBS Snapshots Archive tier?
    a: "No. Restoring it can take up to 72 hours."
    facts: [restore-time]
  - id: ebs-134
    q: Where can an EBS Data Lifecycle Manager schedule move snapshots to the archive tier?
    a: "Only in schedules that create them monthly or yearly.\nArchived snapshots are kept at least 90 days."
    facts: [dlm-archive]
  - id: ebs-135
    q: A self-managed database on EC2 needs application-consistent EBS snapshots on a schedule without custom schedulers. Which feature fits?
    a: "Data Lifecycle Manager pre and post scripts.\nThey use Systems Manager documents to flush and freeze I/O, then thaw it."
    facts: [scripts]
  - id: ebs-136
    q: An AMI policy in Data Lifecycle Manager is set not to reboot instances. What is the trade-off?
    a: "No interruption, but possible data consistency issues in the AMI."
    facts: [ami]
  - id: ebs-137
    q: A backup plan must cover EBS, RDS and DynamoDB from one central place. Is Data Lifecycle Manager the right tool?
    a: "No. Use AWS Backup.\nData Lifecycle Manager automates EBS snapshots and AMIs that it creates itself."
    trap: true
    facts: [backup, scope]
  - id: ebs-138
    q: A team wants one Data Lifecycle Manager snapshot policy to keep some snapshots by count and others by age using two schedules. Is that allowed?
    a: "No. All schedules in a policy use the same retention type.\nUse two policies."
    trap: true
    facts: [schedules]
---
Data Lifecycle Manager (DLM) does more than schedule snapshots. It can copy them to other Regions and accounts, build AMIs, cover forgotten volumes and move old copies to a cheaper tier.

### How it works

1. A snapshot or AMI policy targets resources by tag, or a default policy covers those without a recent backup.
2. Schedules create and retain backups, with optional copy, sharing and fast snapshot restore.
3. For a separate account, an event policy there copies what was shared.
4. Monthly or yearly copies can move to the archive tier.

| Need | Fits |
|---|---|
| EBS snapshots and AMIs on tags | DLM custom policy |
| Catch volumes with no recent backup | DLM default policy |
| Copy into an isolated account | Sharing plus event policy |
| Many services, central rules, vault lock | AWS Backup |

### Exam cues

- If the question says copy shared snapshots automatically in the receiving account, think event policy, because it reacts to the share.
- If the question says consistent database snapshots, think pre and post scripts, because they flush and freeze I/O before the snapshot starts.
- If the question says long-term monthly copies rarely read, think archive tier, because monthly and yearly schedules can archive snapshots.

### Remember

- Up to four schedules, one retention type per policy.
- Cross-Region copy to up to three Regions per schedule.
- Archive: monthly or yearly schedules, 90-day minimum, restore up to 72 hours.
- Default EBS key snapshots cannot be shared.

> **Trap:** Archiving turns an increment into a full snapshot. Compare sizes before assuming it saves money.
