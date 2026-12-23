---
title: Asynchronous inference and batch transform
level: associate
order: 30
facts:
  - id: async-flow
    text: InvokeEndpointAsync queues the request and returns an identifier and an S3 output location; the result is written there when processing ends.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html
  - id: async-input
    text: An asynchronous request takes its payload inline up to 128,000 bytes or, for larger inputs, from an Amazon S3 location.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-invoke-endpoint.html
  - id: async-timeout
    text: InvocationTimeoutSeconds defaults to 900 seconds and can be raised to 3,600, and RequestTTLSeconds, the time a request may wait in the queue, defaults to 6 hours.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpointAsync.html
  - id: async-sns
    text: The asynchronous configuration can name an Amazon SNS success topic and error topic, and the IAM role needs sns:Publish.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-check-predictions.html
  - id: async-zero
    text: An asynchronous endpoint can scale to zero instances with a target tracking policy on ApproximateBacklogSizePerInstance; requests that arrive at zero are queued.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html
  - id: async-wake
    text: Without an extra step scaling policy on HasBacklogWithoutCapacity, an asynchronous endpoint at zero scales out only when the backlog exceeds the target value.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference-autoscale.html
  - id: async-concurrency
    text: MaxConcurrentInvocationsPerInstance caps the concurrent requests SageMaker AI sends to the model container of an asynchronous endpoint.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AsyncInferenceClientConfig.html
  - id: batch-files
    text: Batch transform reads input objects from S3 and writes one .out file per input file; with one input file and several instances, only one instance does the work.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html
  - id: batch-strategy
    text: With SplitType set to Line, BatchStrategy MultiRecord fits as many records into each request as MaxPayloadInMB allows.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html
  - id: batch-limits
    text: MaxPayloadInMB cannot exceed 100 MB, and MaxConcurrentTransforms times MaxPayloadInMB cannot exceed 100 MB either.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html
  - id: batch-join
    text: In batch transform, InputFilter selects what goes to the model, JoinSource joins the input with the prediction and OutputFilter selects what is written; input must be CSV or JSON.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html
cards:
  - id: sagemaker-inference-017
    q: An application sends large documents to a SageMaker AI asynchronous endpoint and must not poll for results. What do you configure?
    a: "**Amazon SNS success and error topics** in the asynchronous configuration.\nThe endpoint role needs `sns:Publish`."
    facts: [async-sns, async-flow]
  - id: sagemaker-inference-018
    q: A SageMaker AI asynchronous endpoint scaled to zero leaves a single new request waiting for a long time. What is missing?
    a: "A **step scaling policy on `HasBacklogWithoutCapacity`**.\nTarget tracking alone waits until the backlog exceeds its target."
    trap: true
    facts: [async-wake, async-zero]
  - id: sagemaker-inference-019
    q: A SageMaker AI asynchronous request needs 40 minutes of processing and times out. Which request value do you raise?
    a: "`InvocationTimeoutSeconds`. It defaults to 900 seconds and allows up to 3,600."
    facts: [async-timeout]
  - id: sagemaker-inference-020
    q: A SageMaker AI batch transform job has one very large CSV file and four instances, but three stay idle. What fixes it?
    a: "**Split the input into several S3 files.** A single input file is processed by only one instance."
    facts: [batch-files]
  - id: sagemaker-inference-021
    q: A batch transform job in SageMaker AI sends one request per line and runs slowly. Which settings send many records per request?
    a: "`SplitType: Line` with `BatchStrategy: MultiRecord`, sized by `MaxPayloadInMB`."
    facts: [batch-strategy, batch-limits]
  - id: sagemaker-inference-022
    q: Batch transform output must keep a customer ID next to each prediction, but the model must not receive the ID. How?
    a: "Use **data processing**: `InputFilter` drops the ID, `JoinSource` joins input and prediction, `OutputFilter` picks the output fields."
    facts: [batch-join]
  - id: sagemaker-inference-023
    q: A team sets MaxConcurrentTransforms to 8 and MaxPayloadInMB to 20 in a SageMaker AI batch transform job. Is this valid?
    a: "**No.** Their product is 160 MB and the limit is 100 MB."
    trap: true
    facts: [batch-limits]
  - id: sagemaker-inference-024
    q: Which SageMaker AI endpoint configuration value limits how many queued asynchronous requests an instance handles at once?
    a: "`MaxConcurrentInvocationsPerInstance` in the asynchronous client configuration."
    facts: [async-concurrency]
---
Both options suit work where nobody waits on an open connection. Asynchronous inference takes single requests into a queue on an endpoint. Batch transform is a job over data already in S3, and it ends.

### How it works

1. Asynchronous: put a large input in S3 and call `InvokeEndpointAsync`.
2. The call returns at once with the output location.
3. The endpoint works through its queue and writes the result, then can notify through SNS.
4. Batch transform: start a job on an S3 input; instances run, write `.out` files and stop.

| | Asynchronous | Batch transform |
|---|---|---|
| Input | One request at a time | Files under an S3 location |
| Endpoint | Yes, can scale to zero | None |
| Result | S3 object per request | One `.out` per input file |

### Exam cues

- If the question says large requests arriving at any time that may wait, think asynchronous, because it queues them.
- If the question says a known dataset scored at a set time, think batch transform, because no endpoint is needed.
- If the question says keep IDs with predictions, think batch transform data processing.

### Remember

- Inline asynchronous payload: up to 128,000 bytes.
- Timeout: 900 seconds by default, 3,600 at most; queue time 6 hours by default.
- Batch payload and concurrency product: at most 100 MB.

> **Trap:** Adding instances does not speed up a batch job that has a single input file.
