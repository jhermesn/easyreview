---
title: "Storage design patterns"
level: associate
order: 120
facts:
  - id: magnetic-previous
    text: Previous-generation Magnetic volumes suit small datasets accessed infrequently when performance is not the primary concern.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
  - id: sc1
    text: Cold HDD (sc1) targets infrequently accessed large sequential data at lower cost than st1.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html#EBSVolumeTypes_sc1
  - id: transaction-queue
    text: Transaction-intensive EBS workloads can keep latency down while maintaining high IOPS with a low queue length and enough available IOPS.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html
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
  - id: raid0
    text: "RAID 0 spreads I/O across EBS volumes, adding their IOPS and throughput; AWS advises against using EBS for RAID 5 or 6: parity writes consume 20 to 30 percent of usable IOPS."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html#raid-config
  - id: sc1-throughput
    text: "sc1 has lower throughput than st1: a baseline of 12 MiB/s per TiB, bursts of 80 MiB/s per TiB and a cap of 250 MiB/s per volume, against a cap of 500 MiB/s for st1."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html#SC1ThroughputBurst
cards:
  - id: ebs-061
    q: What EBS volume type can suit a small, infrequently accessed dataset when performance is not a priority?
    a: Previous-generation Magnetic volumes. Cold HDD is another option for infrequently accessed sequential data.
    facts: [magnetic-previous, sc1]
  - id: ebs-062
    q: "What keeps latency low for an EBS volume that serves many small, random I/O requests?"
    a: "Keep the queue length low while giving the volume enough IOPS."
    facts: [transaction-queue]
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
  - id: ebs-050
    q: "A database needs more IOPS than one EBS volume can give. What block-level approach adds performance across volumes?"
    a: "A RAID 0 stripe across several EBS volumes, up to the instance EBS bandwidth limit. Avoid RAID 5 or 6, which waste IOPS on parity."
    facts: [raid0]
  - id: ebs-141
    q: "A log archive is scanned in full once a month and needs 400 MiB/s from one HDD-based EBS volume. Can it be sc1?"
    a: "**No.** sc1 is capped at 250 MiB/s per volume.\nst1 reaches 500 MiB/s. sc1 fits when the lowest cost matters more than speed."
    facts: [sc1-throughput]
---
Amazon EBS design choices include matching HDD storage to access patterns, keeping transaction I/O queues short, and connecting container storage through the right EKS driver identity. RAID 0 can combine performance across volumes.

### How it works

1. For a small dataset accessed infrequently when performance is not the priority, previous-generation Magnetic volumes may fit. Cold HDD (sc1) is for large, infrequently accessed sequential data at lower cost than st1.
2. For transaction-intensive I/O, keep the queue length low and provide enough available IOPS to help maintain high IOPS with low latency.
3. The EBS CSI driver manages EBS volume lifecycles for Kubernetes storage and needs IAM permissions to call AWS APIs. Configure its permissions with EKS Pod Identity or IAM roles for service accounts, associating the role with the controller identity. EBS volumes cannot be mounted to EKS Fargate Pods.
4. RAID 0 spreads I/O across EBS volumes, adding their IOPS and throughput. AWS advises against RAID 5 or 6 because parity writes consume 20 to 30 percent of usable IOPS.

### Exam cues

- If the question says a small dataset is accessed infrequently and performance is not the priority, think previous-generation Magnetic volumes, because they suit that use.
- If the question says large sequential data is accessed infrequently, think Cold HDD (sc1), because it targets that workload at lower cost than st1.
- If the question says transaction-intensive EBS I/O needs low latency while maintaining high IOPS, think a low queue length and enough available IOPS, because both are needed.
- If the question says an EKS application cannot provision EBS storage with `UnauthorizedOperation`, think the CSI controller's IAM role and its EKS Pod Identity or IAM roles for service accounts association, because the driver calls AWS APIs.
- If the question says an EKS Fargate Pod needs an EBS volume, think that EBS volumes cannot be mounted to Fargate Pods.
- If the question says performance must be combined across EBS volumes, think RAID 0, because it spreads I/O and adds IOPS and throughput.

### Remember

- RAID 0 spreads I/O across volumes, adding their IOPS and throughput.
- Avoid RAID 5 or 6 for EBS because parity writes consume 20 to 30 percent of usable IOPS.
- Throughput cap per volume: 250 MiB/s for sc1, 500 MiB/s for st1.

> **Trap:** RAID 5 or 6 may look like an option for combining EBS volumes, but parity writes consume 20 to 30 percent of usable IOPS.
