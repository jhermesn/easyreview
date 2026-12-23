---
title: Adding up the recovery time
level: professional
order: 80
facts:
  - id: check-interval
    text: "A Route 53 health checker checks an endpoint every 30 seconds, or every 10 seconds with the fast option at an additional charge."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
  - id: failure-threshold
    text: "Route 53 marks an endpoint unhealthy after the failure threshold of consecutive failed checks, 3 by default."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html
  - id: dns-ttl
    text: "Resolvers cache a DNS record for its TTL, and 60 or 120 seconds is a usual value for records used in failover."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/best-practices.region-switch.html
  - id: jvm-cache
    text: "The Java virtual machine caches DNS lookups, and AWS recommends a JVM DNS TTL of 5 seconds."
    source: https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html
  - id: static-addresses
    text: "Global Accelerator gives clients static anycast IP addresses as the fixed entry points to Regional endpoints."
    source: https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html
  - id: aurora-rto
    text: "For Aurora Global Database, the recovery time can be in the order of minutes."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html
  - id: replica-promotion
    text: "Promoting an RDS read replica reboots it and can take several minutes or longer, depending on the replica's size."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html
  - id: standby-capacity
    text: "Pilot light must switch on servers and scale before it can serve requests, while warm standby serves at reduced capacity at once and only scales up."
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: warm-pools
    text: "An Auto Scaling warm pool decreases latency for applications with exceptionally long boot times."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html
  - id: rpo-lag
    text: "The Aurora metric AuroraGlobalDBRPOLag shows the RPO lag of a secondary cluster behind the primary, for user transactions."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.AuroraMonitoring.Metrics.html
  - id: agreed-criteria
    text: "AWS advises automating the failover action fully, leaving the decision to a few predetermined people and defining the criteria in advance."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/fundamental-4.html
  - id: fault-testing
    text: "Running a recovery procedure without errors does not show how the application behaves when faults occur, so tests should inject failure scenarios."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/fundamental-4.html
cards:
  - id: disaster-recovery-049
    q: "A Route 53 health check uses the standard interval and default failure threshold. Roughly how long does detecting a dead endpoint take?"
    a: "About 90 seconds.\nThree consecutive failures at 30-second checks, before DNS caching is counted."
    facts: [check-interval, failure-threshold]
  - id: disaster-recovery-050
    q: "A Java application keeps calling the failed Region long after Route 53 changed the record, although the TTL is 60 seconds. What should you check?"
    a: "The JVM DNS cache.\nIt caches lookups itself, so set its TTL low, such as 5 seconds."
    trap: true
    facts: [jvm-cache, dns-ttl]
  - id: disaster-recovery-051
    q: "A failover must not depend on clients or resolvers picking up a new DNS answer. Which AWS entry point helps?"
    a: "Global Accelerator.\nClients keep the same static IP addresses while the endpoints behind them change."
    facts: [static-addresses]
  - id: disaster-recovery-052
    q: "A workload has a 2-minute recovery target and uses a cross-Region RDS read replica. Is promotion alone likely to fit?"
    a: "No. Promotion can take several minutes or longer.\nAn Aurora global database is a candidate, though measure it too."
    trap: true
    facts: [replica-promotion, aurora-rto]
  - id: disaster-recovery-053
    q: "Instances in a recovery Region take 15 minutes to boot and initialize, which breaks the recovery target. What reduces this inside Auto Scaling?"
    a: "A warm pool.\nIt cuts the delay for applications with very long boot times."
    facts: [warm-pools]
  - id: disaster-recovery-054
    q: "How can a team know what data loss a Regional failover of an Aurora global database would cause right now?"
    a: "Watch `AuroraGlobalDBRPOLag` and alarm on it.\nIt shows how far the secondary is behind."
    facts: [rpo-lag]
  - id: disaster-recovery-055
    q: "Recovery drills show that most of the time goes into deciding whether to fail over. What shortens it without removing human control?"
    a: "Agree on the failover criteria and the deciders in advance.\nAfter the decision, the action runs automatically."
    facts: [agreed-criteria]
  - id: disaster-recovery-056
    q: "A clean Regional switch drill meets the recovery target. Is the target proven for an outage?"
    a: "No. Test with injected faults too.\nA switch without errors hides how the application behaves while things fail."
    trap: true
    facts: [fault-testing]
---
An RTO is not met by one feature. It is the sum of every phase between the failure and a working user, and the longest phase decides what to improve.

Recovery time = detection + decision + data promotion + capacity + traffic redirection + client reconnection + validation.

### How it works

1. Health checks or alarms notice the failure.
2. People or rules decide to fail over.
3. The database in the recovery Region is promoted.
4. Capacity is scaled or started.
5. DNS or routing moves traffic, and clients reconnect.
6. The team validates, then compares the measured total with the target.

| Phase | What shortens it |
|---|---|
| Detection | Shorter check interval |
| Decision | Criteria agreed in advance |
| Data | A replica instead of a restore |
| Capacity | Warm standby or warm pools |
| Traffic | Low TTL, client DNS settings or static IP addresses |

### Exam cues

- If the question says clients still reach the old Region, think DNS caching in resolvers or in the client runtime, because the record change is only part of the path.
- If the question says recovery target of minutes, look for running capacity and a replica, because building or restoring takes longer.
- If the question says how much data would be lost, think replication lag, because it sets the RPO at the moment of failure.
- If the question says reduce the biggest delay, measure each phase first, because only the longest one matters most.

### Remember

- Route 53 checks every 30 or 10 seconds, threshold 3.
- Failover records often use a TTL of 60 or 120 seconds.
- JVM DNS TTL of 5 seconds is recommended.
- Pilot light needs a start step; warm standby only scales.

> **Trap:** A fast database failover does not make a fast recovery if detection, the decision or capacity take far longer.
