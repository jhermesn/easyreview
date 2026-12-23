---
title: "Zone-resilient settings for EKS workloads"
level: professional
order: 130
facts:
  - id: spread
    text: "Pod topology spread constraints spread replicas across zones or hosts, with maxSkew setting how uneven the spread may be."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/application.html#_using_pod_topology_spread_constraints
  - id: spread-mode
    text: "With whenUnsatisfiable DoNotSchedule a Pod that cannot meet the spread stays Pending; with ScheduleAnyway the spread is only a scoring preference."
    source: https://aws.amazon.com/blogs/containers/fix-pod-distribution-drift-in-amazon-eks-with-the-kubernetes-descheduler/
  - id: pdb-voluntary
    text: "A Pod disruption budget limits how many replicas voluntary disruptions such as node drains take down at once; it does not protect against node or network failure."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/load-balancing.html#_use_pod_disruption_budget
  - id: pdb-block
    text: "A budget with maxUnavailable 0 prevents eviction and delays Auto Mode node replacement up to the termination grace period."
    source: https://docs.aws.amazon.com/eks/latest/userguide/rollback-automode.html
  - id: priority
    text: "With Pod priority, the scheduler can evict lower-priority Pods to fit higher-priority ones when capacity is short, and disruption budgets are not guaranteed then."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/tenant-isolation.html#_pod_priority_and_preemption
  - id: zs-effect
    text: "An EKS zonal shift cordons the zone's nodes and drops its Pod endpoints without terminating or evicting, so the other zones need enough nodes and replicas beforehand."
    source: https://docs.aws.amazon.com/eks/latest/userguide/zone-shift.html
  - id: ebs-zone
    text: "EBS has replicated volume data within a single Availability Zone; since November 2026, multi-AZ volumes also replicate synchronously to a chosen standby zone, with failover on request."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes/
  - id: efs-regional
    text: "A Regional EFS file system stores data across multiple Availability Zones; a One Zone file system does not."
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
  - id: dns-scale
    text: "For CoreDNS scale, NodeLocal DNS runs a cache on every node, using more compute to avoid failed lookups, and the CoreDNS add-on can autoscale replicas."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/scale-cluster-services.html
cards:
  - id: eks-095
    q: "All replicas of an EKS Deployment were scheduled into one Availability Zone. What setting spreads future Pods across zones?"
    a: "A topology spread constraint on the zone key with a `maxSkew`.\nUse `DoNotSchedule` if a Pod should wait rather than break the spread."
    facts: [spread, spread-mode]
  - id: eks-096
    q: "An EKS application has a Pod disruption budget. A node's operating system crashes. Does the budget keep enough replicas running?"
    a: "No. Budgets cover voluntary disruptions such as drains.\nSurvive failures with replicas spread across nodes and zones."
    trap: true
    facts: [pdb-voluntary, spread]
  - id: eks-097
    q: "A critical EKS workload must be placed even when the cluster is full, at the cost of batch Pods. What do you configure?"
    a: "A higher Pod priority for the critical workload.\nThe scheduler can evict lower-priority Pods to make room."
    facts: [priority]
  - id: eks-098
    q: "One Availability Zone is degraded and an EKS cluster has zonal shift enabled. After a shift, are the nodes there terminated?"
    a: "No. They are cordoned and their Pod endpoints stop receiving traffic.\nThe zone can take traffic again when the shift ends."
    trap: true
    facts: [zs-effect]
  - id: eks-099
    q: "An EKS team wants to use zonal autoshift but runs exactly the capacity it needs across three zones. What must change first?"
    a: "Pre-scale nodes and Pods, including CoreDNS, so two zones can carry the load.\nA shift takes one zone's capacity out of service."
    facts: [zs-effect]
  - id: eks-100
    q: "An EKS StatefulSet pod with an EBS volume cannot start after its zone fails, although other zones have nodes. Why, and what avoids it?"
    a: "An EBS volume that is not multi-AZ keeps its data in one zone.\nUse a Regional EFS file system or replicate the data in the application."
    facts: [ebs-zone, efs-regional]
  - id: eks-101
    q: "EKS Pods see intermittent DNS failures and slow lookups under heavy query load. Besides more CoreDNS replicas, what helps?"
    a: "NodeLocal DNS, a cache on every node.\nIt costs extra node resources."
    facts: [dns-scale]
---
Running in several zones is not enough. Replicas, storage, DNS and spare capacity must all survive the loss of one zone.

### How it works

1. Spread replicas with topology spread constraints on zone and hostname. `DoNotSchedule` leaves a Pod Pending when the rule cannot be met; `ScheduleAnyway` treats it as a preference.
2. Protect against planned disruption with disruption budgets, and set priorities for what must run first.
3. Keep spare capacity so the remaining zones absorb a lost one.
4. On a zonal event, start a zonal shift or let autoshift do it.

| Failure or event | What helps |
|---|---|
| Node upgrade or consolidation | Disruption budget, replicas |
| Node crash | Spread replicas, probes |
| Zone impairment | Zonal shift plus prescaled zones |
| Zonal volume | Regional EFS or replicated data |
| DNS overload | CoreDNS autoscaling, NodeLocal DNS |

EKS runs its control plane across zones for you. A zonal shift acts on the data plane.

For probes, see the section on deployments and readiness.

### Exam cues

- If the question says survive a zone loss without waiting for scaling, think prescaled spare capacity, because a shift does not create it.
- If the question says stateful Pods must move between zones, think EFS or replication, because an EBS volume stays in one zone unless it is multi-AZ.
- If the question says limit evictions during upgrades, think a disruption budget, because it caps how many replicas a voluntary disruption takes down.

### Remember

- Budgets cover voluntary disruption only.
- EBS replicates within one AZ; multi-AZ volumes exist since November 2026.

> **Trap:** A budget with `maxUnavailable: 0` looks safe but stalls node drains and replacement.
