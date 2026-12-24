---
title: Pipeline monitoring and alerts
level: associate
order: 40
facts:
  - id: glue-events
    text: Glue emits job state changes including FAILED and TIMEOUT and crawler changes including Failed; EventBridge rules can route matching events to SNS, SQS or Lambda.
    source: https://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html
  - id: readable-alerts
    text: An EventBridge target InputTransformer extracts event fields with JSONPath and places their values into a target input template.
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html
  - id: missing-heartbeat
    text: CloudWatch alarms can treat missing metric points as breaching, notBreaching, ignore or missing; the choice should reflect whether that metric normally reports continuously.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html
  - id: airflow-log-setting
    text: MWAA logs require enabling the desired Airflow log types, and a selected severity includes that level and more severe messages.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html
  - id: emr-log-setting
    text: EMR clusters launched through the console archive logs to S3 by default, while CLI or API launches need S3 log archiving configured explicitly.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-view-web-log-files.html
  - id: retention-policy
    text: "CloudWatch Logs keeps log data indefinitely by default; set retention per log group, and note that an account-level retention policy overrides it."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
  - id: sfn-events
    text: "Only Standard Step Functions workflows send execution status changes to EventBridge; Express workflows are monitored through CloudWatch Logs."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/eventbridge-integration.html
  - id: emr-events
    text: "Amazon EMR records events for state changes of clusters, instance groups, instance fleets, scaling policies and steps, which EventBridge rules can match."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-cloudwatch-events.html
  - id: redshift-events
    text: "The Redshift Data API sends FINISHED, FAILED and ABORTED events to EventBridge when ExecuteStatement or BatchExecuteStatement sets WithEvent to true."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/data-api-monitoring-events.html
  - id: consumer-lag
    text: "Kinesis GetRecords.IteratorAgeMilliseconds measures the age of the last record read, showing how far consumers are behind."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
  - id: run-id
    text: "The Step Functions context object exposes the execution ID, which a state can pass into the parameters of the tasks it calls."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-contextobject.html
  - id: firehose-errors
    text: "With error logging enabled, Data Firehose writes delivery errors to a CloudWatch Logs log group."
    source: https://docs.aws.amazon.com/firehose/latest/dev/monitoring-with-cloudwatch-logs.html
  - id: rule-metrics
    text: "EventBridge publishes metrics for each rule to CloudWatch, such as MatchedEvents and FailedInvocations with the RuleName dimension."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html
  - id: firehose-metrics
    text: "Data Firehose publishes DeliveryToS3.Success, the sum of successful S3 put commands, and DeliveryToS3.DataFreshness, the age of its oldest undelivered record."
    source: https://docs.aws.amazon.com/firehose/latest/dev/monitoring-with-cloudwatch-metrics.html
  - id: stream-bytes
    text: "For a Kinesis stream, IncomingBytes counts the bytes written and GetRecords.Bytes the bytes read; OutgoingBytes gives the read side per shard with enhanced metrics, which cost extra."
    source: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html
