---
title: "Query tuning and system views"
level: associate
order: 1010
facts:
  - id: explain
    text: "EXPLAIN shows a plan without running the query; its costs compare operations within a plan and do not predict elapsed time or meaningfully compare separate plans."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-the-query-plan.html
  - id: estimates
    text: "Plan row counts depend on ANALYZE statistics; older statistics make estimates less reliable and refreshing statistics can change the plan."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-the-query-plan.html
  - id: movement
    text: "DS_DIST_NONE (collocated rows) and DS_DIST_ALL_NONE (inner table already on every node) need no redistribution; DS_BCAST_INNER broadcasts the whole inner table and DS_DIST_BOTH redistributes both tables."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-the-query-plan.html
  - id: merge-join
    text: "Merge join is typically fastest for eligible joins when join columns are distribution and sort keys and each table is less than 20 percent unsorted; it is not used for full joins."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-the-query-plan.html
  - id: hash-loop
    text: "Hash joins serve many inner and outer joins; nested loops, the least efficient type, mainly serve cross joins and some inequality joins; the optimizer picks inner and outer tables from statistics, not FROM order."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-the-query-plan.html
  - id: sys
    text: "SYS monitoring views support provisioned and Serverless warehouses; STL and STV belong to provisioned monitoring."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm_chap_system-tables.html
  - id: query-ids
    text: "SYS query_id tracks the submitted query while provisioned log query identifiers track child queries, so values differ between the view families."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm_chap_system-tables.html
  - id: compile
    text: "The execution engine compiles query segments for compute nodes; the first execution includes compilation overhead, so AWS recommends comparing second executions when benchmarking."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c-query-planning.html
  - id: spill
    text: "When query work exceeds available RAM, execution can write intermediate results to disk; query monitoring metrics expose this spill."
    source: https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html
  - id: cache
    text: "Result caching is on by default; a cached result is reused when conditions hold, including unchanged tables, a syntactically matching query, no functions such as GETDATE and no Spectrum external tables."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_challenges_achieving_high_performance_queries.html
  - id: design
    text: "AWS advises selecting only needed columns, avoiding functions in predicates, and reducing disk spill by filtering early, pre-aggregating and splitting large queries with temporary tables."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_designing-queries-best-practices.html
  - id: commits
    text: "STL_COMMIT_STATS shows how much of a transaction was spent committing and how much commit queuing occurred."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_STL_COMMIT_STATS.html
cards:
  - id: redshift-100
    q: "Does an Amazon Redshift EXPLAIN cost of 500 predict a 500-millisecond runtime?"
    a: "No. Cost is relative within a plan, not a duration or a reliable comparison between separate plans."
    facts: [explain]
    trap: true
  - id: redshift-101
    q: "Amazon Redshift EXPLAIN reports DS_DIST_BOTH for a large join. What is moving?"
    a: "Rows from both tables are redistributed. Inspect distribution choices and the join workload."
    facts: [movement]
  - id: redshift-102
    q: "How do Amazon Redshift DS_DIST_NONE and DS_DIST_ALL_NONE avoid redistribution?"
    a: "DS_DIST_NONE uses collocated rows; DS_DIST_ALL_NONE uses an inner table already copied to every node through ALL distribution."
    facts: [movement]
  - id: redshift-103
    q: "Does an Amazon Redshift nested loop always prove a missing join condition?"
    a: "No. Cross joins and some inequality joins use nested loops. Check whether the join condition matches the intended result."
    facts: [hash-loop]
    trap: true
  - id: redshift-104
    q: "Amazon Redshift tables share distribution and sort join keys but are heavily unsorted. Is merge join guaranteed?"
    a: "No. Documented merge-join eligibility includes less than 20 percent unsorted rows and excludes full joins."
    facts: [merge-join]
    trap: true
  - id: redshift-105
    q: "Does the first table listed in an Amazon Redshift FROM clause determine the inner join table?"
    a: "No. The optimizer chooses using statistics."
    facts: [hash-loop]
    trap: true
  - id: redshift-106
    q: "An Amazon Redshift monitoring query must work on provisioned and Serverless warehouses. Which view family fits?"
    a: "SYS monitoring views. Provisioned-only STL and STV queries need migration."
    facts: [sys]
  - id: redshift-107
    q: "Why can one submitted Amazon Redshift query have different identifiers in SYS and provisioned log views?"
    a: "SYS tracks the submitted query, while provisioned logs can track multiple child queries produced by rewriting."
    facts: [query-ids]
  - id: redshift-144
    q: "An Amazon Redshift query with GETDATE runs again on unchanged tables. Will the result cache answer it?"
    a: "No. A function that must be evaluated on each run, such as GETDATE, prevents reuse."
    facts: [cache]
    trap: true
  - id: redshift-145
    q: "An Amazon Redshift query spills to disk while reading every column and filtering late. What query changes does AWS advise?"
    a: "Select only needed columns and filter early.\nPre-aggregate, or split the query into steps with temporary tables."
    facts: [design, spill]
---
Amazon Redshift query tuning starts with a plan and runtime evidence. Use EXPLAIN to identify expensive operations and system views to understand what the execution actually did.

### How it works

1. Read EXPLAIN without treating its relative costs as timing measurements. Check the reliability of row estimates.
2. Inspect redistribution labels and join operators. Evaluate broadcast size, collocation and sortedness before changing layout.
3. Account for compilation overhead when comparing executions. Use SYS monitoring views for common provisioned and Serverless diagnostics, keeping parent and child query identifiers distinct.
4. Reduce disk spill by filtering early, selecting fewer columns and keeping functions out of predicates, then compare runtime behavior.

| Plan label | Meaning | Diagnostic question |
| --- | --- | --- |
| DS_DIST_NONE | Rows already collocated | Are join keys aligned? |
| DS_DIST_ALL_NONE | Inner table already on every node | Is ALL replication appropriate? |
| DS_BCAST_INNER | Whole inner table broadcast | Is the inner input small after filters? |
| DS_DIST_BOTH | Both inputs redistributed | Can layout reduce movement? |

### Exam cues

- If the question says both join inputs move between nodes, think DS_DIST_BOTH, because both tables are redistributed.
- If the question says a monitoring query must survive migration to Serverless, think SYS views, because they cover both deployment models.

### Remember

- EXPLAIN does not execute the query.
- Merge join eligibility includes less than 20 percent unsorted rows.
- FROM order does not choose the inner table.
- Result caching is on by default; GETDATE and Spectrum tables prevent reuse.
- STL_COMMIT_STATS shows commit time and queuing on provisioned clusters.

> **Trap:** A nested loop can be valid for an inequality join. Its presence is a reason to inspect the query, not proof that a join condition is missing.
