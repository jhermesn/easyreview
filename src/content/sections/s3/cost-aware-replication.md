---
title: The cost of multi-Region replication
level: professional
order: 330
facts:
  - id: s3-charges
    text: With S3 Cross-Region Replication you pay for destination storage in the chosen class, replication PUT requests and inter-Region data transfer out to each destination Region.
    source: https://aws.amazon.com/s3/pricing/
  - id: rtc
    text: S3 Replication Time Control adds its own data transfer charge and replication metrics charges.
    source: https://aws.amazon.com/s3/pricing/
  - id: target-class
    text: Replication can write replicas straight into another storage class, such as S3 Glacier Deep Archive, in the destination bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html
  - id: not-replicated
    text: S3 does not replicate actions done by lifecycle configuration, so destination buckets need their own rules, and delete markers are not replicated by default.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html
  - id: bucket-key
    text: S3 Bucket Keys reduce the cost of SSE-KMS by cutting requests from S3 to AWS KMS, and can be used with replication.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html
  - id: ddb
    text: DynamoDB global table writes are billed as replicated write units, reads and storage are billed as for single-Region tables, and adding a replica to a table charges a table restore per GB.
    source: https://aws.amazon.com/dynamodb/pricing/on-demand/
  - id: aurora
    text: Aurora Global Database charges replicated write I/O for each secondary Region, plus instances, storage and I/O in each Region and cross-Region data transfer.
    source: https://aws.amazon.com/rds/aurora/pricing/
  - id: headless
    text: A headless Aurora secondary cluster has no DB instance, so it is charged for storage and not for compute, while its storage stays in sync.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-attach.console.headless.html
  - id: rds-replica
    text: An RDS cross-Region read replica incurs data transfer charges for the initial snapshot and for each data change sent from the source Region.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.XRgn.html
  - id: dr-cost
    text: AWS disaster recovery strategies range from low-cost, low-complexity backups to more complex approaches with resources already running in another Region.
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
cards:
  - id: s3-362
    q: A company replicates an S3 bucket to another Region only for disaster recovery and rarely reads the copies. How can the storage cost be lowered at once?
    a: "Set a colder destination storage class in the replication rule.\nReplicas are written there directly."
    facts: [target-class]
  - id: s3-363
    q: Which new charges appear when S3 Cross-Region Replication is turned on for a bucket?
    a: "Destination storage, replication PUT requests and inter-Region data transfer out."
    facts: [s3-charges]
  - id: s3-364
    q: An S3 replication setup has no strict time requirement but has Replication Time Control enabled. What can be saved?
    a: "The RTC data transfer charge and replication metrics charges, by turning RTC off."
    facts: [rtc]
  - id: s3-365
    q: A lifecycle rule expires old objects in the source S3 bucket. Will the replicas in the destination bucket be cleaned up too?
    a: "No. Add lifecycle rules to the destination bucket.\nLifecycle actions are not replicated."
    trap: true
    facts: [not-replicated]
  - id: s3-366
    q: Replicating many SSE-KMS objects in S3 produces high AWS KMS request cost. What reduces it?
    a: "S3 Bucket Keys.\nS3 calls KMS less often, and they work with replication."
    facts: [bucket-key]
  - id: s3-367
    q: A DynamoDB table gets a second Region replica purely for recovery. Do writes cost the same as before?
    a: "No. Writes are billed as replicated writes for the global table, and adding the replica also charges a table restore."
    trap: true
    facts: [ddb]
  - id: s3-368
    q: A team wants Aurora data kept in a second Region for recovery at the lowest running cost and can accept adding instances during recovery. What fits?
    a: "An Aurora Global Database with a headless secondary.\nYou pay storage and replication, not secondary compute."
    facts: [headless, aurora]
  - id: s3-369
    q: A workload can lose several hours of data after a Regional outage. Is continuous cross-Region replication the cheapest choice?
    a: "Usually no. Compare a backup and restore approach.\nAWS places backups at the low-cost end of its recovery strategies."
    trap: true
    facts: [dr-cost]
  - id: s3-370
    q: A quiet RDS database has an idle cross-Region read replica. Which cost rises with the amount of data changed at the source?
    a: "Cross-Region data transfer.\nRDS sends each data change to the replica's Region."
    facts: [rds-replica]
---
Every copy in a second Region costs storage, requests and transfer, and sometimes compute that waits. Choose how fresh and how ready the copy must be, then pay only for that.

### How it works

1. Set the recovery point objective (RPO), the amount of data you can lose.
2. Replicate only what needs it, using prefix or tag filters in S3.
3. Store the copy in the cheapest form that still meets recovery time.
4. Manage lifecycle on each side separately.

| Data | Main replication cost | Saving lever |
|---|---|---|
| S3 | Storage, PUT, transfer | Filters, colder class, no RTC |
| DynamoDB global table | Replicated writes | Replicate only needed tables and Regions |
| Aurora Global Database | Replicated I/O and storage | Headless secondary |
| RDS cross-Region replica | Data transfer | Backup copies when hours are fine |

### Exam cues

- If the question says cheapest second-Region copy and slow recovery is fine, think backup copies, because nothing runs while waiting.
- If the question says low RPO but no standby compute, think headless Aurora secondary.
- If the question says replication plus a 15 minute target, think Replication Time Control and accept its fee.

### Remember

- CRR bills destination storage, PUT requests and inter-Region transfer.
- Lifecycle actions and, by default, delete markers are not replicated.
- Bucket Keys lower KMS request cost.

> **Trap:** Lifecycle cleanup at the source leaves the replicas behind, and you keep paying for them.
