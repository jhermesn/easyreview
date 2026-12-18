---
title: Centralized backups with cross-Region and cross-account copies and tested restores
level: associate
order: 160
revised:
  - date: 2026-12-17
    note: An RDS DB instance with read replicas cannot set backup retention to zero.
    cards: []
facts:
  - id: centralized-backup
    text: "AWS Backup centralizes and automates data protection across AWS services, in the cloud and on premises, with backup policies and monitoring in one place."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#whatisbackup
  - id: plan-assignment
    text: Backup plan resource assignments can select resource types or use tags and conditions; local assignments can target individual resource ARNs.
    source: https://docs.aws.amazon.com/aws-backup/latest/APIReference/API_BackupSelection.html
  - id: plan-schedule
    text: A backup plan defines when AWS Backup backs up assigned resources and how long it retains their backups.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/about-backup-plans.html
  - id: backup-rule
    text: A backup rule specifies a schedule, start and completion windows, target vault, lifecycle, and optional copy actions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/creating-a-backup-plan.html
  - id: vault-container
    text: A backup vault is a container that stores and organizes backups, also called recovery points.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/vaults.html
  - id: vault-key
    text: The vault KMS key encrypts backups with independent AWS Backup encryption; other backups inherit encryption from the source service.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html#independent-encryption
  - id: organization-plans
    text: An Organizations backup policy creates corresponding backup plans in affected accounts.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html#cross-account-management-overview
  - id: organization-enable
    text: The Organizations management account must enable AWS Backup cross-account management before policies manage multiple accounts.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html#enable-cross-account
  - id: organization-copy-enable
    text: Only the Organizations management account can enable or disable AWS Backup cross-account backup.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html#prereq-cab
  - id: organization-copy-scope
    text: Standard cross-account backup copies require source and destination accounts in the same AWS Organizations organization.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html
  - id: organization-vault-prerequisites
    text: Referenced backup vaults must exist in every target account and Region, and the referenced IAM role must exist and permit the backup.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup_syntax.html#backup-policy-syntax-reference
  - id: source-copy-role
    text: The source copy role needs backup:CopyFromBackupVault and backup:CopyIntoBackupVault in its identity policy.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html#prereq-cab
  - id: destination-vault-policy
    text: The destination vault resource policy must allow backup:CopyIntoBackupVault for the source caller.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html#prereq-cab
  - id: source-key-sharing
    text: A customer managed key encrypting the source resource must allow the destination account to use it for a cross-account copy.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html
  - id: destination-key
    text: For fully managed resource types, the destination may use aws/backup or a customer managed key; other resource types require a customer managed key for cross-account copies.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html
  - id: managed-key-policy
    text: AWS managed key policies cannot be modified to share access across accounts.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/encryption.html#copy-encryption
  - id: regional-copy
    text: AWS Backup can copy supported backups to other Regions on demand or through backup plan copy actions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html
  - id: copy-support
    text: Cross-Region and cross-account copy support depends on resource type and Region.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-feature-availability.html#features-by-resource
  - id: copy-restore-order
    text: With standard vaults, copy the backup into the target account before restoring it there.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/create-cross-account-backup.html#restore-cab
  - id: account-copy-protection
    text: A backup copy in another account can protect recovery data if the production account is compromised.
    source: https://aws.amazon.com/blogs/database/automate-cross-account-backups-of-amazon-rds-and-amazon-aurora-databases-with-aws-backup/
  - id: vault-lock
    text: AWS Backup Vault Lock enforces write-once, read-many retention by rejecting early recovery point deletion and lifecycle changes.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html#backup-vault-lock-benefits
  - id: dlm-lifecycle
    text: Data Lifecycle Manager (DLM) automates the lifecycle of EBS snapshots and EBS-backed AMIs. It creates them on a schedule, keeps them as long as the policy says and deletes them afterward.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lifecycle.html#snapshot-lifecycle
  - id: rds-pitr
    text: RDS point-in-time recovery restores a DB instance to an available time within its backup retention period.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: rds-pitr-new
    text: With RDS point-in-time recovery, the restored DB instance is new and the source remains unchanged.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html#USER_PIT
  - id: rds-retention
    text: An RDS DB instance backup retention period can be 0 to 35 days; 0 disables automated backups but cannot be set on an instance with read replicas.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html#USER_WorkingWithAutomatedBackups.BackupRetention
  - id: s3-versions
    text: S3 Versioning preserves separate versions of objects to recover from accidental overwrites or deletions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html#Versioning
  - id: s3-replication
    text: S3 Replication copies objects asynchronously between buckets in the same or different accounts.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#replication
  - id: s3-replication-versioning
    text: Both source and destination buckets must have versioning enabled.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: s3-backup-versioning
    text: AWS Backup requires Versioning on the source S3 bucket.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/s3-backups.html#s3-backup-versioning
  - id: tag-opt-in
    text: When resource assignment uses only tags, AWS Backup service opt-in settings still apply.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/assigning-resources.html
  - id: restore-testing
    text: AWS Backup restore testing schedules restore jobs and records their completion duration.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
  - id: restore-test-selection
    text: A restore testing plan sets the schedule, start window, source vaults, eligibility range, and latest-or-random recovery point selection.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
  - id: restore-test-role
    text: Assign protected resources and an IAM restore role to the testing plan; AWS Backup infers restore metadata that can be overridden.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
  - id: restore-test-troubleshooting
    text: Restore testing can fail because of missing subnet settings, an unassumable restore role, or insufficient resource and KMS-key permissions.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
  - id: copied-continuous-pitr
    text: Cross-Region and cross-account copies of continuous backups are snapshots without destination PITR; SQL Server and Oracle database cloud copies must be copied back to the local vault for PITR.
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery-copying.html
diagrams:
  - id: backup-and-cross-region-restore
    title: Centralized protection with separate-account copies and a regional recovery path
    width: 1800
    height: 1000
    groups:
      - { label: Org admin account, x: 20, y: 20, w: 210, h: 180, tone: mgmt, icon: group-aws-account }
      - { label: Primary Region, x: 250, y: 20, w: 680, h: 900, tone: neutral, icon: group-region }
      - { label: Workload account, x: 270, y: 80, w: 650, h: 800, tone: neutral, icon: group-aws-account }
      - { label: Recovery Region, x: 950, y: 20, w: 830, h: 900, tone: neutral, icon: group-region }
      - { label: Workload account, x: 970, y: 80, w: 400, h: 800, tone: neutral, icon: group-aws-account }
      - { label: Backup account, x: 1390, y: 80, w: 370, h: 800, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: org, label: Organizations, x: 50, y: 80, w: 150, h: 86, tone: mgmt, icon: organizations, sub: backup policies }
      - { id: plan, label: AWS Backup, x: 300, y: 130, w: 140, h: 86, tone: storage, icon: res-backup-backup-plan, sub: tag-based plan }
      - { id: tagged-a, label: Tagged assets, x: 500, y: 260, w: 150, h: 86, tone: neutral, sub: assigned resources }
      - { id: tagged-b, label: Tagged assets, x: 300, y: 260, w: 150, h: 86, tone: neutral, sub: assigned resources }
      - { id: rds, label: Amazon RDS, x: 300, y: 400, w: 140, h: 86, tone: database, icon: rds, sub: "automated, PITR" }
      - { id: s3-source, label: S3 source, x: 750, y: 600, w: 140, h: 86, tone: storage, icon: res-simple-storage-service-bucket, sub: Versioned }
      - { id: dlm, label: DLM, x: 300, y: 550, w: 150, h: 86, tone: storage, icon: res-elastic-block-store-amazon-data-lifecycle-manager, sub: "EBS snapshots, AMIs" }
      - { id: source-vault, label: Source vault, x: 550, y: 550, w: 150, h: 86, tone: storage, icon: res-backup-backup-vault, sub: "encryption by type" }
      - { id: source-key, label: KMS key, x: 550, y: 700, w: 150, h: 86, tone: security, icon: key-management-service, sub: source key }
      - { id: vault-lock, label: Vault Lock, x: 300, y: 700, w: 150, h: 86, tone: security, icon: res-backup-vault-lock, sub: retention bounds }
      - { id: copy-role, label: Copy role, x: 700, y: 260, w: 140, h: 86, tone: security, icon: identity-and-access-management, sub: source account }
      - { id: regional-vault, label: DR vault, x: 1000, y: 150, w: 150, h: 86, tone: storage, icon: res-backup-backup-vault, sub: Region copy }
      - { id: restore-test, label: Restore test, x: 1200, y: 220, w: 150, h: 86, tone: mgmt, icon: backup, sub: scheduled test }
      - { id: restore-target, label: Restore target, x: 1200, y: 500, w: 150, h: 86, tone: compute, icon: res-ec2-instance, sub: DR workload }
      - { id: s3-replica, label: S3 replica, x: 980, y: 600, w: 150, h: 86, tone: storage, icon: res-simple-storage-service-bucket, sub: versioned copy }
      - { id: backup-vault, label: Backup vault, x: 1450, y: 300, w: 150, h: 86, tone: storage, icon: res-backup-backup-vault, sub: other account }
      - { id: target-key, label: KMS key, x: 1590, y: 700, w: 150, h: 86, tone: security, icon: key-management-service, sub: per resource type }
      - { id: isolated-target, label: Restore target, x: 1450, y: 500, w: 150, h: 86, tone: compute, icon: res-ec2-instance, sub: separate account }
    edges:
      - { from: org, to: plan, step: 1 }
      - { from: plan, to: tagged-a, step: 2 }
      - { from: plan, to: tagged-b, step: 2 }
      - { from: tagged-a, to: source-vault, step: 3 }
      - { from: tagged-b, to: source-vault, step: 3 }
      - { from: rds, to: source-vault, step: 3 }
      - { from: s3-source, to: source-vault, step: 3 }
      - { from: source-key, to: source-vault, step: 4 }
      - { from: source-vault, to: vault-lock, step: 4 }
      - { from: dlm, to: tagged-a, step: 5 }
      - { from: copy-role, to: backup-vault, step: 6 }
      - { from: source-vault, to: backup-vault, step: 7 }
      - { from: source-key, to: target-key, step: 8 }
      - { from: source-vault, to: regional-vault, step: 9 }
      - { from: s3-source, to: s3-replica, step: 10 }
      - { from: regional-vault, to: restore-test, step: 11 }
      - { from: restore-test, to: restore-target, step: 11 }
      - { from: regional-vault, to: restore-target, step: 12, dashed: true }
      - { from: backup-vault, to: isolated-target, step: 12, dashed: true }
    steps:
      - "The Organizations management account applies a backup policy that creates the workload account's AWS Backup plan."
      - "The plan uses tag-based resource assignments; AWS Backup service opt-in settings still apply."
      - "Scheduled backups place recovery points for the assigned workloads in the source vault."
      - "The vault key encrypts backups using independent AWS Backup encryption; other backups inherit source-service encryption. Apply Vault Lock retention."
      - "Use Data Lifecycle Manager separately for scheduled EBS snapshots and EBS-backed AMIs."
      - "The source copy role's identity policy grants the required cross-account copy actions."
      - "The destination vault policy allows the source caller to copy recovery points into the backup account."
      - "The source customer-managed key must allow destination-account use; select a destination key as permitted for the resource type."
      - "An AWS Backup copy action stores supported recovery points in the workload account's vault in the other Region."
      - "S3 Versioning protects object versions while S3 Replication copies objects asynchronously to the versioned Region replica."
      - "AWS Backup restore testing schedules restore jobs from selected source vaults and recovery points using an assigned restore role."
      - "AWS Backup can copy supported recovery points to another Region; a separate-account copy can protect recovery data if the production account is compromised."
    facts: [organization-plans, organization-enable, organization-copy-enable, organization-copy-scope, organization-vault-prerequisites, plan-assignment, plan-schedule, backup-rule, vault-container, vault-key, source-copy-role, destination-vault-policy, source-key-sharing, destination-key, regional-copy, copy-support, copy-restore-order, account-copy-protection, vault-lock, dlm-lifecycle, rds-pitr, rds-retention, s3-versions, s3-replication, s3-replication-versioning, s3-backup-versioning, restore-testing, restore-test-selection, restore-test-role, copied-continuous-pitr]
