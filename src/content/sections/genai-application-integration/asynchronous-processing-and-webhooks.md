---
title: "Asynchronous processing and webhooks"
level: professional
order: 10
facts:
  - id: api-timeout
    text: "An API Gateway REST API has a default integration timeout of 29 seconds; raising it for Regional or private APIs can require a lower Region-level throttle quota."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html#api-gateway-execution-service-limits-table
  - id: webhook-signature
    text: "A common way to authenticate a webhook is HMAC: the receiver computes a signature of the message with a shared secret and compares it with the signature in the request header."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-webhook-tutorial.html#urls-webhook-tutorial
  - id: webhook-url
    text: "A Lambda function URL suits a simple webhook; API Gateway adds features such as advanced authorization and request validation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-webhook-tutorial.html#urls-webhook-tutorial
  - id: at-least-once
    text: "Lambda event source mappings process each event at least once, so duplicates can occur and AWS strongly recommends idempotent function code."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#with-sqs
  - id: conditional-put
    text: "A DynamoDB conditional write with attribute_not_exists on the key succeeds only when no item with that key exists."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html#Expressions.ConditionExpressions
  - id: max-concurrency
    text: "Maximum concurrency on an SQS event source mapping limits how many function instances that queue can invoke at once, so one queue does not use all the reserved or account concurrency."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html#services-sqs-scaling
  - id: visibility-six
    text: "For a Lambda SQS source, AWS recommends a queue visibility timeout of at least six times the function timeout."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html#services-sqs-configure
  - id: partial-batch
    text: "With ReportBatchItemFailures, only the failed messages of a batch become visible again, and Lambda applies no backoff for failures reported in the response."
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html#services-sqs-errorhandling
  - id: change-visibility
    text: "ChangeMessageVisibility changes the visibility timeout of one received message; the maximum is 12 hours."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_ChangeMessageVisibility.html#API_ChangeMessageVisibility
  - id: fifo-group
    text: "An SQS FIFO queue keeps messages in order within each message group ID."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html#FIFO-queues-understanding-logic
  - id: validation
    text: "API Gateway request validation for REST APIs can check a body against a JSON Schema model and return 400 before the integration is called."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html#api-gateway-method-request-validation
  - id: pipes
    text: "EventBridge Pipes reads from a source, can filter and enrich events, and sends them to a target, for point-to-point integrations."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html#eb-pipes
cards:
  - id: genai-application-integration-001
    q: "An API Gateway REST API calls a model synchronously, and some requests run for several minutes. What design fits?"
    a: "Accept the job, return an ID at once and process it from a queue; the client fetches the result later or is notified.\nThe default integration timeout is 29 seconds."
    facts:
      - api-timeout
  - id: genai-application-integration-002
    q: "A payment system sends webhooks to a Lambda function URL that starts a model call. How does the function know a request really comes from that system?"
    a: "Recompute the HMAC signature with the shared secret and compare it with the signature header.\nReject the request when they differ."
    facts:
      - webhook-signature
  - id: genai-application-integration-003
    q: "A webhook handler queues each event in SQS, and a Lambda function calls a model. The same event can arrive twice. How is a second model call prevented?"
    a: "Write the event ID to DynamoDB with `attribute_not_exists` on the key, and skip the event when the write fails.\nQueue processing is at least once."
    facts:
      - at-least-once
      - conditional-put
  - id: genai-application-integration-004
    q: "A Lambda function reads prompts from SQS and exceeds the Amazon Bedrock model quota during bursts. Other triggers on the same account need concurrency. What should be set?"
    a: "Maximum concurrency on the SQS event source mapping.\nIt caps what this queue can invoke, so the backlog waits in the queue."
    facts:
      - max-concurrency
  - id: genai-application-integration-005
    q: "An SQS-triggered Lambda function calls a model and has a long timeout. Messages are sometimes processed again while the first run still works. What should the queue visibility timeout be?"
    a: "At least six times the function timeout, as AWS recommends."
    facts:
      - visibility-six
  - id: genai-application-integration-006
    q: "In a batch of SQS messages, one model call is throttled and the others succeed. How does the Lambda function avoid repeating the successful calls?"
    a: "Turn on `ReportBatchItemFailures` and return only the failed message ID.\nDo not sleep for a long time inside the function."
    facts:
      - partial-batch
  - id: genai-application-integration-007
    q: "A Lambda function reports throttled model calls in batchItemFailures. Will Lambda automatically slow this SQS source down?"
    a: "No. Lambda applies no backoff to failures reported this way.\nLimit maximum concurrency, or delay the message with `ChangeMessageVisibility`."
    trap: true
    facts:
      - partial-batch
      - change-visibility
      - max-concurrency
  - id: genai-application-integration-008
    q: "Chat messages go through SQS to a model. Messages of one conversation must be handled in order, while different conversations run in parallel. What fits?"
    a: "A FIFO queue with the conversation ID as message group ID."
    facts:
      - fifo-group
  - id: genai-application-integration-010
    q: "Records from a queue need extra data added before a workflow sends them to a model, and the main application must not wait. What fits without consumer code?"
    a: "EventBridge Pipes with an enrichment step between the source and the target."
    facts:
      - pipes
---

Asynchronous processing separates accepting a request from doing the model work. It solves three problems: calls that outlast an HTTP timeout, bursts above the model quota, and webhook senders that should not wait.

### How it works

1. The API checks the request, stores the job and answers `202 Accepted` with a job ID.
2. A queue, such as SQS, holds the work. A Lambda function takes it and calls the model.
3. The result goes to S3 or DynamoDB. The client polls by job ID, or the backend pushes it over WebSocket or calls a callback URL.
4. For a webhook (an HTTP call another system sends when something happens), check the signature, store the event, answer, then process.
5. For more than one model step, or a wait for a person, use a Step Functions workflow instead of chaining functions.

| Need | Choose |
| --- | --- |
| Buffer and retry one step | SQS and Lambda |
| Filter and enrich from a source to one target | EventBridge Pipes |
| Several steps, branches or waits | Step Functions |

### Exam cues

- If the question says requests run longer than the API allows, think job ID plus queue, because the default REST integration timeout is 29 seconds.
- If the question says a webhook may be repeated, think a conditional write on the event ID, because processing is at least once.
- If the question says stay under the model quota without starving other functions, think maximum concurrency on the event source.
- If the question says only some messages of a batch fail, think partial batch response.
- If the question says some inputs always fail, think a dead-letter queue instead of endless retries.

### Remember

- REST integration timeout: 29 seconds by default.
- Visibility timeout: at least six times the function timeout.
- `ChangeMessageVisibility`: up to 12 hours.
- FIFO order is per message group ID.

> **Trap:** Failures returned in `batchItemFailures` cause no backoff. Under throttling, limit concurrency or delay the messages yourself.
