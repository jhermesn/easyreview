---
title: Token budgets per user and application
level: associate
order: 40
facts:
  - id: quota-scope
    text: A Bedrock quota is the maximum tokens or requests per minute that your account is allowed to use, set for the model and how you call it, and it is not a reservation.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: tokens-not-rpm
    text: Two workloads with the same requests per minute can consume very different numbers of tokens, so AWS advises rate-limiting by tokens and concurrency.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: plans
    text: API Gateway usage plan quotas and throttling are best-effort and not hard limits, and AWS says not to rely on them to control costs.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - id: atomic
    text: DynamoDB UpdateItem can increment an atomic counter; the update is not idempotent, so where overcounting or undercounting is not acceptable a conditional update is safer.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html
  - id: ttl
    text: DynamoDB deletes items with an expired TTL attribute typically within a few days, not at the moment they expire.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
  - id: validation
    text: API Gateway REST APIs can validate a request body against a JSON schema model before the integration is called.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html
  - id: reserve
    text: At the start of a request, Bedrock deducts input tokens plus max_tokens from the token quota.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
  - id: budgets
    text: AWS Budgets data updates up to three times a day, except AI cost budgets, which update within minutes and can block new Bedrock requests at the limit.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: user-budgets
    text: The preview of AI cost budgets per user or group only raises alerts; it cannot block calls.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: retry
    text: For transient throttling, AWS advises honoring a Retry-After header if present, and otherwise exponential backoff with random jitter, with bounded client concurrency and queues.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: alarms
    text: Service Quotas lets you create CloudWatch alarms that warn when you are near a quota value, for quotas that support them.
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/configure-cloudwatch.html
  - id: increase
    text: AWS advises requesting quota increases ahead of time for each model and inference profile you might use; on-demand per-model quotas are generally not adjustable.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: bot
    text: The Bot Control managed rule group of AWS WAF manages requests from bots, which can consume excess resources.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html
  - id: waf-rate
    text: "A rate-based rule in AWS WAF counts incoming requests and limits them when they arrive too fast."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html
cards:
  - id: genai-cost-and-performance-025
    q: Two applications in one AWS account call the same Amazon Bedrock model in one Region the same way. A bulk job in one causes throttling in the other. Why?
    a: "They **share one account quota**.\nLimit each application's tokens and concurrency yourself, or separate them."
    facts: [quota-scope, tokens-not-rpm]
  - id: genai-cost-and-performance-026
    q: An API in Amazon API Gateway gives each user 1,000 requests a day through a usage plan, but model cost per user still varies widely. What is missing?
    a: "A **token counter** per user.\nRequests differ greatly in tokens, and usage plan limits are best-effort."
    trap: true
    facts: [plans, tokens-not-rpm]
  - id: genai-cost-and-performance-027
    q: A gateway must never let a user pass a daily token budget, stored in Amazon DynamoDB, even with parallel calls. How is the check written?
    a: "**Reserve with a conditional update** before the model call, then correct it with the real usage.\nThe limit is tested in the same write that adds the tokens; a plain counter can miscount on retries."
    facts: [atomic]
  - id: genai-cost-and-performance-028
    q: A budget table in Amazon DynamoDB uses TTL to reset each user's daily counter at midnight. Why is that unreliable?
    a: "TTL deletion is **not immediate**.\nPut the day in the key, and use TTL only to clean up old items."
    trap: true
    facts: [ttl]
  - id: genai-cost-and-performance-029
    q: Some clients send huge texts to an Amazon API Gateway REST API in front of a model. How can oversized bodies be rejected before any code runs?
    a: "**Request validation** with a JSON schema model, for example a maximum string length.\nThe model is never called."
    facts: [validation]
  - id: genai-cost-and-performance-030
    q: A gateway lets the client choose max_tokens for Amazon Bedrock calls, and a few users send very large values. What is the risk and the fix?
    a: "Large reservations **use up the token quota**.\nSet a fixed cap on the server."
    facts: [reserve]
  - id: genai-cost-and-performance-031
    q: A company relies on an AWS AI cost budget for individual users to stop a user who passes a monthly Amazon Bedrock amount. Will it stop the calls?
    a: "No. User and group budgets (preview) **only alert**.\nBlock per user in your own gateway."
    trap: true
    facts: [user-budgets, budgets]
  - id: genai-cost-and-performance-032
    q: A team expects an Amazon Bedrock traffic peak at a product launch. What should be prepared about quotas?
    a: "Request increases **ahead of time** for each model and profile used, where adjustable, and alarm before the limit."
    facts: [increase, alarms]
  - id: genai-cost-and-performance-060
    q: "An Amazon API Gateway REST API should reject very long prompts before a model is called. What does a JSON schema model offer, and what can it not count?"
    a: "A **`maxLength`** on the prompt field, so the API returns 400 before the integration.\n- It counts characters. Exact token limits need `CountTokens` or application code."
    facts: [validation]
  - id: genai-cost-and-performance-061
    q: "A public chatbot on AWS gets automated traffic at night, and the model bill grows. Which controls lower the cost?"
    a: "**AWS WAF** rate rules and Bot Control in front, **sign-in**, and a **token budget per user**.\n- WAF counts requests, so it cannot limit tokens by itself."
    facts: [waf-rate, bot, tokens-not-rpm]
---
Bedrock limits an account, not your end users. A fair and affordable application counts tokens per user and per application itself, and refuses calls before the model is reached.

### How it works

1. Check the request: known caller, allowed size, budget left.
2. Reserve the expected tokens in a counter keyed by user and period.
3. Call the model with a server-side `maxTokens`.
4. Correct the counter with the `usage` of the answer.
5. When the budget is finished, return HTTP 429 and say when to try again.

| Control | Limits | Gap |
|---|---|---|
| Bedrock quota | Account use of a model per minute | No per-user share |
| Request schema (`maxLength`) | Characters in the prompt | Not tokens |
| AWS WAF rate and bot rules | Automated traffic | Not tokens |
| Usage plan | Requests per API key | Best-effort, not tokens |
| Own token counter | Tokens per user or app, at once | You build and run it |
| AWS Budgets | Spend | AI cost budgets block at account level only |
| Separate accounts | Quota and bill isolation | More to manage |

Application inference profiles add cost visibility by team, not a limit.

### Exam cues

- If the question says cap tokens per user in real time, think a counter checked before the call.
- If the question says one team starves another, think a shared account quota.
- If the question says retries after throttling, think backoff with jitter and bounded concurrency.

### Remember

- Quotas count per account; a quota is not reserved capacity.
- Usage plan limits are best-effort.
- DynamoDB TTL deletes later, typically within a few days.

> **Trap:** A request limit is not a token limit. One request can carry ten tokens or a very long document.
