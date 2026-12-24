---
title: Tuning latency of model applications
level: professional
order: 50
facts:
  - id: phases
    text: InvocationLatency is the time to first token plus the output tokens divided by the output tokens per second; input length mainly drives the first part and output length the second.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html
  - id: ttft-stream
    text: Bedrock publishes TimeToFirstToken only for the streaming operations ConverseStream and InvokeModelWithResponseStream.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html
  - id: otps
    text: A drop in output tokens per second points to slower generation by the model, while InvocationLatency alone can also rise because prompts or answers got longer.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html
  - id: fallback
    text: Latency-optimized inference (preview) serves a request at standard latency and standard price once its quota is reached, and the API response shows the latency setting that served the request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html
  - id: parallel
    text: A Step Functions Parallel state runs its branches as concurrently as possible and waits for all of them to finish before moving on.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-parallel.html
  - id: apply
    text: The ApplyGuardrail API evaluates text with a guardrail without invoking a foundation model, so it can be called at any stage of an application.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
  - id: timeouts
    text: In botocore, connect and read timeouts both default to 60 seconds, the connection pool to 10 connections, and TCP keepalive is off by default.
    source: https://docs.aws.amazon.com/botocore/latest/reference/config.html
  - id: reuse
    text: AWS advises initializing SDK clients outside the Lambda function handler so that later invocations in the same execution environment reuse them.
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html
  - id: percentile
    text: In CloudWatch, p95 is the value that 95 percent of the data in the period is below, and percentiles show the distribution of a metric better.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
  - id: stream
    text: Streaming responses can improve the latency that a user perceives for answers that are not cached.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp01.html
  - id: reserve
    text: At the start of each request, Bedrock deducts input tokens plus max_tokens from the token quota, and it throttles the request if a quota is exceeded.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
  - id: keep-alive
    text: A new TCP connection for a short request can take longer than the request itself; the AWS SDK for JavaScript v3 reuses connections by default.
    source: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-reusing-connections.html
  - id: optimized-setting
    text: Latency-optimized inference is requested with performanceConfig latency set to optimized; the default is standard, and the preview covers a few models in some US Regions through cross-Region inference.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html
  - id: progress
    text: AWS advises a visible progress indicator when a stream has to pause, for example during a tool call, so that the user does not see a silent gap.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf02-bp04.html
cards:
  - id: genai-cost-and-performance-033
    q: An Amazon Bedrock application takes long to show the first word of an answer, then streams quickly. The prompt carries a huge context. What should be reduced or cached?
    a: "The **input**.\nTime to first token scales mainly with input length."
    facts: [phases]
  - id: genai-cost-and-performance-034
    q: An Amazon Bedrock application shows the first token quickly, but long reports take a minute to finish. Which change helps total time most?
    a: "**Shorter output** or a model that generates faster.\nAfter the first token, time grows with the number of output tokens."
    facts: [phases]
  - id: genai-cost-and-performance-037
    q: Some Amazon Bedrock requests that ask for latency-optimized inference are as slow as before, with no error. Where should the team look?
    a: "At the **latency setting in the response**.\nPast the quota, requests are served as standard, at the standard price."
    trap: true
    facts: [fallback]
  - id: genai-cost-and-performance-038
    q: A workflow sends five independent document checks to Amazon Bedrock one after another and is too slow. What changes, and what is the catch?
    a: "Run them **in parallel**, for example with a Step Functions Parallel state.\nTotal time follows the slowest, but the five reserve quota at the same time."
    facts: [parallel, reserve]
  - id: genai-cost-and-performance-039
    q: A RAG application runs an input check with Amazon Bedrock Guardrails, then retrieval, then the model. How can the check stop adding to the wait?
    a: "Call **ApplyGuardrail while retrieval runs**, and call the model only if the input passes."
    facts: [apply, parallel]
  - id: genai-cost-and-performance-040
    q: An AWS Lambda function creates a new Amazon Bedrock client inside the handler on every invocation. What is the simple latency fix?
    a: "Create the client **outside the handler** and reuse it."
    facts: [reuse]
  - id: genai-cost-and-performance-042
    q: The average latency of an Amazon Bedrock application looks fine, yet some users complain of very slow answers. What should be measured?
    a: "**Percentiles** such as p95 and p99.\nThe average hides the slow tail."
    facts: [percentile]
  - id: genai-cost-and-performance-054
    q: "An application runs 50 concurrent Amazon Bedrock calls through one botocore client with default settings, and calls wait before they are sent. What do you change?"
    a: "Raise **`max_pool_connections`**, which defaults to 10, to match the concurrency.\n- Reuse the client so open connections serve later calls."
    facts: [timeouts, keep-alive, reuse]
  - id: genai-cost-and-performance-055
    q: "A supported Amazon Bedrock model is called through a cross-Region inference profile, but requests still run at standard latency. What must the request contain?"
    a: "**`performanceConfig` with `latency` set to `optimized`**. The default is standard.\n- Above the quota, the request is served and charged as standard."
    facts: [optimized-setting, fallback]
  - id: genai-cost-and-performance-062
    q: "An assistant on AWS runs five steps before it answers, and users think it is stuck. The steps cannot get faster. What do you change?"
    a: "**Show progress and send each finished part**, instead of waiting for the last step.\n- The total time stays the same, but the user sees that work goes on."
    facts: [progress]
---
The wait for an answer is a chain of steps, and only some of them are the model. Measure each step before choosing a fix.

### How it works

1. Split the time: network, retrieval, checks, time to first token, generation.
2. If the first token is slow, look at input length and load.
3. If the total is slow, look at output length and generation speed.
4. Fix in this order, cheapest first: shorter output, smaller model, prompt caching, streaming, latency-optimized inference or the Priority tier, then reserved capacity.
5. Run independent steps side by side.
6. Test with real input lengths, from where users are.

| Symptom | Look at |
|---|---|
| Late first token | Input length, caching |
| Slow finish | Output length, model speed |
| Slow only in the tail | Percentiles, retries, throttling |
| Many short steps | Parallel calls, client reuse |

For a long job, split the work into steps and send each finished part to the user, so something useful appears before the end. Keep connections open between calls, with a pool as large as the number of concurrent calls.

Known frequent questions can be answered before the user asks, from a cache. Keep SDK retries within the time the user will wait.

### Exam cues

- If the question says users see nothing for a long time, think streaming.
- If the question says independent model calls run in sequence, think parallel branches.
- If the question says tell model slowdown from longer answers, think output tokens per second.

### Remember

- botocore defaults: 60 second connect and read timeouts, pool of 10.
- TimeToFirstToken: streaming only.
- Latency-optimized inference falls back to standard at its quota.

> **Trap:** Streaming shows text sooner but does not make generation finish sooner. A shorter answer does.
