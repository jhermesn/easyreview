---
title: Calling third-party APIs from a function
level: associate
order: 960
facts:
  - id: secret-extension
    text: "The AWS Parameters and Secrets Lambda extension retrieves Secrets Manager secrets and caches them, for 300 seconds by default, so the function does not call the service on every invocation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html
  - id: stateless-progress
    text: "A function should commit permanent data changes to a durable store such as S3, DynamoDB or SQS before it exits, not rely on what is left in its environment."
    source: https://docs.aws.amazon.com/lambda/latest/dg/concepts-application-design.html
  - id: retry-backoff-429
    text: "Retry with exponential backoff suits a service that throttles with 429 Too Many Requests; the calls should be idempotent."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html
  - id: jitter
    text: "Jitter adds randomness to retry delays so that clients that failed together do not all retry at the same time."
    source: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
  - id: remote-timeouts
    text: "AWS recommends setting a timeout on any remote call, including both a connection timeout and a request timeout."
    source: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
  - id: reserved-protects
    text: "Reserved concurrency can limit a function's concurrency so that it does not overwhelm downstream resources."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html
  - id: vpc-egress
    text: "A function attached to private subnets reaches the public internet through a NAT gateway; in a public subnet it still has no way out to the internet."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html
  - id: nat-source-ip
    text: "A public NAT gateway used with an internet gateway sends traffic with its Elastic IP address as the source address."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
  - id: scheduler
    text: "EventBridge Scheduler creates one-time or recurring cron and rate schedules and can invoke targets such as Lambda and SQS with configurable retries."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html
  - id: distributed-map
    text: "A Step Functions Distributed Map runs items as child workflow executions, with a MaxConcurrency setting to cap how many run in parallel."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html
  - id: managed-connector
    text: "Amazon AppFlow is a managed service that moves data between SaaS applications and AWS services on demand, on events or on a schedule, and supports custom connectors."
    source: https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html
  - id: raw-zone
    text: "A data lake raw zone typically preserves data as it was received, before later zones reformat it."
    source: https://aws.amazon.com/blogs/publicsector/getting-started-healthcare-data-lake/
cards:
  - id: lambda-172
    q: "A Lambda function needs a third-party API key on every invocation. How can it avoid both hardcoding the key and calling Secrets Manager each time?"
    a: "Store it in Secrets Manager and read it through the Parameters and Secrets extension, which caches it (300 seconds by default)."
    facts: [secret-extension]
  - id: lambda-173
    q: "A scheduled Lambda function reads a paginated third-party API and can stop before the last page. Where should it keep its position?"
    a: "In a durable store such as DynamoDB, committed before it exits, so the next run resumes.\nA global variable or `/tmp` may not be there next time."
    facts: [stateless-progress]
  - id: lambda-174
    q: "Many Lambda invocations get HTTP 429 from a partner API and retry after fixed one second delays, failing again together. What should change?"
    a: "Use exponential backoff with **jitter**. Waits grow and are randomized, so retries stop arriving together. Make the calls idempotent."
    facts: [retry-backoff-429, jitter]
  - id: lambda-175
    q: "A partner API accepts only a few concurrent requests from a Lambda function fed by events. Which function setting caps the calls?"
    a: "Set a low **reserved concurrency**. It limits how many instances of the function run at once, protecting the downstream service."
    facts: [reserved-protects]
  - id: lambda-176
    q: "A Lambda function hangs on a slow third-party API until the function times out. What should the code set?"
    a: "A connection timeout and a request timeout on the HTTP client, shorter than the function timeout, so the code can handle the failure."
    facts: [remote-timeouts]
  - id: lambda-177
    q: "A partner allows only one known IP address, and the calling Lambda function has no VPC configuration. What gives it a fixed source address?"
    a: "Attach it to private subnets and route through a public NAT gateway. The partner allows the gateway's Elastic IP address."
    trap: true
    facts: [vpc-egress, nat-source-ip]
  - id: lambda-178
    q: "A nightly import must fetch thousands of pages from an API and can exceed one Lambda invocation. How can the work be split with a cap on parallel calls?"
    a: "Start it with EventBridge Scheduler and process the pages in a Step Functions Distributed Map, setting `MaxConcurrency`."
    facts: [scheduler, distributed-map]
  - id: lambda-179
    q: "A team wants to copy records from a supported SaaS application to Amazon S3 on a schedule without maintaining API client code. What fits?"
    a: "**Amazon AppFlow**. It is a managed SaaS integration service, so no Lambda paging or authentication code is needed for a supported source."
    facts: [managed-connector]
  - id: lambda-180
    q: "A Lambda function transforms third-party API responses before storing them, and a bug corrupts fields. What design keeps the data recoverable?"
    a: "Write the raw response to an S3 raw zone first, then transform from there. The data stays as received."
    facts: [raw-zone]
---
A function that calls an outside API depends on limits it does not control: secrets, quotas, slow replies and one allowed IP address. Treat the provider as a fragile downstream resource.

### How it works

1. A schedule or an event starts the function.
2. It reads the credential from Secrets Manager through the extension cache.
3. It calls the API with connection and request timeouts.
4. On a 429 it backs off with jitter. Concurrency limits keep the total rate low.
5. It stores the raw response, then commits its position before it exits.

| Problem | Choose |
|---|---|
| Throttling by the provider | Backoff with jitter, low reserved concurrency, or a queue in front |
| Provider allows one IP | Private subnets and a public NAT gateway with an Elastic IP |
| Work longer than one invocation | Split into pages: queue or Distributed Map |
| Supported SaaS source, no custom logic | AppFlow instead of code |

Create SDK and HTTP clients outside the handler so warm environments reuse them.

### Exam cues

- If the question says API key without hardcoding and with few lookups, think Secrets Manager with the extension, because it caches the value.
- If the question says HTTP 429, think backoff with jitter and a concurrency cap, because more parallel calls make it worse.
- If the question says resume where the last run stopped, think a checkpoint in DynamoDB, because the environment is not durable.
- If the question says allowlisted IP, think NAT gateway Elastic IP, because a function outside your VPC gives you no address to hand over.
- If the question says managed SaaS transfer, think AppFlow, because no client code is needed.

### Remember

- Extension secret cache: 300 seconds by default.
- Set connect and request timeouts on every remote call.
- A function in a public subnet still has no internet access.
- Keep the raw response before transforming it.

> **Trap:** In a public subnet the function still cannot reach the internet and has no fixed address. It needs private subnets with a route to a NAT gateway.
