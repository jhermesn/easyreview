---
title: Cheapest volume type for an I/O profile
level: professional
order: 150
facts:
  - id: gp3-limits
    text: gp3 includes 3,000 IOPS and 125 MiB/s with storage and can be provisioned to a maximum of 80,000 IOPS or 2,000 MiB/s for extra cost; the maximum throughput needs at least 8,000 IOPS.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
  - id: gp2-to-gp3
    text: When a gp2 volume is changed to gp3 without stated performance, EBS provisions the higher of the gp2 equivalent and the gp3 baseline.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
  - id: modify
    text: A volume can be modified up to four times in a rolling 24 hours, each after the previous change completes; a change can take minutes to hours, cannot be cancelled and cannot shrink the volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
  - id: adaptive
    text: Since November 2026, gp3a and io2a Adaptive Volumes charge for the storage used on the volume instead of the size provisioned.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html
  - id: gp3a-fit
    text: gp3a includes no free IOPS or throughput. AWS points to gp3 below 250 GB, and to gp3a where more than 250 GB stays unused or more than 1.5 TB is stored.
    source: https://aws.amazon.com/ebs/general-purpose/
  - id: io2
    text: io2 volumes are designed for 99.999 percent durability and consistent sub-millisecond latency, with more IOPS and throughput than gp3.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html
  - id: hdd
    text: st1 and sc1 are HDD volumes for large sequential workloads and cannot be boot volumes.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html
  - id: instance-limit
    text: An instance's EBS performance is bounded by the limits of its instance type, whatever the volumes attached to it can deliver.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimization-performance.html
  - id: instance-store
    text: Instance store suits buffers, caches and scratch data on disks physically attached to the host.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html
  - id: config-rule
    text: The AWS Config managed rule ec2-volume-inuse-check marks an EBS volume noncompliant when no instance has it attached; a volume on a stopped instance is compliant.
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-volume-inuse-check.html
  - id: optimizer
    text: Compute Optimizer reports a volume as unattached when no instance has had it for 32 days, and as idle when a non-root volume averages under one read or write operation a day in the lookback period.
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-idle-recommendations.html
  - id: automation
    text: Compute Optimizer automation rules can apply actions on a schedule, including snapshot and delete of unattached volumes and volume type upgrades, across accounts with organization rules.
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/automation-rules.html
  - id: instance-burst
    text: "Smaller EC2 instance sizes list a baseline and a maximum EBS performance: they can hold the maximum for 30 minutes at least once every 24 hours, then return to the baseline. Sizes with a single stated figure sustain it indefinitely."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html#current-general-purpose
cards:
  - id: ebs-110
    q: A large EBS gp2 volume is changed to gp3 with no IOPS or throughput stated. Does it drop to the gp3 baseline?
    a: "No. EBS provisions the higher of the gp2 equivalent and the gp3 baseline.\nCompare the added performance charges with the workload's real use."
    trap: true
    facts: [gp2-to-gp3]
  - id: ebs-111
    q: A workload needs 20,000 IOPS on one EBS volume with no sub-millisecond requirement. Must it use io2?
    a: "No. gp3 can be provisioned up to 80,000 IOPS.\nio2 is for tighter latency consistency or higher durability."
    trap: true
    facts: [gp3-limits, io2]
  - id: ebs-112
    q: An EBS volume is raised to very high IOPS but the application still tops out at the same rate on a small EC2 instance. What should be checked?
    a: "The instance type's EBS limit.\nIt caps performance however much the volume can deliver."
    facts: [instance-limit]
  - id: ebs-113
    q: A 2,000 GB EBS General Purpose volume must stay provisioned at that size but holds only 300 GB. Which volume type can cut the storage bill?
    a: "gp3a.\nIt bills used storage. Add the price of its IOPS and throughput, which are not included."
    facts: [adaptive, gp3a-fit]
  - id: ebs-114
    q: A team wants the cheapest EBS boot volume and picks sc1 for its low price per GB. What goes wrong?
    a: "sc1 cannot be a boot volume. Neither can st1.\nUse an SSD type for the root volume."
    trap: true
    facts: [hdd]
  - id: ebs-115
    q: Several accounts must flag EBS volumes that are attached to no EC2 instance, without counting volumes of stopped instances. Which managed rule fits?
    a: "AWS Config `ec2-volume-inuse-check`.\nA volume attached to a stopped instance stays compliant."
    facts: [config-rule]
  - id: ebs-116
    q: An EBS data volume is attached to a running instance but has almost no reads or writes. Which AWS service can report it as waste?
    a: "AWS Compute Optimizer, as an idle volume.\nAn attachment check alone would treat it as in use."
    facts: [optimizer, config-rule]
  - id: ebs-118
    q: An EBS volume type change went to the wrong target and is still in progress. Can the operator cancel it?
    a: "No. Wait for completion, then modify again.\nUp to four modifications fit in a rolling 24 hours."
    facts: [modify]
  - id: ebs-139
    q: "A database on a small EC2 instance reaches its target IOPS on an EBS volume for about half an hour, then slows down for hours. The volume is provisioned far above that rate. What fixes it?"
    a: "**A larger instance size whose sustained EBS performance covers the workload.**\nSmall sizes reach their maximum only for a limited time, then fall back to a baseline.\nMore volume size or IOPS cannot raise the instance baseline."
    trap: true
    facts: [instance-burst, instance-limit]
---
EBS charges for what you provision, so the cheapest volume is the smallest set of storage, IOPS and throughput that the workload really uses, on a type that fits its access pattern. Adaptive volumes change the storage part to what you use.

### How it works

1. Measure size used, IOPS, throughput and latency needs.
2. Check the instance type can deliver them.
3. Pick the type, then change it online with Elastic Volumes if needed.
4. Find idle and unattached volumes, snapshot what you must keep and delete them.

| Profile | Choice | Not for |
|---|---|---|
| General workloads and boot volumes | gp3 | Strict sub-millisecond consistency |
| Large provisioned size, much of it empty | gp3a | Small volumes |
| Highest durability and consistent latency | io2 or io2a | Cost saving alone |
| Large sequential reads, warm or cold | st1 or sc1 | Boot volumes, random I/O |
| Rebuildable cache or scratch | Instance store | Data that must survive |

### Exam cues

- If the question says lower cost of gp2 volumes with no downtime, think Elastic Volumes change to gp3, because it works on the live volume.
- If the question says find unused volumes continuously for compliance, think AWS Config rule, because it evaluates attachment.
- If the question says act on optimization findings automatically, think Compute Optimizer automation, because it applies them on a schedule.
- If the question says EBS performance is good at first and then falls on a small instance, think the instance baseline, because the maximum of small sizes lasts for a limited time.

### Remember

- gp3: 3,000 IOPS and 125 MiB/s included; provisioned maximum 80,000 IOPS or 2,000 MiB/s.
- gp3a and io2a arrived in November 2026 and bill used storage.
- Four modifications per rolling 24 hours, no cancel, no shrink.
- Compute Optimizer: unattached after 32 days.
- Small instance sizes: maximum EBS performance for 30 minutes at least once every 24 hours, then the baseline.

> **Trap:** A faster volume does not help when the instance's own EBS limit is the ceiling.
