---
title: Pod and node scaling
level: associate
order: 60
facts:
  - id: hpa
    text: The Horizontal Pod Autoscaler changes Pod replica counts to meet a configured metric target;
      it does not provision nodes.
    source: https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html
  - id: requests
    text: Resource requests are the CPU and memory reservations used when scheduling Pods; node groups
      must have capacity and scheduling properties that fit unscheduled Pods.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cas.html
  - id: ca
    text: Cluster Autoscaler watches unschedulable Pods and underused nodes, simulates placement
      changes, and changes EC2 Auto Scaling group desired capacity.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cas.html#_overview
  - id: node-shape
    text: Cluster Autoscaler expects nodes within a node group to have identical scheduling properties,
      including labels, taints, and resources.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cas.html
  - id: karpenter
    text: Karpenter provisions compute according to workload compute, storage, acceleration, and
      scheduling requirements.
    source: https://docs.aws.amazon.com/eks/latest/userguide/autoscaling.html
  - id: auto-mode
    text: Auto Mode builds on Karpenter, creates nodes when Pods do not fit existing nodes, and
      consolidates workloads and removes nodes.
    source: https://docs.aws.amazon.com/eks/latest/userguide/autoscaling.html#_eks_auto_mode
  - id: hpa-downscale
    text: The EKS HPA walkthrough documents a default five-minute scale-down timeframe that can be
      changed.
    source: https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html#hpa-sample-app
  - id: hpa-metrics
    text: "The EKS HPA needs a metrics source such as Metrics Server to obtain CPU and memory resource metrics."
    source: https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html
  - id: vpa-requests
    text: "The Kubernetes Vertical Pod Autoscaler adjusts CPU and memory reservations for Pods."
    source: https://docs.aws.amazon.com/eks/latest/userguide/vertical-pod-autoscaler.html
  - id: hpa-built-in
    text: "Horizontal Pod Autoscaler is a standard Kubernetes API resource and does not require separate installation on Amazon EKS."
    source: https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html
  - id: hpa-kubectl
    text: "The Amazon EKS Horizontal Pod Autoscaler walkthrough requires a kubectl client configured to communicate with the cluster."
    source: https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html#hpa-sample-app
  - id: keda-events
    text: "KEDA is an event-driven autoscaler for Kubernetes that scales containers by the number of events to process and works with the Horizontal Pod Autoscaler."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/event-driven-auto-scaling-with-eks-pod-identity-and-keda.html
  - id: cni-custom
    text: "With custom networking, the VPC CNI gives Pods addresses from other subnets than the one of the node. This helps when the node subnet runs out of IPv4 addresses."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-custom-network.html
  - id: cni-second-cidr
    text: "The subnets for custom networking can come from an additional CIDR block that you associate with the VPC."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-custom-network-tutorial.html#custom-networking-configure-vpc
  - id: ip-family-fixed
    text: "You choose IPv4 or IPv6 when you create an EKS cluster and cannot change it later."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html
  - id: low-requests-sprawl
    text: "If CPU requests are set too low, an application runs many more Pods than it needs, and an HPA target such as 50 percent CPU multiplies the effect."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/node_and_workload_efficiency.html#_pod_sprawl
  - id: vpa-audit
    text: "AWS advises running the Vertical Pod Autoscaler in auditing mode, where it suggests requests and limits from observed metrics and does not change or restart Pods."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-compute.html#_right_size_your_workloads
diagrams:
  - id: eks-scaling-layers
    title: Replica demand and node capacity are separate
    width: 1000
    height: 170
    nodes:
      - id: hpa
        label: HPA
        x: 25
        y: 50
        w: 180
        h: 72
        tone: neutral
      - id: pods
        label: Pending replicas
        x: 280
        y: 50
        w: 180
        h: 72
        tone: compute
        icon: elastic-kubernetes-service
      - id: scaler
        label: Node autoscaler
        x: 535
        y: 50
        w: 180
        h: 72
        tone: neutral
      - id: nodes
        label: Node capacity
        x: 790
        y: 50
        w: 180
        h: 72
        tone: compute
        icon: res-ec2-instance
    edges:
      - from: hpa
        to: pods
        step: 1
      - from: pods
        to: scaler
        step: 2
      - from: scaler
        to: nodes
        step: 3
    steps:
      - HPA requests more replicas from its metric target.
      - Unschedulable replicas expose the need for additional compute.
      - The node autoscaler supplies compatible node capacity.
