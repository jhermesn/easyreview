---
title: Volume types
level: associate
order: 10
revised:
  - date: 2026-12-03
    note: EBS durability differs between single-AZ volumes and Multi-AZ gp3 or io2 volumes that replicate to a second AZ.
    cards: []
facts:
  - id: block-storage
    text: An EBS volume attaches to an EC2 instance and can be used like a local disk; EBS offers SSD
      and HDD volume types.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html#what-is-ebs
  - id: iops
    text: IOPS measures input/output operations per second; I/O size also affects the throughput reached
      by a volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html#ebs-io-characteristics
  - id: gp3-independent
    text: gp3 lets you provision performance independently of volume size and does not use burst
      performance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp3-ebs-volume-type
  - id: gp3-baseline
    text: gp3 includes a baseline of 3000 IOPS and 125 MiB/s of throughput.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp3-performance
  - id: gp2-baseline
    text: gp2 baseline performance scales at 3 IOPS per GiB, with a minimum of 100 and maximum of 16000
      IOPS.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp2-performance
  - id: gp2-credits
    text: Small gp2 volumes with a baseline below 3000 IOPS can burst to 3000 IOPS while I/O credits
      last; BurstBalance reports remaining credits.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp2-performance
  - id: io2
    text: io2 Block Express targets demanding workloads with low latency and higher durability than
      General Purpose SSD.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#io2-block-express
  - id: io2-date
    text: Since April 30, 2025, all new and existing io2 volumes use Block Express.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#io2-bx-considerations
  - id: sc1
    text: Cold HDD (sc1) targets infrequently accessed large sequential data at lower cost than st1.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html#EBSVolumeTypes_sc1
  - id: instance-limit
    text: Realized EBS performance depends on instance configuration and I/O demand, not only the
      selected volume performance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html#ebs-volume-types
  - id: elastic-change
    text: Elastic Volumes can migrate a gp2 volume to gp3 and modify type, IOPS and throughput without
      interrupting its EC2 instance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#migrate-to-gp3
  - id: defaults
    text: The create-volume console defaults to gp3; command line tools, API and SDK default to gp2.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-volume.html#ebs-creating-volume
  - id: eks-driver
    text: The EBS Container Storage Interface (CSI) driver manages EBS volume lifecycles for Kubernetes
      storage and needs IAM permissions to call AWS APIs.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html#ebs-csi
  - id: eks-identity
    text: Configure EBS CSI driver permissions with EKS Pod Identity or IAM roles for service accounts,
      associating the role with the controller identity.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html#csi-iam-role
  - id: eks-fargate
    text: Amazon EBS volumes cannot be mounted to EKS Fargate Pods.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html#ebs-csi-considerations
  - id: io1
    text: io1 volumes provide a configured IOPS rate for I/O-intensive workloads, particularly databases
      sensitive to consistent storage performance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#EBSVolumeTypes_piops
  - id: auto-mode
    text: EKS Auto Mode does not require installing the EBS CSI controller and uses the
      ebs.csi.eks.amazonaws.com provisioner separately from the standard CSI driver.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html#ebs-csi-considerations
  - id: storage-class
    text: An EKS Auto Mode StorageClass defines volume provisioning settings such as volume type and
      encryption.
    source: https://docs.aws.amazon.com/eks/latest/userguide/create-storage-class.html#create-storage-class
  - id: delete-on-termination
    text: "The DeleteOnTermination attribute decides whether an EBS volume is deleted when its instance terminates: a root volume attached at launch is deleted by default, while a data volume attached after launch is preserved."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html#how-instance-termination-affects-root-and-data-volumes
  - id: io1-ratio
    text: "io1 volumes allow at most 50 provisioned IOPS per GiB, from 100 to 64,000 IOPS per volume; io2 Block Express allows 1,000 IOPS per GiB, up to 256,000 IOPS."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#EBSVolumeTypes_piops
  - id: gp3-max
    text: "gp3 can be provisioned up to 80,000 IOPS (500 IOPS per GiB) and 2,000 MiB/s of throughput."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp3-ebs-volume-type
  - id: gp-sizes
    text: "A gp2 volume can be 1 GiB to 16 TiB in size. A gp3 volume can be 1 GiB to 64 TiB, or at most 16 TiB on Outposts."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#general-purpose
  - id: piops-sizes
    text: "io1 volumes range from 4 GiB to 16 TiB; io2 Block Express goes up to 64 TiB and 4,000 MiB/s of throughput."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#provisioned-iops
  - id: raid0
    text: "RAID 0 spreads I/O across EBS volumes, adding their IOPS and throughput; AWS advises against using EBS for RAID 5 or 6: parity writes consume 20 to 30 percent of usable IOPS."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html#raid-config
  - id: az-replication
    text: "Single-AZ EBS volumes replicate across servers within one AZ: io2 targets 99.999 percent durability, while gp3 and gp2 target 99.8 to 99.9 percent. Multi-AZ volumes synchronously replicate to a second AZ, with durability targets of 99.99999999 percent for io2 and 99.9999 percent for gp3."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html
  - id: hdd-throughput
    text: "st1 volumes range from 0.125 TiB to 16 TiB and use a throughput burst bucket: baseline 40 MiB/s per TiB, with throughput capped at 500 MiB/s per volume."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html#ST1ThroughputBurst
  - id: magnetic-previous
    text: Previous-generation Magnetic volumes suit small datasets accessed infrequently when performance is not the primary concern.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
  - id: transaction-queue
    text: Transaction-intensive EBS workloads can keep latency down while maintaining high IOPS with a low queue length and enough available IOPS.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html
  - id: st1-workload
    text: "Throughput Optimized HDD (st1) suits frequently accessed, large sequential workloads."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html
  - id: resize-filesystem
    text: "After enlarging an EBS volume, extend its partition if present and its file system to use the extra capacity."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: elastic-attached
    text: "Elastic Volumes can modify supported attached volumes without detaching them."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
  - id: windows-resize
    text: "On Windows, rescan disks and extend the volume with Disk Management or use PowerShell after enlarging an EBS volume."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-space
    text: "Windows Disk Management requires unallocated space immediately to the right of the volume to extend it."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-mbr
    text: "A Windows volume using MBR partitioning cannot exceed 2 TB."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-nvme
    text: "After enlarging an NVMe EBS volume on Windows without the AWS NVMe driver, reboot for Windows to see the new size."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/requesting-ebs-volume-modifications.html
  - id: raid1-write
    text: "AWS advises against RAID 1 with EBS because mirrored writes consume more EC2 to EBS bandwidth without improving write performance."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html#raid-config
  - id: raid0-redundancy
    text: "RAID 0 stripes EBS volumes without mirroring their data."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html#raid-config
  - id: auto-enable-io
    text: "Auto-enabled I/O restores access to an impaired EBS volume even when its data may be inconsistent."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/volumeIO.html
  - id: detached-cost
    text: "A detached EBS volume can continue to incur charges while it exists."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html
  - id: ebs-metric-period
    text: "EBS sends attached volume metrics to CloudWatch every minute except VolumeConsumedBytes, which is sent hourly."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/using_cloudwatch_ebs.html
  - id: separate-data
    text: "AWS recommends separate EBS volumes for the operating system and data, with the data volume set to persist after termination."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-best-practices.html
  - id: boot-piops
    text: "Provisioned IOPS SSD volumes support boot use when the volume configuration supports it."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
  - id: device-name-availability
    text: "Check that an EC2 device name is available before attaching an EBS volume."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html
  - id: force-detach-risk
    text: "Force detachment is a last resort for a stuck EBS volume and requires a file system check and repair."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html
