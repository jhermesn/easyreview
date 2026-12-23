---
title: Recovering from ransomware
level: professional
order: 90
facts:
  - id: clean-room
    text: "In a cyber recovery, the affected production account is isolated, and restores happen in an isolated recovery environment, which gets the vault through AWS RAM and has no trust relationship or network path to production."
    source: https://aws.amazon.com/blogs/architecture/cyber-resilience-on-aws-a-reference-approach-for-recovery-from-ransomware-and-destructive-events/
  - id: rebuild-restore-rotate
    text: "Cyber recovery rebuilds infrastructure from code, restores validated data into it, rotates credentials, and only then moves production traffic."
    source: https://aws.amazon.com/blogs/architecture/cyber-resilience-on-aws-a-reference-approach-for-recovery-from-ransomware-and-destructive-events/
  - id: locked-outside-air-gap
    text: "Where a logically air-gapped vault cannot hold a resource type, a compliance-mode Vault Lock in a dedicated backup account still blocks deletion and adds some isolation."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp05.html
  - id: snapshot-lock
    text: "A locked EBS snapshot cannot be deleted by any user while the lock lasts, whatever their IAM permissions."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshot-lock.html
  - id: multi-party
    text: "Multi-party approval lets approval teams authorize access to backups in a logically air-gapped vault for approved accounts, even when the owning account becomes inaccessible."
    source: https://aws.amazon.com/about-aws/whats-new/2025/06/aws-backup-multi-party-approval-logically-air-gapped-vaults/
  - id: scan-targets
    text: "GuardDuty Malware Protection for Backup scans EBS snapshots, EC2 AMIs and S3 recovery points, with or without the full GuardDuty service enabled."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/malware-protection-backup.html
  - id: scan-types
    text: "Incremental malware scans examine only changed data; AWS recommends a full scan of the recovery point before a restore."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/malware-protection.html
  - id: event-timeline
    text: "Recovery points should be chosen against a timeline of the event built from CloudTrail, VPC Flow Logs and GuardDuty findings, instead of taking the newest one."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp05.html
  - id: scan-not-enough
    text: "A successful restore or malware scan does not prove the data is good, because data can be encrypted or tampered with in ways that match no malware signature."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp05.html
  - id: replication-limit
    text: "Continuous replication may not protect against data corruption or destruction unless the strategy also has versioning or point-in-time recovery."
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: deny-key-loss
    text: "An explicit deny on kms:DisableKey and kms:ScheduleKeyDeletion blocks principals from disabling or scheduling the deletion of KMS keys."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/customer-managed-policies.html
  - id: key-waiting-period
    text: "KMS key deletion has a waiting period of 7 to 30 days, 30 by default, and a deleted key cannot be recovered."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
cards:
  - id: backup-049
    q: "Ransomware is confirmed in a production account that has AWS Backup recovery points in a logically air-gapped vault. Where should the restore happen?"
    a: "In a separate isolated recovery environment, with the vault shared to it.\nIt has no trust or network path to production, which stays isolated for investigation."
    trap: true
    facts: [clean-room]
  - id: backup-050
    q: "The account that owns an AWS Backup logically air-gapped vault is locked out by an attacker. What lets another account still reach the backups?"
    a: "Multi-party approval, configured beforehand.\nIts approval team grants a recovery account access without using the lost account."
    facts: [multi-party]
  - id: backup-051
    q: "Encryption by ransomware began at an unknown time. Should a team restore the newest AWS Backup recovery point?"
    a: "No. Build the event timeline first and validate points older than the first sign of the attack.\nThe newest point may already contain the damage."
    trap: true
    facts: [event-timeline]
  - id: backup-052
    q: "An AWS Backup recovery point passes a malware scan and restores successfully. Is it safe to return to production?"
    a: "Not proven. Also validate the data itself.\nEncrypted or altered data may match no malware signature."
    trap: true
    facts: [scan-not-enough]
  - id: backup-053
    q: "Which scan should a team run on an AWS Backup recovery point just before restoring it after a malware incident?"
    a: "A full on-demand scan.\nAn incremental scan only examines the data changed since its base."
    facts: [scan-types, scan-targets]
  - id: backup-054
    q: "Data is replicated continuously to a second Region. Why does this not replace backups as protection against ransomware?"
    a: "Replication may carry corruption to the copy.\nKeep versioning or point-in-time recovery to return to an earlier state."
    facts: [replication-limit]
  - id: backup-055
    q: "Backups are locked, but an attacker with admin rights could target the customer managed KMS key that protects them. What preventive control applies?"
    a: "An explicit deny on `kms:DisableKey` and `kms:ScheduleKeyDeletion` for all but trusted principals.\nThe waiting period only gives time to notice and cancel."
    facts: [deny-key-loss, key-waiting-period]
  - id: backup-056
    q: "After restoring data from AWS Backup into a clean account following a breach, what must happen before traffic moves to it?"
    a: "Rotate the credentials.\nSecrets in use during the attack may be exposed, and restoring data does not replace them."
    facts: [rebuild-restore-rotate]
