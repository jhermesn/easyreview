---
title: "Karpenter, Auto Mode node pools and KEDA"
level: professional
order: 110
facts:
  - id: kp-nodepool
    text: "A Karpenter NodePool constrains the nodes it provisions with requirements such as instance types and zones, plus taints and limits; limits are per NodePool, and overlapping pools should be weighted or mutually exclusive."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html
  - id: kp-spot
    text: "Karpenter uses the price-capacity-optimized strategy for Spot, and allowing more instance types gives EC2 more pools to choose from."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html#_avoid_overly_constraining_the_instance_types_that_karpenter_can_provision_especially_when_utilizing_spot
  - id: kp-interrupt
    text: "With an SQS interruption queue configured, Karpenter taints, drains and terminates nodes ahead of events such as Spot interruptions."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html#_enable_interruption_handling_when_using_spot
  - id: kp-requests
    text: "Karpenter picks instances from Pod resource requests, not limits, so inaccurate requests lead to badly sized nodes and poor consolidation."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html#_apply_accurate_resource_requests_to_all_workloads
  - id: am-nodeclass
    text: "An EKS Auto Mode NodeClass sets AWS settings for nodes, such as the subnets and security groups to use."
    source: https://docs.aws.amazon.com/eks/latest/userguide/create-node-class.html
  - id: am-disrupt
    text: "An EKS Auto Mode NodePool controls node replacement with a consolidation policy, expiry and disruption budgets that rate limit terminations."
    source: https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html#_disruption
  - id: am-builtin
    text: "In EKS Auto Mode you cannot modify the built-in system and general-purpose NodePools, only enable or disable them, and you can add custom ones."
    source: https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html
  - id: am-access
    text: "EKS Auto Mode nodes do not allow SSH or SSM access and are replaced after a maximum lifetime of 21 days."
    source: https://docs.aws.amazon.com/eks/latest/userguide/automode.html
  - id: am-static
    text: "An EKS Auto Mode static capacity NodePool sets replicas to keep a fixed number of nodes regardless of Pod demand, and its nodes are not consolidated."
    source: https://docs.aws.amazon.com/eks/latest/userguide/auto-static-capacity.html
  - id: overprovision
    text: "Overprovisioning runs placeholder Pods with negative priority that real Pods preempt, trading cost for lower scheduling latency."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cas.html#_overprovisioning
  - id: keda-zero
    text: "KEDA scales a Kubernetes workload from event sources such as SQS queue depth, using the Horizontal Pod Autoscaler, and can scale it to zero."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/event-driven-auto-scaling-with-eks-pod-identity-and-keda.html
  - id: keda-cloudwatch
    text: "A KEDA ScaledObject can use a CloudWatch metric as its trigger, with minimum and maximum replica counts for the target Deployment."
    source: https://aws.amazon.com/blogs/mt/proactive-autoscaling-of-kubernetes-workloads-with-keda-using-metrics-ingested-into-amazon-cloudwatch/
  - id: fargate-scale
    text: "With EKS Fargate there are no node groups to scale or servers to choose; the Horizontal Pod Autoscaler changes the number of Pods and the Vertical Pod Autoscaler can set their size."
    source: https://docs.aws.amazon.com/eks/latest/userguide/fargate.html
