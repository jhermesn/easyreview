---
title: Block, file or object storage for a workload
level: professional
order: 340
facts:
  - id: categories
    text: Object storage is used through an HTTP API, file storage through a file protocol such as NFS or SMB, and block storage attaches to a compute instance as a disk.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-storage-service.html
  - id: ebs-az
    text: An EBS volume stores data in one Availability Zone by default; multi-AZ volumes replicate synchronously across two Availability Zones.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: efs
    text: Amazon EFS is elastic NFS file storage that grows and shrinks automatically; Regional file systems store data across several Availability Zones and One Zone file systems in one.
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
  - id: ontap
    text: FSx for NetApp ONTAP offers NFS, SMB, iSCSI and NVMe access with snapshots, clones and SnapMirror replication.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html
  - id: lustre
    text: An FSx for Lustre file system linked to an S3 bucket presents objects as files and can write results back to S3.
    source: https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html
  - id: express
    text: S3 Express One Zone gives consistent single-digit millisecond access from directory buckets in one Availability Zone that you choose, without redundancy across Availability Zones.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-bucket-high-performance.html
  - id: express-fit
    text: S3 Express One Zone suits analytics and machine learning with many small or random reads, ideally with compute in the same Availability Zone.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-bucket-high-performance.html
  - id: session
    text: "Object requests to a directory bucket use temporary CreateSession credentials, which AWS SDKs create for you. CopyObject and HeadBucket are the exceptions and are signed with IAM credentials."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-express-create-session.html
  - id: s3-scale
    text: S3 request rates scale automatically, with at least 11,000 GET or 3,500 PUT requests per second per partitioned prefix, and small-object latency is roughly 100 to 200 milliseconds.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
  - id: s3-files
    text: S3 Files lets NFS clients work with the data of an S3 bucket as files, while object access keeps working.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-storage-service.html
  - id: mountpoint
    text: "Mountpoint for Amazon S3 is a Linux client that mounts a bucket as a local file system and turns file reads and writes into S3 API calls, so applications read objects with file operations and no synchronized copy."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mountpoint.html
  - id: mountpoint-limits
    text: "Mountpoint can read existing files and create new ones, but it cannot modify existing files, delete directories, or use file locks or symbolic links. AWS recommends FSx for Lustre when a workload needs full POSIX support."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mountpoint.html
  - id: price-s3
    text: "Amazon S3 charges for the data stored. S3 Standard lists at $0.023 per GB-month for the first 50 TB in US East (N. Virginia), as of December 2026."
    source: https://aws.amazon.com/s3/pricing/
  - id: price-efs
    text: "Amazon EFS charges for the storage used, with no capacity to provision. EFS Standard lists at $0.30 per GB-month in US East (N. Virginia), as of December 2026, before throughput charges."
    source: https://aws.amazon.com/efs/pricing/
  - id: price-ebs
    text: "Amazon EBS charges for provisioned size on gp3, gp2, io2, io1, st1 and sc1 volumes, and for used storage on gp3a and io2a. In US East (N. Virginia), gp3 lists at $0.08 and gp2 at $0.10 per GB-month, as of December 2026."
    source: https://aws.amazon.com/ebs/pricing/
  - id: workdocs-end
    text: "Amazon WorkDocs is fully shut down: support ended on April 25, 2025."
    source: https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
