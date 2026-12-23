---
title: Retention tiers and the cost of copies
level: professional
order: 100
facts:
  - id: warm-then-cold
    text: "Every backup starts in warm storage, and a backup rule's lifecycle can move supported resource types to lower-cost cold storage."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: cold-arithmetic
    text: "Total retention must be at least 90 days longer than the days before the move to cold storage."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: early-delete
    text: "A backup deleted from cold storage before 90 days is charged pro rata for the remaining days."
    source: https://aws.amazon.com/backup/pricing/
  - id: archive-full
    text: "In cold storage, Amazon EFS backups stay incremental, while an incremental Amazon EBS snapshot becomes a full one in the archive tier."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/plan-options-and-configuration.html
  - id: warm-week
    text: "Warm retention of at least one week is advised, because without a backup left in warm storage the next one cannot be incremental."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: still-billed
    text: "Deleting a resource or a backup plan does not delete its recovery points, which keep using storage until they expire or are deleted."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: locked-billed
    text: "After a compliance-mode Vault Lock grace time ends, recovery points stay billable until their lifecycle completes."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: copy-billing
    text: "The account that receives a copy pays its storage; cross-Region transfer is charged to the source for fully managed resources and to the destination otherwise, and a same-Region copy has none."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: rds-same-price
    text: "AWS Backup uses the native RDS backup system, so this storage is billed under Amazon RDS and shares its free backup allocation."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: pitr-frequency
    text: "Point-in-time recovery keeps capturing changes on its own schedule, so taking periodic backups less often does not make it cheaper."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: testing-charges
    text: "Restore testing charges an evaluation fee per recovery point restored, plus the restore, storage and request charges of the resources."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/metering-and-billing.html
  - id: search-charges
    text: "Backup index creation, index storage, search jobs and restores from search results are each charged."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-search.html
cards:
  - id: backup-057
    q: "An AWS Backup rule moves backups to cold storage after 30 days. What is the shortest total retention it can set?"
    a: "120 days.\nCold storage adds at least 90 days to the warm period."
    facts: [cold-arithmetic]
  - id: backup-058
    q: "A policy asks AWS Backup to keep daily backups 35 days, monthly ones a year and yearly ones seven years, cheaply. How is this built?"
    a: "Separate backup rules, each with its own lifecycle.\nKeep dailies warm, and move long-retained supported types to cold."
    facts: [warm-then-cold, warm-week]
  - id: backup-059
    q: "Daily AWS Backup backups of a large resource are kept for only 1 day to save money. Why can the bill rise?"
    a: "Each backup may be a full one.\nIf none is left in warm storage, there is no base for an incremental backup."
    trap: true
    facts: [warm-week]
  - id: backup-060
    q: "An AWS Backup plan copies a fully managed resource to another account in another Region. Who pays transfer and who pays storage?"
    a: "The source account pays the transfer.\nThe destination account pays to store the copy."
    facts: [copy-billing]
  - id: backup-061
    q: "A team deletes an AWS Backup plan and the protected resources. Do backup storage charges stop?"
    a: "No. The recovery points remain.\nThey are billed until they expire or are deleted, and a locked vault may forbid deletion."
    trap: true
    facts: [still-billed, locked-billed]
  - id: backup-062
    q: "Will moving Amazon RDS backups from native snapshots to AWS Backup by itself change the storage price?"
    a: "No. It is billed under Amazon RDS with the same free allocation.\nAWS Backup uses the native backup system."
    trap: true
    facts: [rds-same-price]
  - id: backup-063
    q: "A team takes periodic AWS Backup backups monthly instead of daily to cut point-in-time recovery cost. Does that work?"
    a: "No. Continuous capture goes on regardless.\nPoint-in-time cost depends on the resource's billing model, data or change volume and retention."
    trap: true
    facts: [pitr-frequency]
  - id: backup-064
    q: "A monthly AWS Backup restore testing plan adds cost. Which charges does it create?"
    a: "An evaluation fee per recovery point, plus restore charges.\nThe restored resources also cost while they exist."
    facts: [testing-charges]
---
The price of a backup design is set mostly by how long data is kept, in which tier, and how many copies exist. Think of every recovery point and every copy as a bill that runs until it expires.

### How it works

1. A backup rule creates a recovery point in warm storage, billed per GB-month.
2. Its lifecycle moves it to cold storage, where the type supports that, and later deletes it.
3. Copy actions add storage in the destination and, across Regions, transfer.
4. Restores, restore tests and search add their own charges.

| Retention need | Typical rule |
|---|---|
| Daily operational recovery | Weeks in warm storage |
| Monthly history | Months to a year, cold where supported |
| Legal archive | Years, cold where supported |

### Exam cues

- If the question says reduce long-term backup cost, think lifecycle to cold storage, because cold storage is the lower-cost tier, then check that the type supports it.
- If the question says copies must be cheap, think about Region and account, because only cross-Region copies add transfer.
- If the question says test the plan before locking, think of cost too, because locked recovery points stay billable.
- If the question says find one file without restoring everything, think backup search, because it can restore from search results. Count its index and search charges.

### Remember

- Cold storage: at least 90 days.
- Keep at least a week warm.
- The receiving account pays for stored copies.
- Deleting the plan does not delete the backups.

> **Trap:** A very short retention can cost more, because it can force a full backup every time.