cards:
  - id: reference-architectures-300
    q: A team wants one scheduled AWS Backup design assigned by tags. Which feature coordinates the plan?
    a: "Use an **AWS Backup plan** with tag-based resource assignments. Check service opt-in for tag-only assignments and resource/Region support when planning copies."
    facts: [centralized-backup, plan-assignment, plan-schedule, copy-support, tag-opt-in]
  - id: reference-architectures-301
    q: A team needs scheduled EBS snapshots and EBS-backed AMIs with lifecycle retention. Which service should manage that EBS-specific schedule?
    a: "**Amazon Data Lifecycle Manager (DLM)** creates and retains EBS snapshots and EBS-backed AMIs on a policy schedule."
    facts: [dlm-lifecycle]
  - id: reference-architectures-302
    q: An Amazon RDS DB instance must recover to a time inside its backup retention period without changing the source instance. Which restore method fits?
    a: "**RDS point-in-time recovery** creates a new DB instance at an available time within the retention period; the source remains unchanged."
    facts: [rds-pitr, rds-pitr-new, rds-retention]
  - id: reference-architectures-303
    q: A team needs earlier Amazon S3 object versions and copies of objects in a second Region. Which S3 configuration fits?
    a: "Enable **Versioning** on both buckets and configure **S3 Replication**. Versioning preserves earlier versions; replication copies objects asynchronously."
    facts: [s3-versions, s3-replication, s3-replication-versioning]
  - id: reference-architectures-304
    q: A workload needs AWS Backup recovery points copied to a vault in another Region on the plan schedule. How should the team configure this?
    a: "Add a **copy action** to the AWS Backup rule and select a destination vault in the other Region. Confirm support for the resource type and Regions."
    facts: [backup-rule, regional-copy, copy-support]
  - id: reference-architectures-305
    q: An organization wants AWS Backup plans created consistently in workload accounts. What should its management account configure?
    a: "Enable AWS Backup cross-account management and use an **Organizations backup policy** to create plans in affected accounts."
    facts: [organization-plans, organization-enable, organization-copy-enable]
  - id: reference-architectures-306
    q: A company copies AWS Backup recovery points into a separate account. Which source and destination policies must allow the copy?
    a: "The source copy role's identity policy must allow copying from the source vault and into the destination vault; the destination vault's resource policy must allow the source caller to copy into that vault."
    facts: [organization-copy-scope, source-copy-role, destination-vault-policy]
  - id: reference-architectures-307
    q: A cross-account AWS Backup copy fails because the destination account cannot use the customer-managed KMS key protecting the source. What must the team change?
    a: "Allow destination-account use in the **source KMS key policy** and configure an eligible destination key. An AWS managed key policy cannot be modified for cross-account sharing."
    facts: [source-key-sharing, destination-key, managed-key-policy]
  - id: reference-architectures-308
    q: An administrator tries to delete an AWS Backup recovery point before its retention ends. Which vault control rejects early deletion?
    a: "**AWS Backup Vault Lock** enforces write-once, read-many retention by rejecting early recovery-point deletion and lifecycle changes."
    facts: [vault-lock]
  - id: reference-architectures-309
    q: An Amazon S3 application overwrites an object while replication is enabled. Does replication alone provide the earlier object version for recovery?
    a: "No. Enable **S3 Versioning** to preserve prior versions. Replication copies objects asynchronously and requires Versioning on both buckets."
    trap: true
    facts: [s3-versions, s3-replication, s3-replication-versioning]
  - id: reference-architectures-310
    q: An operations team needs scheduled AWS Backup restores to verify recovery points and record how long restore jobs take. Which feature should it use?
    a: "**AWS Backup restore testing** schedules restore jobs and records their completion duration; configure the source vaults, recovery-point selection, and restore role."
    facts: [restore-testing, restore-test-selection, restore-test-role]
  - id: reference-architectures-311
    q: An AWS Backup restore test fails. What should the operator check about the assigned role and destination resource?
    a: "Check whether the restore role can be assumed and has required permissions; check subnet settings plus resource and KMS-key permissions."
    facts: [restore-test-troubleshooting]
  - id: reference-architectures-312
    q: With standard vaults, an AWS Backup recovery point is in a separate account, and the team wants to restore it there. What must happen first?
    a: "With standard vaults, copy the recovery point into the target account's vault before restoring it there."
    facts: [copy-restore-order]
  - id: reference-architectures-313
    q: A team copies an AWS Backup continuous recovery point to another Region and expects to use destination point-in-time recovery. Is that supported?
    a: "No. The cross-Region copy is a **snapshot without destination PITR**."
    trap: true
    facts: [copied-continuous-pitr]
  - id: reference-architectures-314
    q: An AWS Backup plan selects resources only by tags, but no jobs start for one service. What setting should the operator verify?
    a: "Check AWS Backup **service opt-in** settings; tag-only assignments do not bypass them."
    trap: true
    facts: [tag-opt-in]
