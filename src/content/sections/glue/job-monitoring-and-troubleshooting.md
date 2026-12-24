---
title: "Monitoring and troubleshooting jobs"
level: associate
order: 60
facts:
  - id: profiling
    text: "Glue job profiling requires enabled job metrics and a script that initializes GlueContext; metrics and observability data can be inspected in Glue or CloudWatch."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-glue-job-cloudwatch-metrics.html
  - id: realtime
    text: "Glue 5.0 jobs have real-time logging; system and Glue Logger messages default to /aws-glue/jobs/error, while stdout and stderr default to /aws-glue/jobs/output."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuous-logging.html
  - id: spark-ui
    text: "The Spark UI shows stage timelines, the execution graph and query plans; enabling it can save event logs in S3 for inspection during or after the run."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-spark-ui.html
  - id: driver-oom
    text: "Large numbers of small files can exhaust driver memory through file indexes and task state; grouping supported input files reduces that state."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-oom-abnormalities.html
  - id: executor-oom
    text: "A Spark JDBC reader with fetch size zero can exhaust executor memory by fetching an entire table; setting a nonzero fetch size or using DynamicFrames can avoid this pattern."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-oom-abnormalities.html
  - id: straggler
    text: "A straggler task runs much longer than others in its stage; uneven work distribution or data skew can cause it and delay the whole job."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-straggler.html
  - id: shuffle
    text: "Shuffle that outgrows executor disk fails with No space left on device or MetadataFetchFailedException; the S3 shuffle plugin needs lifecycle cleanup, and only removing --write-shuffle-files-to-s3 disables it."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-spark-shuffle-manager.html
  - id: insights
    text: "Job run insights can report the failing script line, last Spark action and related exception events; recommendations appear only when the failure matches an available rule."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-job-insights.html
  - id: access
    text: "An S3 access denied error can mean the Glue role lacks source or target permissions; connection validation also checks network requirements such as endpoint or NAT access."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html
  - id: log-kms
    text: "When CloudWatch Logs encryption is enabled through a Glue security configuration, the role needs logs:AssociateKmsKey; without it continuous logging is disabled."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-continuous-logging.html
  - id: executors-needed
    text: "The executor metrics numberAllExecutors and numberMaxNeededExecutors show whether demand for executors is higher than what the job run has."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/scale-cluster-capacity.html
  - id: unsplittable
    text: "A gzip file cannot be split, so Spark reads it as one partition on one executor; produce a splittable format if possible, otherwise repartition after the load."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html
cards:
  - id: glue-046
    q: "An AWS Glue 5.0 job uses print statements. Which default CloudWatch log group contains stdout?"
    a: "/aws-glue/jobs/output. System and Glue Logger messages use /aws-glue/jobs/error."
    facts: ["realtime"]
  - id: glue-047
    q: "An AWS Glue job needs stage timelines and query plans after completion. What should be enabled?"
    a: "Spark UI with event logs saved to S3."
    facts: ["spark-ui"]
  - id: glue-048
    q: "An AWS Glue job has low executor memory use but driver OOM while reading many small files. What change targets that cause?"
    a: "Group supported input files to reduce driver file and task state."
    facts: ["driver-oom"]
  - id: glue-049
    q: "An AWS Glue Spark JDBC read fetches an entire table and exhausts executor memory. Which setting should be checked?"
    a: "JDBC fetch size. Use a nonzero value or the DynamicFrame reader to avoid the full-table fetch pattern."
    facts: ["executor-oom"]
  - id: glue-050
    q: "One AWS Glue task continues long after its peers finish. What does that suggest?"
    a: "A straggler. Inspect uneven work distribution and skew before adding capacity."
    facts: ["straggler"]
  - id: glue-051
    q: "An AWS Glue job exhausts local disk during a large shuffle. Which storage feature can help, and what cleanup is needed?"
    a: "The S3 shuffle plugin. Configure S3 lifecycle cleanup because it leaves temporary shuffle files."
    facts: ["shuffle"]
  - id: glue-052
    q: "Does setting AWS Glue --write-shuffle-files-to-s3=false disable S3 shuffle?"
    a: "No. Remove the parameter entirely; its presence enables the feature."
    facts: ["shuffle"]
    trap: true
  - id: glue-053
    q: "Does AWS Glue job run insights guarantee a recommended fix for every failure?"
    a: "No. A recommendation requires a matching rule; exception analysis may still be available."
    facts: ["insights"]
    trap: true
  - id: glue-106
    q: "An AWS Glue job reads one very large gzip file and only one executor works. Why, and what helps?"
    a: "Gzip cannot be split. Produce a splittable format, or repartition the data after the load."
    facts: ["unsplittable"]
  - id: glue-107
    q: "Which AWS Glue metrics show that a job run needs more executors than it has?"
    a: "Compare numberMaxNeededExecutors with numberAllExecutors."
    facts: ["executors-needed"]
---
AWS Glue troubleshooting starts by identifying whether the driver, an executor or a particular task is failing. Metrics narrow the search; logs and Spark timelines provide the supporting detail.

### How it works

1. Enable job metrics and observability metrics, and initialize `GlueContext`. Inspect the driver and executor profiles.
2. Use Spark UI event logs for stage timing and query plans. Correlate the affected process with its CloudWatch logs.
3. Compare `numberMaxNeededExecutors` with `numberAllExecutors` before changing the worker count.
4. Apply a fix to the measured cause. Use job run insights for exception context and available recommendations.

| Symptom | Suspect | Targeted response |
|---|---|---|
| Driver OOM with many small files | File and task metadata | Group supported files |
| Executor OOM during a full JDBC fetch | Fetch size zero | Set a nonzero fetch size |
| One task much slower than peers | Uneven work or skew | Inspect that task and its stage |
| One huge gzip file, one busy executor | Unsplittable input | Splittable format, or repartition |
| Local disk exhausted during shuffle | Shuffle storage | Use the S3 shuffle plugin |

For S3 access denial, check the job role's source and target permissions. Network validation failures require checking subnet connectivity and endpoint or NAT access.

### Exam cues

- If the question says the driver fails while executors use little memory, think driver metadata pressure, because small-file tracking can consume driver memory.
- If the question says a single task holds up the stage, think a straggler, because its runtime gates stage completion.
- If the question says no local disk remains during shuffle, think S3 shuffle storage, because it removes the local storage constraint.

### Remember

- Glue 5.0 has real-time logging.
- Default groups: `/aws-glue/jobs/error` and `/aws-glue/jobs/output`.
- S3 shuffle files need lifecycle cleanup.
- Encrypted CloudWatch logging needs `logs:AssociateKmsKey`.

> **Trap:** A diagnostic feature can identify a failure without having a rule that recommends its fix. Job run insights does not guarantee a recommendation.
