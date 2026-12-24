---
title: Language models inside data pipelines
level: associate
order: 50
facts:
  - id: asynchronous-batch
    text: Bedrock batch inference reads model inputs from S3, processes prompts asynchronously and places output files in S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: record-correlation
    text: Bedrock batch inputs use JSON Lines records with modelInput and an optional recordId; output record order need not match input order.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-data.html
  - id: batch-cost
    text: As of December 2026, Bedrock offers lower batch inference prices than on-demand inference for selected foundation models.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: direct-integration
    text: Step Functions can invoke Bedrock models directly and use S3 input or output references; its documented CreateModelCustomizationJob.sync integration waits for model customization.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
  - id: batch-progress
    text: Bedrock batch jobs expose status and progress through GetModelInvocationJob, and EventBridge can notify consumers of job completion or state changes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-monitor.html
  - id: throughput-boundary
    text: Bedrock throughput depends on model and endpoint quotas and available capacity; AWS recommends bounded concurrency, request queues and backoff with jitter for transient errors.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: schema-output
    text: Supported Bedrock models can constrain responses to a supported JSON schema using structured outputs, including extracting structured fields from text.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
  - id: warehouse-permissions
    text: "Redshift ML CREATE EXTERNAL MODEL makes a Bedrock model callable from SQL for tasks such as text generation, sentiment analysis and translation; it needs an IAM role with Bedrock permissions, and Bedrock runtime quotas still apply."
    source: https://docs.aws.amazon.com/redshift/latest/dg/machine-learning-br.html
  - id: input-screening
    text: ApplyGuardrail can evaluate input text independently before model invocation and apply configured sensitive-information safeguards.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
  - id: prompt-traceability
    text: AWS recommends versioning prompts and maintaining metadata and evaluation results for each version so changes can be tracked and rolled back.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-prompt-lifecycle.html
  - id: model-size
    text: AWS recommends evaluating smaller models first and increasing model size until the workload's quality and performance requirements are met.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html
  - id: aurora-sql
    text: "Aurora PostgreSQL machine learning provides aws_bedrock.invoke_model to call Bedrock models from SQL code."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/postgresql-ml.html
  - id: bda
    text: "Amazon Bedrock Data Automation turns unstructured documents, images, video and audio into structured output without you building the classification and extraction steps."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html
  - id: blueprint
    text: "A Bedrock Data Automation blueprint lists the fields expected in custom output; custom output works for documents, images and audio, while video has standard output."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-how-it-works.html
cards:
  - id: data-pipelines-033
    q: A Bedrock batch enrichment pipeline must join responses back to source rows. Can it rely on output line positions?
    a: No. Supply a stable recordId and correlate by that ID; batch output order can differ from input order.
    trap: true
    facts: [record-correlation]
  - id: data-pipelines-034
    q: A Step Functions pipeline only invokes a Bedrock model and stores its response in S3. Is a Lambda wrapper required for that call?
    a: No. The optimized Bedrock integration invokes the model directly and supports S3 input and output references.
    facts: [direct-integration]
  - id: data-pipelines-035
    q: A pipeline submits Bedrock batch inference and sees a Step Functions example using CreateModelCustomizationJob.sync. Does that example wait for batch inference?
    a: No. It waits for model customization. Track batch inference with GetModelInvocationJob or its EventBridge state notifications.
    trap: true
    facts: [direct-integration, batch-progress]
  - id: data-pipelines-036
    q: Hundreds of parallel pipeline workers call Amazon Bedrock and begin receiving transient throttling errors. What should change before adding more workers?
    a: Bound concurrency, queue requests and retry with backoff and jitter. Check the quotas for the actual model and endpoint.
    facts: [throughput-boundary]
  - id: data-pipelines-037
    q: A Bedrock pipeline extracts fields from free text into downstream JSON records. Which model feature constrains the response format?
    a: Structured outputs with a supported JSON schema. Use a model that supports the feature and define the required record structure.
    facts: [schema-output]
  - id: data-pipelines-038
    q: "A Redshift pipeline must translate a text column through Bedrock using SQL. What database object and permission path does it need?"
    a: "A Bedrock-backed external model and its inference function, with an IAM role allowed to call Bedrock. Runtime quotas still apply."
    facts: [warehouse-permissions]
  - id: data-pipelines-039
    q: A Bedrock pipeline needs to screen free-text input before sending it to a model. Can its safeguards run independently first?
    a: Yes. ApplyGuardrail can evaluate input without invoking the model, using the configured sensitive-information safeguards.
    facts: [input-screening]
  - id: data-pipelines-040
    q: A Bedrock enrichment pipeline's quality changed after a prompt edit. What records make the change reviewable and reversible?
    a: Prompt versions with metadata and evaluation results. Use those records to compare behavior and select an earlier version when needed.
    facts: [prompt-traceability]
  - id: data-pipelines-049
    q: "Rows stored in Amazon Aurora PostgreSQL must be classified by an Amazon Bedrock model from within a SQL statement. What provides this?"
    a: "Aurora machine learning, through `aws_bedrock.invoke_model`."
    facts: [aurora-sql]
  - id: data-pipelines-067
    q: "A pipeline must extract a fixed set of fields from scanned forms and call recordings with one managed service. What fits in Amazon Bedrock?"
    a: "Bedrock Data Automation with blueprints. Each blueprint lists the fields to return, and the service handles documents, images and audio."
    facts: [bda, blueprint]
---

A language model can enrich text during a pipeline, for example by translating a field or extracting a structured record. Choose the invocation method from the required response time, then control throughput and the output format before passing results downstream.

### How it works

1. Evaluate a smaller model against the required quality. Version the prompt and keep its evaluation metadata.
2. Apply configured input safeguards before model invocation. Use structured outputs when the next stage needs a JSON record.
3. Choose asynchronous S3 batch processing for work that can wait, a direct Step Functions model invocation for a workflow task, or a SQL function in Redshift or Aurora PostgreSQL.
4. Bound parallel calls and handle transient failures. For batch jobs, track status and correlate output by record ID before joining it to source rows.

| Pipeline need | Mechanism | Boundary |
| --- | --- | --- |
| Many prompts processed asynchronously | Bedrock batch inference | S3 input and output; check model eligibility |
| A model invocation inside a workflow | Step Functions optimized integration | Customization `.sync` is a different operation from batch inference |
| SQL-driven text enrichment | Redshift ML external model | Warehouse IAM role needs Bedrock permissions |
| SQL call from an operational database | Aurora PostgreSQL `aws_bedrock.invoke_model` | Runs from SQL in the database |
| Fields extracted into JSON | Bedrock structured outputs | Use a supported model and schema |
| Fields from documents, images or audio | Bedrock Data Automation blueprint | Video supports standard output only |
| Input screening before inference | ApplyGuardrail | Configure safeguards appropriate to the text |

### Exam cues

- If the question says batch output must match original rows, think explicit record IDs, because output order is not guaranteed.
- If the question says SQL inference is throttled, think Bedrock runtime limits, because a Redshift function does not bypass them.
- If the question says avoid a wrapper around a workflow model call, think the Step Functions Bedrock integration, because it can invoke the model directly.
- If the question says structured fields from documents, images, video or audio with little code, think Bedrock Data Automation, because it runs the extraction steps for you.

### Remember

- JSON Lines stores one JSON object per line.
- Selected models have discounted batch pricing as of December 2026.
- A quota permits a request rate; it does not reserve model capacity.
- Version prompts with their evaluation metadata before changing enrichment behavior.

> **Trap:** Increasing pipeline worker count can increase throttling rather than throughput. Limit calls at the Bedrock boundary and queue work that can wait.
