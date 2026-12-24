---
title: Performance recommendations
level: associate
order: 45
facts:
  - id: apply-configuration-recommendations
    text: Active RDS configuration recommendations can be applied immediately, deferred to the maintenance window, or dismissed.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/monitoring-recommendations.html
  - id: investigate-performance-recommendations
    text: For proactive or reactive RDS performance recommendations, review the proposed cause and carry out the suggested remediation.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/monitoring-recommendations.html
  - id: working-set
    text: "AWS advises giving an RDS DB instance enough RAM to keep its working set, the data and indexes in frequent use, almost completely in memory."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html#CHAP_BestPractices.Performance.RAM
  - id: readiops-sign
    text: "A small and stable ReadIOPS value under load suggests that the working set fits in memory; if ReadIOPS drops sharply after you scale up, it did not fit before."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html#CHAP_BestPractices.Performance.RAM
  - id: autovacuum
    text: "PostgreSQL autovacuum is on by default in RDS and runs VACUUM and ANALYZE; AWS strongly advises against turning it off, because tables with many updates and deletes get worse without it and an outage can follow."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html#CHAP_BestPractices.PostgreSQL.Autovacuum
cards:
  - id: rds-128
    q: An Amazon RDS recommendation identifies a performance issue. Should it be treated like an immediately applicable configuration change?
    a: Review its cause and perform the remediation. Configuration recommendations separately allow immediate application or a maintenance window.
    facts: [apply-configuration-recommendations, investigate-performance-recommendations]
  - id: rds-188
    q: "An Amazon RDS DB instance shows high ReadIOPS, and the value drops sharply after a move to a class with more RAM. What does that tell you?"
    a: "The **working set** did not fit in memory before. Keep scaling until ReadIOPS no longer drops much."
    facts: [readiops-sign, working-set]
  - id: rds-189
    q: "A team wants to turn off autovacuum on Amazon RDS for PostgreSQL to save CPU. Is that good advice for a table with many updates?"
    a: "No. Such tables get worse quickly without it, and a later forced vacuum can cause a long outage.\nLeave autovacuum on."
    trap: true
    facts: [autovacuum]
---
Amazon RDS recommendations require different actions depending on whether they concern configuration or performance. For a performance issue, review the proposed cause and carry out the suggested remediation. For an active configuration recommendation, choose when to apply it or dismiss it.

### How it works

1. Identify whether the recommendation concerns configuration or a proactive or reactive performance issue. This determines which action to take.
2. For a performance recommendation, read the proposed cause before acting. Follow the suggested remediation for that issue.
3. For an active configuration recommendation, choose immediate application or defer it to the maintenance window. Dismissal is also available.

### Exam cues

- If the question says an RDS recommendation identifies a performance issue, think review the cause and perform the remediation, because that is the response to proactive or reactive performance advice.
- If the question says defer an active configuration recommendation, think the maintenance window, because configuration advice supports scheduled application.
- If the question says an active configuration recommendation should not be applied, think dismissal, because RDS offers that action alongside immediate or maintenance-window application.
- If the question says reads from disk fall sharply after adding RAM, think working set, because the frequent data now fits in memory.
- If the question says a PostgreSQL table with many updates gets slower over time, think autovacuum, because it runs VACUUM and ANALYZE.

### Remember

- Active configuration recommendations: apply immediately, defer to maintenance, or dismiss.
- Proactive performance recommendations: review the proposed cause and remediate.
- Reactive performance recommendations: review the proposed cause and remediate.
- Low, stable ReadIOPS under load: the working set fits in memory.
- Autovacuum is on by default. Leave it on.

> **Trap:** Do not treat a performance recommendation as an immediately applicable configuration change. Its proposed cause and suggested remediation need review; the configuration workflow separately offers application timing.
