---
title: Instance choice, scaling and cost
level: associate
order: 20
facts:
  - id: lifecycle
    text: "A transient EMR cluster ends after its steps and a long-running one stays available; keeping data in S3 separates storage lifetime and capacity from cluster compute."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-overview-benefits.html
  - id: uniform-group
    text: "An EMR instance group contains instances of one type; another task group can use a different type."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: fleet-targets
    text: "A core or task fleet combines instance types to meet separate Spot and On-Demand targets: up to five types in the console, or up to 30 with the CLI or API and an allocation strategy."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html
  - id: spot-strategy
    text: "EMR price-capacity-optimized Spot allocation considers both capacity and price; lowest-price allocation can have more interruptions."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html
  - id: subnet-selection
    text: "Multiple fleet subnets give EMR a choice of Availability Zone at launch, but the cluster's instances run in one Zone and do not automatically relocate after a Zone outage."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html
  - id: launch-timeout
    text: "A fleet's Spot provisioning timeout can end cluster launch or fall back to On-Demand; a resize timeout cancels unfilled Spot requests without that fallback."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html
  - id: scaling-engines
    text: "Managed scaling works with groups and fleets for YARN applications such as Spark and Hive, not Presto or HBase, within minimum and maximum core-plus-task units that can also cap On-Demand and core capacity; it never resizes the primary node."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-managed-scaling.html
  - id: metric-rules
    text: "Custom automatic scaling adds and removes core and task nodes by rules on a CloudWatch metric; it is available only with instance groups, not instance fleets."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-automatic-scaling.html
  - id: sizing
    text: "EMR jobs can use general-purpose instances for balanced resources, CPU-focused instances for computation and memory-focused instances for database or caching workloads."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: core-nodes
    text: "Core nodes store HDFS data, so terminating them, including Spot core nodes, risks data loss; task nodes run tasks without storing HDFS data."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html
  - id: graviton
    text: "AWS states that EMR on Graviton2 instances gives up to 30% lower cost and up to 15% better performance for Spark workloads."
    source: https://aws.amazon.com/emr/features/
  - id: auto-terminate
    text: "An auto-termination policy shuts down an EMR cluster after a chosen idle time."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-auto-termination-policy.html
  - id: all-spot
    text: When cost matters more than completion time and losing partial work is acceptable, a transient EMR cluster can run its primary, core and task nodes all on Spot Instances.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: steady-on-demand
    text: For long-running EMR clusters with predictable variation, AWS suggests On-Demand primary and core nodes for the normal load and Spot task nodes for peaks.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: data-critical
    text: When cost matters more than completion time but losing partial work is not acceptable, AWS suggests On-Demand primary and core nodes supplemented with Spot task nodes.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: primary-spot
    text: If the primary node of an EMR cluster is on Spot and is reclaimed, the whole cluster ends.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html
  - id: billing
    text: "EMR on EC2 adds a per-second charge, with a one-minute minimum, to the EC2 and EBS price of the nodes."
    source: https://aws.amazon.com/emr/pricing/
  - id: commitment
    text: "The EC2 part of an EMR cluster can use On-Demand, Reserved Instances, Savings Plans or Spot prices."
    source: https://aws.amazon.com/emr/pricing/
  - id: spot-progress
    text: "AWS recommends using the rebalance recommendation and the two-minute Spot interruption notice to trigger a checkpoint of a workload's progress."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html
  - id: scaling-order
    text: "With a maximum for core capacity, EMR managed scaling adds core nodes up to that limit and then task nodes; without node labels it removes task nodes first and core nodes after them."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/managed-scaling-allocation-strategy.html