cards:
  - id: eks-078
    q: "An EKS team runs self-managed Karpenter and worries that a runaway deployment will keep adding nodes. Where do they cap the capacity?"
    a: "With `limits` on each NodePool.\nKarpenter has no cluster-wide limit, so every NodePool needs its own."
    facts: [kp-nodepool]
  - id: eks-079
    q: "An EKS workload on Karpenter Spot nodes often stays Pending because the NodePool allows a single instance type. What should change?"
    a: "Allow many instance types, and several Availability Zones.\nMore Spot pools give the price-capacity-optimized strategy more to choose from."
    facts: [kp-spot]
  - id: eks-080
    q: "Self-managed Karpenter on EKS should move Pods off a Spot node before it is reclaimed. What must be configured?"
    a: "An SQS interruption queue passed to Karpenter.\nIt then taints and drains the node when the notice arrives."
    facts: [kp-interrupt]
  - id: eks-081
    q: "EKS Pods set high CPU limits but no CPU requests, and Karpenter nodes end up overloaded. Is raising the limits the fix?"
    a: "No. Set accurate resource requests.\nKarpenter sizes and packs nodes from requests and does not count limits."
    trap: true
    facts: [kp-requests]
  - id: eks-082
    q: "Consolidation in an EKS Auto Mode NodePool replaces too many nodes at the same time. What do you set without turning consolidation off?"
    a: "A disruption budget on the NodePool.\nIt limits how many nodes are terminated at once."
    facts: [am-disrupt]
  - id: eks-083
    q: "An EKS Auto Mode team needs GPU Spot capacity and tries to edit the general-purpose NodePool. What should it do?"
    a: "Create a custom NodePool.\nBuilt-in NodePools cannot be modified, only enabled or disabled."
    trap: true
    facts: [am-builtin]
  - id: eks-084
    q: "A compliance tool needs an SSH session on each EKS worker node. Does EKS Auto Mode fit?"
    a: "No. Use managed or self-managed node groups.\nAuto Mode nodes allow neither SSH nor SSM access."
    facts: [am-access]
  - id: eks-085
    q: "New replicas of an EKS service wait minutes for new nodes during sudden spikes, and some idle cost is acceptable. What shortens the wait?"
    a: "Overprovisioning with low-priority placeholder Pods.\nReal Pods preempt them and start on warm nodes while replacements are provisioned."
    facts: [overprovision]
  - id: eks-086
    q: "An EKS consumer must run no Pods when its SQS queue is empty and add Pods as messages build up. CPU-based HPA or KEDA?"
    a: "KEDA with an SQS trigger.\nIt scales on queue depth and can go to zero. Node scaling stays a separate layer."
    facts: [keda-zero]
  - id: eks-130
    q: "All Pods of an Amazon EKS cluster run on Fargate and the load varies. Do you need Karpenter or Cluster Autoscaler next to the Horizontal Pod Autoscaler?"
    a: "**No.** Fargate supplies the capacity for each new Pod, so there are no nodes to scale.\nKarpenter and Cluster Autoscaler add EC2 nodes."
    trap: true
    facts: [fargate-scale]
---
EKS scales in two layers. Something decides how many Pods run, and something else finds nodes for the Pods that do not fit. Karpenter is a node layer that launches instances from what pending Pods ask for. KEDA is a Pod layer driven by events.

A simple model: KEDA creates the demand for Pods, Karpenter answers it with machines.

### How it works

1. A trigger such as queue depth makes KEDA scale a Deployment, from zero if allowed, through a Horizontal Pod Autoscaler.
2. Pods that do not fit stay Pending.
3. Karpenter reads their requests and scheduling rules and launches matching instances. It does not need an Auto Scaling group per instance shape.
4. A NodePool sets what may be launched. A NodeClass sets AWS settings such as subnets and security groups.
5. Later, consolidation removes or replaces underused nodes, within disruption budgets.

| Option | Who runs the node scaler | Fits when |
|---|---|---|
| Cluster Autoscaler | You | Fixed node groups with steady shapes |
| Karpenter | You, outside the nodes it manages | Spiky or varied compute needs, full control |
| EKS Auto Mode | AWS | Same NodePool model with less to operate, no node access |

To cut the wait for new nodes, keep placeholder Pods that real Pods can preempt, or keep a static capacity NodePool.

### Exam cues

- If the question says choose instances from pending Pods without many node groups, think Karpenter, because one NodePool can allow many instance types.
- If the question says scale to zero on queue depth, think KEDA, because the node scaler does not decide replica counts.
- If the question says managed node scaling with custom NodePools, think EKS Auto Mode, because AWS runs the nodes and you can still add your own pools.
- If the question says Spot keeps running out, think more instance types and zones, because EC2 then has more Spot pools to choose from.
- If the question says reduce scale-out delay, think overprovisioning or static capacity, because capacity is already running when Pods arrive.
- If the question says scale Pods on Fargate, think Horizontal Pod Autoscaler alone, because there are no nodes to add.

### Remember

- Karpenter limits are per NodePool.
- Auto Mode node lifetime: 21 days at most.
- Built-in Auto Mode NodePools: enable or disable only.
- Requests, not limits, drive node selection.
- Fargate needs Pod scaling only.

> **Trap:** A node autoscaler does not add replicas, and KEDA does not add nodes. Event-driven scaling on EC2 capacity usually needs both.