cards:
  - id: s3-371
    q: An application needs a disk for a self-managed database on one EC2 instance. Which storage type fits, object, file or block?
    a: "Block storage, such as EBS.\nIt attaches to the instance as a disk. A shared file system or S3 API is not needed."
    facts: [categories]
  - id: s3-372
    q: An analytics job on EC2 reads many small objects and needs single-digit millisecond access from S3. Which S3 storage class fits?
    a: "S3 Express One Zone, with compute in the same Availability Zone."
    facts: [express, express-fit]
  - id: s3-373
    q: A team plans to keep the only copy of irreplaceable records in S3 Express One Zone for speed. Is that sound?
    a: "No. The data is not redundant across Availability Zones.\nKeep a copy elsewhere or be able to recreate it."
    trap: true
    facts: [express]
  - id: s3-374
    q: Linux and Windows clients and an iSCSI host must use the same managed storage service, with clones and SnapMirror. Which service fits?
    a: "FSx for NetApp ONTAP."
    facts: [ontap]
  - id: s3-375
    q: A training job on EC2 reads a dataset held in S3 through a high-performance POSIX file system and writes results back to S3. What fits?
    a: "FSx for Lustre linked to the S3 bucket."
    facts: [lustre]
  - id: s3-376
    q: An application uses file system calls over NFS on data already stored in S3, which other tools still read as objects. What fits?
    a: "S3 Files.\nIt adds NFS access while the objects stay usable through S3."
    facts: [s3-files]
  - id: s3-377
    q: A workload needs Linux shared files from instances in several Availability Zones, with capacity that changes without planning. EBS or EFS?
    a: "EFS with a Regional file system.\nIt is elastic shared NFS; an EBS volume is a disk in one or two zones."
    facts: [efs, ebs-az]
  - id: s3-378
    q: A team writes to an S3 directory bucket with its own HTTP client instead of an AWS SDK. What authorization step must it handle?
    a: "Call CreateSession and use the temporary session credentials."
    facts: [session]
  - id: s3-379
    q: A web application needs very high read rates from S3 and can spread objects over prefixes. Is a file system needed for throughput?
    a: "No. S3 request rates scale per partitioned prefix.\nUse parallel requests; use a cache if latency must be far lower."
    facts: [s3-scale]
  - id: s3-380
    q: "Linux analytics instances must read S3 objects through ordinary file operations, without first copying the data to a file system. They never edit files in place. Which client fits?"
    a: "Mountpoint for Amazon S3.\nIt mounts the bucket and turns file operations into S3 API calls, so nothing has to be synchronized."
    facts: [mountpoint, mountpoint-limits]
  - id: s3-381
    q: "An application on several Linux hosts updates files in place and depends on file locks. Can it use Mountpoint for Amazon S3 as its shared file system?"
    a: "No. Mountpoint cannot modify existing files and does not support file locking.\nUse a real shared file system, such as Amazon EFS or FSx for Lustre."
    trap: true
    facts: [mountpoint-limits, efs, lustre]
  - id: s3-382
    q: "A web application keeps rarely changed media on EFS Standard, but its clients could fetch each file over HTTP. Which storage move cuts the per GB price the most: S3 Standard, or EBS gp3?"
    a: "S3 Standard.\nIn US East (N. Virginia) it lists at $0.023 per GB-month, against $0.08 for gp3 and $0.30 for EFS Standard."
    facts: [price-s3, price-efs, price-ebs]
  - id: s3-383
    q: "A 500 GB EBS gp3 volume holds 20 GB of files. EFS Standard has a higher price per GB. Can EFS still cost less for storage?"
    a: "Yes. gp3 bills the 500 GB provisioned, and EFS bills the 20 GB used.\nAt US East (N. Virginia) list prices that is about $40 against $6 per month, before EFS throughput charges."
    trap: true
    facts: [price-ebs, price-efs]
---
Start from how the application reaches its data, then check sharing, latency, durability and price. Block storage is a disk, file storage is a shared directory and object storage is an API.

### How it works

1. Name the protocol the application needs: block, NFS or SMB, or an HTTP API.
2. Ask who shares the data and from which Availability Zones.
3. Set latency and throughput needs.
4. Compare the storage price with request and throughput charges.

| Need | Choice | Not for |
|---|---|---|
| Disk for one instance | EBS | Shared files across many hosts |
| Elastic NFS for Linux | EFS | Windows SMB clients |
| NFS, SMB and iSCSI together | FSx for ONTAP | Simple object delivery |
| Fast files over S3 datasets | FSx for Lustre | General office shares |
| Read S3 objects as files from Linux | Mountpoint for Amazon S3 | In-place edits, file locks |
| Durable objects at any scale | S3 | In-place block updates |
| Lowest object latency in one AZ | S3 Express One Zone | The only copy |

### Exam cues

- If the question says POSIX file access to S3 data for HPC or training, think FSx for Lustre.
- If the question says read S3 data as files with no copy and no in-place edits, think Mountpoint for Amazon S3, because it turns file operations into S3 API calls.
- If the question says lowest storage cost and the application can use an API, think S3 before EFS or EBS, because S3 Standard has the lowest price per GB of the three.
- If the question says a large volume that stays mostly empty, compare what each service bills, because gp3 and gp2 bill provisioned size and EFS bills used storage.
- If the question says both Windows and Linux clients, think ONTAP.
- If the question says lowest latency objects near compute, think S3 Express One Zone, because it sits in the chosen zone.

### Remember

- EBS volumes are in one Availability Zone unless multi-AZ.
- S3 Express One Zone: directory buckets, session credentials, one zone.
- US East (N. Virginia) list prices per GB-month: S3 Standard $0.023, gp3 $0.08, gp2 $0.10, EFS Standard $0.30.
- Amazon WorkDocs shut down on April 25, 2025, so it is not a valid choice for a new design.
- S3 small-object latency is roughly 100 to 200 milliseconds.

> **Trap:** A fast single-zone store is not a safe place for data you cannot rebuild.
