---
title: "EFS basics"
level: foundational
order: 5
facts:
  - id: efs-encryption-all
    text: "Every Amazon EFS file system created from December 2026 on is encrypted at rest."
    source: https://docs.aws.amazon.com/efs/latest/ug/security_iam_id-based-policy-examples.html#using-iam-to-enforce-encryption-at-rest
  - id: shared-files
    text: "Amazon EFS provides serverless, fully elastic file storage that many clients can share, growing to petabytes without provisioning capacity."
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html#whatisefs
  - id: lifecycle-ia
    text: The documented default IA transition moves files after 30 days without access in Standard.
    source: https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html#lifecycle-management-efs
  - id: lifecycle-archive
    text: The documented default Archive transition moves files after 90 days without access in Standard.
    source: https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html#lifecycle-management-efs
  - id: archive-requires-elastic
    text: Archive requires Elastic throughput; an Archive transition policy prevents switching to
      Bursting or Provisioned.
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#storage-classes
  - id: shared-nfs
    text: EFS provides elastic shared file storage over NFS versions 4.0 and 4.1 for concurrent clients.
    source: https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html#how-it-works
  - id: posix-files
    text: EFS supports POSIX file permissions, using numeric users and groups to control file access.
    source: https://docs.aws.amazon.com/efs/latest/ug/accessing-fs-nfs-permissions.html#accessing-fs-nfs-permissions
  - id: regional-placement
    text: AWS recommends Regional EFS, which stores data redundantly across multiple AZs in one Region and remains available
      when an AZ is unavailable.
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#availability-durability
  - id: regional-targets
    text: Regional EFS can have one mount target per AZ; clients should use a target in their own AZ for
      performance and cost.
    source: https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html#how-it-works-ec2
  - id: nfs-port
    text: EFS clients need outbound TCP 2049 to the mount target, and its security group must allow
      inbound TCP 2049 from those clients.
    source: https://docs.aws.amazon.com/efs/latest/ug/network-access.html#network-access
  - id: other-region
    text: An EC2 instance in a different AWS Region from an EFS file system can mount it, after setting the file system Region in efs-utils.
    source: https://docs.aws.amazon.com/efs/latest/ug/mount-different-region.html
  - id: on-premises
    text: "On-premises servers can mount Amazon EFS through a VPC connection over AWS Direct Connect or Site-to-Site VPN."
    source: https://docs.aws.amazon.com/efs/latest/ug/mounting-fs-mount-helper-direct.html
  - id: lifecycle-maximum
    text: "EFS IA and Archive transition policies can use an interval of up to 365 days since files were last accessed in Standard storage."
    source: https://docs.aws.amazon.com/efs/latest/APIReference/API_LifecyclePolicy.html#API_LifecyclePolicy_Contents
  - id: ia-infrequent
    text: "EFS Infrequent Access is a cost-optimized storage class for rarely accessed data."
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#storage-classes
  - id: ia-direct-access
    text: "Files in EFS Infrequent Access remain accessible through normal file operations without a separate restore."
    source: https://aws.amazon.com/blogs/aws/new-infrequent-access-storage-class-for-amazon-elastic-file-system-efs/
  - id: ia-lower-cost
    text: "EFS Infrequent Access has lower storage costs than EFS Standard for infrequently accessed data."
    source: https://aws.amazon.com/efs/faq/
  - id: ia-read-charge
    text: "EFS charges for data access when files in Infrequent Access are read."
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#billing
  - id: ia-latency
    text: "EFS Infrequent Access has first-byte read latency measured in tens of milliseconds."
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#sc-compare
  - id: standard-latency
    text: "EFS Standard is intended for active data and has sub-millisecond first-byte read latency."
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#sc-compare
  - id: compute-clients
    text: "Amazon EFS can provide shared files to Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda, and AWS Fargate workloads."
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html#whatisefs
  - id: lifecycle-only-moves
    text: "EFS lifecycle policies set when files move into and out of the Infrequent Access and Archive storage classes."
    source: https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html
