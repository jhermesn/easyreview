---
title: Failure domains and spare capacity
level: professional
order: 40
facts:
  - id: zone-boundary
    text: An Availability Zone is an isolated location within a Region; instances in the same location
      can become unavailable together.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-availability-zones
  - id: region-boundary
    text: Regions are isolated from one another, and EC2 resources are not automatically replicated
      between Regions.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-regions
  - id: static-capacity
    text: Static stability for compute means provisioning enough capacity before failure for the
      surviving locations to handle the workload.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html
  - id: planes
    text: The control plane creates or changes resources; the data plane provides the existing
      resources' working functionality.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/control-planes-and-data-planes.html#control-planes-and-data-planes
  - id: route-repair
    text: "An Application Load Balancer health checks its registered targets and routes requests only to healthy ones."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - id: replace-capacity
    text: With Elastic Load Balancing health checks added to an Auto Scaling group, Amazon EC2 Auto Scaling can find and replace unhealthy instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html
  - id: quota-overlap
    text: Inaccessible resources can still consume quotas, so failover quotas must allow failed
      resources and their replacements to overlap.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01-bp06.html
  - id: address-space
    text: "Network addressing should be planned ahead for failures and future growth."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02.html
  - id: test-failure
    text: Fault injection and expected-load testing exercise recovery behavior that architecture alone
      does not prove.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp04.html
  - id: ebs-zone
    text: EBS provides block storage and uses one Availability Zone by default; multi-AZ volumes
      synchronously replicate across two AZs and support failover to the standby AZ. A volume and
      the instance it attaches to must share an AZ.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html#ebs-volumes
  - id: efs-type
    text: EFS Regional stores file data across multiple AZs; EFS One Zone stores it in one AZ and can
      lose data if that AZ is lost.
    source: https://docs.aws.amazon.com/efs/latest/ug/features.html#file-system-type
  - id: s3-scope
    text: S3 Standard stores objects across at least three AZs; S3 One Zone-IA stores objects within one
      AZ.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html#DataDurability
  - id: spare-formula
    text: "To keep N instances running after the loss of one zone without launching new ones, the remaining zones must already hold N. With z zones, each needs N / (z - 1) instances, rounded up."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html
  - id: spare-three
    text: "To survive the loss of one of three Availability Zones, provision 3/2 of the base capacity: 15 tasks per zone where 10 would carry the normal load."
    source: https://aws.amazon.com/blogs/containers/best-practices-for-resilience-and-availability-on-amazon-ecs/
  - id: spare-more-zones
    text: "Adding more zones reduces the extra compute that static stability needs."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html
cards:
  - id: availability-targets-018
    q: An EC2 failover cannot create replacement instances because inaccessible instances still consume
      the account quota. What should the design allow?
    a: Quota headroom for both inaccessible resources and replacements at the same time.
    facts:
      - quota-overlap
  - id: availability-targets-019
    q: An EC2 application has healthy replicas in another AZ but its data is on an EBS volume in the
      failed AZ. Can the replicas attach that volume across AZs?
    a: A default single-AZ EBS volume cannot attach across AZs. Multi-AZ EBS volumes synchronously
      replicate across two AZs and support failover to the standby AZ; the storage design must
      explicitly provide that resilience.
    trap: true
    facts:
      - ebs-zone
  - id: availability-targets-020
    q: Which EFS file system type stores shared file data across AZs, and how does S3 Standard compare?
    a: EFS Regional stores files across multiple AZs. S3 Standard stores objects across at least three
      AZs. EFS One Zone and S3 One Zone-IA keep data in one AZ.
    facts:
      - efs-type
      - s3-scope
  - id: availability-targets-021
    q: An EC2 service already has enough surviving capacity during an AZ outage. How should traffic
      shifting and capacity repair relate?
    a: Shift traffic to healthy instances using health checks, then let Auto Scaling restore lost
      capacity. Immediate service recovery need not wait for new instances.
    facts:
      - route-repair
      - replace-capacity
      - static-capacity
  - id: availability-targets-045
    q: "An EC2 fleet needs 12 instances at all times, even when one Availability Zone is lost, without waiting for new launches. How many are needed over two, three and four zones?"
    a: "- Two zones: 12 per zone, 24 in total.\n- Three zones: 6 per zone, 18 in total.\n- Four zones: 4 per zone, 16 in total.\nDivide the required number by the zones that remain."
    facts: [spare-formula, spare-more-zones]
  - id: availability-targets-046
    q: "An EC2 fleet needs 8 instances after the loss of one of three Availability Zones. A team runs 3 in each zone, 9 in total. Is that enough?"
    a: "No. Two zones would hold only 6.\nEach zone needs 8 / 2 = 4 instances, 12 in total."
    trap: true
    facts: [spare-formula]