---
AWS Backup centralizes data protection. Encryption depends on backup type: the vault KMS key encrypts backups using independent AWS Backup encryption, while other backups inherit encryption from the source service. AWS Backup can copy supported backups to other Regions; standard cross-account copies require both accounts to be in the same AWS Organizations organization and the required vault, role, and key permissions. A separate-account copy can protect recovery data if the production account is compromised. AWS Backup restore testing schedules restore jobs and records their completion duration.

### How it works

1. Enable AWS Backup cross-account management in the Organizations management account and use an Organizations backup policy to create plans in workload accounts.
2. Assign resources by tags and configure each backup rule's schedule, retention, vault, and copy actions. Service opt-in still applies to tag-only assignments.
3. Store recovery points in a backup vault. The vault KMS key encrypts backups with independent AWS Backup encryption; other backups inherit encryption from the source service. Apply Vault Lock to reject early recovery-point deletion and lifecycle changes.
4. Use Data Lifecycle Manager separately when the requirement is a schedule and lifecycle for EBS snapshots or EBS-backed AMIs.
5. RDS point-in-time recovery restores a DB instance to an available time within its backup retention period and creates a new instance. RDS DB instance backup retention can be 0 to 35 days; zero disables automated backups and is unavailable when the instance has read replicas.
6. Enable S3 Versioning to preserve prior object versions. S3 Replication copies objects asynchronously, and both buckets need Versioning. AWS Backup also requires Versioning on an S3 source bucket.
7. For a standard cross-account copy, keep both accounts in the same AWS Organizations organization. Give the source copy role the required identity actions, allow the source caller in the destination vault policy, and permit destination-account use of the source customer-managed KMS key. Select an eligible destination key.
8. Use a plan copy action for supported cross-Region backups. Copy support depends on resource type and Region. With standard vaults, copy a cross-account recovery point into the target account before restoring it there.
9. Schedule AWS Backup restore testing against selected source vaults and recovery points, and assign an IAM restore role. If a test fails, check subnet settings, role assumption, resource permissions, and KMS-key permissions.

