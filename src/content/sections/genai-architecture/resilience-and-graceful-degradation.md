---
title: Fallbacks for model failures
level: professional
order: 50
facts:
  - id: transient-only
    text: Retry with backoff suits transient errors such as throttling, network loss or temporary unavailability, and non-transient errors should fail fast.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html
  - id: client-errors
    text: A Bedrock 400 ValidationError means the input breaks a constraint and a 403 AccessDeniedException means missing permissions; the fix is to correct the request or the policy.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: capacity-errors
    text: A Bedrock 429 means an account quota was exceeded and a 503 means temporary service capacity or demand; AWS suggests exponential backoff with random jitter for both.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: one-layer
    text: Retries need backoff, jitter and a maximum count at only one level of the stack, or compounded retries can cause a retry storm.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.html
  - id: sfn-retry
    text: A Step Functions Retry can set MaxAttempts, BackoffRate, MaxDelaySeconds and JitterStrategy, and a Task state can have TimeoutSeconds.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: fallback-layers
    text: AWS advises adding bounded retries and multi-Region or multi-model fallback in the application to meet an availability target, beyond the routing of an inference profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
  - id: fallback-action
    text: The Generative AI Lens advises defining a fallback action for prompt flows, so that a failure ends gracefully.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genrel03-bp01.html
  - id: model-copy
    text: A customized or shared Bedrock model is by default available only in its Region and account, and some model types can be copied to other Regions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/copy-model.html
  - id: geo-iam
    text: Calling a geographic inference profile needs permission on the profile and on the foundation model in the source Region and in every destination Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: quota-per-model
    text: A Bedrock quota applies to your account for a given model and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: tool-error
    text: A Converse tool result can carry a status of success or error.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ToolResultBlock.html
  - id: fis-lambda
    text: AWS FIS has Lambda actions that add invocation delay, force invocation errors or change the HTTP integration response.
    source: https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html
cards:
  - id: genai-architecture-037
    q: An application retries every failed Amazon Bedrock call five times, including 400 validation errors. What should change?
    a: "Retry only **transient** errors such as 429 and 503.\nA validation or access error needs a fix and fails the same way again."
    facts: [transient-only, client-errors, capacity-errors]
  - id: genai-architecture-038
    q: A Step Functions task retries an AWS Lambda function whose SDK also retries Amazon Bedrock, and calls explode during a throttling event. What is the fix?
    a: "Retry at **one layer**, with backoff, jitter and a maximum.\nLayered retries multiply."
    facts: [one-layer, sfn-retry]
  - id: genai-architecture-039
    q: An application uses an Amazon Bedrock cross-Region inference profile and must meet a strict availability target. Is the profile enough?
    a: "**No**. Add bounded retries and a **multi-Region or multi-model fallback** in the application."
    facts: [fallback-layers]
    trap: true
  - id: genai-architecture-040
    q: A multi-step prompt flow on AWS fails completely when one Amazon Bedrock call cannot be completed. What should be designed in advance?
    a: "A **fallback action**, such as another model, a cached or fixed answer, or a queued reply."
    facts: [fallback-action]
  - id: genai-architecture-041
    q: A company's recovery plan calls its fine-tuned Amazon Bedrock model from a second Region. Is it there by default?
    a: "**No**. A customized model lives in its own Region.\nCopy it first, if its type supports copying."
    facts: [model-copy]
    trap: true
  - id: genai-architecture-042
    q: A team names a second Amazon Bedrock model as fallback but has never called it in production. What must be ready besides the model ID?
    a: "Its **permission** and its **quota** in that Region.\nAlso test its prompt and guardrail before an incident."
    facts: [geo-iam, quota-per-model]
  - id: genai-architecture-043
    q: A tool used by an agent through the Amazon Bedrock Converse API is down. What should the application send back to the model?
    a: "A tool result with **status error** and a clear message.\nThe model can then answer without the tool."
    facts: [tool-error]
  - id: genai-architecture-044
    q: A team wants to prove before an incident that its AWS Lambda application falls back when model calls fail or slow down. How can it test this?
    a: "Run **AWS FIS** Lambda actions that force errors or add delay.\nCheck that the fallback takes over."
    facts: [fis-lambda]
---
A model call can be throttled, time out or fail. A resilient design retries what is brief, falls back when it lasts and tells the user when the answer is reduced.

### How it works

1. Classify the error. Fix bad requests and permissions, and retry only brief faults.
2. Retry in one place, with backoff, jitter, a maximum and a total time limit.
3. When failures continue, a circuit breaker stops the calls.
4. Fall back in an order you chose and tested.
5. Count each fallback and alarm on it.

| Failure | First response |
| --- | --- |
| Throttling | Backoff, then a cross-Region inference profile |
| The model stays unavailable | Another model |
| Nothing can answer now | Cached or fixed answer, or a queue with later delivery |
| A tool fails | Error result to the agent |

### Exam cues

- If the question says brief throttling, think exponential backoff with jitter.
- If it says retries make it worse, think one retry layer and a circuit breaker.
- If it says the model itself is unavailable, think a fallback model, because the same model elsewhere may not be enough.
- If it says a custom model in another Region, think copying the model and preparing its quota and permissions there.

A self-hosted model needs its own endpoint, scaling and data wherever it must fail over.

### Remember

- Retry: 429 and 503. Do not retry: 400 validation, 403 access.
- Quotas are per account, model and Region.
- Test failures on purpose.

> **Trap:** A fallback model that was never tested can fail for its own reasons: no permission, a small quota or a prompt that does not suit it.
