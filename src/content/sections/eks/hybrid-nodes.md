---
title: "EKS Hybrid Nodes"
level: professional
order: 150
facts:
  - id: hn-split
    text: "With EKS Hybrid Nodes, AWS runs the control plane in the Region and you manage your own physical or virtual machines on premises or at the edge."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-overview.html
  - id: hn-connected
    text: "Hybrid nodes need a reliable connection to AWS, for example a VPN or a Direct Connect link. They do not fit disconnected or intermittent environments."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-overview.html
  - id: hn-link
    text: "AWS gives 100 Mbps and at most 200 ms round trip as general guidance for the hybrid node connection, not as a strict requirement."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-networking.html
  - id: hn-cidr
    text: "The cluster declares RemoteNodeNetwork and RemotePodNetwork CIDRs, which must not overlap each other, the VPC CIDR or the service CIDR."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-networking.html
  - id: hn-routable
    text: "Without routable on-premises Pod CIDRs, the control plane cannot reach webhooks on hybrid nodes and ALBs cannot reach their Pods."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-networking.html
  - id: hn-webhook
    text: "With routable on-premises Pod CIDRs, for which AWS recommends BGP, webhooks can run on hybrid nodes; without them, AWS recommends running webhooks on cloud nodes of the same cluster."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-networking.html
  - id: hn-access
    text: "The hybrid nodes IAM role needs Kubernetes permission to join the cluster, given through an EKS access entry or the aws-auth ConfigMap."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-cluster-prep.html
  - id: hn-creds
    text: "Hybrid nodes use temporary credentials from SSM hybrid activations or IAM Roles Anywhere through nodeadm; AWS suggests activations when you have no existing PKI with a certificate authority."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-creds.html
  - id: hn-cni
    text: "Cilium is the AWS-supported CNI for hybrid nodes; the Amazon VPC CNI is not compatible with them, and nodes stay Not Ready until a CNI runs."
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-cni.html
  - id: hn-price
    text: "Hybrid Nodes are charged per vCPU-hour while attached to a cluster, with no upfront commitment, billing at most 32 vCPUs per node."
    source: https://aws.amazon.com/eks/pricing/
  - id: hn-disconnect
    text: "If all nodes lose the control plane, running Pods stay and are not rescheduled. In clusters of more than three nodes this generally also holds when 55% or more of a zone is unreachable, while a smaller outage can evict and replace Pods."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/hybrid-nodes-kubernetes-pod-failover.html
  - id: hn-anywhere
    text: "EKS Anywhere is customer-managed, runs its clusters on your infrastructure and can run air-gapped."
    source: https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html
  - id: hn-outposts
    text: "AWS Outposts is AWS-managed infrastructure in your facility, while hybrid nodes run on machines that you manage."
    source: https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html
  - id: hn-ecs
    text: "ECS Anywhere registers your own servers or VMs as external instances of an ECS cluster."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html
cards:
  - id: eks-113
    q: "A factory wants Kubernetes on its own servers with an EKS control plane it does not have to run, and it has a stable Direct Connect link. What fits?"
    a: "EKS Hybrid Nodes.\nThe control plane stays in the Region and the factory manages the machines."
    facts: [hn-split, hn-connected]
  - id: eks-114
    q: "A remote site is often without network for days and must keep managing its Kubernetes clusters locally. Is EKS Hybrid Nodes right?"
    a: "No. Use EKS Anywhere.\nHybrid nodes need a reliable link; EKS Anywhere can run air-gapped."
    trap: true
    facts: [hn-connected, hn-anywhere]
  - id: eks-115
    q: "Creating an EKS cluster for hybrid nodes fails a design review: the on-premises Pod range equals the VPC range. What rule is broken?"
    a: "Remote node and Pod CIDRs must not overlap the VPC CIDR, the service CIDR or each other."
    facts: [hn-cidr]
  - id: eks-116
    q: "An admission webhook runs on EKS hybrid nodes, but the on-premises network cannot route Pod addresses. Calls from the control plane fail. What are the options?"
    a: "Make the Pod CIDR routable, for example with BGP, or run the webhook on cloud nodes."
    facts: [hn-routable, hn-webhook]
  - id: eks-117
    q: "A company with no certificate authority of its own must give EKS hybrid nodes AWS credentials. Which option fits?"
    a: "SSM hybrid activations.\nIAM Roles Anywhere suits sites that already have PKI and certificates."
    facts: [hn-creds]
  - id: eks-118
    q: "An engineer plans to use the Amazon VPC CNI on EKS hybrid nodes. Will that work?"
    a: "No. Use Cilium.\nThe VPC CNI is not compatible with hybrid nodes."
    trap: true
    facts: [hn-cni]
  - id: eks-119
    q: "The WAN link of a whole EKS hybrid site drops. Does the control plane move its Pods somewhere else and stop the originals?"
    a: "No. When all nodes are unreachable, evictions are cancelled and the Pods keep running.\nNothing changes on them until the link returns."
    facts: [hn-disconnect]
  - id: eks-120
    q: "A team requires AWS to own and manage the on-premises hardware that runs EKS nodes. Hybrid Nodes or Outposts?"
    a: "AWS Outposts.\nHybrid nodes run on hardware that you manage."
    facts: [hn-outposts]
  - id: eks-121
    q: "On-premises servers must run containers managed from AWS, and the team wants no Kubernetes at all. What fits?"
    a: "Amazon ECS Anywhere.\nThe servers register as external instances in an ECS cluster."
    facts: [hn-ecs]
---
Some workloads must stay on your own hardware, for latency, data residency or reuse of existing servers. Hybrid Nodes attach those machines to an EKS cluster whose control plane stays in AWS.

A simple model: AWS is the brain in the Region, your servers are the hands on site, and the link between them matters.

### How it works

1. Connect the site to a VPC with Direct Connect or VPN.
2. Create or update the cluster with the remote node and Pod CIDRs.
3. Set up an IAM role with SSM hybrid activations or IAM Roles Anywhere.
4. Let that role join the cluster with an EKS access entry, then run `nodeadm` on each machine.
5. Install Cilium. Nodes stay Not Ready without a CNI.

| Option | Control plane | Hardware | Fits |
|---|---|---|---|
| Hybrid Nodes | AWS, in the Region | Yours | Reliable link, AWS-run control plane |
| EKS Anywhere | Yours, on site | Yours | Local or air-gapped operation |
| Outposts | AWS | AWS-managed, on site | AWS infrastructure on premises |
| ECS Anywhere | AWS | Yours | Containers without Kubernetes |

During an outage, Pod behavior depends on how much of the zone is unreachable.

### Exam cues

- If the question says own servers, managed control plane, think Hybrid Nodes, because AWS runs the control plane in the Region and you manage the machines.
- If the question says disconnected or air-gapped, think EKS Anywhere, because hybrid nodes need a reliable connection to AWS.
- If the question says AWS-owned rack on premises, think Outposts, because hybrid nodes run on hardware that you manage.
- If the question says no existing PKI, think SSM hybrid activations, because AWS suggests them when there is no certificate authority of your own.

### Remember

- Guidance: at least 100 Mbps and at most 200 ms round trip.
- Charged per vCPU-hour, up to 32 vCPUs per node.
- Remote CIDRs must not overlap the VPC or service CIDR.

> **Trap:** The VPC CNI does not run on hybrid nodes.