cards:
  - id: data-pipelines-025
    q: A pipeline alert rule catches Glue job FAILED events but misses timeouts and crawler failures. What should its event matching account for?
    a: Match the service's actual event fields and values. Glue jobs include TIMEOUT, while crawler failures use Failed; do not assume identical state names.
    facts: [glue-events]
  - id: data-pipelines-028
    q: An AWS Glue pipeline alerts on job FAILED events, but no job starts during an expected processing interval. What monitoring gap remains?
    a: A failure-state rule alone does not establish that work started. Add an expected heartbeat metric and a CloudWatch alarm that treats missing heartbeat points as breaching.
    facts: [glue-events, missing-heartbeat]
  - id: data-pipelines-029
    q: An Amazon MWAA pipeline logs errors but needs messages showing normal task progress. What logging change should be considered?
    a: Enable the relevant Airflow log type at INFO. The selected level includes INFO and higher-severity messages.
    facts: [airflow-log-setting]
  - id: data-pipelines-030
    q: A pipeline creates Amazon EMR clusters through the API and expects the console's automatic S3 log archiving. Is that expectation safe?
    a: No. Configure S3 log archiving explicitly for API or CLI launches.
    trap: true
    facts: [emr-log-setting]
  - id: data-pipelines-052
    q: "An Amazon EventBridge rule on Step Functions status changes never fires for a failing Express workflow. Why?"
    a: "Only Standard workflows send those events. Monitor Express workflows through CloudWatch Logs."
    trap: true
    facts: [sfn-events]
  - id: data-pipelines-053
    q: "An Amazon Kinesis consumer raises no errors but results arrive later and later. Which metric shows the backlog?"
    a: "GetRecords.IteratorAgeMilliseconds. It measures how old the records being read are."
    facts: [consumer-lag]
  - id: data-pipelines-054
    q: "A pipeline submits SQL through the Amazon Redshift Data API and no completion event reaches EventBridge. What was left out?"
    a: "WithEvent set to true on ExecuteStatement or BatchExecuteStatement."
    facts: [redshift-events]
  - id: data-pipelines-055
    q: "Old Amazon CloudWatch Logs data from AWS Glue jobs keeps accumulating cost. What default explains it?"
    a: "Log data is kept indefinitely until a retention setting is applied to the log group or account."
    facts: [retention-policy]
  - id: data-pipelines-056
    q: "Records stop reaching Amazon S3 from Amazon Data Firehose and the reason is needed. Where should the pipeline look?"
    a: "The Firehose error log group in CloudWatch Logs, which needs error logging enabled."
    facts: [firehose-errors]
  - id: data-pipelines-064
    q: "Operators want an email when an Amazon EventBridge rule matches unusually many events. Is a Lambda function needed to count them?"
    a: "No. EventBridge publishes MatchedEvents per rule to CloudWatch. An alarm on that metric can notify an SNS topic."
    trap: true
    facts: [rule-metrics]
  - id: data-pipelines-065
    q: "Which Amazon Data Firehose metric shows that delivery to Amazon S3 is falling behind?"
    a: "DeliveryToS3.DataFreshness, the age of the oldest record still in Firehose. DeliveryToS3.Success counts successful puts."
    facts: [firehose-metrics]
  - id: data-pipelines-066
    q: "In Amazon Kinesis Data Streams, which metrics show whether consumers read as much data as producers write?"
    a: "IncomingBytes for writes against GetRecords.Bytes for reads. If reads stay below writes, consumers fall behind and iterator age grows."
    facts: [stream-bytes, consumer-lag]
---

Pipeline monitoring answers whether work ran, where it slowed down and whether expected signals arrived. Events trigger responses, metrics show abnormal behavior and logs explain individual runs.

### How it works

1. Filter service events using their documented field names and state values. Glue, EMR, Standard Step Functions workflows and the Redshift Data API publish to EventBridge. Route failures to SNS for notification, SQS for a queue consumer or Lambda for a response.
2. Format useful event fields with an input transformer. Pass the Step Functions execution ID to tasks so one run can be followed across services.
3. Add a regularly emitted heartbeat metric and choose its missing-data behavior. A failure-event rule alone does not prove scheduled work occurred.
4. Enable service logs and metrics, watch consumer lag on streams, and set retention on the log groups.

| Signal | What it helps answer | Configuration to check |
| --- | --- | --- |
| Glue job or crawler event | Did a component change state? | Case-sensitive state matching |
| Step Functions status event | Did a run fail? | Standard workflows only |
| Redshift Data API event | Did the SQL finish? | WithEvent set to true |
| Kinesis iterator age | Are consumers behind? | Alarm on the growing age |
| Heartbeat metric | Did an expected signal arrive? | Missing-data treatment |
| Firehose error logs | Why did delivery fail? | Error logging enabled |
| Firehose DataFreshness | Is delivery late? | Alarm on the rising age |
| MWAA logs | What did the scheduler or task report? | Log type and severity |
| Express logs | What happened during execution? | CloudWatch logging |
| Execution ID | Which records belong to one run? | Pass it into task parameters |
| EMR S3 logs | What did the cluster and steps report? | Explicit archiving for API launches |

### Exam cues

- If the question says no failure alert appeared after an expected run was missed, think a heartbeat alarm, because missing points can be treated as breaching.
- If the question says alert on a failed Express workflow, think CloudWatch Logs, because it sends no EventBridge status events.
- If the question says consumers fall behind without errors, think iterator age, because it measures the lag.
- If the question says alert on late delivery to S3 by Data Firehose, think an alarm on DataFreshness, because it measures the age of the oldest waiting record.
- If the question says alert on how often a rule matches, think the EventBridge rule metrics, because CloudWatch already counts matched events.

### Remember

- Glue job failures use FAILED; crawler failures use Failed.
- MWAA INFO logging includes WARNING, ERROR and CRITICAL messages too.
- CloudWatch Logs keeps data indefinitely by default.
- An account-level retention policy overrides the group setting.

> **Trap:** Missing data is not automatically healthy or unhealthy. A silent error counter can be normal; a silent heartbeat warrants a different alarm policy.