| Need | Choice | When |
|---|---|---|
| Scheduled protection for supported resource types assigned by tags | AWS Backup plan and vault | Centralize schedules, retention, and supported copy actions |
| Scheduled EBS snapshots and EBS-backed AMIs | Data Lifecycle Manager | Manage an EBS-specific snapshot or AMI lifecycle |
| Recover an RDS DB instance to an earlier available time | RDS point-in-time recovery | Restore within the configured backup retention period |
| Preserve earlier S3 object versions and copy objects to another Region | S3 Versioning and Replication | Recover prior versions and maintain a separate bucket copy |

### Exam cues

- If the question says a tag-only backup assignment, think AWS Backup plans and service opt-in, because opt-in still applies to tag-only assignments. If it says cross-Region or cross-account copies, think check support by resource type and Region, because copy support varies.
- If the question says scheduled EBS snapshots and EBS-backed AMIs, think Data Lifecycle Manager, because it automates their lifecycle.
- If the question says restore an RDS DB instance to a time within its retention window, think point-in-time recovery to a new instance, because that method restores to an available time and leaves the source unchanged.
- If the question says keep previous S3 object versions while copying data to another Region, think Versioning on both buckets plus S3 Replication, because Versioning preserves prior versions and replication copies objects asynchronously.
- If the question says separate-account recovery data is needed if production is compromised, think a separate-account AWS Backup copy, because it can help protect recovery data when the copy prerequisites are met.
- If the question says schedule restore jobs and record their completion duration, think AWS Backup restore testing, because it schedules restore jobs and records their completion duration.

### Remember

- A backup rule can specify a schedule, windows, vault, lifecycle, and optional copy actions.
- Cross-Region and cross-account copy support depends on resource type and Region.
- Vault Lock protects recovery-point retention; a separate-account copy can protect recovery data if the production account is compromised.
- RDS point-in-time recovery creates a new DB instance, not an in-place rollback.
- S3 replication is asynchronous; use Versioning for earlier object versions.

> **Trap:** S3 Replication is not a substitute for Versioning. Replication copies objects asynchronously; Versioning preserves prior object versions.

> **Trap:** A copied AWS Backup continuous recovery point is a snapshot without point-in-time recovery in the destination.

> **Trap:** Tag-based AWS Backup assignments still depend on service opt-in settings.
