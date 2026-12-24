---
title: Analytics and reports from AI logs
level: professional
order: 60
facts:
  - id: s3-query
    text: Model invocation logs in S3 are gzipped JSON files that can be queried with Athena and catalogued with AWS Glue for ETL.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: projection
    text: Athena partition projection computes partition locations from table properties, which speeds up highly partitioned tables and removes manual partition management.
    source: https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html
  - id: parquet
    text: Columnar formats such as Parquet let Athena read only the blocks it needs, and raw data can be converted with a CREATE TABLE AS SELECT query.
    source: https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html
  - id: cost
    text: Cost estimated from invocation log token counts can be grouped by request metadata such as team, but it is an estimate and not the bill.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html
  - id: quick
    text: AWS Quick Sight can create datasets on Athena data.
    source: https://docs.aws.amazon.com/quicksuite/latest/userguide/create-a-data-set-athena.html
  - id: rls
    text: In Quick Enterprise edition, row-level security limits the dataset rows that each reader or group can see.
    source: https://docs.aws.amazon.com/quicksuite/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: reports
    text: Quick Sight Enterprise edition emails scheduled dashboard reports to subscribers, with each recipient's row-level permissions applied.
    source: https://docs.aws.amazon.com/quicksuite/latest/userguide/sending-reports.html
  - id: alerts
    text: Quick Sight threshold alerts on KPI, gauge, table and pivot visuals send email when a value crosses the threshold.
    source: https://docs.aws.amazon.com/quicksuite/latest/userguide/threshold-alerts.html
  - id: scheduler
    text: EventBridge Scheduler invokes target API operations on cron or rate schedules.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/using-eventbridge-scheduler.html
  - id: pii
    text: The AWS Glue Detect PII transform can mask or remove personal data in an ETL job.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: log-content
    text: "Bedrock model invocation logs can hold the request, the response and metadata such as token counts for the calls in an account and Region."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
cards:
  - id: genai-observability-043
    q: A team must report months of model invocation logs from S3 by model and feature with SQL, without running servers. Which path fits?
    a: |-
      Catalog the logs in **AWS Glue** and query them with **Athena**.
      CloudWatch suits recent minutes and alarms better.
    facts: [s3-query]
  - id: genai-observability-044
    q: Athena queries over model invocation logs in Amazon S3 scan too much data. Which two changes to the table reduce the work?
    a: |-
      **Partition by date** and convert the JSON to **Parquet**.
      Queries then skip partitions and unneeded blocks.
    facts: [projection, parquet]
  - id: genai-observability-045
    q: Several teams share one Quick Sight dashboard of model usage, and each must see only its own rows. What should be configured?
    a: |-
      **Row-level security** on the dataset.
      One dashboard serves all teams without copies.
    facts: [rls]
  - id: genai-observability-046
    q: Managers want a weekly email of a Quick Sight dashboard about AI usage. Is custom code needed?
    a: |-
      No. Schedule an **email report** in Quick Sight Enterprise edition.
    facts: [reports]
  - id: genai-observability-047
    q: A team wants its own weekly text summary of model quality, written by code from Athena results and sent to a topic. How is it started?
    a: |-
      An **EventBridge Scheduler** schedule that invokes a Lambda function.
      The function queries the data and publishes to Amazon SNS.
    facts: [scheduler]
  - id: genai-observability-048
    q: Model invocation logs with customer text feed an analytics table that many analysts read. What should happen on the way?
    a: |-
      Mask or remove personal data in the **ETL job**, for example with Glue Detect PII.
      Clean the data before it reaches the table, not in each report.
    facts: [pii, s3-query]
  - id: genai-observability-049
    q: Finance wants cost per team from Amazon Bedrock invocation logs to equal the invoice. Can token counts multiplied by list prices promise that?
    a: |-
      No. That is an **estimate**.
      Discounts and commitments are not in it unless you model them.
    trap: true
    facts: [cost]
  - id: genai-observability-066
    q: "A team wants to cut the cost of its Amazon Bedrock calls and does not know where to start. What should it study first?"
    a: "The **model invocation logs**.\n- Repeated prompt parts point to caching.\n- Work nobody waits for points to batch.\n- Context the answers do not use points to better retrieval."
    facts: [log-content, cost]
---
Alarms watch the last minutes. Reports answer questions over months: who uses the most tokens, what it costs and whether quality moves.

### How it works

1. Keep invocation logs and evaluation results in S3.
2. Define the table in Glue, partition by date and convert to Parquet, removing personal text.
3. Query with Athena and join business tables by request ID.
4. Publish in Quick Sight with row-level security, scheduled reports and alerts.

| Question | Data |
|---|---|
| Which template grew? | Prompt and answer lengths over time |
| What does each tenant cost? | Tokens by request metadata |
| Is a model version worse? | Evaluation results by model and version |
| What do people ask about? | Grouped subjects |

A report for managers shows the trend, cost per case, risk and the decision needed. A report for engineers shows the worst examples.

### Exam cues

- If the question says SQL over long history in S3, think Athena.
- If the question says find where tokens are wasted, think invocation logs first, because they show the real requests.
- If the question says each team sees its own data, think row-level security.
- If the question says mail stakeholders on a schedule, think Quick Sight email reports before custom code.
- If the question says minutes and alarms, think CloudWatch, not Athena.

### Remember

- Invocation logs in S3 are gzipped JSON.
- Parquet and date partitions cut what Athena reads.
- Row-level security and email reports need Enterprise edition.

> **Trap:** Token counts times list price is an estimate, not the bill.
