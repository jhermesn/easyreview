---
title: Reading and centralizing logs of data workloads
level: associate
order: 240
facts:
  - id: scan-scope
    text: AWS advises selecting only the needed log groups and the narrowest time range in a Logs Insights query to avoid high charges; each refresh of a dashboard query widget starts a new query.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html
  - id: stats-bin
    text: In Logs Insights QL, stats computes aggregations, and grouping by bin() produces time series that can be drawn as line or stacked area charts.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html
  - id: parse-modes
    text: The parse command extracts fields at query time with glob wildcards, regular expressions with named capture groups, logfmt or CSV; events that do not match stay in the results without the fields.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Parse.html
  - id: json-fields
    text: Logs Insights exposes fields of JSON log events with dot notation, such as userIdentity.type.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html
  - id: pattern-cmd
    text: The pattern command clusters log events that share a recurring text structure and replaces the varying parts with tokens.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Pattern.html
  - id: diff-cmd
    text: The diff command compares log events in the selected period with an earlier period of equal length, such as the preceding period, day, week or month.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Diff.html
  - id: dedup-cmd
    text: The dedup command keeps the first result in sort order for each value of the named fields, and only limit can follow it.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Dedup.html
  - id: central-new-only
    text: A CloudWatch Logs centralization rule processes only log data that arrives after the rule is created; older data is not centralized.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_Centralization.html
  - id: central-logs-target
    text: "To deliver log data into another account's CloudWatch Logs, AWS points to CloudWatch Logs centralization."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html
  - id: athena-sql
    text: Athena runs ad hoc standard SQL directly on data in Amazon S3 with no servers or clusters to manage.
    source: https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html
  - id: emr-frameworks
    text: Amazon EMR is a managed cluster platform for big data frameworks such as Apache Spark and Hadoop.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html
  - id: opensearch-stream
    text: A log group subscription can stream CloudWatch Logs to an Amazon OpenSearch Service domain in near real time; this needs the Standard log class.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_OpenSearch_Stream.html
cards:
  - id: cloudwatch-203
    q: A data job writes JSON events to CloudWatch Logs. Must a Logs Insights query use parse to filter on a nested property?
    a: |-
      No. Refer to the property with dot notation, such as `detail.status`.
      `parse` is for extracting values from text that is not already exposed as fields.
    trap: true
    facts: [json-fields, parse-modes]
  - id: cloudwatch-204
    q: A CloudWatch log group holds plain text lines such as `table=orders rows=120`. How can a Logs Insights query total the row counts without changing the application?
    a: |-
      Use `parse` to extract the values, then `stats sum()`.
      `parse` creates fields at query time with a glob, a regular expression or a format such as logfmt.
    facts: [parse-modes, stats-bin]
  - id: cloudwatch-205
    q: A team wants a line chart of failed records every five minutes from CloudWatch Logs. Which Logs Insights query shape produces it?
    a: |-
      Filter the failures, then `stats count(*) by bin(5m)`.
      Grouping by `bin()` creates the time series that a line chart needs.
    facts: [stats-bin]
  - id: cloudwatch-206
    q: After a release, an engineer wants to know which CloudWatch log messages are new compared with the same hours of the day before. Which Logs Insights command fits?
    a: |-
      `diff previousDay`.
      `diff` compares periods of equal length. `pattern` alone only groups similar lines in the selected period.
    facts: [diff-cmd, pattern-cmd]
  - id: cloudwatch-207
    q: A CloudWatch log group has millions of error lines that differ only by request ID. How can Logs Insights show the few kinds of message behind them?
    a: |-
      Use `pattern`.
      It clusters lines with shared structure and turns varying parts into tokens. `dedup` needs a field whose values repeat.
    facts: [pattern-cmd, dedup-cmd]
  - id: cloudwatch-208
    q: A CloudWatch Logs Insights query must return only the latest status event of each job. Which commands fit?
    a: |-
      Sort by `@timestamp desc`, then `dedup` on the job field.
      `dedup` keeps the first result in sort order for each value.
    facts: [dedup-cmd]
  - id: cloudwatch-209
    q: An organization creates a CloudWatch Logs centralization rule today. Will last month's events appear in the central account?
    a: |-
      No. Only data that arrives after the rule exists is centralized.
      Older events stay in the source accounts.
    trap: true
    facts: [central-new-only]
  - id: cloudwatch-210
    q: Events from another account's log groups must also land in a central account's CloudWatch Logs. Which CloudWatch Logs feature should deliver them?
    a: |-
      CloudWatch Logs centralization.
      A cross-account subscription is for delivering events to resources such as Kinesis or Firehose streams.
    trap: true
    facts: [central-logs-target]
  - id: cloudwatch-211
    q: Years of application logs sit in Amazon S3. Analysts need occasional SQL, and a separate team runs heavy Spark transformations on them. Which services fit?
    a: |-
      Athena for the ad hoc SQL and Amazon EMR for the Spark jobs.
      Athena needs no cluster; EMR is a managed cluster platform for big data frameworks.
    facts: [athena-sql, emr-frameworks]
---
Logs of pipelines and jobs must be searched during a failure and analyzed long after it. Logs Insights reads events where they are stored in CloudWatch Logs; other tools work on copies in S3 or a search domain. Start from the question and its time range.

### How it works

1. Pick only the log groups and the time range the question needs.
2. Use JSON fields by name, or `parse` text into fields.
3. `filter` the events, then `stats` to aggregate, or `sort` and `limit` to list.
4. To bring logs of many accounts together, choose by what must happen to them.

| Command | Use it to |
|---|---|
| `stats ... by bin()` | count or aggregate over time |
| `pattern` | group similar lines |
| `diff` | find what changed against an earlier period |
| `dedup` | keep one result for each value of a field |

| Need | Fit |
|---|---|
| Recent errors during an incident | Logs Insights |
| SQL over long history in S3 | Athena |
| Heavy Spark processing | EMR |
| Near real-time search and dashboards | OpenSearch Service, fed by a subscription |
| Copies of new logs in a central account's CloudWatch Logs | Centralization rule |

### Exam cues

- If the question says which messages are new since before a change, think `diff`, because it compares equal periods.
- If the question says a query is expensive, think fewer log groups and a shorter range first, because that limits what is read.
- If the question says copy logs into a central CloudWatch Logs account, think centralization, because AWS points to it for delivery into another account's CloudWatch Logs.
- If the question says SQL on archived logs with no servers, think Athena.

### Remember

- `dedup` can be followed only by `limit`.
- `parse` keeps non-matching events in the results.
- Centralization covers only data that arrives after the rule is created.
- OpenSearch streaming needs a Standard class log group.

> **Trap:** A new centralization rule does not backfill old log events.
