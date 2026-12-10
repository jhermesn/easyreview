---
title: Invocation and retries
level: associate
order: 10
facts:
  - id: sync-call
    text: A synchronous invocation waits for the function result.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-sync.html#invocation-sync
  - id: sync-errors
    text: Lambda does not automatically retry function-code errors for direct synchronous invocations; the caller decides whether to retry.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html#invocation-retries
  - id: async-queue
    text: Lambda manages an internal event queue for asynchronous invocations.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html#invocation-async-error-handling
  - id: async-function-retries
    text: By default, Lambda retries an asynchronous function error twice, waiting one minute before the second attempt and two minutes before the third.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html#invocation-async-error-handling
  - id: async-config
    text: MaximumRetryAttempts controls asynchronous function-error retries and accepts 0 through 2.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-configuring.html#invocation-async-configuring
  - id: async-duplicates
    text: Asynchronous invocation can deliver duplicate events even when the function succeeds.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html#invocation-async-error-handling
  - id: mapping-retries
    text: For SQS event source mappings, source-queue visibility timeout and redrive policy control retries and failed-message handling.
    source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html#invocation-retries
  - id: timeout-default
    text: The Lambda function timeout defaults to three seconds.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html#configuration-timeout
  - id: timeout-standard
    text: The normal Lambda function timeout can be set from 1 to 1,800 seconds, in one-second increments.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html#configuration-timeout
  - id: timeout-change
    text: In November 2026 the Lambda documentation raised the maximum function timeout from 900 seconds (15 minutes) to 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: timeout-managed
    text: Lambda Managed Instances allow up to 5,400 seconds for asynchronous invocations and event source mappings other than Amazon MQ and Amazon DocumentDB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html#configuration-timeout
  - id: durable-execution
    text: Lambda durable executions can run for up to one year, using checkpoints and replay to recover progress.
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html#durable-functions
  - id: durable-replay
    text: On replay, completed checkpointed operations use stored results instead of running again; waits suspend execution without compute charges.
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html#durable-functions-how-it-works
  - id: durable-quota-change
    text: In November 2026 the default running durable executions quota increased from one million to five million per account, except in N. Virginia, Oregon, and Ireland, where the new quota is twice as high.
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/lambda-durable-functions-default-quotas/
  - id: memory-cpu
    text: Lambda assigns CPU capacity in proportion to configured memory.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html#configuration-memory
  - id: memory-range
    text: Lambda memory defaults to 128 MB and can be set between 128 MB and 10,240 MB, in increments of 1 MB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html#configuration-memory
  - id: memory-vcpu
    text: At 1,769 MB, a Lambda function receives CPU capacity equivalent to one vCPU.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html#configuration-memory
  - id: tmp-storage
    text: Each execution environment has its own temporary /tmp storage, with a configurable range of 512 to 10,240 MB and increments of 1 MB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-ephemeral-storage.html#configuration-ephemeral-storage
  - id: tmp-encryption
    text: Lambda encrypts /tmp data at rest using an AWS managed key.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-ephemeral-storage.html#configuration-ephemeral-storage
  - id: alb-json
    text: An Application Load Balancer invokes a Lambda target directly with a JSON representation of the HTTP request.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#receive-event-from-load-balancer
  - id: alb-response
    text: An ALB Lambda response uses JSON fields including statusCode, isBase64Encoded, headers, and body.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#respond-to-load-balancer
  - id: init-order
    text: Lambda initialization runs extension initialization, runtime initialization, and function initialization before invoking the handler.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html#using-extensions-env
  - id: pricing
    text: Lambda functions are billed by the number of requests and the duration the code runs, in GB-seconds based on the memory chosen; the free tier includes one million requests and 400,000 GB-seconds per month.
    source: https://aws.amazon.com/lambda/pricing/
  - id: function-url
    text: "A Lambda function URL is a dedicated HTTPS endpoint for one function, with auth type AWS_IAM or NONE (public, still subject to the resource-based policy), and works as a webhook endpoint without API Gateway."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html#urls-configuration
  - id: managed-instances
    text: "Lambda Managed Instances run Lambda functions on EC2 instances defined by a capacity provider with VPC configuration, use EC2 pricing options such as Savings Plans and Reserved Instances, and let one execution environment handle several invocations at once."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances.html
  - id: function-url-cors
    text: "Lambda function URL CORS settings specify which browser origins, methods, and request headers may access the endpoint."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html#urls-cors
  - id: function-url-qualifiers
    text: "A Lambda function URL can target an alias or the unpublished $LATEST version, but cannot be attached directly to a numbered published version."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
  - id: function-url-public-network
    text: "Lambda function URLs require a public internet access path and do not support AWS PrivateLink."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
  - id: function-url-concurrency
    text: "Reserved concurrency caps concurrent Lambda function URL invocations; exceeding the limit returns HTTP 429."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html#urls-throttling
