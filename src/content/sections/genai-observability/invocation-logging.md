---
title: Model invocation logging
level: associate
order: 10
facts:
  - id: scope
    text: Model invocation logging is disabled by default and, once enabled, collects request data, response data and metadata for supported calls in one account and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: endpoint
    text: Only calls through the bedrock-runtime endpoint are logged, including Converse and InvokeModel with their streaming forms; calls through bedrock-mantle are not captured.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: destinations
    text: The destinations are CloudWatch Logs, Amazon S3 or both, and only destinations in the same account and Region are supported.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: large
    text: A log record holds JSON bodies of up to 100 KB; larger bodies and binary data are stored as S3 objects, which for a CloudWatch Logs destination needs an S3 location for large data.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: fields
    text: Each record has the timestamp, request ID, operation, model or inference profile ID, caller ARN, input and output bodies, token counts and any request metadata the caller sent.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: modalities
    text: Delivery is switched by data type; through the API, text, image and embedding delivery are on by default, while video and audio must be turned on.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: metadata
    text: Request metadata is up to 16 key-value pairs sent with a call and recorded in the invocation log; AWS advises against putting personal or other sensitive data in it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html
  - id: delivery-metrics
    text: Amazon Bedrock publishes success and failure metrics for log delivery to CloudWatch Logs, to S3 and for large data to S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: masking
    text: A CloudWatch Logs data protection policy masks matching sensitive data ingested after the policy exists, and only identities with logs:Unmask can see it unmasked.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: lock
    text: In S3 Object Lock compliance mode, no user, including the root user, can delete a protected object version during its retention period.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: kb-logs
    text: Data ingestion of a knowledge base is logged through a separate log delivery, whose application logs track the status of each file in an ingestion job.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html
cards:
  - id: genai-observability-001
    q: An application calls Amazon Bedrock in two Regions of one account. Model invocation logging is turned on in the first Region. Are the calls in the second Region logged?
    a: |-
      No. Logging is configured for each account and Region.
      Turn it on in the second Region, with destinations there.
    trap: true
    facts: [scope, destinations]
  - id: genai-observability-002
    q: A security team wants Amazon Bedrock model invocation logs written straight into an S3 bucket of a central audit account. Can the logging configuration point there?
    a: |-
      No. Destinations must be in the same account and Region.
      Log locally, then copy the logs to the central account.
    trap: true
    facts: [destinations]
  - id: genai-observability-003
    q: Amazon Bedrock invocation logs go only to CloudWatch Logs, and calls with large documents show no full body. What is missing?
    a: |-
      An **S3 location for large data delivery**.
      Bodies over 100 KB and binary data are stored as S3 objects.
    facts: [large]
  - id: genai-observability-004
    q: A team wants to find which Amazon Bedrock calls used the most tokens and which identity made them. Which log answers this?
    a: |-
      The **model invocation log**.
      Each record has input and output token counts and the caller ARN.
    facts: [fields]
  - id: genai-observability-005
    q: Calls of an application to Amazon Bedrock carry no feature name, and the team wants to query invocation logs by feature. What should the application send?
    a: |-
      **Request metadata** with a feature key.
      It is recorded in the invocation log. Keep personal data out of it.
    facts: [metadata]
  - id: genai-observability-006
    q: An Amazon Bedrock video model is called with model invocation logging set up through the API, and no video data is delivered. What is a likely cause?
    a: |-
      Video delivery was never turned on.
      Text, image and embedding default to on; video and audio are opt-in.
    facts: [modalities]
  - id: genai-observability-007
    q: A company wants an alarm when Amazon Bedrock invocation log records stop reaching their destination. What can it use?
    a: |-
      The Bedrock **log delivery failure metrics** in CloudWatch.
      There are separate ones for CloudWatch Logs, S3 and large data.
    facts: [delivery-metrics]
  - id: genai-observability-008
    q: Prompts and responses from Amazon Bedrock must be kept in S3 so that nobody, not even the root user, can delete them for a fixed period. What fits?
    a: |-
      An S3 log destination with **Object Lock in compliance mode**.
      No user can delete a protected version before retention ends.
    facts: [destinations, lock]
  - id: genai-observability-009
    q: A data source of an Amazon Bedrock knowledge base fails to ingest some files. Will model invocation logging show which files failed?
    a: |-
      No. Enable log delivery for the **knowledge base**.
      Its application logs track each file of an ingestion job.
    trap: true
    facts: [kb-logs, endpoint]
  - id: genai-observability-010
    q: An application calls a model through the bedrock-mantle endpoint of Amazon Bedrock, and nothing appears in model invocation logs. Why?
    a: |-
      Invocation logging captures only **bedrock-runtime** calls.
      Calls through bedrock-mantle are not recorded.
    trap: true
    facts: [endpoint]
---
Model invocation logging records what was sent to a model and what came back. It is the content record of your Amazon Bedrock calls, while metrics only count them.

### How it works

1. Create a log group or an S3 bucket in the same account and Region, with permission for Amazon Bedrock to write.
2. Turn logging on and choose the data types.
3. Each logged call becomes a JSON record with identity, model, bodies and token counts.
4. Query the records in CloudWatch Logs Insights, or keep them in S3.

| Need | Destination |
|---|---|
| Live search and alarms | CloudWatch Logs |
| Long, low cost retention | S3 |
| Both | Turn on both |
| Nobody may delete | S3 with Object Lock in compliance mode |

Prompts and answers can hold personal data. A CloudWatch Logs data protection policy masks it, and only identities with `logs:Unmask` see the original.

### Exam cues

- If the question says record prompts and responses, think model invocation logging, because it is off until you enable it.
- If the question says logs are missing, think destination permission, wrong Region or a data type that is not enabled.
- If the question says find calls by tenant or feature, think request metadata.
- If the question says knowledge base sync failures, think knowledge base log delivery, not invocation logs.

### Remember

- Off by default, per account and Region.
- Destinations are in the same account and Region.
- Over 100 KB or binary goes to S3.
- Only bedrock-runtime calls are logged.
- Video and audio delivery are opt-in.

> **Trap:** A data protection policy does not mask what CloudWatch Logs ingested before the policy existed.