cards:
  - id: eks-002
    q: Which autoscaling components change EKS Pod counts and node capacity?
    a: HPA changes Pod replicas. Cluster Autoscaler changes Auto Scaling group desired capacity.
      Karpenter provisions compute for workload requirements. Auto Mode builds on Karpenter and
      manages node scaling and consolidation.
    facts:
      - hpa
      - ca
      - karpenter
      - auto-mode
  - id: eks-003
    q: An EKS HPA adds replicas but the Pods remain unschedulable. What should the team check?
    a: Check resource requests and node scheduling requirements against available node-group capacity.
      HPA does not add nodes; a node autoscaler must be able to create capacity that fits those
      Pods.
    facts:
      - hpa
      - requests
      - ca
      - node-shape
    trap: true
  - id: eks-025
    q: Does an EKS cluster need a separately managed Karpenter installation to get Auto Mode compute
      scaling?
    a: Auto Mode provides managed compute scaling built on Karpenter, including provisioning nodes for
      Pods that do not fit and consolidation.
    facts:
      - auto-mode
  - id: eks-064
    q: "An Amazon EKS HPA cannot obtain CPU utilization. What component should the team check?"
    a: "A resource metrics source such as Metrics Server."
    facts: [hpa-metrics]
  - id: eks-065
    q: "Which Amazon EKS autoscaler adjusts Pod CPU and memory reservations rather than the replica count?"
    a: "Vertical Pod Autoscaler. HPA adjusts the replica count."
    facts: [vpa-requests ,hpa]
  - id: eks-067
    q: "Does an Amazon EKS cluster need a separate Horizontal Pod Autoscaler installation to scale Pods?"
    a: "No. HPA is a Kubernetes API resource. It still needs a metrics source."
    facts: [hpa-built-in, hpa-metrics]
  - id: eks-143
    q: "An EKS cluster cannot start new Pods because the node subnet has no free IPv4 addresses. How can Pods get addresses without a new cluster?"
    a: "Use VPC CNI custom networking with subnets from an additional VPC CIDR block.\nChanging the cluster to IPv6 is not possible after creation."
    trap: true
    facts: [cni-custom, cni-second-cidr, ip-family-fixed]
  - id: eks-144
    q: "An EKS service has steady traffic, but the Horizontal Pod Autoscaler keeps running far more Pods than expected with a CPU target of 50 percent. What do you check first?"
    a: "The CPU request of the Pods.\nA request far below the real use leads to many more Pods than needed. Correct the request, then look at the target."
    facts: [low-requests-sprawl]
  - id: eks-145
    q: "A team needs better CPU and memory requests for Pods in Amazon EKS but accepts no automatic restarts. What fits?"
    a: "The Vertical Pod Autoscaler in auditing mode, which only gives recommendations.\nReview them and test them outside production first."
    facts: [vpa-audit]
---
EKS scaling has separate workload and compute decisions. The Horizontal Pod Autoscaler (HPA) changes the number of Pod replicas. A node autoscaler supplies machines where those Pods can run. More requested replicas need somewhere to fit.

### How it works

1. Give Pods resource requests, the CPU and memory reservations used for placement. Configure HPA with a metric target.
2. HPA adjusts the replica count to meet its metric target.
3. When load is a backlog of events, use KEDA to drive the replica count. When replicas cannot be scheduled, use a compute scaling mechanism.

| Mechanism | Scaling action | Scope |
|---|---|---|
| KEDA | Changes Pod replicas by events waiting, such as messages in a queue | Pods only; pair it with a node scaler |
| Cluster Autoscaler | Simulates placement and adjusts desired capacity | Existing EC2 Auto Scaling groups |
| Karpenter | Provisions compute for workload requirements | Instance selection from workload constraints |
| EKS Auto Mode | Provisions, consolidates, and removes nodes | Managed compute scaling built on Karpenter |

4. Check that resource requests fit the possible nodes. A node group must have compatible labels, key-value attributes, and taints, restrictions on which Pods it accepts. More nodes with incompatible scheduling properties will not solve placement.

### Exam cues

- If the question says install HPA on EKS, think the built-in Kubernetes API resource, because HPA needs a metrics source but no separate HPA installation. Configure kubectl to reach the cluster for the AWS walkthrough.
- If the question says adjust Pod CPU and memory reservations, think Vertical Pod Autoscaler, because HPA changes replica counts.
- If the question says HPA increased replicas but they cannot be scheduled, think node capacity and placement constraints, because HPA changes replicas without provisioning nodes.

- If the question says scale Pods on queue depth or stream backlog, think KEDA, because CPU and memory do not show the waiting events.

### Remember

- The HPA walkthrough documents a five-minute default scale-down timeframe; it is configurable.
- The IP family of an EKS cluster is fixed at creation.
- Correct CPU requests come before HPA targets.

> **Trap:** HPA changes Pod replicas, but it does not add nodes. Unschedulable Pods need compatible node capacity.
