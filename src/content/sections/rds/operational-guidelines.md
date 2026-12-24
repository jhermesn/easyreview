---
title: "Operational guidelines"
level: associate
order: 47
facts:
  - id: monitor
    text: "AWS advises monitoring memory, CPU, storage and replica lag of an RDS database and letting CloudWatch notify you when usage patterns change or capacity limits come close."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: buffer
    text: "Scale up an RDS DB instance before it reaches its storage limit, and keep a buffer in storage and memory for unexpected demand."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: backup-window
    text: "The backup window of an RDS DB instance should sit at the daily low in write IOPS, when a backup disturbs the database least."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: io-recovery
    text: "An RDS workload that needs more I/O than was provisioned recovers slowly after a failover or a database failure."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: io-options
    text: "To raise the I/O capacity of RDS, move to a DB instance class with more I/O, switch the storage from General Purpose to Provisioned IOPS SSD, or provision more throughput if you already use it."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: dns-ttl
    text: "Clients that cache the DNS data of an RDS DB instance should use a time to live (TTL) under 30 seconds, because the IP address behind the endpoint can change after a failover."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
  - id: java-ttl
    text: "For the Java virtual machine (JVM), the RDS failover guide recommends a DNS cache TTL of no more than 60 seconds."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html#Concepts.MultiAZ.Failover.Java-DNS
  - id: test-failover
    text: "AWS advises testing a failover of your RDS DB instance to learn how long it takes for your workload and to confirm that applications reconnect automatically."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html
cards:
  - id: rds-183
    q: "When should the backup window of an Amazon RDS DB instance run, and how do you find that time?"
    a: "At the daily low in **write IOPS**, which CloudWatch metrics show. A backup disturbs the database least then."
    facts: [backup-window]
  - id: rds-184
    q: "An Amazon RDS Multi-AZ database takes very long to recover after each failover, and its storage is always at its I/O limit. What should change?"
    a: "Give it more **I/O capacity**: a DB instance class with more I/O or Provisioned IOPS SSD storage.\nToo little I/O makes recovery slow."
    facts: [io-recovery, io-options]
  - id: rds-185
    q: "An application caches DNS results for 10 minutes. What happens after an Amazon RDS failover, and what is the fix?"
    a: "It may keep trying the old IP address, so connections fail.\nCache DNS for less than **30 seconds**. For a JVM, the failover guide says no more than 60."
    facts: [dns-ttl, java-ttl]
  - id: rds-186
    q: "A team wants proof that its application survives an Amazon RDS failover. What does AWS advise?"
    a: "Test a failover. It shows how long the process takes for that workload and whether the application reconnects by itself."
    facts: [test-failover]
  - id: rds-187
    q: "Which usage metrics does AWS advise watching on every Amazon RDS database so that you can scale before a limit is reached?"
    a: "Memory, CPU, storage and replica lag, with CloudWatch notifications when they come close to a limit."
    facts: [monitor, buffer]
---
Most trouble with an RDS database gives a warning first: storage fills up, memory gets tight or a failover takes longer than expected. A few habits catch these problems while the database still works.

### How it works

1. Watch memory, CPU, storage and replica lag in Amazon CloudWatch, and set alarms before a limit is reached.
2. Scale up while there is still room, so that a sudden rise in demand fits.
3. Put the backup window where the metrics show the lowest write IOPS of the day.
4. Rehearse a failover and check that every application reconnects by itself.

| Sign | Response |
| --- | --- |
| Storage or memory close to its limit | Scale up and keep a buffer |
| Backups disturb the workload | Move the backup window to the daily low in write IOPS |
| Slow recovery after a failover | More I/O capacity |
| Clients still use the old address after a failover | Shorter DNS cache time |

### Exam cues

- If the question says connections fail for minutes after an RDS failover, think a long DNS cache, because the endpoint now points to another IP address.
- If the question says slow recovery after a failover on a busy database, think more I/O capacity, because recovery needs I/O as well.
- If the question says backups slow the database, think the backup window, because it should match the daily low in write IOPS.

### Remember

- DNS cache: under 30 seconds in general, at most 60 seconds for a JVM.
- Backups: at the daily low in write IOPS.
- Test failover before you need it.

> **Trap:** Multi-AZ does not make every failover fast. A database that needs more I/O than it has recovers slowly after a failover.
