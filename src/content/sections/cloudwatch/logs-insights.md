---
title: Logs Insights
level: associate
order: 90
facts:
  - id: insights-purpose
    text: CloudWatch Logs Insights interactively searches and analyzes stored CloudWatch log events.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html#AnalyzingLogData
  - id: insights-fields
    text: Logs Insights automatically discovers fields in supported AWS service logs and JSON
      application logs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html#AnalyzingLogData
  - id: insights-cost
    text: Logs Insights charges depend on data scanned regardless of query language.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html#AnalyzingLogData
  - id: insights-index
    text: Field indexes can reduce scan volume and improve query performance.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html#AnalyzingLogData
  - id: insights-ql
    text: Logs Insights QL pipes commands such as fields, filter, stats, and sort to select, restrict,
      aggregate, and order events.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html#CWL_QuerySyntax
  - id: insights-dashboard
    text: Logs Insights query results can be added to a CloudWatch dashboard.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html#AnalyzingLogData
  - id: insights-scheduled
    text: CloudWatch scheduled queries run log queries on a schedule and can deliver results to Amazon S3.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/ScheduledQueries.html#ScheduledQueries
  - id: filter-history
    text: A newly created metric filter does not process historical events.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html#MonitoringLogData
  - id: contributor-insights
    text: CloudWatch Contributor Insights rules analyze structured log events and rank contributors by a field, such as the instance or IP producing errors; use AWS sample rules or define custom rules and filters.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html
  - id: insight-metric
    text: Metric math's INSIGHT_RULE_METRIC function turns a Contributor Insights rule into a metric, so an alarm can fire, for example, when the top contributor's share of the total is too high.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html
  - id: log-anomaly-detection
    text: "CloudWatch Logs can learn normal log patterns and flag deviations with a continuous log anomaly detector or an on-demand Logs Insights anomaly detection query."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/LogsAnomalyDetection.html
  - id: insights-percentile
    text: "Logs Insights QL can calculate percentiles with pct."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html#CWL_QuerySyntax-stats-functions
  - id: insights-time-bins
    text: "Logs Insights QL can group results into time intervals with bin for visualization."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html#CWL_Insights-Visualizing-TimeSeries
  - id: insights-count-by-field
    text: "Logs Insights QL stats count can group event counts by a selected field."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html#CWL_Insights-Visualizing-ByFields
  - id: insights-log-alarm
    text: "A CloudWatch log alarm evaluates scheduled Logs Insights query results and invokes configured actions when its threshold is breached."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-log.html
  - id: insights-opensearch-sql
    text: "CloudWatch Logs Insights supports OpenSearch SQL queries against CloudWatch Logs."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html
cards:
  - id: cloudwatch-014
    q: A team wants the error count in CloudWatch logs from last week. Will a newly created metric
      filter count those stored events?
    a: No. Query the stored events with Logs Insights. Metric filters start publishing only for events
      after filter creation.
    trap: true
    facts:
      - insights-purpose
      - filter-history
  - id: cloudwatch-069
    q: CloudWatch Logs Insights investigations scan too much data. What can reduce the scan volume?
    a: Create field indexes for frequently queried fields and limit the groups and time range being
      investigated. Indexes let Logs Insights skip irrelevant data.
    facts:
      - insights-index
      - insights-cost
  - id: cloudwatch-093
    q: A team needs a CloudWatch Logs Insights query to run regularly and save results in Amazon S3. What feature fits?
    a: Use a scheduled query with an S3 destination.
    facts: [insights-scheduled]
  - id: cloudwatch-115
    q: A team must find which EC2 instance produces the most error log lines and alarm when one instance causes over half of them. What fits?
    a: A CloudWatch Contributor Insights rule on the logs, plus an alarm on INSIGHT_RULE_METRIC comparing the top contributor with the total.
    facts: [contributor-insights, insight-metric]
  - id: cloudwatch-130
    q: "A team wants CloudWatch Logs to find unusual log patterns without writing a rule for each error. Which feature fits?"
    a: "Log anomaly detection. Use a detector for continuous monitoring or a Logs Insights anomaly detection query for an investigation."
    facts: [log-anomaly-detection]
  - id: cloudwatch-146
    q: "A team needs Amazon CloudWatch to rank client IP addresses producing errors. Must it write every Contributor Insights rule from scratch?"
    a: "No. Use an AWS sample rule where suitable, or define a custom rule using the relevant log fields and filters."
    facts: [contributor-insights]
  - id: cloudwatch-171
    q: "How can CloudWatch Logs Insights show request latency percentiles over time?"
    a: "Use stats with pct and bin to calculate percentiles in time intervals, then visualize the results."
    facts: [insights-percentile, insights-time-bins]
  - id: cloudwatch-172
    q: "How can a CloudWatch alarm act on a Logs Insights query without a metric filter?"
    a: "Create a log alarm. It evaluates a scheduled query and runs configured actions when its threshold is breached."
    facts: [insights-log-alarm]
---
CloudWatch Logs Insights searches stored log events to answer questions about past behavior. Use it when the evidence is already in the logs and a newly created metric filter would start too late.

### How it works

1. Choose the log groups and time range for the investigation.
2. Select a query language to specify how to select and combine records.
3. With Logs Insights QL, use `fields` to select fields, `filter` to restrict events, `stats` to calculate aggregates, and `sort` to order results. Pipes pass results between commands.
4. Use automatically discovered fields in supported logs and JSON. Field indexes, lookup structures for selected fields, can reduce how much data a query scans.
5. Inspect results or add a query to a dashboard for repeated viewing.
6. Use a scheduled query to run log analysis regularly and deliver results to a destination such as Amazon S3.
7. For unexpected log patterns, use log anomaly detection. A detector monitors continuously; a Logs Insights anomaly detection query analyzes logs on demand.
8. To rank sources such as error-producing IP addresses, use Contributor Insights. Choose an AWS sample rule or define the contributor fields and filters yourself.

### Exam cues

- If the question says count log events by a field or plot a percentile over time, think stats with count or pct and bin, because Logs Insights groups the results.
- If the question says alert on scheduled log query results, think a CloudWatch log alarm, because it evaluates those results and runs configured actions.
- If the question says query CloudWatch Logs using SQL, think OpenSearch SQL in Logs Insights, because it is a supported query language.
- If the question says identify the IP addresses generating the most errors, think Contributor Insights, because its rules rank contributors from structured logs.
- If the question says count errors already logged last week, think Logs Insights, because it queries stored events.
- If the question says investigate request details and aggregate failures, think query filtering and statistics, because they operate on the selected log records.
- If the question says reduce repeated query scan volume, think field indexes and a focused time range, because charges depend on data scanned.
- If the question says run a log query regularly and save its results to S3, think scheduled queries, because they automate execution and delivery.

### Remember

- Contributor Insights offers AWS sample rules and custom rules for log analysis.
- Field indexes can reduce query scan volume.

> **Trap:** A metric filter does not count yesterday's stored events when created today. Use a historical query.