cards:
  - id: ebs-061
    q: What EBS volume type can suit a small, infrequently accessed dataset when performance is not a priority?
    a: Previous-generation Magnetic volumes. Cold HDD is another option for infrequently accessed sequential data.
    facts: [magnetic-previous, sc1]
  - id: ebs-062
    q: How can a transaction-intensive EBS workload maintain high IOPS while limiting latency?
    a: Keep queue length low and provide enough IOPS for the volume.
    facts: [transaction-queue]
  - id: ebs-010
    q: When should an EC2 workload choose EBS gp3 rather than io2 Block Express?
    a: Use gp3 for general-purpose SSD storage with independently configured performance. Choose io2
      Block Express for demanding workloads that need lower latency and higher durability.
    facts:
      - gp3-independent
      - io2
  - id: ebs-016
    q: A small EBS gp2 volume slows after a period of heavy database I/O. Which metric and storage
      behavior should the team inspect?
    a: Inspect BurstBalance. gp2 can spend credits to exceed its size-based baseline; performance falls
      back when credits run out.
    facts:
      - gp2-baseline
      - gp2-credits
  - id: ebs-017
    q: An EC2 workload needs more EBS IOPS without buying extra disk space or depending on burst
      credits. Which general-purpose volume type fits?
    a: gp3. Its performance is configured independently of size and it does not use burst credits.
    facts:
      - gp3-independent
  - id: ebs-019
    q: What EBS gp3 performance is included before provisioning extra IOPS or throughput?
    a: 3000 IOPS and 125 MiB/s.
    facts:
      - gp3-baseline
  - id: ebs-020
    q: An EKS application cannot provision EBS storage and reports UnauthorizedOperation. What should
      the team check?
    a: The EBS CSI controller needs an IAM role with EBS API permissions, connected through EKS Pod
      Identity or IAM roles for service accounts.
    facts:
      - eks-driver
      - eks-identity
  - id: ebs-021
    q: Can an EKS Fargate Pod mount an EBS volume through the EBS CSI driver?
    a: No. EBS volumes cannot be mounted to Fargate Pods.
    trap: true
    facts:
      - eks-fargate
  - id: ebs-042
    q: "An EC2 workload needs more EBS performance without increasing volume size. Which volume type supports this?"
    a: "Use gp3. Its performance can be provisioned independently of volume size."
    facts: [gp3-independent]
  - id: ebs-047
    q: "A team must keep an instance root volume after the instance is terminated. What do they change?"
    a: "Set DeleteOnTermination to false on the root volume; by default a root volume attached at launch is deleted with the instance."
    facts: [delete-on-termination]
  - id: ebs-048
    q: "What is the most IOPS a 10 GiB io1 volume can be provisioned with?"
    a: "500 IOPS, because io1 allows at most 50 IOPS per GiB."
    facts: [io1-ratio]
  - id: ebs-049
    q: "What are the maximum IOPS and throughput of a gp3 volume?"
    a: "80,000 IOPS (at 500 IOPS per GiB, so from 160 GiB) and 2,000 MiB/s."
    facts: [gp3-max]
  - id: ebs-050
    q: "A database needs more IOPS than one EBS volume can give. What block-level approach adds performance across volumes?"
    a: "A RAID 0 stripe across several EBS volumes, up to the instance EBS bandwidth limit. Avoid RAID 5 or 6, which waste IOPS on parity."
    facts: [raid0]
  - id: ebs-054
    q: "What is the maximum throughput of an Amazon EBS Throughput Optimized HDD (st1) volume, and what limits a small one?"
    a: "500 MiB/s. A small st1 volume has a low baseline (40 MiB/s per TiB) and bursts on throughput credits."
    facts: [hdd-throughput]
  - id: ebs-079
    q: "An EBS volume was enlarged but the instance still sees the old file system size. What should the operator do?"
    a: "Extend the partition if present, then extend the file system inside the operating system."
    facts: [resize-filesystem]
  - id: ebs-080
    q: "Can Elastic Volumes modify an attached EBS volume without detaching it?"
    a: "Yes, when the instance supports Elastic Volumes."
    facts: [elastic-attached]
  - id: ebs-081
    q: "Windows cannot extend an enlarged EBS volume in Disk Management. What should the operator check?"
    a: "Rescan disks, check for adjacent unallocated space on the right, and check the partition style. MBR volumes are limited to 2 TB."
    facts: [windows-resize, windows-space, windows-mbr]
  - id: ebs-082
    q: "Windows does not see the new size of an NVMe EBS volume and has no AWS NVMe driver. What is needed?"
    a: "Reboot the instance."
    facts: [windows-nvme]
  - id: ebs-083
    q: "How do RAID 0 and RAID 1 differ for EBS volumes?"
    a: "RAID 0 stripes data without mirroring. RAID 1 mirrors writes and uses extra bandwidth without improving write performance."
    facts: [raid0-redundancy, raid1-write]
  - id: ebs-084
    q: "What is the tradeoff of enabling Auto-Enabled I/O for an impaired EBS volume?"
    a: "I/O resumes automatically, although the volume data may be inconsistent."
    facts: [auto-enable-io]
  - id: ebs-085
    q: "Does detaching an EBS volume stop its storage charges?"
    a: "Detachment alone does not stop charges. A retained volume can still incur charges."
    facts: [detached-cost]
  - id: ebs-086
    q: "How often does EBS publish CloudWatch metrics for attached volumes?"
    a: "Every minute for volume metrics, except VolumeConsumedBytes, which is hourly."
    facts: [ebs-metric-period]
  - id: ebs-087
    q: "Can a Provisioned IOPS SSD EBS volume be used as an EC2 boot volume?"
    a: "Yes, if its configuration supports boot use."
    facts: [boot-piops]
  - id: ebs-093
    q: "An EBS volume cannot attach because a device name is already in use. What should the operator check?"
    a: "Check the instance disk devices and choose an available device name."
    facts: [device-name-availability]
  - id: ebs-094
    q: "Which EBS HDD volume type fits frequently read sequential data, and which fits infrequently read sequential data?"
    a: "Choose st1 for frequent access and sc1 for infrequent access."
    facts: [st1-workload, sc1]