cards:
  - id: efs-030
    q: "What encryption at rest applies to Amazon EFS file systems created starting in December 2026?"
    a: "Encryption at rest is automatic for all new file systems starting in December 2026."
    facts: [efs-encryption-all]
  - id: efs-025
    q: "Many Linux EC2 instances must read and write the same files at the same time. Which AWS storage service fits?"
    a: "Amazon EFS, a shared, elastic file system."
    facts: [shared-files]
  - id: efs-012
    q: Does a team need to pre-provision storage capacity before storing files in Amazon EFS?
    a: No. Amazon EFS is serverless and fully elastic, growing automatically to petabytes as files are added.
    trap: true
    facts:
      - shared-files
  - id: efs-001
    q: Which AWS service gives Linux clients shared POSIX file storage across AZs, and what network
      access does it need?
    a: Regional EFS over NFS. Use a mount target in each client AZ, client outbound TCP 2049, and
      mount-target inbound TCP 2049.
    facts:
      - shared-nfs
      - posix-files
      - regional-placement
      - regional-targets
      - nfs-port
  - id: efs-023
    q: What type of storage does Amazon EFS provide, and how does its capacity change?
    a: Shared file storage. Its capacity grows automatically as files are added, without provisioning capacity.
    facts: [shared-files]
  - id: efs-028
    q: "How can on-premises Linux servers mount an Amazon EFS file system?"
    a: "Connect to its VPC through AWS Direct Connect or Site-to-Site VPN."
    facts: [on-premises]
  - id: efs-029
    q: "What happens to a Regional Amazon EFS file system if one Availability Zone becomes unavailable?"
    a: "It remains available because Regional EFS stores data redundantly across multiple Availability Zones in the Region."
    facts: [regional-placement]
  - id: efs-034
    q: "Which EFS storage class fits infrequently accessed files, and what cost applies to reading them?"
    a: "EFS Infrequent Access. Files remain accessible through normal file operations, and reads incur data access charges."
    facts: [ia-infrequent, ia-lower-cost, ia-direct-access, ia-read-charge]
  - id: efs-035
    q: "Which EFS storage class offers lower first-byte read latency for active data?"
    a: "EFS Standard. Its first-byte read latency is below one millisecond; Infrequent Access is measured in tens of milliseconds."
    facts: [standard-latency, ia-latency]
  - id: efs-036
    q: "Which AWS compute services can use Amazon EFS for shared file storage?"
    a: "Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda, and AWS Fargate."
    facts: [compute-clients]
  - id: efs-037
    q: "Which Amazon EFS deployment does AWS recommend for files that must remain available during an Availability Zone outage?"
    a: "Regional EFS. It stores data across multiple Availability Zones in the Region."
    facts: [regional-placement]
  - id: efs-045
    q: "Does Amazon EFS lifecycle management delete old files?"
    a: "No. Its policies only move files between storage classes."
    trap: true
    facts: [lifecycle-only-moves]
revised:
  - date: 2026-12-18
    note: "Creation-time encryption is now covered here: all new EFS file systems are encrypted at rest starting in December 2026."
    cards: []
  - date: 2026-12-17
    note: "The compute client list and AWS's Regional deployment recommendation are now explicit."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [efs-012, efs-029]
  - date: 2026-12-14
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [efs-023]
---
Amazon Elastic File System (Amazon EFS) is a shared file system that grows and shrinks with the files stored in it.

### How it works

1. Create a file system. All new EFS file systems are encrypted at rest starting in December 2026.
2. Mount it from supported compute workloads, including Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda, and AWS Fargate.
3. Capacity grows and shrinks automatically.

### Exam cues

- If the question says store rarely accessed EFS files at lower cost, think Infrequent Access, because files remain available through normal file operations and reads incur data access charges.
- If the question says active EFS data needs lower first-byte latency, think Standard, because its first-byte read latency is lower than Infrequent Access.
- If the question says move inactive EFS files to IA or Archive, think lifecycle policies, because the transition uses time since last access in Standard.
- If the question says on-premises Linux servers need shared EFS files, think Direct Connect or Site-to-Site VPN, because either can connect the servers to the VPC.
- If the question says shared file storage for many Linux instances, think EFS.

### Remember

- Since December 2026, all newly created EFS file systems are encrypted at rest.
- Elastic, shared, no capacity to provision.
- Regional is AWS's recommended deployment for availability across AZs.

> **Trap:** EFS is shared file storage; EBS is a disk for one instance at a time.