diagrams:
  - id: lambda-async-invocation-flow
    title: Asynchronous invocation separates acceptance from execution
    width: 900
    height: 320
    nodes:
      - id: caller
        label: Caller
        icon: res-client
        x: 30
        y: 100
        w: 170
        h: 72
        tone: user
      - id: queue
        label: Lambda queue
        icon: lambda
        x: 300
        y: 100
        w: 170
        h: 72
        tone: compute
      - id: handler
        label: Handler
        icon: res-lambda-lambda-function
        x: 590
        y: 100
        w: 170
        h: 72
        tone: compute
    edges:
      - from: caller
        to: queue
        step: 1
      - from: queue
        to: handler
        step: 2
    steps:
      - The caller submits an event to the Lambda-managed asynchronous queue.
      - Lambda invokes the handler and applies asynchronous retry rules.
  - id: lambda-alb-request-flow
    title: ALB converts HTTP requests into Lambda events
    width: 900
    height: 320
    nodes:
      - id: client
        label: HTTP client
        icon: res-client
        x: 30
        y: 100
        w: 170
        h: 72
        tone: user
      - id: alb
        label: ALB
        icon: elastic-load-balancing
        x: 300
        y: 100
        w: 170
        h: 72
        tone: network
      - id: function
        label: Lambda target
        icon: lambda
        x: 590
        y: 100
        w: 170
        h: 72
        tone: compute
    edges:
      - from: client
        to: alb
        step: 1
      - from: alb
        to: function
        step: 2
    steps:
      - The client sends an HTTP request to the Application Load Balancer.
      - ALB invokes the Lambda target with a JSON request; the function returns a JSON response.
cards:
  - id: lambda-004
    q: What are the default timeout and normal maximum timeout for a Lambda function?
    a: Three seconds by default; normally up to 1,800 seconds (30 minutes), raised from 900 seconds in November 2026. Lambda Managed Instances have a longer allowance for qualifying asynchronous and event source mapping invocations.
    facts:
      - timeout-default
      - timeout-standard
      - timeout-change
      - timeout-managed
  - id: lambda-005
    q: Who retries synchronous Lambda function errors, and what happens after an asynchronous function error?
    a: The synchronous caller decides whether to retry. For asynchronous invocation, Lambda retries function errors twice by default, after waits of one minute and then two minutes. MaximumRetryAttempts can be 0 through 2.
    facts:
      - sync-errors
      - async-function-retries
      - async-config
  - id: lambda-020
    q: A CPU-bound Lambda function has enough memory but runs too slowly. Which resource setting should the team test increasing?
    a: Memory. Lambda increases CPU capacity in proportion to memory; 1,769 MB provides the equivalent of one vCPU.
    facts:
      - memory-cpu
      - memory-vcpu
  - id: lambda-021
    q: A Lambda function needs more local scratch space for a downloaded object. What storage can it configure?
    a: Increase ephemeral /tmp storage, from 512 to 10,240 MB. It belongs to one execution environment and is encrypted at rest.
    facts:
      - tmp-storage
      - tmp-encryption
  - id: lambda-054
    q: A Lambda workflow must wait for human approval for days and recover progress after interruptions. Which Lambda feature fits?
    a: Use a durable function with checkpointed steps and waits. A durable execution can last up to one year; replay uses stored results for completed checkpoints.
    facts:
      - durable-execution
      - durable-replay
  - id: lambda-055
    q: "An application sends events to AWS Lambda asynchronously and cannot wait for processing to finish. How does Lambda receive the work?"
    a: "Lambda places the events in a managed internal queue for asynchronous invocation."
    facts:
      - async-queue
  - id: lambda-059
    q: "An AWS Lambda function processes asynchronous events. Can it receive the same event more than once after successful processing?"
    a: "Yes. Asynchronous invocation can deliver duplicate events even when the function succeeds."
    trap: true
    facts: [async-duplicates]
  - id: lambda-067
    q: "A third-party service must call a Lambda function through an HTTPS webhook. What is the simplest option?"
    a: "A Lambda function URL: a dedicated HTTPS endpoint for the function, with no API Gateway to set up."
    facts: [function-url]
  - id: lambda-074
    q: "A steady, high-volume AWS Lambda workload should use EC2 Savings Plans and specialized instance types without managing servers. Which Lambda option fits, and how does its concurrency differ?"
    a: "Lambda Managed Instances. Functions run on EC2 instances from a capacity provider, and one execution environment can handle several invocations at once."
    facts: [managed-instances]
  - id: lambda-091
    q: "A browser application on another domain calls an AWS Lambda function URL using a custom request header. Which endpoint settings control the permitted origin and header?"
    a: "Configure the function URL's CORS `AllowOrigins` and `AllowHeaders` settings, along with the required methods."
    facts: [function-url-cors]
  - id: lambda-092
    q: "A team wants an AWS Lambda function URL to serve a published release. Should it attach the URL directly to the numbered function version?"
    a: "Attach the URL to an alias pointing to the published version. URLs can target an alias or `$LATEST`, but not a numbered version directly."
    trap: true
    facts: [function-url-qualifiers]
  - id: lambda-093
    q: "An application must call AWS Lambda through a private network endpoint with no public internet path. Can it use a Lambda function URL?"
    a: "No. Function URLs are public internet endpoints and do not support AWS PrivateLink."
    trap: true
    facts: [function-url-public-network]
  - id: lambda-094
    q: "A team must cap simultaneous AWS Lambda executions reached through a function URL. Which control should it configure, and what happens above the limit?"
    a: "Set reserved concurrency on the function. Function URL requests above that concurrency limit receive HTTP 429."
    facts: [function-url-concurrency]
