---
title: Snapshots, recovery and audit logs
level: associate
order: 30
facts:
  - id: incremental
    text: "Automated Redshift snapshots are incremental: each one tracks what changed since the previous automated snapshot, and still holds everything needed for a restore."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html
  - id: auto-retention
    text: "Automated snapshots are kept for 1 day by default; on RA3 and RG clusters the retention can be 1 to 35 days and automated snapshots cannot be turned off."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html#about-automated-snapshots
  - id: auto-deleted
    text: "Automated snapshots are removed when the cluster is deleted; copy one as a manual snapshot to keep it."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html#about-automated-snapshots
  - id: manual
    text: "Manual snapshots are kept indefinitely by default, even after the cluster is deleted, unless you set a retention period."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html#about-manual-snapshots
  - id: restore-new
    text: "Restoring a snapshot creates a new cluster and does not revert the running one; queries can start before all data has been loaded."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshot-restore-cluster-from-snapshot.html
  - id: restore-az
    text: "A restored cluster goes to an Availability Zone chosen by the system in the same Region, unless you name one."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshot-restore-cluster-from-snapshot.html
  - id: restore-progress
    text: "The console and the DescribeClusters API show the elapsed time and the estimated time remaining of a restore."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshot-restore-cluster-from-snapshot.html
  - id: copy-one-region
    text: "Automatic cross-Region snapshot copy sends the snapshots of a cluster to one destination Region at a time."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/cross-region-snapshot-copy.html
  - id: copy-retention
    text: "Copied automated snapshots have their own retention period in the destination Region, 7 days by default and separate from the source Region."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/cross-region-snapshot-copy.html
  - id: copy-grant
    text: "To copy snapshots of a KMS-encrypted cluster under your own key, create a snapshot copy grant for a customer managed key in the destination Region and select it when you enable the copy in the source Region."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/cross-region-snapshot-copy.html
  - id: audit-s3
    text: "Redshift audit logs sent to Amazon S3 can use only SSE-S3 encryption, and the bucket must have S3 Object Lock turned off."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html
  - id: audit-cloudwatch
    text: "Audit logs can also go to CloudWatch, which is the only destination for Redshift Serverless."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html
cards:
  - id: redshift-131
    q: "An encrypted Redshift cluster uses a customer managed KMS key. What must exist before its snapshots can be copied to another Region under your own key there?"
    a: "A **snapshot copy grant** for a KMS key in the **destination** Region.\nSelect it when you enable cross-Region copy on the source cluster."
    facts: [copy-grant]
  - id: redshift-132
    q: "A single-AZ Redshift cluster is lost with its Availability Zone. How is the warehouse brought back?"
    a: "Restore the latest snapshot, which creates a **new cluster**, in another Availability Zone if you name one.\nIt accepts queries before all data has loaded."
    facts: [restore-new, restore-az]
  - id: redshift-133
    q: "An auditor asks for a Redshift backup kept for two years. Can automated snapshots do it?"
    a: "No. Automated snapshots are kept for at most **35 days** on RA3 and RG.\nTake a **manual** snapshot, which stays until you delete it or its own retention ends."
    trap: true
    facts: [auto-retention, manual]
  - id: redshift-134
    q: "A Redshift cluster with only automated snapshots is deleted by mistake. What backup is left?"
    a: "None from those snapshots, because they are removed with the cluster.\nManual snapshots survive the deletion."
    trap: true
    facts: [auto-deleted, manual]
  - id: redshift-135
    q: "Redshift audit logs must go to an S3 bucket that has Object Lock on and uses a customer managed KMS key. Does that work?"
    a: "No. Audit logging to S3 supports only **SSE-S3** and a bucket with Object Lock **off**."
    trap: true
    facts: [audit-s3]
  - id: redshift-136
    q: "A recovery plan assumes a Redshift snapshot restore ends within one hour. How do you check that?"
    a: "Run a test restore and read its elapsed and estimated remaining time.\nCompare the measured time with the recovery time objective."
    facts: [restore-progress]
  - id: redshift-137
    q: "Redshift snapshots copied to a second Region should cost less to keep than in the source Region. Which setting helps?"
    a: "A shorter **retention period** for the copied automated snapshots. It is separate from the one in the source Region."
    facts: [copy-retention]
  - id: redshift-138
    q: "Where do the audit logs of Amazon Redshift Serverless go?"
    a: "To **CloudWatch**. Serverless cannot send them to log files in S3."
    facts: [audit-cloudwatch]
---
Snapshots are the way back when a Redshift cluster, its Availability Zone or its Region is lost. How long each kind lives, and what a restore creates, decides whether the recovery plan holds.

### How it works

1. Redshift takes automated snapshots on its own. You take manual ones when a copy must last.
2. Cross-Region copy sends snapshots to one other Region, with a retention period of its own.
3. If the cluster uses a KMS key, a snapshot copy grant in the destination Region lets Redshift encrypt the copies with your key there.
4. A restore creates a new cluster. Point the applications to it.

| | Automated snapshot | Manual snapshot |
|---|---|---|
| Default retention | 1 day | Indefinite |
| Range | 1 to 35 days on RA3 and RG | You choose |
| After the cluster is deleted | Removed | Kept |

### Exam cues

- If the question says keep a backup for years, think manual snapshot, because automated ones end after 35 days at most.
- If the question says copy encrypted snapshots to another Region, think snapshot copy grant in the destination Region, because Redshift needs a key in that Region.
- If the question says stay available through a zone failure without a restore, think Multi-AZ, because a snapshot restore takes time.

### Remember

- Automated: 1 day by default. Copied automated snapshots: 7 days by default.
- One destination Region at a time.
- Audit logs to S3: SSE-S3 only, Object Lock off. Redshift Serverless: CloudWatch only.

> **Trap:** A restore does not roll back the running cluster. It creates another one.