diagrams:
  - id: backup-ransomware-recovery
    title: Restoring from an air-gapped vault into a clean account
    width: 800
    height: 420
    groups:
      - { label: Production account, x: 20, y: 40, w: 200, h: 340, tone: neutral }
      - { label: AWS Backup owned, x: 280, y: 40, w: 200, h: 340, tone: security }
      - { label: Recovery account, x: 540, y: 40, w: 240, h: 340, tone: mgmt }
    nodes:
      - { id: workload, label: Workload, x: 45, y: 90, w: 150, h: 72, tone: compute, icon: ec2, info: Isolated for investigation once the event is confirmed }
      - { id: vault, label: Air-gapped vault, x: 305, y: 90, w: 150, h: 86, tone: storage, icon: backup, sub: compliance lock }
      - { id: scan, label: Malware scan, x: 585, y: 260, w: 150, h: 72, tone: security, icon: guardduty }
      - { id: restore, label: Clean restore, x: 585, y: 90, w: 150, h: 86, tone: compute, icon: ec2, sub: no path to production }
    edges:
      - { from: workload, to: vault, step: 1 }
      - { from: vault, to: scan, step: 2 }
      - { from: vault, to: restore, step: 3 }
    steps:
      - "Backups go to the locked vault before any incident."
      - "Recovery points older than the event are scanned and validated."
      - "The vault is shared, and validated data is restored into the clean environment."
    facts: [clean-room, scan-targets, event-timeline]
---
Ransomware recovery is different from a disaster recovery failover: the environment and its identities can no longer be trusted, and the newest data may be the damaged data. Think of it as rebuilding in a clean room from copies the attacker could not touch.

### How it works

1. Before the incident, send backups to a logically air-gapped vault, and lock what that vault does not support.
2. When the event is confirmed, isolate the production account.
3. Build the event timeline and pick candidate points from before it.
4. Scan and validate the candidates.
5. Rebuild infrastructure from code in the isolated environment and restore the validated data.
6. Rotate credentials, then move traffic.

| Protection | Fits |
|---|---|
| Logically air-gapped vault | Supported resource types, restore by sharing |
| Compliance-mode Vault Lock in a backup account | Types the air-gapped vault does not support |
| EBS snapshot lock | Snapshots outside AWS Backup vaults |
| Multi-party approval | Access when the owner account is lost |

### Exam cues

- If the question says the backup account itself may be unreachable, think multi-party approval, because access is granted to a recovery account.
- If the question says find the last clean backup, think timeline plus malware scans and data validation, because age alone says nothing.
- If the question says restore after a compromise, think isolated account, because repair in place may not restore trust.
- If the question says replicas exist in another Region, look for point-in-time copies, because replication can carry the damage.

### Remember

- Malware scans cover EBS snapshots, EC2 AMIs and S3 recovery points.
- Run a full scan before a restore.
- KMS key deletion waits 7 to 30 days, 30 by default.
- Rebuild, restore, rotate.

> **Trap:** A restore that succeeds only proves the backup can be restored. It does not prove the data is clean.
