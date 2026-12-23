---
title: "Workload management and concurrency scaling"
level: associate
order: 940
facts:
  - id: routing
    text: "Automatic WLM routes queries to queues using user groups, database roles or query-group labels."
    source: https://docs.aws.amazon.com/redshift/latest/dg/automatic-wlm.html
  - id: auto
    text: "Automatic WLM adjusts query memory and concurrency to workload needs and supports up to eight queues with priorities."
    source: https://docs.aws.amazon.com/redshift/latest/dg/automatic-wlm.html
  - id: manual
    text: "Manual WLM lets administrators specify queue memory and concurrent query counts."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-implementing-workload-management.html
  - id: sqa
    text: "Short query acceleration runs selected short queries in dedicated space ahead of long queries; it is enabled in the default and new parameter groups."
    source: https://docs.aws.amazon.com/redshift/latest/dg/wlm-short-query-acceleration.html
  - id: scaling
    text: "Concurrency scaling routes eligible queries from enabled WLM queues to additional clusters when capacity is needed, using current data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/concurrency-scaling.html
  - id: scaling-writes
    text: "Concurrency scaling supports reads and selected writes including COPY, INSERT, UPDATE and DELETE; write support requires RA3 or RG and excludes ALL-distributed targets."
    source: https://docs.aws.amazon.com/redshift/latest/dg/concurrency-scaling.html
  - id: scaling-charge
    text: "Concurrency scaling is billed per second when added clusters serve queries beyond free credits; a cluster accumulates one hour of credits every 24 hours while the main cluster runs."
    source: https://aws.amazon.com/redshift/pricing/
  - id: qmr
    text: "Query monitoring rules compare runtime metrics to thresholds and can log or abort; manual WLM supports hop while automatic WLM supports changing priority."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html
  - id: qmr-exceptions
    text: "A query monitoring rule abort action does not stop COPY or maintenance commands such as ANALYZE and VACUUM."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html
  - id: queue-time
    text: "Query execution time excludes time waiting in a WLM queue; query queue time measures that waiting separately."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html
  - id: reboot
    text: "Dynamic WLM properties apply without a reboot and static ones need one; switching between automatic and manual WLM is static, and query monitoring rule changes apply without a restart."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-dynamic-properties.html
  - id: usage-limit
    text: "A usage limit can cap concurrency scaling time on a cluster per day, week or month, and on breach can log, emit a metric or disable the feature."
    source: https://docs.aws.amazon.com/redshift/latest/APIReference/API_CreateUsageLimit.html
cards:
  - id: redshift-044
    q: "Amazon Redshift dashboard queries compete with ETL. How can WLM express their relative importance?"
    a: "Route workloads to separate automatic WLM queues and set queue priorities. Redshift manages memory and concurrency."
    facts: [routing, auto]
  - id: redshift-045
    q: "Which Amazon Redshift WLM mode requires queue memory and concurrency to be configured explicitly?"
    a: "Manual WLM. Automatic WLM adjusts both based on workload needs."
    facts: [manual, auto]
  - id: redshift-046
    q: "Amazon Redshift short SELECT queries wait behind long queries. Which feature gives short queries dedicated execution space?"
    a: "Short query acceleration, which selects short queries for priority execution."
    facts: [sqa]
  - id: redshift-047
    q: "Many Amazon Redshift dashboard queries are queued during a usage spike. What feature adds capacity for eligible queries?"
    a: "Enable concurrency scaling on their WLM queue. It sends eligible work to additional clusters."
    facts: [scaling]
  - id: redshift-048
    q: "Will Amazon Redshift concurrency scaling run an UPDATE on an ALL-distributed target?"
    a: "No. Concurrency scaling write support excludes targets with ALL distribution."
    facts: [scaling-writes]
    trap: true
  - id: redshift-049
    q: "Can an Amazon Redshift automatic WLM monitoring rule hop a query to another queue?"
    a: "No. Hop belongs to manual WLM; automatic WLM can change query priority."
    facts: [qmr]
    trap: true
  - id: redshift-050
    q: "Can an Amazon Redshift query monitoring rule abort stop a long COPY command?"
    a: "No. The abort action excludes COPY and maintenance operations such as ANALYZE and VACUUM."
    facts: [qmr-exceptions]
    trap: true
  - id: redshift-051
    q: "An Amazon Redshift query spends most elapsed time queued. Which metric separates this from execution?"
    a: "Query queue time measures the wait; execution time excludes it. Inspect queue allocation and concurrency before focusing on execution alone."
    facts: [queue-time, auto]
  - id: redshift-121
    q: "Amazon Redshift concurrency scaling costs must be capped each month. What should be set?"
    a: "A usage limit on concurrency scaling time, with the disable action to enforce it.\nLog and emit-metric actions do not turn the feature off."
    facts: [usage-limit, scaling-charge]
  - id: redshift-122
    q: "Does every Amazon Redshift WLM configuration change need a cluster reboot?"
    a: "No. Only static properties do. Dynamic ones apply without a reboot.\nSwitching between automatic and manual WLM is static."
    facts: [reboot]
    trap: true
---
Amazon Redshift workload management (WLM) controls which queries receive resources. Separate queue waiting from query execution before choosing a remedy.

### How it works

1. Route ETL, reporting and other workloads by database role, user group or query label.
2. Use automatic WLM priorities to express importance; use manual WLM when queue memory and concurrency must be explicit.
3. Let short query acceleration handle selected short queries. Enable concurrency scaling for queues with bursts of eligible work.
4. Cap concurrency scaling spend with a usage limit.
5. Set query monitoring rules for runtime boundaries, checking which actions apply to the WLM mode and command.

| Control | Purpose | Boundary |
| --- | --- | --- |
| Automatic WLM | Allocate memory and concurrency | Uses queue priorities |
| SQA | Advance selected short queries | Does not select every query |
| Concurrency scaling | Add concurrent query capacity | Eligibility restrictions apply |
| Monitoring rules | React to measured thresholds | COPY cannot be aborted by QMR |

### Exam cues

- If the question says many eligible queries are waiting, think concurrency scaling, because it adds capacity for concurrent work.
- If the question says tiny queries wait behind large ones, think short query acceleration, because it gives selected short queries dedicated execution space.

### Remember

- Automatic WLM supports up to eight queues.
- Changing between automatic and manual WLM requires reboot; dynamic properties do not.
- Concurrency scaling: one hour of free credit accumulates per 24 hours of a running cluster.
- Queue time and execution time measure different parts of elapsed time.

> **Trap:** Concurrency scaling targets concurrent demand. A long execution time alone does not establish that more concurrency is the remedy.
