---
title: "Spectrum performance and bucket access"
level: associate
order: 985
facts:
  - id: shared-files
    text: "Several Redshift clusters can query the same S3 dataset at the same time through Spectrum without a copy for each cluster."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html
  - id: formats
    text: "Redshift Spectrum reads Parquet, ORC, RCFile, text, CSV, SequenceFile, Avro, Ion and JSON files, and compression such as gzip and Snappy; AWS recommends a columnar format and compressed files."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-data-files.html
  - id: columnar
    text: "With Parquet, Redshift Spectrum skips the columns a query does not need; with text files it must scan the entire file."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-performance.html
  - id: partitions
    text: "Filtering on the partition key limits how much data Redshift Spectrum scans; the external table needs a PARTITIONED BY clause and each partition added with ALTER TABLE ADD PARTITION."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-tables.html
  - id: file-size
    text: "For parallel reads, AWS recommends several files of about the same size, each larger than 64 MB."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-performance.html
  - id: chain
    text: "A Redshift cluster can chain IAM roles for Spectrum: its attached role assumes the next one, possibly in another account, up to 10 roles, and the last role reads the data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-iam-policies.html
  - id: bucket-policy
    text: "When the S3 bucket belongs to another account, its bucket policy must also authorize the cluster, whose own role needs at least GET and LIST access."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-iam-policies.html
  - id: spectrum-path
    text: "Redshift Spectrum runs outside your VPC, so its traffic to S3 uses the AWS private network and does not pass through your VPC even with enhanced VPC routing on."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/spectrum-enhanced-vpc.html
  - id: endpoint-policy
    text: "Redshift Spectrum cannot read a bucket whose policy allows only given VPC endpoints; restrict such a bucket to specific principals."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/spectrum-enhanced-vpc.html
  - id: integrated-path
    text: "RG clusters and Redshift Serverless read the data lake with an integrated engine inside your VPC; with enhanced VPC routing on, that traffic passes through the S3 and Glue VPC endpoints."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/spectrum-enhanced-vpc.html
  - id: archived-files
    text: "S3 objects in Glacier Flexible Retrieval or Glacier Deep Archive are archived and cannot be read in real time; a restored copy must exist first."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html
cards:
  - id: redshift-156
    q: "Amazon Redshift Spectrum queries on CSV files use 3 of 80 columns and scan too much data. What change to the files helps most?"
    a: "Convert them to a columnar format such as **Parquet**. Spectrum then skips the unneeded columns, while a text file is scanned in full."
    facts: [columnar]
  - id: redshift-157
    q: "New date folders arrive in S3, but an Amazon Redshift Spectrum external table does not return their rows. What is missing?"
    a: "The partitions. Add each one with `ALTER TABLE ... ADD PARTITION`.\nFilters on the partition key then limit the scan."
    facts: [partitions]
  - id: redshift-158
    q: "Three Amazon Redshift clusters need the same S3 dataset. Must each one load or copy it?"
    a: "No. All of them can query the same files at once through Spectrum."
    facts: [shared-files]
  - id: redshift-159
    q: "An Amazon Redshift cluster must read S3 data in another account through a role that account owns. Which feature does it?"
    a: "**IAM role chaining**. The role attached to the cluster assumes the role in the other account.\nA chain can have up to 10 roles."
    facts: [chain]
  - id: redshift-160
    q: "An Amazon Redshift role allows S3 reads, but a Spectrum query on a bucket of another account is denied. What else is needed without role chaining?"
    a: "A **bucket policy** in the other account that allows the role of the cluster. Both sides must allow the access."
    facts: [bucket-policy]
  - id: redshift-161
    q: "A bucket policy allows only one VPC endpoint. Can Amazon Redshift Spectrum on an RA3 cluster in that VPC read the bucket?"
    a: "No. Spectrum reaches S3 from outside your VPC.\nRestrict the bucket by principal, such as the role of the cluster."
    trap: true
    facts: [endpoint-policy, spectrum-path]
  - id: redshift-162
    q: "Data lake reads of Amazon Redshift must stay inside the VPC and use its endpoints. Which warehouses can do that?"
    a: "**RG** clusters and **Redshift Serverless**, with enhanced VPC routing on. Their data lake engine runs in your VPC.\nSpectrum on RA3 does not."
    facts: [integrated-path, spectrum-path]
  - id: redshift-204
    q: "A lifecycle rule moves S3 files to Glacier Deep Archive, but Amazon Redshift Spectrum still needs them for reports. What is wrong with the rule?"
    a: "It archives too early. Archived objects must be restored before anything can read them.\nKeep files that queries use in a class with immediate access, and archive them afterward."
    trap: true
    facts: [archived-files]
---
Queries on data lake files in Amazon S3 get faster when they read fewer bytes, and they fail when the engine cannot reach or open the bucket. Which engine reads the files decides the network path: Redshift Spectrum on RA3, or the integrated data lake engine on RG and Redshift Serverless.

### How it works

1. Store the files in a columnar format and in folders named after the partition key, such as `saledate=2026-01-01`.
2. Create the external table with PARTITIONED BY and add each partition to it. A filter on the partition key then limits the files that are read.
3. Give the role of the warehouse read access to the files. For a bucket in another account, allow that role in the bucket policy or chain a role of the other account.
4. Check the network path. Spectrum reads from outside your VPC, while the integrated engine reads from inside it.

| | Redshift Spectrum (RA3) | Integrated engine (RG, Serverless) |
| --- | --- | --- |
| Where it runs | AWS managed resources outside your VPC | Your own cluster or workgroup compute |
| S3 traffic with enhanced VPC routing | AWS private network, not your VPC | Through your VPC endpoints |
| Bucket limited to given VPC endpoints | Cannot read it | Can read it, with enhanced VPC routing on |

### Exam cues

- If the question says faster or cheaper queries on S3 files from Redshift, think Parquet plus partitions, because both reduce the data scanned.
- If the question says Spectrum and a bucket in another account, think a chained role or a bucket policy for the role of the cluster, because the bucket owner must allow the read.
- If the question says old files are still queried from Redshift, think a storage class with immediate access, because archived objects need a restore first.
- If the question says a VPC endpoint condition in the bucket policy breaks Spectrum, think a principal-based policy, because Spectrum runs outside your VPC.

### Remember

- Files: several, similar in size, larger than 64 MB.
- A role chain can have up to 10 roles.
- Spectrum on RA3 runs outside your VPC. RG and Serverless read from inside it.

> **Trap:** A bucket policy that allows only your VPC endpoint looks stricter, but it blocks Redshift Spectrum. Restrict the bucket by principal.
