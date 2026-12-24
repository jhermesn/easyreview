---
title: "EBS basics"
level: foundational
order: 5
revised:
  - date: 2026-12-03
    note: EBS Adaptive Volumes charge for used storage, while other volume types charge for provisioned storage.
    cards: [ebs-055]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ebs-057]
  - date: 2026-12-17
    note: "The first snapshot backs up written blocks rather than allocated capacity; retained volumes can move between compatible instances in the same Availability Zone."
    cards: []
facts:
  - id: block-storage
    text: "Amazon EBS provides scalable, high-performance block storage volumes for use with Amazon EC2 instances."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html#what-is-ebs
  - id: instance-store
    text: "An instance store gives an EC2 instance temporary block storage on disks physically attached to the host, suited to buffers, caches and scratch data."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html#InstanceStorage
  - id: snapshot
    text: An EBS snapshot is a point-in-time backup; each snapshot contains the information needed to
      restore the captured data to a new volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html#ebs-snapshots
  - id: incremental
    text: "The first EBS snapshot backs up the volume's written data blocks, not its unused capacity; later snapshots store only new or changed blocks."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/how_snapshots_work.html
  - id: deletion
    text: Deleting an older EBS snapshot preserves blocks referenced by other snapshots.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html#ebs-snapshots
  - id: billed-stored
    text: EBS snapshot charges are based on the data stored; because snapshots are incremental, only changed blocks add storage.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html
  - id: stored-in-s3
    text: EBS snapshots are stored in Amazon S3, in buckets the customer can't access directly.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html
  - id: hdd-boot
    text: Neither st1 nor sc1 can be an EC2 boot volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html#hdd-vols
  - id: ssd-boot
    text: General Purpose SSD volumes are suitable for boot volumes.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#general-purpose
  - id: same-az
    text: "An EBS volume persists independently of the running life of its EC2 instance, and the volume and instance must be in the same Availability Zone."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: detach-reattach
    text: "A volume must be detached before it can attach to a different instance; detaching does not affect its data."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html
  - id: pricing-dimensions
    text: EBS storage is billed per GB-month of provisioned capacity, except gp3a and io2a Adaptive Volumes,
      which bill for used storage; provisioned performance beyond any included baseline and snapshot storage are charged separately.
    source: https://aws.amazon.com/ebs/pricing/
  - id: root-volume
    text: An EBS-backed EC2 instance uses an EBS volume as its root volume.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/RootDeviceStorage.html
  - id: snapshot-attached
    text: An EBS volume can be used while a snapshot is being created.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html
  - id: snapshot-consistency
    text: AWS recommends pausing writes before creating an EBS snapshot to help ensure it is consistent and complete.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html
  - id: frequent-updates
    text: EBS volumes can serve as primary storage for frequently updated data, including database data.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: low-latency-block
    text: EBS provides block storage for workloads needing low-latency access.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-storage-service.html
  - id: encryption-scope
    text: "An encrypted EBS volume encrypts the data at rest on it, the data moving between the volume and the instance, its snapshots and the volumes created from those snapshots."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/how-ebs-encryption-works.html
  - id: volume-one-instance-disk
    text: "After you attach an EBS volume to an EC2 instance, you use it like a physical hard drive of that instance."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: shared-file-storage
    text: "Many EC2 instances can use one Amazon EFS file system at the same time, which gives them a common source of data."
    source: https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html
