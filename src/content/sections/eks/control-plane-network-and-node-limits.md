---
title: Control plane network, node type and storage limits
level: professional
order: 155
facts:
  - id: cp-zones
    text: "EKS runs at least two API server instances and three etcd instances across three Availability Zones of a Region, and replaces a failed instance."
    source: https://docs.aws.amazon.com/eks/latest/userguide/eks-architecture.html#control-plane
  - id: x-eni
    text: "EKS places two to four cross-account network interfaces in the cluster subnets that you name, and the API server uses them to reach the nodes."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html#_vpc_configurations
  - id: cluster-subnets
    text: "Each cluster subnet needs at least six free IP addresses for EKS, and AWS recommends at least 16; the subnets must be in at least two Availability Zones."
    source: https://docs.aws.amazon.com/eks/latest/userguide/network-reqs.html#cluster-subnets
  - id: dedicated-subnets
    text: "EKS adds network interfaces in the cluster subnets during a version upgrade, so AWS suggests small dedicated cluster subnets, such as a /28, apart from the node subnets."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html#_vpc_configurations
  - id: public-only
    text: "With only the public endpoint, node traffic to the API server leaves the VPC, so nodes need a public IP address with an internet gateway route, or a NAT gateway."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html#_public_endpoint
  - id: private-path
    text: "With the private endpoint enabled, nodes reach the API server through the cross-account network interfaces inside the VPC."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html#_public_and_private_endpoint
  - id: windows
    text: "Windows containers need EC2 nodes; EKS Fargate, Auto Mode and Hybrid Nodes do not run them. The cluster also needs a Linux node or Fargate for system Pods such as CoreDNS."
    source: https://docs.aws.amazon.com/eks/latest/userguide/windows-support.html#_considerations
  - id: outposts
    text: "Managed node groups cannot be deployed on AWS Outposts or in AWS Wavelength, but they can run in Local Zones."
    source: https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-concepts
  - id: fsx-drivers
    text: "CSI drivers connect EKS to FSx for Lustre, FSx for NetApp ONTAP and FSx for OpenZFS as well as EBS, EFS and S3."
    source: https://docs.aws.amazon.com/eks/latest/userguide/storage.html
  - id: fsx-ontap
    text: "FSx for NetApp ONTAP lets NFS and SMB clients use the same volume at the same time."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html
  - id: trident
    text: "The NetApp Trident CSI driver lets EKS clusters manage persistent volumes on FSx for NetApp ONTAP; it does not work with Hybrid Nodes."
    source: https://docs.aws.amazon.com/eks/latest/userguide/fsx-ontap.html
  - id: s3-driver
    text: "The Mountpoint for Amazon S3 CSI driver works only with existing buckets and does not support Fargate or Windows containers."
    source: https://docs.aws.amazon.com/eks/latest/userguide/s3-csi.html#s3-csi-considerations
cards:
  - id: eks-122
    q: "An Amazon EKS version upgrade fails because the subnets have run out of IP addresses. Nodes and Pods share those subnets with the cluster. What design avoids it?"
    a: "**Dedicated cluster subnets, separate from the node subnets.**\nEKS adds network interfaces there during an upgrade, and each subnet needs at least six free addresses."
    facts: [dedicated-subnets, cluster-subnets, x-eni]
  - id: eks-123
    q: "Nodes in private subnets with no NAT gateway cannot join an Amazon EKS cluster that has only the public endpoint. What is the fix that keeps traffic in the VPC?"
    a: "**Turn on the private endpoint.**\nNodes then reach the API server through the network interfaces that EKS keeps in the VPC.\nA NAT gateway also works, but the traffic leaves the VPC."
    facts: [public-only, private-path]
  - id: eks-124
    q: "A company runs Windows containers and wants Amazon EKS with no servers to manage. Is EKS Fargate or Auto Mode possible?"
    a: "**No.** Windows containers need EC2 nodes, in managed or self-managed node groups.\nKeep a Linux node or Fargate in the cluster for system Pods."
    trap: true
    facts: [windows]
  - id: eks-125
    q: "A team wants EKS managed node groups on its AWS Outposts rack. What must it use?"
    a: "**Self-managed nodes.** Managed node groups are not available on Outposts.\nThey do run in Local Zones."
    trap: true
    facts: [outposts]
  - id: eks-126
    q: "An Amazon EKS training job needs a high-performance parallel file system shared by many Pods. Which persistent storage fits?"
    a: "**FSx for Lustre through its CSI driver.**\nEBS volumes are block storage for a node, and EFS is general shared file storage."
    facts: [fsx-drivers]
  - id: eks-127
    q: "Pods on Amazon EKS and Windows servers must share the same files over NFS and SMB. Which storage fits?"
    a: "**FSx for NetApp ONTAP**, with the NetApp Trident driver in the cluster.\nIt serves both protocols from one file system."
    facts: [fsx-ontap, trident]
  - id: eks-128
    q: "Does a customer have to spread the Amazon EKS control plane and etcd across Availability Zones?"
    a: "**No.** EKS already runs them across three zones and replaces failed instances.\nNodes, Pods and storage are still yours to spread."
    facts: [cp-zones]
  - id: eks-129
    q: "Amazon EKS Pods on Fargate must read an S3 bucket as a file system. Does the Mountpoint for Amazon S3 CSI driver work?"
    a: "**No.** That driver does not support Fargate.\nUse EC2 nodes, or read the objects through the S3 API."
    trap: true
    facts: [s3-driver]
---
The EKS control plane runs in a VPC that AWS manages, and it meets your nodes through network interfaces in your subnets. The type of node and the type of storage then limit what your Pods can do, so check these limits before you choose.

### How it works

1. You name at least two subnets in different Availability Zones. These are the cluster subnets.
2. EKS creates its cross-account network interfaces there.
3. The API server uses them to reach nodes. Nodes reach the API server through them when the private endpoint is on, or through the public endpoint when it is not.
4. Nodes can run in other subnets of the VPC.

| Node type | Windows containers | On Outposts |
|---|---|---|
| Managed node group | Yes | No |
| Self-managed nodes | Yes | Yes |
| Auto Mode | No | No |
| Fargate | No | No |
| Hybrid Nodes | No | No |

| Storage need | Choice |
|---|---|
| Block volume for one Pod | EBS |
| Shared files, also for Fargate | EFS |
| High-performance parallel file system | FSx for Lustre |
| The same data over NFS and SMB | FSx for NetApp ONTAP |
| Move from Linux or ZFS file servers | FSx for OpenZFS |
| Read objects in an existing bucket as files | Mountpoint for Amazon S3 |

### Exam cues

- If the question says cluster upgrades fail for lack of IP addresses, think dedicated cluster subnets, because EKS adds network interfaces during the upgrade.
- If the question says private nodes cannot reach the API server, think private endpoint, because the public endpoint needs a path to the internet.
- If the question says Windows containers, remove Fargate, Auto Mode and Hybrid Nodes, because only EC2 nodes run them.
- If the question says EKS nodes on Outposts, think self-managed nodes, because managed node groups are not available there.

### Remember

- Control plane: at least two API servers and three etcd instances, in three zones.
- Cluster subnets: at least six free addresses each, 16 recommended.

> **Trap:** The public endpoint is the default. Nodes in private subnets then need a NAT gateway unless you turn on the private endpoint.
