---
title: "PLACEHOLDER ebs/design-details-2"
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
