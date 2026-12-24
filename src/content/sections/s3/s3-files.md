---
title: S3 Files
level: associate
order: 180
revised:
  - date: 2026-12-22
    note: ECS S3 Files volumes now support the EC2 launch type.
    cards: [s3-272]
facts:
  - id: files-purpose
    text: S3 Files exposes a bucket or prefix as a shared file system for file-based applications.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html#s3-files-how-it-works
  - id: files-sync
    text: S3 Files synchronizes bucket changes and file system changes in both directions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html#s3-files-performance-storage
  - id: files-client
    text: Linux EC2 clients mount S3 Files using the s3files type supplied by amazon-efs-utils.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files-mounting.html
  - id: files-mount-targets
    text: An S3 file system allows at most one VPC mount target in each Availability Zone.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html#s3-files-key-concepts
  - id: files-auth-encryption
    text: S3 Files requires IAM authentication and TLS for every mount; neither can be switched off.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files-mounting.html#s3-files-mounting-how-it-works
  - id: files-network-paths
    text: VPC mount targets use port 2049; S3 Files Endpoints use port 443 from AWS compute in the file system's Region.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files-networking.html#s3-files-networking-comparing
  - id: files-endpoint-permissions
    text: Endpoint access requires CreateMountSession and the corresponding client permissions under both s3files and s3files-endpoint.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files-networking.html#s3-files-networking-enabling
  - id: files-endpoint-client
    text: Mounting through an S3 Files endpoint needs the amazon-efs-utils client at version 4.0.0 or later.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files-networking.html#s3-files-networking-how-clients-connect
  - id: files-ecs-support
    text: ECS S3 Files volumes support Fargate, Managed Instances and the EC2 launch type.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/s3files-volumes.html
  - id: efs-file-storage
    text: Amazon EFS provides elastic shared file storage accessed through NFS.
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
  - id: fsx-windows-files
    text: FSx for Windows File Server supplies Windows file system features and SMB access.
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html
  - id: files-posix
    text: "S3 Files gives file system semantics that include consistency, file locking and POSIX permissions."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html
  - id: files-lambda
    text: "A Lambda function mounts an S3 file system through an access point; the function must be in the same VPC as the mount targets, with one in each subnet it uses."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-s3files.html
  - id: mountpoint-limits
    text: "Mountpoint for Amazon S3 can read objects and create new files, but it can't modify existing files and doesn't support file locking."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mountpoint.html
cards:
  - id: s3-270
    q: A Linux application needs shared file access to existing Amazon S3 objects and writes that return to its bucket. What fits?
    a: S3 Files. It links the bucket to a file system and synchronizes changes in both directions.
    facts: [files-purpose, files-sync]
  - id: s3-271
    q: How does a Linux EC2 instance mount Amazon S3 Files, and can it disable IAM or TLS?
    a: Install amazon-efs-utils and mount with type s3files. IAM and TLS are mandatory.
    facts: [files-client, files-auth-encryption]
  - id: s3-272
    q: Can an Amazon ECS task use an S3 Files volume on the EC2 launch type?
    a: Yes. ECS S3 Files volumes also support Fargate and Managed Instances.
    trap: true
    facts: [files-ecs-support]
  - id: s3-273
    q: AWS compute without a VPC attachment needs Amazon S3 Files in the same Region. What connection path fits?
    a: S3 Files Endpoints on port 443, with endpoint client permissions and amazon-efs-utils 4.0.0 or newer.
    facts: [files-network-paths, files-endpoint-permissions, files-endpoint-client]
  - id: s3-274
    q: How many VPC mount targets can an Amazon S3 file system have in one Availability Zone?
    a: At most one per Availability Zone.
    facts: [files-mount-targets]
  - id: s3-275
    q: A Windows application requires SMB and native Windows file features. Should it choose Amazon S3 Files?
    a: Choose FSx for Windows File Server for that requirement.
    facts: [fsx-windows-files]
  - id: s3-412
    q: "A Linux application must lock and change files in place, and its data is in an S3 bucket. S3 Files or Mountpoint for Amazon S3?"
    a: "S3 Files. It supports file locking and POSIX permissions.\nMountpoint can't modify existing files or lock them."
    trap: true
    facts: [files-posix, mountpoint-limits]
  - id: s3-413
    q: "What does an AWS Lambda function need to mount an S3 file system?"
    a: "An access point, and a mount target in each subnet that the function uses, in the same VPC."
    facts: [files-lambda]
---

Amazon S3 Files gives file-based applications a shared view of S3 objects. A file system links to a bucket or prefix, and synchronization carries changes between the two.

### How it works

1. Link an S3 file system to the bucket or prefix. Applications read and write files while S3 Files synchronizes changes with S3.
2. Choose a VPC mount target, the network entry point in an Availability Zone, or S3 Files Endpoints for eligible AWS compute without a VPC attachment.
3. On Linux EC2, install `amazon-efs-utils` and mount with type `s3files`. AWS Identity and Access Management (IAM) identifies the caller, and Transport Layer Security (TLS) encrypts the connection. ECS uses a file system volume in its task definition on Fargate, Managed Instances or the EC2 launch type.

| Requirement | Choice |
|---|---|
| File operations on S3 objects with synchronization | S3 Files |
| Elastic shared Network File System (NFS) storage | Amazon EFS |
| Server Message Block (SMB) and Windows file features | FSx for Windows File Server |

### Exam cues

- If the question says share existing S3 data through file operations, think S3 Files, because it synchronizes the file system with the bucket.
- If the question says AWS compute has no VPC attachment, think S3 Files Endpoints, because same-Region clients can connect with endpoint permissions.
- If the question says native Windows shares, think FSx for Windows File Server, because it supports SMB.

### Remember

- VPC mount targets: at most one per Availability Zone, port `2049`.
- S3 Files Endpoints: port `443`; client version `4.0.0` or later and explicit endpoint permissions.
- IAM and TLS are required.
- ECS volumes: Fargate, Managed Instances or the EC2 launch type.
- File locking and changes in place: S3 Files. Large reads and new files: Mountpoint.

> **Trap:** An ECS task on the EC2 launch type can use an S3 Files volume.
