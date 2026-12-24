---
title: Real-time and serverless endpoints
level: associate
order: 20
facts:
  - id: rt-limits
    text: Real-time inference accepts payloads up to 25 MB and allows 60 seconds of processing for a regular response and 8 minutes for a streamed one.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html
  - id: sl-limits
    text: A serverless endpoint accepts requests and responses up to 4 MB, and its container has 1 minute to answer an invocation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-invoke.html
  - id: sl-memory
    text: A serverless endpoint takes 1 GB to 6 GB of memory in steps of 1 GB, and compute is assigned in proportion to the memory.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html#serverless-endpoints-how-it-works-memory
  - id: sl-excl
    text: Serverless Inference does not support GPUs, multi-model endpoints, VPC configuration, network isolation, data capture, multiple production variants, private Docker registries or inference pipelines.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html#serverless-endpoints-how-it-works-exclusions
  - id: sl-convert
    text: An instance-based real-time endpoint cannot be updated to serverless; a serverless endpoint can be updated to real-time, with no way back.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html#serverless-endpoints-how-it-works-exclusions
  - id: sl-concurrency
    text: Each serverless endpoint has a maximum concurrency of up to 200, calls above it are throttled, and all serverless endpoints in an account share a Regional total of 1,000 or 500 depending on the Region.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html#serverless-endpoints-how-it-works-concurrency
  - id: sl-cold
    text: A serverless endpoint has a cold start after a time without traffic or when concurrent requests exceed current use; its length depends on model size, download time and container start time.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html#serverless-endpoints-how-it-works-cold-starts
  - id: sl-provisioned
    text: Provisioned Concurrency keeps a set number of serverless environments warm, ready in milliseconds, and is billed for the memory, amount and time provisioned on top of inference use.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
  - id: sl-pc-scaling
    text: Application Auto Scaling can change Provisioned Concurrency from a target metric or on a schedule.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
  - id: cost
    text: A real-time endpoint is billed for its instances and suits predictable, latency-sensitive traffic; serverless is billed for inference duration and suits spiky traffic that tolerates variable p99 latency.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html
  - id: formats
    text: SageMaker AI built-in algorithms use content types such as text/csv, application/json, application/jsonlines and application/x-recordio-protobuf, and support differs by algorithm.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html
  - id: sl-pc-metric
    text: "Target tracking for Provisioned Concurrency uses the predefined metric SageMakerVariantProvisionedConcurrencyUtilization."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints-autoscale.html
  - id: body
    text: InvokeEndpoint passes all the data in the request body to the model container, in the format named by the ContentType header.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
cards:
  - id: sagemaker-inference-009
    q: A model needs a GPU and receives only a few requests a day. Can a SageMaker AI serverless endpoint host it?
    a: "**No.** Serverless Inference has no GPU support.\nUse an instance-based endpoint on a GPU instance."
    trap: true
    facts: [sl-excl]
  - id: sagemaker-inference-010
    q: Each request to a SageMaker AI model is 10 MB and takes 20 seconds. Real-time or serverless?
    a: "**Real-time.** Serverless stops at 4 MB; real-time takes up to 25 MB and 60 seconds."
    facts: [rt-limits, sl-limits]
  - id: sagemaker-inference-011
    q: A SageMaker AI serverless endpoint is slow on the first calls before a known daily peak. What reduces this?
    a: "**Provisioned Concurrency**, scheduled before the peak with Application Auto Scaling.\nWarm environments answer in milliseconds, at an extra charge."
    facts: [sl-provisioned, sl-pc-scaling, sl-cold]
  - id: sagemaker-inference-012
    q: A SageMaker AI serverless endpoint throttles requests during bursts while the account still has concurrency free. Which setting do you check?
    a: "The endpoint's **maximum concurrency**. Calls above it are throttled; it can be set up to 200."
    facts: [sl-concurrency]
  - id: sagemaker-inference-013
    q: A team wants to turn an existing instance-based SageMaker AI endpoint into a serverless one with an update. Is that possible?
    a: "**No.** Create a serverless endpoint instead.\nThe update works only from serverless to real-time, and cannot be undone."
    trap: true
    facts: [sl-convert]
  - id: sagemaker-inference-014
    q: A SageMaker AI endpoint must reach a private database through a VPC. Can it be serverless?
    a: "**No.** Serverless Inference does not support VPC configuration. Use an instance-based endpoint."
    facts: [sl-excl]
  - id: sagemaker-inference-015
    q: A real-time SageMaker AI model writes a long answer that takes 3 minutes. How can the call succeed?
    a: "**Stream the response.** A regular response has 60 seconds; a streamed one has 8 minutes."
    facts: [rt-limits]
  - id: sagemaker-inference-016
    q: Which SageMaker AI endpoint type suits steady traffic that needs consistent latency, real-time or serverless?
    a: "**Real-time**, billed for the instances.\nServerless suits spiky traffic that accepts variable p99 latency."
    facts: [cost]
  - id: sagemaker-inference-063
    q: "Which predefined metric should a target tracking policy use for the Provisioned Concurrency of a SageMaker AI serverless endpoint?"
    a: "`SageMakerVariantProvisionedConcurrencyUtilization`.\nInvocations per instance does not fit, because a serverless endpoint has no instances that you manage."
    trap: true
    facts: [sl-pc-metric, sl-pc-scaling]
  - id: sagemaker-inference-078
    q: "A client sends the request body of an Amazon Bedrock model to an Amazon SageMaker AI endpoint, and the container rejects it. Who must convert the format?"
    a: "The **caller**. SageMaker AI passes the body to the container as it is.\n- Match the ContentType and the schema that the container expects."
    trap: true
    facts: [body]
---
Both options answer a request while the caller waits. A real-time endpoint runs on instances you choose. A serverless endpoint has no instances to manage and is sized by memory and concurrency.

### How it works

1. Real-time: instances stay running and you pay for them.
2. Serverless: SageMaker AI starts compute when requests arrive and scales to zero without traffic.
3. New serverless compute adds a cold start.
4. Provisioned Concurrency keeps some of it warm.

| | Real-time | Serverless |
|---|---|---|
| Payload | 25 MB | 4 MB |
| Processing | 60 s, 8 min streamed | 60 s |
| GPU, VPC, data capture | Available | Not available |
| Idle time | Instances billed | Scales to zero |

### Exam cues

- If the question says rare or spiky traffic and a small CPU model, think serverless, because idle time costs nothing for compute.
- If the question says GPU, VPC, data capture or several variants, think an instance-based endpoint, because serverless excludes them.
- If the question says cold starts before a known peak, think scheduled Provisioned Concurrency.
- If the question says scale Provisioned Concurrency with load, think its utilization metric, because there are no instances to count.

### Remember

- The caller formats the body for the container; SageMaker AI does not translate it.
- Serverless: 1 to 6 GB memory, 4 MB payload, 60 seconds.
- Maximum concurrency per serverless endpoint: 200.
- Instance-based to serverless is not an allowed update.

> **Trap:** Payloads above the limits or processing beyond a minute do not fit a synchronous call; look at asynchronous inference or batch transform.