revised:
  - date: 2026-12-03
    note: EBS defaults to one AZ, but multi-AZ volumes replicate across two AZs and support standby failover.
    cards: [availability-targets-019]
diagrams:
  - id: availability-surviving-capacity
    title: Shift work to capacity already running outside the failed AZ
    width: 800
    height: 310
    groups:
      - label: "AZ A: impaired"
        x: 30
        y: 170
        w: 220
        h: 120
        tone: compute
      - label: "AZ B: surviving"
        x: 290
        y: 170
        w: 220
        h: 120
        tone: compute
      - label: "AZ C: surviving"
        x: 550
        y: 170
        w: 220
        h: 120
        tone: compute
    nodes:
      - id: lb
        label: Load balancer
        icon: elastic-load-balancing
        x: 310
        y: 20
        w: 180
        h: 72
        tone: network
      - id: a
        label: EC2 fleet
        icon: res-ec2-instances
        x: 50
        y: 208
        w: 180
        h: 72
        tone: compute
      - id: b
        label: EC2 fleet
        icon: res-ec2-instances
        x: 310
        y: 208
        w: 180
        h: 72
        tone: compute
      - id: c
        label: EC2 fleet
        icon: res-ec2-instances
        x: 570
        y: 208
        w: 180
        h: 72
        tone: compute
    edges:
      - from: lb
        to: a
        dashed: true
        label: impaired
      - from: lb
        to: b
        label: healthy
      - from: lb
        to: c
        label: healthy
    steps: []
---
A failure domain is a location whose resources can fail together, such as an Availability Zone (AZ). Spare capacity is already available capacity that can take over lost work. Static stability means preparing the surviving locations to serve the workload before a failure occurs.

### How it works

1. Choose the failure to tolerate: an instance, an AZ, or a Region. Distribute resources across the relevant boundary. Multiple instances in one AZ still share that location's risk.
2. Pre-provision enough capacity for the surviving locations. This avoids making immediate recovery depend on the control plane, which creates or changes resources. The data plane is the existing resources' working functionality.
3. Shift traffic to healthy instances using health checks. Auto Scaling can repair lost capacity afterward.
4. Check storage, quota headroom, and subnet address space. A quota is an account usage limit; failed resources may still count while replacements launch. A subnet is a network address range whose free addresses must accommodate growth.
5. Test the expected load with faults injected. Recovery must work across the application and its dependencies. Quota planning · Network planning · Resilience testing

| Storage choice | Interface | Failure-domain consideration |
|---|---|---|
| EBS | Block storage, used like an attached disk | Single-AZ by default; multi-AZ volumes replicate across two AZs with standby failover |
| EFS Regional / One Zone | Shared files | Regional spans AZs; One Zone can lose data with its AZ |
| S3 Standard / One Zone-IA | Objects | Standard spans at least three AZs; One Zone-IA uses one |

Block storage · File system types · Object storage

Instances needed to keep N after losing one zone:

| Zones used | Per zone | Total |
|---|---|---|
| 2 | N | 200% of N |
| 3 | N / 2 | 150% of N |
| 4 | N / 3 | 133% of N |

To tolerate the loss of two zones, divide by the number of zones minus two.

### Exam cues

- If the question says replacement launches hit quotas during failover, think overlap headroom, because inaccessible instances may still consume quota.
- If the question says compute spans AZs but storage remains in one, think a storage failure domain, because default single-AZ EBS storage does not provide standby AZ failover.
- If the question says keep full capacity during a zone outage at the lowest cost, think more zones, because each one then holds less spare capacity.
- If the question says survive a Region failure, think an explicit multi-Region design, because EC2 does not automatically replicate resources between Regions.

### Remember

- Per zone: required instances divided by the zones that remain, rounded up.
- Check surviving capacity, storage placement, quotas, and free network addresses together.
- EBS defaults to one AZ; multi-AZ volumes synchronously replicate across two AZs and support standby failover.
- S3 Standard spans at least three AZs; S3 One Zone-IA uses one.
- EFS Regional and One Zone have different failure scopes.
- Test recovery under expected load.

> **Trap:** A second AZ is not proof of sufficient failover capacity. Waiting to launch resources adds a control-plane dependency during recovery.
