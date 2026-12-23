---
title: Token quotas and throughput sizing
level: professional
order: 160
facts:
  - id: quotas
    text: A Bedrock quota is the maximum tokens per minute or requests per minute for your account on a model and Region; it is not reserved capacity, and some models have only one of the two.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: reserve
    text: At the start of a request, total input tokens plus max_tokens are deducted from the token quota, and the request is throttled if a quota is exceeded.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
  - id: settle
    text: At the end, the usage is input plus cache write tokens plus output times the burndown rate; unused tokens are returned and cache reads don't count.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
  - id: burndown
    text: The output burndown rate depends on the model, and billing is still for actual token usage only.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
  - id: estimate
    text: AWS advises load testing with representative distributions of input size, output size, latency and concurrency.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: count
    text: CountTokens returns the input token count that the same request would be charged for on a given model, and it incurs no charge; only some models support it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html
  - id: units
    text: A Provisioned Throughput model unit specifies both how many input tokens and how many output tokens it can handle per minute.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html
  - id: metric
    text: The EstimatedTPMQuotaUsage metric is an approximation that doesn't reflect the reservation that drives throttling, so it shouldn't be the only planning signal.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: adjustable
    text: On-demand per-model quotas are generally not adjustable, while cross-Region and global cross-Region quotas generally are, and each has its own quota entry.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: smooth
    text: Near a quota, AWS advises smoothing traffic, bounding concurrency and queueing work, and keeping the prompt prefix stable so prompt caching keeps working.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: embed
    text: Embedding models are throttled by requests per minute rather than tokens per minute.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html
cards:
  - id: bedrock-118
    q: An Amazon Bedrock application is throttled although its real token use is well below the tokens per minute quota, and max_tokens is set very high. Why?
    a: "The quota is charged **input plus max_tokens** when each request starts.\nSet `max_tokens` close to the real response size."
    trap: true
    facts: [reserve]
  - id: bedrock-119
    q: A model on Amazon Bedrock has a 5x output burndown rate. A request uses 1,000 input and 100 output tokens without caching. How much quota and billing?
    a: "**1,500** tokens of quota and **1,100** billed.\nBurndown changes quota use, not the bill."
    trap: true
    facts: [settle, burndown]
  - id: bedrock-120
    q: A team must know the exact input token count of an Amazon Bedrock Converse request before sending it, without paying for inference. What fits?
    a: "The **CountTokens** API, on a model that supports it."
    facts: [count]
  - id: bedrock-121
    q: A team sizes Amazon Bedrock capacity from the average request size. Why can production still throttle, and how should it test?
    a: "Averages hide large requests and bursts.\nLoad test with realistic **distributions** of input, output and concurrency."
    facts: [estimate, quotas]
  - id: bedrock-122
    q: A workload has long inputs and short outputs. How should it size Amazon Bedrock Provisioned Throughput model units?
    a: "Check **both** limits of a unit, input and output tokens per minute, and buy for the one that needs more units."
    facts: [units]
  - id: bedrock-123
    q: A team plans Amazon Bedrock capacity only from the EstimatedTPMQuotaUsage metric, which stays low while requests are throttled. Why?
    a: "The metric is an approximation that **does not show the reservation** of input plus max_tokens."
    trap: true
    facts: [metric, reserve]
  - id: bedrock-124
    q: A company's on-demand Amazon Bedrock token quota cannot be adjusted, and requests are throttled at peak. Which call path may allow a higher quota?
    a: "**Cross-Region inference**, whose quotas are separate and generally adjustable.\nSmooth and queue traffic too."
    facts: [adjustable, smooth]
  - id: bedrock-125
    q: An Amazon Bedrock embedding job is throttled. The team shortens each text, but throttling continues. What should change?
    a: "Plan by **requests per minute**, the limit for embedding models.\nSend fewer requests, not shorter ones."
    trap: true
    facts: [embed]
---
On-demand capacity is governed by quotas that count tokens in a way that differs from the bill. Sizing means knowing what is reserved when a request starts and what is kept when it ends.

### How it works

1. At the start, Bedrock deducts input tokens plus `max_tokens`.
2. At the end, it keeps input plus cache writes plus output times the burndown rate, and returns the rest.
3. Whichever quota runs out first throttles: tokens or requests.

Order of fixes when throttled:

1. Lower `max_tokens` to the real output size.
2. Cache the repeated prefix.
3. Smooth and bound traffic with a queue.
4. Use a cross-Region profile.
5. Request a quota increase where the quota is adjustable.
6. Reserve capacity.

### Exam cues

- If the question says throttled with low real usage, think `max_tokens`, because the full value is deducted from the quota when the request starts.
- If the question says count tokens before the call, think CountTokens, because it returns the input count at no charge.
- If the question says size model units, think input and output limits separately, because a unit has a separate rate for each.
- If the question says embeddings throttled, think requests per minute, because embedding models are not throttled by tokens.

### Remember

- Reservation: input + `max_tokens`. Final: input + cache write + output x burndown.
- Cache reads do not count toward the quota.
- A quota is a ceiling, not a capacity guarantee.

> **Trap:** The burndown rate does not raise the price. It only uses quota faster.