cards:
  - id: ebs-056
    q: What type of root volume does an EBS-backed EC2 instance use?
    a: An Amazon EBS volume.
    facts: [root-volume]
  - id: ebs-057
    q: Do Amazon EBS volumes lose their data when the attached Amazon EC2 instance is stopped?
    a: No. Amazon EBS volumes persist independently of the EC2 instance, unlike temporary instance store volumes.
    trap: true
    facts: [same-az, instance-store]
  - id: ebs-052
    q: "An EC2 instance needs a persistent disk for its operating system and database. Which AWS storage service fits?"
    a: "Amazon EBS, block storage volumes attached to EC2 instances."
    facts: [block-storage]
  - id: ebs-053
    q: "An EC2 workload needs very fast scratch disk space whose data can be lost. EBS or instance store?"
    a: "Instance store, temporary block storage on disks attached to the host. Data that must persist belongs on EBS."
    facts: [instance-store]
  - id: ebs-003
    q: Do incremental EBS snapshots require retaining every older snapshot to restore a full volume?
    a: No. Each snapshot has the information needed to restore its captured data, and deleting an older
      snapshot preserves blocks used by other snapshots.
    facts:
      - snapshot
      - incremental
      - deletion
  - id: ebs-044
    q: A 500 GiB EBS volume has 20 GiB of changes since its last snapshot. Does the new snapshot add 500 GiB of storage charges?
    a: No. Snapshots are incremental and billed on data stored, so the new snapshot adds only the changed blocks.
    trap: true
    facts: [billed-stored, stored-in-s3]
  - id: ebs-011
    q: Can an EC2 instance boot from an EBS st1 or sc1 HDD volume?
    a: No. Neither HDD type supports boot volumes. General Purpose SSD supports boot use.
    trap: true
    facts:
      - hdd-boot
      - ssd-boot
  - id: ebs-041
    q: Can an EBS volume attach to an EC2 instance in a different Availability Zone?
    a: No. An EBS volume attaches only to instances in its own Availability Zone. Use a snapshot to create a volume in the other AZ.
    trap: true
    facts: [same-az]
  - id: ebs-055
    q: "Which factors determine the charge for an Amazon EBS volume?"
    a: "Storage per GB-month by volume type: used capacity for gp3a and io2a Adaptive Volumes, provisioned capacity for other types. Add provisioned performance beyond any included baseline and snapshot storage."
    facts: [pricing-dimensions]
  - id: ebs-078
    q: An EC2 database needs durable block storage for frequently updated data that persists independently of the instance's life. Which AWS service fits?
    a: Amazon EBS. Its volumes serve as primary storage for frequently updated data, including databases.
    facts: [frequent-updates, low-latency-block]
  - id: ebs-104
    q: "An application on Amazon EC2 must keep its Amazon EBS data volume while moving to another compatible instance in the same Availability Zone. Can it reuse the volume?"
    a: "Yes. Detach the retained volume and attach it to the replacement instance in the same Availability Zone."
    facts: [same-az, detach-reattach]
  - id: ebs-143
    q: "What does Amazon EBS encryption cover besides the data stored on the volume?"
    a: "Data moving between the volume and the EC2 instance, snapshots of the volume, and volumes created from those snapshots."
    facts: [encryption-scope]
  - id: ebs-144
    q: "Two web servers each save uploaded files on their own EBS volume, and users sometimes can't find a file. Why, and what fixes it?"
    a: "Each volume is a separate disk, so a file saved on one server is not on the other.\nKeep the files in shared storage, such as Amazon EFS or Amazon S3."
    trap: true
    facts: [volume-one-instance-disk, shared-file-storage]
---
Amazon Elastic Block Store (Amazon EBS) gives EC2 instances network-attached disks (block storage) that keep data when the instance stops.

### How it works

1. Create a volume in the Availability Zone where its instance runs, then attach it. A retained volume can later be detached and attached to another compatible instance in that zone.
2. The instance uses it like a local disk.
3. The first snapshot backs up written blocks, leaving out unused capacity. Later snapshots store only new or changed blocks.

### Exam cues

- If the question says an EC2 database frequently updates data and needs low-latency block storage, think Amazon EBS, because its volumes suit that access pattern.
- If the question says back up a volume that is in use, think an EBS snapshot, because the volume can remain in use while the snapshot is created.
- If the question says a disk for one EC2 instance, think EBS.

- If the question says EC2 disk data must be encrypted at rest and on its way to the instance, think EBS encryption, because it covers both, plus the snapshots.

### Remember

- Block storage for EC2.
- Retained volumes can move between compatible instances in the same Availability Zone.
- Snapshot storage follows written data and subsequent changes, not the volume's allocated capacity.
- Two EBS volumes are two separate disks. Nothing copies files between them for you.

> **Trap:** EBS is a disk for an instance; shared file storage across many instances is Amazon EFS.