---
Amazon EBS provides block storage, disks attached to EC2 instances. Choose solid-state drive (SSD) storage for transactional I/O, meaning application reads and writes, and hard disk drive (HDD) storage for large sequential transfers.

### How it works

1. Identify the access pattern. IOPS means input/output operations per second. Throughput is the amount of data transferred per second; MiB/s means mebibytes per second. Large transfers can reach a throughput limit before an IOPS limit.
2. Choose a volume type from the table. Provision the size and performance the workload needs.
3. Check the EC2 instance's storage performance limits too. A faster volume cannot remove an instance bottleneck.
4. For gp2 performance changes, consider Elastic Volumes to migrate to gp3 without interrupting the instance.

| Type | Performance model | Typical use |
|---|---|---|
| gp3 SSD | Performance independent of size; no burst credits | General-purpose disks and boot volumes |
| gp2 SSD | Size-based baseline; smaller volumes can spend burst credits | Existing general-purpose disks |
| io2 Block Express SSD | Provisioned performance, low latency and higher durability | Demanding databases |
| io1 SSD | Provisioned IOPS | IOPS-intensive storage |
| st1 HDD | Throughput for frequent sequential I/O | Log processing and large sequential workloads |
| sc1 HDD | Lower-cost throughput for infrequent sequential I/O | Cold data |

