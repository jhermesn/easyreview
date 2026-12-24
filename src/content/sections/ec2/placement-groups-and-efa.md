---
title: Placement groups and EFA
level: associate
order: 50
facts:
  - id: cluster
    text: A cluster placement group places instances close together in one Availability Zone for low latency and high throughput; it can include instances in peered VPCs in the same Region.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-cluster
  - id: cluster-one-az
    text: A cluster placement group can't span Availability Zones; AWS recommends launching all its instances in one request with one instance type to avoid insufficient capacity errors.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-cluster
  - id: cluster-flow
    text: With enhanced networking, instances in a cluster placement group can use up to 10 Gbps for a single flow, versus 5 Gbps outside one.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-cluster
  - id: partition
    text: A partition placement group gives partitions separate racks, network and power for distributed workloads such as HDFS, HBase and Cassandra; EC2 attempts even distribution unless a launch selects a particular partition.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-partition
  - id: partition-limits
    text: A partition placement group can span Availability Zones in a Region with up to seven partitions per zone, and shows which instance is in which partition for topology-aware applications.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-partition
  - id: spread
    text: "A rack-level spread placement group separates instances onto racks with independent network and power sources and can span Availability Zones in one Region."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-spread
  - id: spread-limit
    text: A rack-level spread placement group supports seven running instances per Availability Zone in a Region; multiple groups can hold more, but hardware separation is guaranteed only within each group.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-spread
  - id: efa
    text: An Elastic Fabric Adapter (EFA) is a network device for EC2 instances that gives lower, more consistent latency and higher throughput for inter-instance communication in AI, ML and HPC workloads, with support for MPI and NCCL.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html#efa
  - id: no-dedicated-hosts
    text: "Dedicated Hosts cannot be launched in placement groups."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html
  - id: efa-os-bypass
    text: EFA allows supported applications to bypass the operating system kernel and communicate directly with the network device.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html
  - id: efa-windows-cdi
    text: On Windows, the EFA device of an EFA with ENA interface supports AWS Cloud Digital Interface SDK applications only.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html#efa-limits
  - id: parallelcluster
    text: AWS ParallelCluster is a cluster management tool for deploying and managing HPC clusters.
    source: https://docs.aws.amazon.com/parallelcluster/latest/ug/what-is-aws-parallelcluster.html
  - id: change-stopped
    text: You can add an existing instance to a placement group, move it to another group or remove it from one, but the instance must be in the stopped state first.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/change-instance-placement-group.html
  - id: jumbo-frames
    text: "Jumbo frames (MTU 9001) carry more data in each packet, so the same data needs fewer packets. They are a network setting."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html#jumbo_frame_instances
  - id: efa-libfabric
    text: "To use the OS bypass of EFA, an application goes through the Libfabric API, usually by way of MPI or NCCL. Traffic over the normal TCP/IP stack and the ENA device passes through the operating system."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html#efa-basics