cards:
  - id: emr-020
    q: "An Amazon EMR task tier must use several instance types within one capacity target. Should it use one instance group or a fleet?"
    a: "A fleet. One instance group uses one type, while a fleet can combine types to meet its targets."
    facts: [uniform-group, fleet-targets]
  - id: emr-021
    q: "An Amazon EMR fleet needs 12 candidate instance types. How must the fleet be created?"
    a: "With the CLI or API and an allocation strategy, which allow up to 30 types per fleet. The console allows five."
    facts: [fleet-targets]
  - id: emr-022
    q: "An Amazon EMR Spot workload wants to consider interruption risk as well as price. Which allocation strategy fits?"
    a: "Price-capacity-optimized. It considers available capacity and price; lowest-price allocation can have more interruptions."
    facts: [spot-strategy]
  - id: emr-023
    q: "An Amazon EMR fleet specifies subnets in several Availability Zones. Does the running cluster span those Zones?"
    a: "No. EMR selects one Zone at launch. The subnet choices do not provide automatic relocation after a Zone outage."
    trap: true
    facts: [subnet-selection]
  - id: emr-024
    q: "An Amazon EMR fleet's Spot request times out during resizing. Will its launch-time On-Demand fallback fill that request?"
    a: "No. During resizing, unfilled Spot requests are canceled without switching to On-Demand."
    trap: true
    facts: [launch-timeout]
  - id: emr-025
    q: "An Amazon EMR cluster runs only Presto. Does managed scaling support that workload?"
    a: "No. Managed scaling supports YARN applications; Presto is outside that scope."
    trap: true
    facts: [scaling-engines]
  - id: emr-026
    q: "An Amazon EMR managed scaling policy must grow compute without growing the HDFS tier beyond a set size. Which additional limit fits?"
    a: "MaximumCoreCapacityUnits. It caps core capacity separately from the overall core-plus-task maximum."
    facts: [scaling-engines]
  - id: emr-027
    q: "An Amazon EMR instance group must resize from a chosen CloudWatch metric rather than EMR's workload decisions. What feature fits?"
    a: "Rule-based automatic scaling on the instance group. Its rules can use the chosen CloudWatch metric."
    facts: [metric-rules]
  - id: emr-069
    q: "Developers leave long-running Amazon EMR clusters idle overnight. Which built-in setting ends them without an external scheduler?"
    a: "An auto-termination policy, which shuts the cluster down after the idle time you set."
    facts: [auto-terminate]
  - id: emr-070
    q: A transient Amazon EMR cluster runs a job that can be repeated, has no deadline and must cost as little as possible. Which nodes can use Spot Instances?
    a: "All of them: primary, core and task.\nAn interruption can end the cluster or lose HDFS data, which is acceptable only because the work can be redone."
    trap: true
    facts: [all-spot, primary-spot, core-nodes]
  - id: emr-071
    q: A permanent Amazon EMR cluster has a steady daily load and short, predictable peaks. How should its nodes be bought?
    a: "On-Demand for the primary and core nodes, and Spot task nodes for the peaks.\nTask nodes hold no HDFS data, so losing one loses no stored data."
    facts: [steady-on-demand, core-nodes]
  - id: emr-095
    q: "An Amazon EMR cluster runs all year with a stable number of On-Demand core nodes. How can their EC2 cost drop without interruption risk?"
    a: "Reserved Instances or Savings Plans for the steady EC2 capacity. Spot is cheaper for work that can be interrupted. The EMR charge is billed on top."
    facts: [commitment, billing]
  - id: emr-096
    q: "Amazon EMR managed scaling, without node labels, must shrink a cluster. Which nodes does it remove first?"
    a: "Task nodes, then core nodes until it reaches the target. Task nodes hold no HDFS data."
    facts: [scaling-order, core-nodes]
  - id: emr-097
    q: "A long Spark job on Amazon EMR uses Spot task nodes. What makes an interruption cheap?"
    a: "Checkpoints that save progress to durable storage, so only the work since the last one is repeated. EC2 gives a two-minute notice."
    facts: [spot-progress]
---
Amazon EMR capacity choices control how a cluster obtains machines and responds to demand. Keep durable data in Amazon S3 so compute can change independently of storage.

### How it works

1. Match cluster lifetime to the work. A transient cluster ends after its steps; a long-running cluster remains available for repeated or interactive use.
2. Choose groups for uniform instance types or fleets for mixed types and separate Spot and On-Demand targets.
3. Give a fleet several eligible types and launch subnets. EMR selects capacity in one Availability Zone.
4. Choose allocation and launch-time timeout behavior. Decide whether unavailable Spot capacity should delay completion, end launch, or fall back to On-Demand.
5. For YARN workloads, set managed scaling boundaries. Use custom metric rules, available only on instance groups, when you need your own metric.
6. Put Spot on task nodes, since core nodes hold HDFS data. Put every node on Spot only when the work can be repeated. Add an auto-termination policy for idle clusters, and consider Graviton instances to lower Spark cost.

| Workload pressure | Instance emphasis |
| --- | --- |
| Heavy computation | More CPU capacity |
| Database or memory caching | More memory |
| Balanced work | General purpose, measured with representative data |

| Cluster | Primary and core nodes | Task nodes |
| --- | --- | --- |
| Long-running, steady load with peaks | On-Demand | Spot |
| Transient, cost first, work can be repeated | Spot | Spot |
| Data must not be lost | On-Demand | Spot |

### Exam cues

- If the question says one capacity pool needs many eligible machine types, think instance fleet, because an individual group is uniform.
- If the question says bound HDFS tier growth independently, think maximum core capacity, because managed scaling has a separate core limit.
- If the question says lowest cost and partial loss is acceptable, think Spot on every node of a transient cluster, because completion is not guaranteed.
- If the question says a permanent cluster with peaks, think On-Demand primary and core nodes with Spot task nodes, because losing task nodes loses no HDFS data.
- If the question says Presto-only scaling, think outside managed scaling, because its application support is based on YARN.
- If the question says steady EMR cluster for a year or more, think Reserved Instances or Savings Plans, because they apply to the EC2 part of the price.

### Remember

- A fleet takes up to 5 instance types in the console, or 30 with the CLI or API and an allocation strategy.
- Losing core nodes risks HDFS data; task nodes store none.
- AWS states up to 30% lower cost for Spark on Graviton2.
- Managed scaling affects core and task capacity, not the primary node.
- Several candidate subnets still produce a cluster in one Zone.
- EMR price: EC2 plus EBS plus an EMR charge per second, one minute at least.

> **Trap:** A Spot launch timeout's On-Demand fallback does not apply to a timeout while resizing.
