---
title: EBS volume performance and cost
level: associate
order: 140
facts:
  - id: gp3-independent
    text: gp3 lets you provision performance independently of volume size and does not use burst
      performance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp3-ebs-volume-type
  - id: io2
    text: "io2 Block Express suits demanding workloads needing higher durability than General Purpose SSD and, on Nitro-based instances, targets average latency below 500 microseconds for 16 KiB I/O."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html#io2-block-express
  - id: gp3-baseline
    text: "gp3 storage includes 3000 IOPS and 125 MiB/s of throughput; provisioning either performance dimension above that baseline adds a separate charge."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html#gp3-performance
  - id: iops
    text: "IOPS counts input/output operations per second. Throughput is the I/O rate multiplied by I/O size, capped by the volume's throughput limit and the EC2 instance's available EBS bandwidth."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html#ebs-io-size-throughput-limits
  - id: instance-limit
    text: Realized EBS performance depends on instance configuration and I/O demand, not only the
      selected volume performance.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html#ebs-volume-types
cards:
  - id: ebs-010
    q: When should an EC2 workload choose EBS gp3 rather than io2 Block Express?
    a: Use gp3 for general-purpose SSD storage with independently configured performance. Choose io2
      Block Express for higher durability and average latency below 500 microseconds for 16 KiB I/O on Nitro-based instances.
    facts:
      - gp3-independent
      - io2
  - id: ebs-105
    q: "An application needs more Amazon EBS gp3 IOPS without increasing storage capacity. Is performance above the included baseline free?"
    a: "No. gp3 includes 3000 IOPS and 125 MiB/s; extra provisioned IOPS or throughput incurs an additional charge."
    facts: [gp3-independent, gp3-baseline]
  - id: ebs-107
    q: "Why can an Amazon EBS application reach its storage throughput limit before using all provisioned IOPS?"
    a: "Larger I/O transfers more data per operation. I/O rate multiplied by I/O size can reach the volume throughput or instance EBS bandwidth limit first."
    facts: [iops, instance-limit]
revised:
  - date: 2026-12-17
    note: "gp3 performance above its baseline costs extra; io2 latency targets depend on I/O size and Nitro, and throughput can hit volume or instance limits before provisioned IOPS."
    cards: [ebs-010]
---
Choosing an EBS volume type means matching performance, durability, and cost. The volume limits are only part of the picture, because I/O size and instance bandwidth also cap what an application sees.

### How it works

1. gp3 sets IOPS and throughput independently of size and does not use burst credits. Every gp3 volume includes 3,000 IOPS and 125 MiB/s; going above either baseline adds a separate charge.
2. io2 Block Express targets demanding workloads that need more durability than General Purpose SSD. On Nitro-based instances it aims for average latency under 500 microseconds for 16 KiB I/O.
3. IOPS counts operations per second. Throughput equals the I/O rate times the I/O size, and it is capped by the volume throughput limit and by the EBS bandwidth of the instance.
4. Delivered performance depends on the instance configuration and the I/O pattern, not only on what the volume provisions.

### Exam cues

- If the question needs performance that does not depend on burst credits, think gp3, which sets IOPS and throughput apart from size; if it needs the highest durability and sub-millisecond latency, think io2 Block Express.
- If the question needs more IOPS without more storage, think gp3 provisioned IOPS, and expect a charge above the baseline.
- If the question says throughput hits a ceiling before IOPS does, think large I/O sizes against the volume or instance throughput limit.

### Remember

- gp3 baseline: 3,000 IOPS and 125 MiB/s included.
- Throughput = IOPS × I/O size, within volume and instance limits.

> **Trap:** Raising provisioned IOPS does not help when the instance EBS bandwidth is the bottleneck.
