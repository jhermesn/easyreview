---
title: Lineage and quality in the catalog
level: associate
order: 30
facts:
  - id: lineage
    text: Lineage in SageMaker Unified Studio is OpenLineage-compatible and traces data origins, transformations and consumption, including who subscribes to an asset.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage.html
  - id: auto
    text: Lineage is captured automatically from sources such as AWS Glue and Amazon Redshift and from tools such as Visual ETL and notebooks.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-support.html
  - id: enable
    text: Creating a data connection does not by itself turn on lineage capture, which is enabled in the data source settings.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-automate-capture-from-data-connections.html
  - id: api
    text: The PostLineageEvent API accepts OpenLineage run events, so your own jobs can publish lineage.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-apis.html
  - id: asset-link
    text: A lineage graph is visible only when at least one of its nodes is an asset, linked by the same source identifier.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-lineage-troubleshooting.html
  - id: uses
    text: Lineage supports impact analysis of pipeline changes and tracing a quality problem back to its source, down to columns.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-support.html
  - id: history
    text: Lineage is versioned with each event, so you can see it as it was at a point in time.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-support.html
  - id: quality
    text: The Data quality tab of a catalog table runs DQDL rulesets on demand or on a schedule and tracks a quality score.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-quality-catalog.html
  - id: external
    text: Results from your own Glue jobs or other quality tools can be posted to a table's asset with PostTimeSeriesDataPoints, and only results with rules count toward the score.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/dq-catalog-publish-results.html
  - id: cloudtrail
    text: CloudTrail records actions taken by users, roles and AWS services as events.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
  - id: ml-lineage
    text: SageMaker ML Lineage Tracking records the steps of an ML workflow from data preparation to model deployment.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html
  - id: dz-base
    text: SageMaker Catalog is built on Amazon DataZone.
    source: https://aws.amazon.com/sagemaker/catalog/
  - id: dz-glue-quality
    text: "With data quality enabled on its AWS Glue data source, Amazon DataZone imports AWS Glue Data Quality scores each time the source runs, on demand or on a schedule, and shows them on the catalog asset."
    source: https://docs.aws.amazon.com/datazone/latest/userguide/datazone-data-quality.html
  - id: dz-other-quality
    text: "In the DataZone data portal, data quality can be enabled only for AWS Glue assets. Metrics for custom asset types come in through the DataZone APIs."
    source: https://docs.aws.amazon.com/datazone/latest/userguide/datazone-data-quality.html
cards:
  - id: sagemaker-unified-studio-017
    q: Before dropping a column, a team must find which downstream datasets and consumers it feeds. What in SageMaker Unified Studio helps?
    a: "**Data lineage**, down to columns.\nUse it for impact analysis."
    facts: [uses, lineage]
  - id: sagemaker-unified-studio-018
    q: A custom Spark job outside SageMaker Unified Studio must appear in its lineage graph. How?
    a: "Send **OpenLineage run events** with `PostLineageEvent`."
    facts: [api]
  - id: sagemaker-unified-studio-019
    q: Lineage events were posted to SageMaker Unified Studio, but no graph appears on any asset page. What is a likely cause?
    a: "No node is linked to an **asset**.\nThe source identifier of a dataset node must match the asset's."
    trap: true
    facts: [asset-link]
  - id: sagemaker-unified-studio-020
    q: An auditor asks which IAM principal called an API, and a data engineer asks how a table was derived. Which tool answers each?
    a: "**CloudTrail** for the API caller, **data lineage** for the derivation."
    facts: [cloudtrail, lineage]
  - id: sagemaker-unified-studio-021
    q: A consumer wants to judge a table's quality in SageMaker Catalog before subscribing. What should the producer set up?
    a: "Rulesets on the **Data quality** tab, run on a schedule.\nThe table then carries a quality score."
    facts: [quality]
  - id: sagemaker-unified-studio-022
    q: A team validates data in its own AWS Glue jobs and wants the results shown on the SageMaker Catalog table. What should the jobs do?
    a: "Post them with **`PostTimeSeriesDataPoints`** to the table's asset."
    facts: [external]
  - id: sagemaker-unified-studio-023
    q: A team posts only profiling analyzers, with no rules, to a SageMaker Catalog table. Will the quality score change?
    a: "No. Only results that contain **rules** count."
    trap: true
    facts: [external]
  - id: sagemaker-unified-studio-024
    q: A new AWS Glue connection was added in SageMaker Unified Studio, but no lineage is captured from it. What should be checked?
    a: "That **lineage capture is enabled** in the data source settings.\nA connection does not turn it on."
    trap: true
    facts: [enable, auto]
  - id: sagemaker-unified-studio-034
    q: "AWS Glue Data Quality already scores a table, and the scores must appear on its Amazon DataZone asset with the least effort. What should be configured?"
    a: "Enable data quality on the AWS Glue data source in Amazon DataZone and run it on a schedule. No custom code is needed for AWS Glue assets."
    facts: [dz-glue-quality, dz-other-quality]
---
Lineage answers where a table came from and who depends on it. Quality scores answer whether it is good enough to use. Both sit beside the asset in the catalog.

### How it works

1. Sources and tools emit lineage events, or your jobs send them by API.
2. Dataset nodes link to assets by source identifier.
3. The asset page shows the graph, with history.
4. Quality rulesets run on the table, or outside jobs post their results. SageMaker Catalog is built on Amazon DataZone, which also has its own data portal. There, an AWS Glue data source with data quality enabled imports the scores for you.

| Question | Tool |
|---|---|
| How did this data flow | Data lineage |
| Who called this API | CloudTrail |
| Which data and job made this model | SageMaker ML lineage |
| Is this table good enough | Data quality score |

### Exam cues

- If the question says impact of a change or root cause of a bad number, think data lineage.
- If the question says lineage from jobs the service does not capture, think the OpenLineage API.
- If the question says show quality to consumers, think quality tab or posted results.
- If the question says show AWS Glue Data Quality scores in Amazon DataZone, think the data quality setting of the Glue data source, because each run imports the scores.

### Remember

- Lineage follows OpenLineage.
- At least one node must be an asset for the graph to show.
- Only rule results count toward the quality score.

> **Trap:** A missing edge does not prove there is no dependency. The job may simply not send events.
