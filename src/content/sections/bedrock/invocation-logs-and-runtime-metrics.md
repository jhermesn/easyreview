---
title: Invocation logs and runtime metrics
level: associate
order: 180
facts:
  - id: throttles
    text: The Bedrock metric InvocationThrottles counts throttled requests; those requests are not counted in Invocations, InvocationClientErrors or InvocationServerErrors.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: latency
    text: The Bedrock metric InvocationLatency is the time from sending a request to receiving the last token, in milliseconds.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: model-dimension
    text: All Bedrock runtime metrics have the ModelId dimension, so an alarm can watch one model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: same-account-region
    text: A Bedrock model invocation logging destination, in CloudWatch Logs or Amazon S3, must be in the same account and Region as the logging configuration.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: body-limit
    text: A Bedrock invocation log record holds input and output bodies of up to 100 KB; larger bodies and binary data go to Amazon S3, which a CloudWatch Logs destination needs as an extra setting.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: log-kms
    text: When the S3 bucket for Bedrock invocation logs uses SSE-KMS, the key policy must allow the service principal bedrock.amazonaws.com to call kms:GenerateDataKey.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: logged-calls
    text: Bedrock invocation logging covers Converse, ConverseStream, InvokeModel and InvokeModelWithResponseStream calls through the bedrock-runtime endpoint.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: original-input
    text: The input field of a Bedrock invocation log in CloudWatch Logs holds the original request, even when a guardrail blocks or masks it; CloudWatch Logs data protection can mask it there.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
cards:
  - id: bedrock-171
    q: An application gets throttling errors from Amazon Bedrock, but the `Invocations` and client error metrics look normal. Which CloudWatch metric shows the problem?
    a: "`InvocationThrottles`, with the `ModelId` dimension for one model.\nThrottled requests are not counted in the other metrics."
    trap: true
    facts: [throttles, model-dimension]
  - id: bedrock-172
    q: Amazon Bedrock `InvocationLatency` rises. Does that mean that requests are being throttled?
    a: "No. It measures the time until the last token arrives.\nThrottled requests are counted in `InvocationThrottles`."
    facts: [latency, throttles]
  - id: bedrock-145
    q: A central security account must hold Amazon Bedrock invocation logs. Can the logging configuration of a workload account write to a bucket in that account?
    a: "No. The destination must be in the same account and Region.\nCopy the logs to the central account afterward."
    trap: true
    facts: [same-account-region]
  - id: bedrock-173
    q: Amazon Bedrock invocation logs in CloudWatch Logs lack the bodies of very long prompts. What is missing?
    a: "An Amazon S3 location for large data delivery.\nRecords hold bodies of up to 100 KB."
    facts: [body-limit]
  - id: bedrock-174
    q: Amazon Bedrock cannot write invocation logs to an S3 bucket that uses SSE-KMS. What should you check?
    a: The key policy. It must let `bedrock.amazonaws.com` call `kms:GenerateDataKey`.
    facts: [log-kms]
  - id: bedrock-175
    q: A guardrail masks personal data in Amazon Bedrock responses. Are the invocation logs free of that data too?
    a: "No. The logged input is the original request.\nAdd a CloudWatch Logs data protection policy to mask it in the logs."
    trap: true
    facts: [original-input]
  - id: bedrock-176
    q: An application calls a model on its own servers and checks text with ApplyGuardrail. Do Amazon Bedrock invocation logs record the model call?
    a: "No. They cover only model calls such as Converse and InvokeModel through `bedrock-runtime`.\nThe application must log its own model calls."
    facts: [logged-calls]
---
Amazon Bedrock reports on inference in two ways. CloudWatch metrics count requests, throttles, latency and tokens with no setup. Model invocation logging, which you turn on, keeps the text of the requests and responses.

### How it works

1. Watch the CloudWatch metrics. `InvocationThrottles` shows quota pressure, `InvocationLatency` shows slow answers and `ModelId` separates the models.
2. Turn on model invocation logging when you need the content. Choose CloudWatch Logs, Amazon S3 or both, in the same account and Region.
3. Add an S3 location for bodies above 100 KB and for binary data.
4. Give Bedrock access to the destination, including the KMS key of an encrypted bucket.
5. Protect the logs themselves. Guardrails do not change the logged input.

### Exam cues

- If the question says which metric counts rejected requests above the quota, think `InvocationThrottles`, because the other counters exclude them.
- If the question says prompts missing from the logs because they are long, think S3 large data delivery, because a record holds up to 100 KB.
- If the question says sensitive data in invocation logs although a guardrail is on, think CloudWatch Logs data protection, because the input is logged unchanged.

### Remember

- Log destination: same account, same Region.
- Bodies up to 100 KB stay in the record; larger ones go to S3.

> **Trap:** Throttled requests do not raise `Invocations` or the error metrics. An alarm on errors alone misses them.
