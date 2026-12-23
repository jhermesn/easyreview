---
title: Snapshot lock and block public access
level: professional
order: 160
facts:
  - id: lock
    text: A locked EBS snapshot cannot be deleted by any user, whatever their IAM permissions, but can still be used like any other snapshot. Locking costs nothing extra and snapshot storage is still billed.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshot-lock.html
  - id: governance
    text: In governance mode, users with the right IAM permissions can unlock the snapshot or change the mode and duration at any time.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-concepts.html
  - id: compliance
    text: In compliance mode, after any cooling-off period nobody can unlock the snapshot, change the mode or shorten the lock; it can only be extended.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-concepts.html
  - id: cooloff
    text: The cooling-off period is optional, 1 to 72 hours and only for compliance mode; without it the compliance lock is effective at once.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-concepts.html
  - id: duration
    text: A snapshot lock lasts from 1 day to 36500 days (100 years), or until a set expiry date.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-concepts.html
  - id: kms
    text: The KMS key that encrypts a locked snapshot can still be deleted.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-considerations.html
  - id: backup-snapshots
    text: AWS recommends not locking snapshots created by AWS Backup and using AWS Backup Vault Lock for an extra layer of security on them.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-considerations.html
  - id: condition-keys
    text: IAM policies can limit ec2:LockSnapshot with condition keys such as ec2:SnapshotLockDuration and ec2:CoolOffPeriod.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-iam.html
  - id: bpa-modes
    text: Block public access for snapshots either blocks all public sharing, which also hides snapshots already public, or blocks only new public sharing and leaves existing public snapshots public. Private sharing still works.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/block-public-access-snapshots.html
  - id: bpa-scope
    text: The setting is per account and Region. A declarative policy can apply it across accounts and Regions, and then accounts cannot change it directly.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/block-public-access-snapshots.html
  - id: bpa-ami
    text: Blocking public snapshot access does not stop public sharing of EBS-backed AMIs, which has its own block public access setting.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/block-public-access-snapshots.html
  - id: recycle-bin
    text: Recycle Bin keeps deleted EBS volumes, snapshots and EBS-backed AMIs for a retention period so they can be restored.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html
cards:
  - id: ebs-119
    q: An auditor requires that no user, including administrators, can delete certain EBS snapshots for seven years. Which lock setting fits?
    a: "Snapshot lock in compliance mode.\nOnce any cooling-off ends, the lock cannot be removed or shortened."
    facts: [compliance, duration]
  - id: ebs-120
    q: A team wants EBS snapshots protected from deletion while a small group of administrators can still release them early. Which mode fits?
    a: "Governance mode.\nUsers with permission can unlock or change the lock."
    facts: [governance]
  - id: ebs-121
    q: An operator locks an EBS snapshot in compliance mode with no cooling-off period and notices the duration is too long. Can it be shortened?
    a: "No. The lock is effective at once and can only be extended."
    trap: true
    facts: [cooloff, compliance]
  - id: ebs-122
    q: A company locks its encrypted EBS snapshots in compliance mode. Is the data then safe from someone who can schedule deletion of the KMS key?
    a: "No. The lock does not stop deletion of the key.\nRestrict key deletion permissions as well."
    trap: true
    facts: [kms]
  - id: ebs-123
    q: Backups of EBS volumes are created by AWS Backup and need immutability. Should the team lock the snapshots with EBS snapshot lock?
    a: "No. Use AWS Backup Vault Lock.\nAWS recommends not locking snapshots that AWS Backup created."
    trap: true
    facts: [backup-snapshots]
  - id: ebs-124
    q: An organization must stop administrators from locking EBS snapshots in compliance mode with no chance to reverse a mistake. Which control fits?
    a: "An IAM policy condition on `ec2:CoolOffPeriod` for `ec2:LockSnapshot`."
    facts: [condition-keys]
  - id: ebs-125
    q: A team enables block new sharing for EBS snapshots. Are snapshots that were already public now private?
    a: "No. They stay public.\nOnly block all sharing also hides existing public snapshots."
    trap: true
    facts: [bpa-modes]
  - id: ebs-126
    q: A company must prevent public EBS snapshots in every account and Region and stop account administrators from turning the protection off. What should it use?
    a: "A declarative policy in AWS Organizations for snapshot block public access."
    facts: [bpa-scope]
  - id: ebs-127
    q: Snapshot block public access is on in all sharing mode. Can a user still expose disk contents by making an EBS-backed AMI public?
    a: "Yes. Enable block public access for AMIs as well."
    trap: true
    facts: [bpa-ami]
  - id: ebs-128
    q: A team wants to undo an accidental EBS snapshot deletion for two weeks but still allow intentional cleanup. Lock or Recycle Bin?
    a: "Recycle Bin.\nA lock blocks the deletion; Recycle Bin lets it happen and keeps the snapshot restorable."
    facts: [recycle-bin, lock]
---
Snapshot lock stops deletion of an EBS snapshot for a set time, which gives write once, read many (WORM) protection against mistakes and attackers. Block public access is a separate control: it stops snapshots from being shared with everyone.

### How it works

1. Lock a snapshot in governance or compliance mode for a duration or until a date.
2. In compliance mode, optionally set a cooling-off period to check the settings.
3. Keep using the snapshot; deletion is refused until the lock expires.
4. Turn on block public access in each Region, or push it from AWS Organizations.

| Control | Protects | Behaviour |
|---|---|---|
| Snapshot lock | One EBS snapshot | Deletion refused until expiry |
| AWS Backup Vault Lock | Recovery points in a vault | Deletion refused per retention |
| Recycle Bin | Deleted volumes, snapshots, AMIs | Restore within retention |
| Block public access | Public sharing of snapshots | Blocks all or new public sharing |

### Exam cues

- If the question says nobody may shorten retention, think compliance mode, because permissions cannot override it.
- If the question says authorized users may release early, think governance mode, because users with the right permissions can unlock the snapshot.
- If the question says stop public snapshots across the organization, think a declarative policy, because one policy covers accounts and Regions.

### Remember

- Duration: 1 day to 100 years.
- Cooling-off: 1 to 72 hours, compliance mode only.
- Block public access is per account and Region.
- KMS key deletion is not blocked by a lock.

> **Trap:** Blocking new sharing leaves existing public snapshots exposed. Choose block all sharing to close them.
