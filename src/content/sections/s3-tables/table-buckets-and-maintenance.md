---
title: Table buckets and automatic maintenance
level: associate
order: 10
facts:
  - id: buckets
    text: S3 table buckets store Iceberg tables as resources containing table data and metadata for analytics.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-buckets.html
  - id: identity
    text: "Tables belong to namespaces and have their own ARN, ID and generated warehouse location; data in customer tables can be inserted, updated and deleted through query engines."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-tables.html
  - id: throughput
    text: AWS documents higher transaction rates and query throughput for table buckets than for self-managed tables in general purpose buckets.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html
  - id: automatic
    text: Compaction and snapshot management operate at table level, while unreferenced file removal operates at bucket level; all three are enabled by default.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance-overview.html
  - id: size
    text: S3 Tables compaction targets 512 MB files by default and accepts a target between 64 MB and 512 MB.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html
  - id: strategies
    text: S3 Tables supports auto, binpack, sort and z-order compaction; default auto selects sort when a table has a sort order and binpack otherwise.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html
  - id: history
    text: S3 Tables snapshot management defaults to a minimum of one snapshot and a maximum snapshot age of 120 hours; expired snapshots make uniquely referenced objects noncurrent for later cleanup.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html
  - id: private
    text: All S3 Block Public Access settings remain enabled for table buckets and cannot be turned off.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html
  - id: tiering
    text: S3 Tables Intelligent-Tiering moves less frequently accessed files to cheaper access tiers; a table's storage class is chosen at creation and cannot be changed afterward.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/tables-intelligent-tiering.html
  - id: compaction-cost
    text: "S3 Tables charges for storage, requests and a monitoring fee per object, and automatic compaction adds charges for the objects and bytes it processes, with a higher byte rate for sort and z-order."
    source: https://aws.amazon.com/s3/pricing/
  - id: delete
    text: "Deleting an S3 table through the API or DROP TABLE with purge is permanent; DROP TABLE with purge=false is not supported."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-delete.html
  - id: names
    text: "A table bucket name must be unique only within the account and Region, and the bucket cannot be renamed; table and namespace names allow lowercase letters, numbers and underscores."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-buckets-naming.html
  - id: access-tiers
    text: "S3 Tables Intelligent-Tiering moves a file to Infrequent Access after 30 days without access and to Archive Instant Access after 90, and moves it back when it is used, with no retrieval fee."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/tables-intelligent-tiering.html
  - id: compaction-tier
    text: "With S3 Tables Intelligent-Tiering, compaction skips files that left the Frequent Access tier, while snapshot management and unreferenced file removal cover every tier."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/tables-intelligent-tiering.html
cards:
  - id: s3-tables-001
    q: A new Iceberg dataset needs storage with built-in maintenance. Which Amazon S3 bucket type fits?
    a: A table bucket. It stores Iceberg tables and enables basic table maintenance by default.
    facts: [buckets, automatic]
  - id: s3-tables-002
    q: How are tables grouped and identified inside an Amazon S3 table bucket?
    a: Namespaces group tables. Each table has its own ARN and ID, plus an automatically generated warehouse location.
    facts: [identity]
  - id: s3-tables-003
    q: What are the default and configurable target file sizes for Amazon S3 Tables compaction?
    a: The default is 512 MB. The configurable range is 64 MB to 512 MB.
    facts: [size]
  - id: s3-tables-004
    q: An Amazon S3 table has a sort order and uses default auto compaction. Which strategy does S3 select?
    a: Sort. Auto selects binpack when there is no sort order.
    facts: [strategies]
  - id: s3-tables-005
    q: What are the default minimum snapshot count and maximum snapshot age for Amazon S3 Tables?
    a: One snapshot and 120 hours. These settings govern snapshot expiration.
    facts: [history]
  - id: s3-tables-006
    q: Can Amazon S3 Tables Block Public Access be disabled to publish a table publicly?
    a: No. Every Block Public Access setting stays enabled.
    trap: true
    facts: [private]
  - id: s3-tables-007
    q: An existing Amazon S3 table uses Standard storage. Can changing the bucket default move that table to Intelligent-Tiering?
    a: No. A table's storage class cannot change after creation. Choose Intelligent-Tiering when creating the table.
    trap: true
    facts: [tiering]
  - id: s3-tables-008
    q: Does automatic compaction in Amazon S3 Tables mean compaction is free?
    a: No. Compaction has additional charges, and sort or z-order may cost more than binpack.
    facts: [compaction-cost]
  - id: s3-tables-017
    q: "A Spark DROP TABLE on an Amazon S3 table fails because purge is false. What works, and what is the consequence?"
    a: "DROP TABLE with purge=true or the DeleteTable API.\nThe deletion is permanent."
    facts: [delete]
  - id: s3-tables-018
    q: "Some customer records must be removed from an Amazon S3 table while the table stays. How is that done?"
    a: "Delete the rows through an integrated query engine.\nDeleting the table would remove everything permanently."
    facts: [identity, delete]
  - id: s3-tables-021
    q: "Another AWS account already uses the Amazon S3 table bucket name you want in the same Region. Can you still use it?"
    a: "Yes. Table bucket names are unique per account and Region, unlike general purpose buckets, which share a global namespace."
    trap: true
    facts: [names]
  - id: s3-tables-022
    q: "In Amazon S3 Tables Intelligent-Tiering, when does an unread file change tier, and what does it cost to read it again?"
    a: "After 30 days it moves to Infrequent Access and after 90 to Archive Instant Access. Reading it moves it back to Frequent Access, with no retrieval fee."
    facts: [access-tiers]
  - id: s3-tables-023
    q: "An Amazon S3 table in Intelligent-Tiering has old data with many small files that are never compacted. Why?"
    a: "Compaction skips files outside the Frequent Access tier. Files that are used again return to that tier and can be compacted."
    facts: [compaction-tier, access-tiers]
---
Amazon S3 Tables provides dedicated storage for Iceberg analytics tables with automatic upkeep. A table bucket holds tables and their metadata; namespaces organize those tables.

### How it works

1. Create a table bucket and namespace for the dataset.
2. Create a table. S3 assigns its identity and warehouse location.
3. Let default maintenance compact files, manage snapshots and clean up unreferenced objects.
4. Adjust compaction and retention settings to match query patterns and history needs.

| Compaction strategy | Use | Selection rule |
|---|---|---|
| Auto | Let S3 follow table metadata | Default; sort if ordered, binpack otherwise |
| Binpack | Combine small files | Does not select a column clustering order |
| Sort | Filter on ordered columns | Uses the defined table sort order |
| Z-order | Filter across several dimensions | Uses a defined sort order |

### Exam cues

- If the question says new Iceberg tables with minimal maintenance, think S3 Tables, because basic maintenance is enabled by default.
- If the question says choose cheaper access tiers for infrequently used table data, think Intelligent-Tiering at creation, because an existing table's storage class cannot change.
- If the question says public table access, think Block Public Access, because its settings cannot be disabled.

### Remember

- Compaction target defaults to 512 MB; the range is 64 MB to 512 MB.
- Snapshot defaults are one minimum snapshot and 120 hours maximum age.
- Automatic maintenance can be configured or disabled.
- Compaction incurs additional charges.
- Costs cover storage, requests, object monitoring and compaction.
- Deleting a table is permanent.
- Intelligent-Tiering steps: 30 days to Infrequent Access, 90 days to Archive Instant Access.
- Table bucket names are unique per account and Region.

> **Trap:** Auto is the default compaction setting. It does not mean every table uses binpack; an existing sort order makes auto choose sort.
