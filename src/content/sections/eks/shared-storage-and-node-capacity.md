---
title: "Shared Pod storage and node capacity types"
level: associate
order: 65
facts:
  - id: efs-shared
    text: "An Amazon EFS file system can be mounted by many containers spread across nodes and Availability Zones, and it grows and shrinks with the files in it."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-storage.html
  - id: efs-driver
    text: "The Amazon EFS CSI driver lets an EKS cluster mount EFS file systems as persistent volumes. The driver needs IAM permissions, which the AmazonEFSCSIDriverPolicy managed policy provides."
    source: https://docs.aws.amazon.com/eks/latest/userguide/efs-csi.html
  - id: efs-dynamic
    text: "The EFS driver can create access points dynamically for new volumes, but the EFS file system must exist first and is passed as a parameter of the Kubernetes StorageClass."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-storage.html
  - id: efs-windows
    text: "The EFS CSI driver does not work with Windows container images."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-storage.html
  - id: efs-fargate
    text: "Pods on Fargate nodes can use statically provisioned EFS volumes, not dynamic provisioning, and need no manual driver installation."
    source: https://docs.aws.amazon.com/eks/latest/userguide/efs-csi.html
  - id: ebs-fit
    text: "Amazon EBS volumes give Pods block storage that suits databases with random reads and writes and applications with long, continuous reads and writes."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-storage.html
  - id: capacity-type
    text: "When you create a managed node group you choose On-Demand or Spot capacity, and its Auto Scaling group contains only that type. The default is On-Demand."
    source: https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types
  - id: capacity-label
    text: "EKS adds the label eks.amazonaws.com/capacityType to managed nodes, so stateful or fault-intolerant Pods can be scheduled on On-Demand nodes."
    source: https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types
  - id: spot-diversify
    text: "To widen the Spot capacity pools of a managed node group, configure it with several instance types."
    source: https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types
  - id: empty-dir
    text: "A Kubernetes emptyDir volume starts empty, is shared by the containers of one Pod and lasts as long as the Pod runs on its node; with the Memory medium it is a tmpfs in the RAM of the node and counts against the memory limit of the container."
    source: https://docs.aws.amazon.com/batch/latest/APIReference/API_EksEmptyDir.html
cards:
  - id: eks-131
    q: "Pods of one Amazon EKS job run on several nodes in different Availability Zones and must read and write the same files. Which storage fits?"
    a: "Amazon EFS through its CSI driver. Many Pods on many nodes can mount the same file system.\nAmazon EBS gives a Pod block storage, for example for a database."
    facts: [efs-shared, efs-driver, ebs-fit]
  - id: eks-132
    q: "An Amazon EKS StorageClass for the EFS CSI driver is ready, but the account has no EFS file system. Will dynamic provisioning create one?"
    a: "No. The driver creates access points inside a file system that already exists. Create the file system and name it in the StorageClass."
    trap: true
    facts: [efs-dynamic]
  - id: eks-133
    q: "Can one Amazon EKS managed node group mix On-Demand and Spot Instances?"
    a: "No. Each managed node group holds one capacity type, chosen at creation. Create one group for each type."
    trap: true
    facts: [capacity-type]
  - id: eks-134
    q: "An Amazon EKS cluster has an On-Demand and a Spot managed node group. How can a stateful Pod avoid the Spot nodes?"
    a: "Select nodes by the label `eks.amazonaws.com/capacityType: ON_DEMAND`, which EKS adds to the nodes."
    facts: [capacity-label]
  - id: eks-142
    q: "A container on Amazon EKS needs very fast scratch space that can be lost when its Pod ends. Which volume fits?"
    a: "An `emptyDir` volume with the **Memory** medium. It lives in the RAM of the node and disappears with the Pod.\nIts files count against the memory limit of the container."
    facts: [empty-dir]
---
Data jobs on Amazon EKS often raise two questions: where Pods keep files they share, and which nodes can be cheap and interruptible.

### How it works

1. For shared files, create an Amazon EFS file system and install its CSI driver with an IAM role.
2. Name the file system in a StorageClass. A Pod then asks for storage with a claim, and the driver creates an access point for it.
3. For compute, create one managed node group with On-Demand capacity and another with Spot capacity.
4. Use the capacity type label to keep stateful Pods on On-Demand nodes. Send jobs that can be retried to Spot.

| Need | Fits |
|---|---|
| Files shared by Pods on many nodes and zones | Amazon EFS |
| Block storage for a database Pod | Amazon EBS |
| Fast temporary files of one Pod | `emptyDir`, in memory if it must be fastest |
| Work that can be interrupted | Spot managed node group |
| Stateful or fault-intolerant work | On-Demand managed node group |

On Fargate, EFS works only with static provisioning.

### Exam cues

- If the question says Pods on different nodes share files, think Amazon EFS, because many containers can mount it across Availability Zones.
- If the question says save cost on EKS batch work, think a separate Spot managed node group, because a group holds one capacity type.
- If the question says Spot capacity is scarce, think several instance types, because that widens the Spot pools.

### Remember

- Dynamic provisioning creates access points, not the file system.
- Managed node group default capacity: On-Demand.
- The EFS CSI driver does not support Windows containers.

> **Trap:** A Spot node group is not a place for the only copy of state. Keep data on EFS or run the Pod on On-Demand nodes.