cards:
  - id: ec2-061
    q: A tightly coupled HPC job needs the lowest network latency and highest throughput between 16 EC2 instances. Which placement strategy fits?
    a: "A **cluster placement group** in one Availability Zone (add EFA for MPI traffic)."
    facts: [cluster, efa]
  - id: ec2-062
    q: An HDFS cluster of 90 EC2 instances must limit the impact of a rack failure and let the application know which instances share hardware. Which placement strategy fits?
    a: "A **partition placement group**: partitions don't share racks, and partition numbers are visible to the application."
    facts: [partition, partition-limits]
  - id: ec2-063
    q: Five critical EC2 instances must never share underlying hardware. Which placement strategy fits, and what is its limit?
    a: "A **spread placement group**: each instance on distinct hardware, at most seven running instances per AZ."
    facts: [spread, spread-limit]
  - id: ec2-064
    q: Can a cluster placement group span two Availability Zones for high availability?
    a: "No. A cluster placement group lives in one AZ; use spread or partition groups for fault isolation."
    trap: true
    facts: [cluster-one-az]
  - id: ec2-065
    q: Adding instances to an existing cluster placement group fails with an insufficient capacity error. What does AWS recommend?
    a: "Launch all instances in a single request with one instance type; if it already happened, stop and start all instances in the group and retry."
    facts: [cluster-one-az]
  - id: ec2-066
    q: Which EC2 network device speeds up MPI or NCCL communication between instances for HPC and ML training?
    a: "Elastic Fabric Adapter (EFA)."
    facts: [efa]
  - id: ec2-132
    q: How does an EC2 Elastic Fabric Adapter reduce overhead for supported HPC applications?
    a: OS bypass lets applications communicate with the EFA device without passing through the operating system kernel.
    facts: [efa-os-bypass]
  - id: ec2-133
    q: Can a team launch EC2 Dedicated Hosts inside a placement group?
    a: No. Dedicated Hosts cannot be launched in placement groups.
    trap: true
    facts: [no-dedicated-hosts]
  - id: ec2-196
    q: "A small Amazon EC2 fleet needs separate racks with independent network and power sources across two Availability Zones in one Region. Which placement strategy supports this?"
    a: "A rack-level spread placement group. It can span Availability Zones within one Region."
    facts: [spread]
  - id: ec2-260
    q: A running EC2 instance outside any placement group must join an existing one. Does it have to be terminated and launched again?
    a: "No. Stop the instance, change its placement group and start it.\nThe same change moves an instance between groups or takes it out of one."
    trap: true
    facts: [change-stopped]
  - id: ec2-299
    q: "An application that uses ordinary TCP sockets runs on EC2 instances with an EFA. Does it get the OS bypass?"
    a: "No. The bypass needs Libfabric, usually through MPI or NCCL.\nTCP traffic still goes through the operating system."
    trap: true
    facts: [efa-libfabric, efa-os-bypass]
  - id: ec2-300
    q: "What do jumbo frames change in the network traffic of EC2 instances?"
    a: "Each packet carries more data (MTU 9001), so the same data needs fewer packets.\nThey do not change where the instances run."
    trap: true
    facts: [jumbo-frames]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ec2-133]
  - date: 2026-12-14
    note: "Clarified rack-level spread isolation and multi-zone support."
    cards: []
---
Placement groups tell EC2 how to place instances on hardware: close together for speed, apart for resilience.

### How it works

1. Choose a placement strategy: cluster for proximity, partition or spread for hardware separation.
2. Launch instances into it; EC2 places them on hardware that follows the strategy. For a partition group, EC2 attempts an even distribution.
3. For HPC and ML traffic between instances, attach an Elastic Fabric Adapter (EFA).
4. To change the group of an existing instance, stop it, modify its placement and start it. You do not have to replace it.

| Strategy | Placement | Fits |
|---|---|---|
| Cluster | Close together in one AZ | HPC, low-latency node-to-node traffic |
| Partition | Groups of racks, up to 7 partitions per AZ | HDFS, HBase, Cassandra, Kafka |
| Spread | Each instance on distinct hardware, max 7 per AZ per group | A few critical instances |

Rack-level spread groups give instances separate racks with independent network and power sources. A group can extend across Availability Zones within the same Region.

### Exam cues

- If the question says manage an HPC cluster, think AWS ParallelCluster, because it deploys and manages the cluster.
- If the question says an HPC application needs direct access to the network device, think EFA OS bypass, because supported applications can bypass the kernel.
- If the question says lowest latency or highest throughput between instances, think a cluster placement group (and EFA).
- If the question says large distributed or replicated data store, rack-aware, think partition placement group.
- If the question says a handful of critical instances that must not fail together, think spread placement group.

### Remember

- Cluster: one AZ only; launch in one request with one instance type.
- Partition: up to 7 partitions per AZ; can span AZs.
- Spread: up to 7 running instances per AZ per group.
- Dedicated Hosts: no placement groups.
- Placement groups change where instances run. Jumbo frames change the packet size.

> **Trap:** A cluster placement group improves speed, not availability. It sits in one AZ, so an AZ outage takes all of it down.
