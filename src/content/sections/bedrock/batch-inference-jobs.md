---
title: Batch inference jobs
level: associate
order: 170
facts:
  - id: flow
    text: A batch inference job, created with CreateModelInvocationJob, reads JSONL files from Amazon S3 and writes the responses to S3 asynchronously.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: format
    text: Each input line has a recordId and a modelInput, whose format follows the job's invocation type, the model's InvokeModel body (the default) or the Converse request body.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-data.html
  - id: order
    text: The order of records in the output file is not guaranteed to match the input.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-data.html
  - id: role
    text: Bedrock assumes a service role that needs access to the input and output buckets, plus KMS permissions when a customer managed key encrypts the input or output.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-iam-sr.html
  - id: price
    text: Select models cost 50% less in batch inference than on demand.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: limits
    text: Jobs have quotas such as a minimum number of records, records per file and per job, and input file and job size.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-data.html
  - id: states
    text: Job statuses include Validating, Scheduled, InProgress, Completed, PartiallyCompleted (not all records processed in time), Failed and Expired (scheduled but never began before the timeout).
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetModelInvocationJob.html
  - id: events
    text: Amazon EventBridge can notify you when a batch inference job completes or changes state, instead of polling.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-monitor.html
  - id: no-tools
    text: Batch jobs with the Converse type don't support tool calling, while the InvokeModel type can carry it in the model's native format; batch inference isn't supported for provisioned models.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: stop
    text: When you stop a batch job, you are charged for the tokens already processed.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-stop.html
  - id: errors
    text: A record that fails has an error object in place of modelOutput in the output file, and a manifest file summarizes record and token counts.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-results.html
  - id: transform
    text: SageMaker AI batch transform gets inferences for large datasets by starting compute instances, without a persistent endpoint.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html
  - id: embeddings
    text: "Batch inference supports embedding models such as Amazon Titan Text Embeddings V2 and Titan Multimodal Embeddings G1."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-supported.html
  - id: embed-rpm
    text: "Titan Text Embeddings offers low-latency calls, recommended for the retrieval step, and batch jobs for faster indexing; embedding models are throttled by requests per minute."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
cards:
  - id: bedrock-126
    q: After an Amazon Bedrock batch inference job, a pipeline pairs outputs with inputs by line number and gets wrong matches. What should it do?
    a: "Join on **recordId**.\nOutput order is not guaranteed."
    trap: true
    facts: [order, format]
  - id: bedrock-127
    q: An Amazon Bedrock batch inference job cannot read its input, which is encrypted with a customer managed KMS key. The submitting user has access. What is missing?
    a: "Permissions for the job's **service role**, including `kms:Decrypt`.\nBedrock assumes that role to read and write the data."
    trap: true
    facts: [role]
  - id: bedrock-128
    q: A workflow must start the next step when an Amazon Bedrock batch inference job finishes, without polling. What fits?
    a: "An **Amazon EventBridge** rule on the job state change."
    facts: [events]
  - id: bedrock-129
    q: An Amazon Bedrock batch inference job ends as PartiallyCompleted. What does that mean?
    a: "Not all records could be processed **in time**.\nRead the output files and resubmit the missing ones."
    facts: [states]
  - id: bedrock-130
    q: A job on Amazon Bedrock completed, but some records have no model answer. Where does the application find which ones failed?
    a: "In the output lines that carry an **error** object instead of `modelOutput`.\nThe manifest file gives the counts."
    facts: [errors]
  - id: bedrock-131
    q: A team wants an Amazon Bedrock batch job with Converse format records where the model calls tools. Will it work?
    a: "No. The Converse type does not support tool calling.\nUse the InvokeModel type, or run real-time requests if your code must run the tools."
    trap: true
    facts: [no-tools]
  - id: bedrock-132
    q: A company must score a large S3 dataset with its own model hosted in Amazon SageMaker AI, with no persistent endpoint. Bedrock batch inference or batch transform?
    a: "**SageMaker AI batch transform**.\nIt starts instances to run your model; Bedrock batch inference runs Bedrock models."
    facts: [transform, flow]
  - id: bedrock-133
    q: A team stops an Amazon Bedrock batch inference job halfway through. Is the job free because it did not complete?
    a: "No. Tokens already processed are **charged**."
    trap: true
    facts: [stop]
  - id: bedrock-149
    q: "A team must embed millions of document chunks with Amazon Titan Text Embeddings V2, and one call per chunk is throttled. What fits better?"
    a: "A **batch inference job** for the corpus.\nKeep real-time calls for embedding user queries, where latency matters."
    facts: [embeddings, embed-rpm]
---
Batch inference runs many prompts as one asynchronous job, for work where nobody waits on each answer: embedding a corpus, classifying or summarizing a backlog, enriching data in a pipeline. It costs less than on-demand for select models.

### How it works

1. Write JSONL files, one record per line with `recordId` and `modelInput`, and upload them to S3.
2. Call `CreateModelInvocationJob` with the model, the service role, and the S3 input and output locations.
3. The job is validated, scheduled and run. Follow it by status or EventBridge.
4. Read the output files and the manifest from S3, and join results on `recordId`.

| | Bedrock batch inference | SageMaker AI batch transform |
|---|---|---|
| Model | Bedrock models | Your SageMaker AI model |
| Runs on | Managed service, per token | Instances started for the job |

### Exam cues

- If the question says large backlog, not urgent, lowest cost, think batch inference, because select models cost 50% less than on demand.
- If the question says react when the job finishes, think EventBridge, because it notifies you of the state change and no polling is needed.
- If the question says access denied on data, think the service role and its KMS permissions, because Bedrock reads and writes the buckets with that role.
- If the question says split a set larger than the quota, think several jobs, because records and size are limited per job.
- If the question says embed a whole corpus, think batch inference, because one real-time call per chunk uses up the requests per minute quota.

### Remember

- Input and output are JSONL in S3; output order can differ.
- Quotas cover records and file and job sizes.
- About 50% cheaper for select models.
- Index in batch; embed queries in real time.

> **Trap:** A batch job is not a real-time call with a discount. There is no immediate answer, and it does not run on provisioned models.