revised:
  - date: 2026-11-19
    note: The maximum Lambda function timeout is now 1,800 seconds (30 minutes), up from 900 seconds (15 minutes).
    cards: [lambda-004]
---
Lambda runs function code in response to invocations, meaning requests to execute the function. A synchronous caller waits for the result; an asynchronous caller hands work to Lambda's event queue. The invocation path determines who owns retries.

### How it works

1. For a direct synchronous request, Lambda runs the handler, the function that processes the event, and returns its result. The caller decides whether to retry a function error.
2. For asynchronous invocation, Lambda queues the event and later runs the function. Function errors get two retries by default, after waits of one minute and then two minutes.
3. Set `MaximumRetryAttempts` for function errors. An event can arrive twice even after success, so processing must be idempotent: repeating the same event must not create extra effects.
4. An event source mapping, a Lambda resource that reads a queue or stream, follows its source-specific retry rules. For SQS, configure visibility timeout and the source queue's redrive policy, which moves repeatedly received messages to a failure queue.
5. Set timeout, memory, and temporary storage for the work. More memory also provides more CPU capacity. Each environment has its own encrypted `/tmp` scratch directory.
6. For long-running workflows, a Lambda durable function uses checkpoints, saved progress for operations, and replay. Replay reuses completed checkpoint results; waits suspend execution without compute charges.
7. A function URL exposes a public internet endpoint for an alias or `$LATEST`. It does not support PrivateLink. For browser calls from another domain, configure cross-origin resource sharing (CORS) with the permitted origins, methods, and headers. Reserved concurrency caps simultaneous function executions through the URL; excess requests receive HTTP 429.

| Invocation path | Result delivery | Function-error retry owner |
|---|---|---|
| Direct synchronous | Caller waits for result | Caller |
| Asynchronous | Lambda queues the event | Lambda |
| SQS mapping | Lambda reads a queue batch | Mapping and queue settings |

An Application Load Balancer (ALB) invokes a Lambda target directly with a JSON request, rather than opening a network connection to the function. Return a JSON response with `statusCode`, `isBase64Encoded`, `headers`, and `body`.

### Exam cues

- If the question says a browser on another domain calls a function URL, think its CORS configuration, because it controls permitted browser origins and request headers.
- If the question says a Lambda endpoint must be private, think a different invocation path, because function URLs require public internet access.
- If the question says a synchronous Lambda call failed, think caller retry logic, because Lambda does not automatically retry that function error.
- If the question says CPU-bound Lambda processing is slow, think increasing memory, because CPU capacity scales with memory.
- If the question says a Lambda workflow must wait for a human decision for days and resume after interruption, think a durable function, because it checkpoints progress and supports long waits.

### Remember

- Function URLs attach to an alias or `$LATEST`, not directly to a numbered version.
- Function URL concurrency limits use the function's reserved concurrency.
- Function-error retries: 2 by default, configurable from 0 to 2.
- Timeout: 3 seconds by default, normally 1 through 1,800 seconds (900 until November 2026). Lambda Managed Instances permit up to 5,400 seconds for asynchronous and event source mapping invocations except Amazon MQ and Amazon DocumentDB.
- Memory: 128 MB by default, 128 through 10,240 MB in 1-MB steps. At 1,769 MB, CPU capacity equals one virtual CPU (vCPU).
- Temporary storage: 512 through 10,240 MB in 1-MB steps, per environment.
- Durable executions can last up to one year. In November 2026 the default running-execution quota rose from one million to five million per account, with twice that new quota in N. Virginia, Oregon, and Ireland.
- Lambda: no servers to manage, pay for what you use; S3 and DynamoDB events can trigger it.
- Lambda pricing: requests plus duration (GB-seconds); free tier 1 million requests and 400,000 GB-seconds a month.
- Lambda Managed Instances: EC2 capacity from a capacity provider, EC2 pricing options, several invocations per environment.

> **Trap:** Disabling asynchronous function-error retries does not prevent duplicate events.
