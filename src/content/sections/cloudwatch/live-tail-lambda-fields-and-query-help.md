---
title: Live Tail, Lambda log fields and query help
level: associate
order: 85
facts:
  - id: live-tail-new
    text: CloudWatch Logs Live Tail shows new log events as they are ingested, with filtering and highlighting; it is billed per minute of session time.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_LiveTail.html
  - id: live-tail-limits
    text: Live Tail works only with log groups in the Standard log class, and a session lasts up to three hours.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_LiveTail.html
  - id: filter-log-events
    text: The CloudWatch Logs FilterLogEvents API lists or filters events of one specified log group.
    source: https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_FilterLogEvents.html
  - id: log-field
    text: "When a Logs Insights query covers several log groups, the @log field shows the account ID and the log group that each event came from."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html
  - id: lambda-fields
    text: For Lambda logs, Logs Insights discovers fields such as @requestId, @type, @duration, @billedDuration and @maxMemoryUsed.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
  - id: lambda-report
    text: The Lambda REPORT log line gives Duration, the time the handler ran, and Billed Duration, which applies rounding for billing.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
  - id: stats-time
    text: In Logs Insights QL, stats can return avg, min and max together and group them by bin(5m) to show how they change over time.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html
  - id: generate-query
    text: Logs Insights can generate a query from a plain English prompt, explain it line by line and update it from a new prompt.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs-Insights-Query-Assist.html
  - id: summarize-results
    text: Logs Insights can also summarize the results of a completed query in natural language.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs-Insights-Query-Results-Summary.html
  - id: scheduled-destinations
    text: CloudWatch Logs scheduled queries deliver results to destinations such as Amazon S3 buckets, EventBridge event buses or lookup tables.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/ScheduledQueries.html
  - id: anomaly-baseline
    text: Log anomaly detection learns a baseline of typical log content and reports what departs from it.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/LogsAnomalyDetection.html
  - id: athena-connector
    text: The Amazon Athena CloudWatch connector runs SQL on log data in CloudWatch Logs; it maps log groups to schemas and log streams to tables.
    source: https://docs.aws.amazon.com/athena/latest/ug/connectors-cloudwatch.html
cards:
  - id: cloudwatch-260
    q: A developer wants to watch matching CloudWatch log events appear while testing a new release. Is Logs Insights the right tool?
    a: "No, use CloudWatch Logs Live Tail.\nIt shows new events as they are ingested. Logs Insights queries stored events."
    facts: [live-tail-new]
  - id: cloudwatch-261
    q: A CloudWatch Logs Insights query covers the log groups of ten services. How can the result show which service wrote each event?
    a: "Include the `@log` field.\nIt identifies the account and log group of the event."
    facts: [log-field]
  - id: cloudwatch-262
    q: An application must search ten CloudWatch log groups. Why is one FilterLogEvents request not enough?
    a: "FilterLogEvents works on one log group per request.\nA Logs Insights query can cover several log groups at once."
    trap: true
    facts: [filter-log-events, log-field]
  - id: cloudwatch-263
    q: Which CloudWatch Logs Insights query steps find the slowest single invocations of a Lambda function?
    a: "Filter on `@type = \"REPORT\"`, then sort by `@duration desc`.\nAn average would hide single slow invocations."
    facts: [lambda-fields, lambda-report]
  - id: cloudwatch-264
    q: A team compares how long a Lambda handler ran with what is billed. Which two CloudWatch Logs Insights fields does it need?
    a: "`@duration` for the run time and `@billedDuration` for the rounded billing value."
    facts: [lambda-fields, lambda-report]
  - id: cloudwatch-265
    q: Which CloudWatch Logs Insights command shows the average, lowest and highest Lambda duration for each five minutes?
    a: "`stats avg(@duration), min(@duration), max(@duration) by bin(5m)`."
    facts: [stats-time, lambda-fields]
  - id: cloudwatch-266
    q: A developer does not know the CloudWatch Logs Insights query language. How can the console help before and after a query runs?
    a: "Before: generate or update the query from a plain English prompt.\nAfter: summarize the results."
    facts: [generate-query, summarize-results]
  - id: cloudwatch-268
    q: Analysts want to use Amazon Athena SQL on CloudWatch Logs without exporting the logs to S3. What do they need?
    a: The Athena CloudWatch connector.
    facts: [athena-connector]
---
CloudWatch Logs gives several ways to look at log events, and they answer different questions. Live Tail shows what is arriving now, FilterLogEvents searches one log group for a pattern, and CloudWatch Logs Insights analyzes stored events, with fields that it already knows for AWS Lambda.

### How it works

1. Choose by time. For events that arrive now, open a Live Tail session with a filter. For stored events, run a Logs Insights query.
2. Choose by scope. FilterLogEvents reads one log group per request. A Logs Insights query can cover several, and `@log` tells them apart.
3. For Lambda, use the discovered fields of the REPORT line. Sort by `@duration` for single slow invocations, or use `stats` with `bin()` for the trend.
4. If you do not know the syntax, describe the question in plain English and let Logs Insights write or change the query. It can also summarize the results.
5. To repeat a query, schedule it and choose where the results go: Amazon S3, an EventBridge event bus or a lookup table. To publish a metric from new log events, use a metric filter.

### Exam cues

- If the question says watch logs as they arrive, think Live Tail, because it streams newly ingested events.
- If the question says find the slowest invocations of a function, think a filter on REPORT lines sorted by `@duration`, because an average hides them.
- If the question says search many log groups at once, think Logs Insights, because FilterLogEvents takes one log group.
- If the question says write log queries in plain English, think query generation in Logs Insights, because it builds and updates the query from a prompt.
- If the question says find log messages that are out of the ordinary, think log anomaly detection, because it learns what is normal.

### Remember

- Live Tail: new events, Standard log class, up to three hours per session, billed per minute.
- `@duration` is run time; `@billedDuration` is the billed value.
- Scheduled queries deliver to S3, EventBridge or lookup tables.

> **Trap:** Generating a query, summarizing results and detecting anomalies are three features. Only anomaly detection looks for unusual logs by itself.