Burst credits are an allowance for performance above a volume's baseline. gp2 uses them; gp3 does not. Since April 2025, all io2 volumes use Block Express.

For Kubernetes on EKS, the standard EBS Container Storage Interface (CSI) driver manages volume creation and attachment for application storage. Its controller needs an IAM role, an AWS permissions identity, associated through EKS Pod Identity or IAM roles for service accounts. EBS volumes cannot be mounted to Fargate Pods.

EKS Auto Mode manages block storage without installing that CSI controller. Its StorageClass, a set of rules for provisioning disks, uses the separate `ebs.csi.eks.amazonaws.com` provisioner to set volume type and encryption.

### Exam cues

- If the question says an EBS device name is already in use, think an available device name, because the instance may already use it.
- If the question says a stuck volume needs force detachment, think last resort and file system repair, because force detachment can damage data.
- If the question says a resized volume has no extra usable space, think extend the partition and file system, because changing EBS capacity does not extend them inside the operating system.
- If the question says an impaired volume resumed I/O automatically, think Auto-Enabled I/O and check consistency, because the data may be inconsistent.
- If the question says separate operating system and durable data, think separate EBS volumes, because the data volume can persist after termination.
- If the question says a detached volume still costs money, think retained storage charges, because detaching does not delete it.
- If the question says a transaction workload is sensitive to EBS latency, think a low queue length and sufficient IOPS, because excessive queued I/O increases latency.
- If the question says a small gp2 disk slows after sustained I/O, think BurstBalance, because its above-baseline performance consumes credits.
- If the question says storage size is sufficient but performance must increase, think gp3, because IOPS and throughput can be provisioned independently of size.
- If the question says EKS EBS provisioning fails with UnauthorizedOperation, think CSI controller permissions, because the driver calls AWS APIs.

### Remember

- gp3 comes with 3000 IOPS plus 125 MiB/s.
- gp2 baseline is 3 IOPS per GiB, bounded by 100 and 16000 IOPS. Eligible small volumes can burst to 3000 IOPS.
- st1 and sc1 cannot boot an EC2 instance.
- For direct volume creation, the console defaults to gp3; command line tools, API and SDK default to gp2.
- EBS volume and instance: same AZ.
- st1: 0.125 to 16 TiB, baseline 40 MiB/s per TiB, burst bucket, 500 MiB/s maximum.

> **Trap:** An EBS IOPS setting alone does not establish application performance. The I/O size, instance limits and workload demand also matter.
