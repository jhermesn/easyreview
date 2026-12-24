---
title: Cluster storage, node loss and disk encryption
level: associate
order: 25
facts:
  - id: hdfs-copies
    text: "EMR sets the default HDFS replication factor from the number of core nodes at launch: 1 copy with fewer than 4, 2 copies with fewer than 10 and 3 copies otherwise; blocks are 128 MB by default."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html
  - id: hdfs-loss
    text: "With a replication factor of 1 on fewer than four nodes, the loss of one node can lose HDFS data, so AWS recommends at least four core nodes for production clusters that use HDFS."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html
  - id: scale-floor
    text: "EMR does not let core nodes scale below the HDFS replication factor."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html
  - id: ebs-ephemeral
    text: "EBS volumes attached to EMR nodes are ephemeral: they are deleted when the instance or the cluster terminates."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-storage.html
  - id: node-replaced
    text: "EMR continues a job when a node goes down and provisions a new node when a core node fails, but it does not replace nodes when all nodes of the cluster are lost."
    source: https://aws.amazon.com/emr/faqs/
  - id: termination-protection
    text: "Termination protection must be removed before an EMR cluster can be terminated; it guards against accidents or errors but does not keep the data on instance storage if an instance is terminated."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/UsingEMR_TerminationProtection.html
  - id: luks-nvme
    text: "EMR local disk encryption uses LUKS on instance store volumes; NVMe instance store volumes use NVMe encryption whatever the EMR settings are."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: hdfs-tde
    text: "EMR local disk encryption also turns on encryption of HDFS block transfers and Hadoop RPC, but not HDFS transparent encryption, which you configure manually."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: no-sse-c
    text: "EMR supports SSE-S3, SSE-KMS and client-side encryption for data in S3, but not server-side encryption with customer-provided keys (SSE-C)."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
cards:
  - id: emr-082
    q: "An Amazon EMR cluster with two core nodes keeps the default HDFS settings. How many copies of each block exist, and what is the risk?"
    a: "One copy, because the cluster has fewer than four core nodes. Losing one node can lose data. Raise the replication factor or use at least four core nodes."
    facts: [hdfs-copies, hdfs-loss]
  - id: emr-083
    q: "Do EBS volumes on Amazon EMR nodes keep their data after the cluster is terminated?"
    a: "No. EMR deletes them with the instances. Write results that must last to Amazon S3."
    trap: true
    facts: [ebs-ephemeral]
  - id: emr-084
    q: "One core node of an Amazon EMR cluster fails during a job. Does the cluster have to be created again?"
    a: "No. The job continues and EMR provisions a new core node. EMR does not recover a cluster that lost all its nodes."
    facts: [node-replaced]
  - id: emr-085
    q: "A long-running Amazon EMR cluster must not be shut down by mistake. Which setting helps, and does it back up the data?"
    a: "Termination protection. It must be turned off before anyone can terminate the cluster. It does not back up data on the nodes."
    facts: [termination-protection]
  - id: emr-086
    q: "Amazon EMR local disk encryption is on. Is HDFS transparent encryption active too?"
    a: "No. Local disk encryption covers the disks and HDFS block transfers. HDFS transparent encryption is a Hadoop option that you configure yourself."
    trap: true
    facts: [hdfs-tde]
  - id: emr-087
    q: "Files in Amazon S3 are encrypted with SSE-C. Can an Amazon EMR cluster read them?"
    a: "No, EMR does not support SSE-C. Use SSE-S3, SSE-KMS or client-side encryption."
    trap: true
    facts: [no-sse-c]
  - id: emr-088
    q: "A security team wants instance store volumes on Amazon EMR nodes encrypted. What does local disk encryption use, and which volumes do not need it?"
    a: "LUKS. NVMe instance store volumes are always encrypted with NVMe encryption, whatever the EMR settings are."
    facts: [luks-nvme]
---
Storage on the nodes of an EMR cluster lives only as long as the nodes. HDFS, the Hadoop Distributed File System, protects against losing one node by keeping copies of each block on several core nodes. Data that must outlive the cluster belongs in Amazon S3.

### How it works

1. HDFS splits a file into blocks and stores them on the core nodes. The replication factor sets the number of copies.
2. EMR picks the default factor from the number of core nodes. You can change it with the `hdfs-site` classification.
3. When a core node fails, EMR provisions a new one and the job goes on. When every node is lost, the cluster cannot be repaired.
4. Termination protection blocks a shutdown by mistake. Turn it off first when you want to end the cluster.
5. Local disk encryption, set in a security configuration, protects data on the node disks.

| Core nodes at launch | Default copies of each block |
|---|---|
| Fewer than 4 | 1 |
| 4 to 9 | 2 |
| 10 or more | 3 |

| Storage | Survives the end of the cluster |
|---|---|
| Instance store and EBS volumes on nodes | No |
| HDFS | No, it uses those same disks |
| Amazon S3 | Yes |

### Exam cues

- If the question says a small cluster lost HDFS data after one node failed, think replication factor, because fewer than four core nodes keep one copy by default.
- If the question says keep results after the cluster ends, think S3, because the EBS volumes of EMR nodes are deleted with the instances.
- If the question says stop someone from ending a long-running cluster by mistake, think termination protection, because it must be removed before the cluster can be terminated.
- If the question says use your own keys that AWS does not store, think client-side encryption, because EMR does not support SSE-C.

### Remember

- Block size is 128 MB by default.
- AWS recommends at least four core nodes for production clusters that use HDFS.
- Core nodes cannot scale below the replication factor.

> **Trap:** Termination protection is not a backup. If an instance fails, data on its local disks is still lost.
