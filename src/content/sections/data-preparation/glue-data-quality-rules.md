---
title: AWS Glue Data Quality
level: associate
order: 30
facts:
  - id: dqdl
    text: AWS Glue Data Quality uses the case-sensitive Data Quality Definition Language (DQDL); rule types include IsComplete, IsUnique, ColumnValues, RowCount, Completeness, Uniqueness and CustomSQL.
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: entry-points
    text: "Glue Data Quality evaluates cataloged data at rest or data inside ETL jobs, which can filter bad data before loading; rule recommendations exist only for the Data Catalog entry point."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: quality-score
    text: The AWS Glue Data Quality score measures the percentage of evaluated quality rules that pass.
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: transform
    text: The Evaluate Data Quality node in AWS Glue Studio integrates quality evaluation into a visual job, with actions and output options configured for its results.
    source: https://docs.aws.amazon.com/glue/latest/dg/data-quality-gs-studio.html
  - id: row-results
    text: Identifying records that failed AWS Glue Data Quality checks is supported in ETL jobs, but not in Data Catalog evaluations; failed records can be isolated for correction.
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: analyzer
    text: AWS Glue Data Quality analyzers collect statistics without asserting a condition, while rules can evaluate conditions and support actions such as stopping or continuing a job.
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: anomaly-history
    text: AWS Glue Data Quality anomaly detection learns from historical statistics and needs at least three data points; anomaly observations alone do not change the quality score.
    source: https://docs.aws.amazon.com/glue/latest/dg/data-quality-anomaly-detection.html
  - id: catalog-anomalies
    text: Since July 2026, AWS Glue Data Quality supports anomaly detection for Data Catalog tables; evaluation runs enable it with ObservationScope set to ALL.
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: events
    text: "Evaluations send EventBridge events with source aws.glue-dataquality for targets such as SNS or Lambda, only while Publish metrics to Amazon CloudWatch stays enabled."
    source: https://docs.aws.amazon.com/glue/latest/dg/data-quality-alerts.html
  - id: actions
    text: "On ruleset failure, a Glue job can continue (the default), fail after loading data to the target, or fail without loading the target data."
    source: https://docs.aws.amazon.com/glue/latest/dg/tutorial-data-quality.html
  - id: referential
    text: "The ReferentialIntegrity rule checks how far values in the primary dataset's columns are a subset of values in a reference dataset."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ReferentialIntegrity.html
  - id: dataset-match
    text: "The DatasetMatch rule joins the primary and a reference dataset on unique, non-null keys and checks how much of the data matches."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-DatasetMatch.html
cards:
  - id: data-preparation-017
    q: An AWS Glue pipeline must check records before loading them. Where should AWS Glue Data Quality run?
    a: In the ETL job, using an Evaluate Data Quality node or ETL scripting. This entry point can filter bad records before loading.
    facts: ["entry-points", "transform"]
  - id: data-preparation-018
    q: An AWS Glue Data Quality run reports that most rules passed. Does its score measure the percentage of valid records?
    a: No. The score is the percentage of quality rules that passed.
    trap: true
    facts: ["quality-score"]
  - id: data-preparation-019
    q: Which AWS Glue Data Quality entry point recommends an initial ruleset from cataloged data?
    a: The Data Catalog entry point. Recommendations are not supported in ETL jobs.
    facts: ["entry-points"]
  - id: data-preparation-020
    q: An AWS Glue Data Quality evaluation must identify failed records for isolation. Is a Data Catalog evaluation sufficient?
    a: No. Use the ETL entry point for failed-record identification.
    trap: true
    facts: ["row-results"]
  - id: data-preparation-021
    q: An AWS Glue Data Quality pipeline needs statistics before an acceptance threshold is known. What should it configure?
    a: An analyzer. It gathers statistics without asserting a pass condition.
    facts: ["analyzer"]
  - id: data-preparation-022
    q: An AWS Glue Data Quality anomaly observation appears. Does that observation automatically reduce the quality score?
    a: No. Anomaly observations alone do not affect the score, which measures rule passes.
    trap: true
    facts: ["anomaly-history", "quality-score"]
  - id: data-preparation-023
    q: AWS Glue Data Quality notifications stopped after CloudWatch metric publishing was disabled. What setting should be restored?
    a: Publish metrics to Amazon CloudWatch. EventBridge publishing depends on that option remaining enabled.
    facts: ["events"]
  - id: data-preparation-024
    q: Can AWS Glue Data Quality detect anomalies on Data Catalog tables?
    a: Yes. Support arrived in July 2026; enable it with ObservationScope set to ALL.
    facts: ["catalog-anomalies"]
  - id: data-preparation-069
    q: "Failed quality checks in an AWS Glue job must keep any data from reaching the target. Which action fits?"
    a: "Fail job without loading to target data. The default lets the job finish despite failures."
    facts: ["actions"]
  - id: data-preparation-070
    q: "An AWS Glue job must confirm that a target matches its source row for row by key. Which DQDL rule fits: ReferentialIntegrity or DatasetMatch?"
    a: "DatasetMatch. ReferentialIntegrity only checks that values exist in a reference set."
    facts: ["dataset-match", "referential"]
---
AWS Glue Data Quality puts acceptance checks into catalog monitoring and ETL pipelines. DQDL defines the conditions; evaluation results show which rules pass and support decisions about the next pipeline action.

### How it works

1. Choose catalog evaluation for data at rest or an ETL node for checks during processing.
2. Write DQDL rules, or use Data Catalog recommendations as a starting point. DQDL names and syntax are case sensitive.
3. Configure what a failed ruleset does: continue, or fail after or without loading. Use ReferentialIntegrity for lookups and DatasetMatch to compare two datasets. Configure outputs. Use the ETL entry point when failed records must be isolated for correction.
4. Review rule results and the quality score. Keep metric publishing enabled when routing evaluation events through EventBridge.

| Requirement | Feature |
|---|---|
| Evaluate acceptance conditions | DQDL rules |
| Gather statistics without a pass condition | Analyzers |
| Detect departures from historical statistics | Anomaly detection |
| Identify failed records | ETL evaluation |

### Exam cues

- If the question says reject bad records before a load, think ETL evaluation, because it supports filtering and failed-record identification.
- If the question says discover starting rules from a table, think Data Catalog recommendations, because that entry point supports recommendations.
- If the question says historical statistics changed unexpectedly, think anomaly detection, because it learns from prior data points.

### Remember

- Quality score measures passed rules, not accepted rows.
- Anomaly detection needs at least three data points.
- Data Catalog anomaly detection has been supported since July 2026.
- EventBridge source is `aws.glue-dataquality`.

> **Trap:** An anomaly observation does not automatically lower the quality score. Rules and observations represent different results.
