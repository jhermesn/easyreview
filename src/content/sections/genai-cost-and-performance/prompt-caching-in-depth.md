---
title: Prompt caching
level: associate
order: 20
facts:
  - id: types
    text: Bedrock has implicit prompt caching, which tries to reuse prompt prefixes with no cache controls, and explicit caching, which you opt into with cache checkpoints; support varies by model and API, and neither guarantees a hit.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: static-first
    text: A changed prefix is a cache miss, so static content goes first and changing content last.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: order
    text: Checkpoints are processed as tools, then system, then messages, so a change in an earlier section invalidates the cache of the later ones.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: minimum
    text: A checkpoint needs a model-specific minimum of tokens in the whole prefix before it, currently from 512 to 4,096; below it the request succeeds but nothing is cached.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: max-points
    text: Claude models allow up to 4 cache checkpoints per request, and several help when parts of the prompt change at different times.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: ttl
    text: The cache time to live resets on each hit; many models support 5 minutes, and some also offer 1 hour.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: price
    text: Cache reads are billed at a cache-read rate, and cache writes can cost more than standard input tokens, depending on the model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: quota
    text: Cache reads are billed at a lower rate and are left out of the tokens per minute quota; cache writes still use that quota.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: fields
    text: In Converse with caching, inputTokens counts only uncached input; the total input of the request is inputTokens plus cacheReadInputTokens plus cacheWriteInputTokens.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: cris
    text: Prompt caching works with cross-Region inference, but at times of high demand the routing can lead to more cache writes.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: no-batch
    text: Prompt caching is only for on-demand inference and is not supported with the batch inference API.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: prompt-mgmt
    text: In Bedrock Prompt management you can turn on prompt caching when you create or change a prompt, for the parts that the model supports.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html
  - id: window
    text: "For Claude 3.7 and later models, a request fails with a validation error when its prompt tokens plus max_tokens exceed the context window of the model."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html
cards:
  - id: genai-cost-and-performance-009
    q: A system prompt for an Amazon Bedrock model starts with the current date and the user name, followed by long fixed rules. Why are there few cache hits?
    a: "The **prefix changes** on each request.\nPut the fixed rules first and the date and name after the cache checkpoint."
    facts: [static-first]
  - id: genai-cost-and-performance-010
    q: A team adds a cachePoint after a very short Amazon Bedrock system prompt. The call works, but no tokens are written to the cache. Why?
    a: "The prefix is **below the model's minimum** token count.\nNo error is returned."
    trap: true
    facts: [minimum]
  - id: genai-cost-and-performance-011
    q: An agent on Amazon Bedrock changes its tool list on each request, and the cached system prompt is never read. Why?
    a: "**Tools come before system** in the cached prefix.\nA change there invalidates everything after it. Keep tools stable."
    trap: true
    facts: [order]
  - id: genai-cost-and-performance-012
    q: A long document is cached for one Amazon Bedrock call and never sent again. Does prompt caching save money?
    a: "No, it can **cost more**.\nThe write may be priced above normal input, and no cheaper read follows."
    trap: true
    facts: [price]
  - id: genai-cost-and-performance-013
    q: Users of an Amazon Bedrock assistant ask follow-ups about ten minutes apart on the same large context. What should be checked in the cache setup?
    a: "Whether the model offers a **1-hour TTL**.\nA 5-minute cache expires between the questions."
    facts: [ttl]
  - id: genai-cost-and-performance-014
    q: An Amazon Bedrock application near its tokens per minute quota repeats a large prefix on every call. Besides cost, what does a cache hit improve?
    a: "**Quota headroom**.\nTokens read from the cache do not count toward tokens per minute."
    facts: [quota]
  - id: genai-cost-and-performance-015
    q: An Amazon Bedrock dashboard shows very low inputTokens after prompt caching was enabled. How is the cache hit share of input calculated?
    a: "`cacheReadInputTokens` divided by the sum of `inputTokens`, `cacheReadInputTokens` and `cacheWriteInputTokens`.\n`inputTokens` alone excludes cached tokens."
    trap: true
    facts: [fields]
  - id: genai-cost-and-performance-016
    q: A nightly Amazon Bedrock batch inference job repeats the same instructions in every record. Will prompt caching lower its cost?
    a: "No. Prompt caching is **not supported with batch inference**."
    trap: true
    facts: [no-batch]
  - id: genai-cost-and-performance-056
    q: "A conversation on Amazon Bedrock reaches the context window limit of the model. Does prompt caching make room for more text?"
    a: "No. The cached prefix is **still part of the request**; caching lowers its cost and delay only.\n- Shorten the history or use a model with a larger window."
    trap: true
    facts: [fields, window]
---
Prompt caching lets Bedrock keep the processed start of a prompt and reuse it, so repeated context costs less and answers start sooner. The model still writes a new answer every time.

### How it works

1. Put what never changes first: tools, system instructions, documents.
2. Mark the end of that part with a cache checkpoint, where the model uses explicit caching.
3. The first call writes the prefix to the cache.
4. A later call with an identical prefix, within the TTL, reads it.
5. Check the usage fields to see reads and writes.

| Need | Fits |
|---|---|
| Same long prefix, new question each time | Prompt caching |
| Same question, same answer | A response cache |
| Large offline job | Batch inference, without prompt caching |

### Exam cues

- If the question says the same long document or system prompt on every call, think prompt caching.
- If the question says caching is on but never hits, think a changing prefix, too few tokens or an expired TTL.
- If the question says more cache writes at peak with cross-Region inference, think routing.

### Remember

- Minimum per checkpoint: 512 to 4,096 tokens, by model.
- Claude: up to 4 checkpoints.
- TTL: commonly 5 minutes, renewed on each hit; 1 hour on some models.
- Order: tools, system, messages.
- Reads do not count toward the token quota; writes do.
- Cached tokens are still input of the request, so they fill the context window.
- Prompt management can turn caching on for a stored prompt.

> **Trap:** Prompt caching is not response caching. It saves work on the input, and the output is still generated and billed.
