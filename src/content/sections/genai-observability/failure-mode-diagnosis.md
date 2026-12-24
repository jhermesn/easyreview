---
title: Failure modes of generative AI
level: professional
order: 80
facts:
  - id: stop
    text: Converse stopReason distinguishes a normal end from cases such as max_tokens, model_context_window_exceeded and guardrail_intervened.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
  - id: count
    text: The CountTokens API returns the input token count before inference at no charge, for models that support it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html
  - id: metrics
    text: Amazon Bedrock runtime metrics count calls, latency, errors, throttles and tokens; none of them measures whether an answer is right.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: faithfulness
    text: Knowledge base evaluation separates retrieval measures such as context relevance from faithfulness, which measures hallucination against the retrieved text.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: logged
    text: An invocation log record holds the model ID and the input and output bodies of the call.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: sampling
    text: Temperature, top K and top P control randomness by changing how the next token is sampled.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: sync
    text: After files are added, changed or removed in a data source, the knowledge base must be synced before the change is reflected.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
  - id: spans
    text: Spans record the start, end and details of each operation in a request, arranged in a parent and child hierarchy.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Transaction-Search.html
cards:
  - id: genai-observability-057
    q: A model application returns HTTP 200 and normal latency, but users report wrong answers. Why do the Amazon Bedrock runtime metrics show nothing?
    a: |-
      They measure calls and tokens, **not correctness**.
      Check the stop reason, sources, prompt text and versions.
    trap: true
    facts: [metrics, stop, logged]
  - id: genai-observability-058
    q: An Amazon Bedrock application asked for JSON and sometimes gets text cut off mid-object. Which field confirms truncation?
    a: |-
      **stopReason** `max_tokens`.
      Raise the output limit or ask for a shorter answer.
    facts: [stop]
  - id: genai-observability-059
    q: Long conversations in an Amazon Bedrock assistant fail or lose early instructions. How can the application prevent overflow before calling?
    a: |-
      Count input with **CountTokens** and keep room for the answer.
      Trim or summarize history on purpose, not by a silent cut.
    facts: [count, stop]
  - id: genai-observability-060
    q: A retrieval assistant answers with claims that are absent from the passages it retrieved, and the passages do cover the question. Is this a retrieval failure?
    a: |-
      No. It is **hallucination** at generation.
      Poor or missing passages would point to retrieval.
    trap: true
    facts: [faithfulness]
  - id: genai-observability-061
    q: A document in the Amazon S3 data source of a knowledge base was updated, but answers still quote the old text. What should be checked first?
    a: |-
      Whether the data source was **synced** after the change.
      Also clear any answer cache of your own.
    facts: [sync]
  - id: genai-observability-062
    q: The same question to a foundation model gives different answers across requests. What should be compared in the logs?
    a: |-
      The **model ID, full input and sampling settings**.
      Different passages or prompt versions change the input; sampling varies output.
    facts: [logged, sampling]
  - id: genai-observability-063
    q: An agent's final answer is wrong after several steps with tools. In a trace, which step should be investigated?
    a: |-
      The **first step** whose output is wrong.
      Later steps usually build on it and repeat the error.
    facts: [spans]
  - id: genai-observability-064
    q: A team found a bad model answer in production. How should it test a fix?
    a: |-
      Replay the **logged input** with the same settings, change one thing and compare.
      Then add the case to the test set.
    facts: [logged, sampling]
---
A model application often fails without an error. Name the failure by its symptom, find the first bad step and give each mode a signal.

### How it works

1. Take the request from the invocation log and the trace.
2. Find the first step with a wrong output.
3. Reproduce with the same input and parameters.
4. Change one thing, then add the case to the golden set and an alarm on its signal.

| Symptom | Likely cause | Signal |
|---|---|---|
| Input too long, or early text ignored | Context overflow or a silent cut in your code | Error, token count before the call |
| Cut mid-sentence, broken JSON | Truncation | `max_tokens` stop reason |
| Generic or "I do not know" answer | Retrieval miss | Poor retrieved passages |
| Claims not in good passages | Hallucination | Faithfulness, grounding score |
| Behaviour worsens as rules pile up | Prompt drift: instructions conflict | Regression tests by prompt version |
| Same call repeated | Tool loop | Repeated spans, step limit |
| Wrong tool chosen | Tool descriptions overlap | Tool choice in the trace |
| Old facts | Index not synced or cache | Sync status, cache age |

### Exam cues

- If the question says success status but bad answer, think stop reason, sources and prompt version, because metrics show no error.
- If the question says cut answers, think `max_tokens`.
- If the question says good passages but invented claims, think hallucination and grounding checks.
- If the question says stale answers, think sync and cache.

### Remember

- Count tokens before the call when history grows.
- Sampling settings make outputs vary.

> **Trap:** Raising temperature or switching models does not fix a retrieval miss. Look at the passages first.
