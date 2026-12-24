---
title: "Finding slow queries in logs and metrics"
level: associate
order: 1015
facts:
  - id: families
    text: "STL views hold history from logs on disk, and STV tables are in-memory snapshots of the current system data; SVL views describe queries on the main cluster, and SVCS views add the concurrency scaling clusters."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm_chap_system-tables.html
  - id: sys-both
    text: "SYS monitoring views cover provisioned clusters and Serverless workgroups."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm_chap_system-tables.html
  - id: svv
    text: "SVV views contain information about Redshift database objects."
    source: https://docs.aws.amazon.com/redshift/latest/dg/svv_views.html
  - id: retention
    text: "STL views keep seven days of log history; copy the rows to other tables or unload them to S3 to keep them longer."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm_chap_system-tables.html
  - id: stl-query
    text: "STL_QUERY holds the text, start time and end time of each query on a provisioned cluster; the time between them includes queuing and execution. AWS recommends the SYS_QUERY_HISTORY view instead."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_STL_QUERY.html
  - id: sys-history
    text: "SYS_QUERY_HISTORY shows running and finished user queries with their start and end, and elapsed, queue and execution time in separate columns."
    source: https://docs.aws.amazon.com/redshift/latest/dg/SYS_QUERY_HISTORY.html
  - id: stl-wlm
    text: "STL_WLM_QUERY records each attempt to run a query in a WLM queue, including the total time it spent in the queue."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_STL_WLM_QUERY.html
  - id: cloudwatch
    text: "Redshift publishes cluster and node metrics to CloudWatch, such as CPUUtilization, ReadIOPS and WriteIOPS, at 1-minute intervals unless stated otherwise."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/metrics-listing.html
cards:
  - id: redshift-173
    q: "Which Amazon Redshift system view lists user queries with separate elapsed, queue and execution times?"
    a: "`SYS_QUERY_HISTORY`. It covers running and finished queries."
    facts: [sys-history]
  - id: redshift-174
    q: "On a provisioned Amazon Redshift cluster, how can `STL_QUERY` show the longest queries of yesterday?"
    a: "Subtract the start time from the end time of each query and sort by the result.\nThat time includes waiting in the queue."
    facts: [stl-query]
  - id: redshift-175
    q: "An operator needs the Amazon Redshift queries that ran last night. Why are STV tables the wrong place?"
    a: "STV tables are snapshots of the current state. History is in **STL** or **SYS** views."
    trap: true
    facts: [families, sys-both]
  - id: redshift-176
    q: "An audit needs 90 days of Amazon Redshift query history from STL views. What must be set up?"
    a: "A regular copy of the rows to other tables or an UNLOAD to S3. STL views keep only **seven days**."
    facts: [retention]
  - id: redshift-177
    q: "Which Amazon Redshift view shows how long each attempt to run a query waited in a WLM queue on a provisioned cluster?"
    a: "`STL_WLM_QUERY`, with the total queue time of each attempt."
    facts: [stl-wlm]
  - id: redshift-178
    q: "A team wants an alarm when CPU on an Amazon Redshift node stays high. System view or CloudWatch?"
    a: "**CloudWatch**. Redshift publishes CPUUtilization there per cluster and per node, so an alarm can use it.\nSystem views are for the details of each query."
    facts: [cloudwatch]
---
Amazon Redshift keeps a record of what ran, how long it waited and how busy the cluster was. The prefix of a system view tells you what it holds: history, current state or metadata.

### How it works

1. Look at CloudWatch metrics to see whether the whole cluster or one node is busy.
2. List the longest queries in SYS_QUERY_HISTORY, or in STL_QUERY on a provisioned cluster.
3. Split the elapsed time into waiting and running. A long wait points to workload management (WLM), a long run points to the query or the table design.
4. Copy the log rows elsewhere if you need more than seven days of history.

| Prefix | What it holds | Works on |
| --- | --- | --- |
| SYS | Query and workload monitoring | Provisioned and Serverless |
| STL | History from logs on disk | Provisioned |
| STV | Snapshot of the current state in memory | Provisioned |
| SVL | Query details of the main cluster | Provisioned |
| SVCS | Query details, concurrency scaling clusters included | Provisioned |
| SVV | Database objects such as tables and permissions | Metadata, not query history |

### Exam cues

- If the question says find the longest-running queries, think SYS_QUERY_HISTORY, or STL_QUERY on a provisioned cluster, because both hold the start and end of each query.
- If the question says CPU or IOPS of the cluster over time, think CloudWatch metrics, because system views describe queries.
- If the question says what is running right now on a provisioned cluster, think STV tables, because they show the current state.

### Remember

- STL keeps seven days.
- SYS works on provisioned and Serverless.
- CloudWatch metrics come every minute unless stated otherwise.

> **Trap:** STV tables show only what is happening now. A question about last night needs STL or SYS views.
