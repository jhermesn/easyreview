---
title: Idempotency keys and the store behind them
level: professional
order: 50
facts:
  - id: idem-client-token
    text: "Amazon prefers a unique identifier supplied by the caller, so requests from the same caller with the same identifier are treated as duplicates, rather than inferring duplicates from the parameters."
    source: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
  - id: idem-mismatch
    text: "When a client token is reused with different parameters, the Amazon EC2 API returns an IdempotentParameterMismatch error instead of repeating the request."
    source: https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html
  - id: idem-conditional
    text: "A DynamoDB PutItem with the condition attribute_not_exists on the key succeeds only if no item with that key exists."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html
  - id: idem-powertools-state
    text: "The Powertools idempotency utility marks a record INPROGRESS to block concurrent runs with the same payload, then COMPLETE, and returns the saved result to later calls."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-inprogress-expiry
    text: "Powertools gives an INPROGRESS record its own expiry for invocations that time out; a call after it runs the function again."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-powertools-defaults
    text: "By default Powertools keys on a hash of the whole event and keeps results for 1 hour; the key can be a chosen part of the payload."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-powertools-store
    text: "Powertools idempotency can persist state in DynamoDB, Valkey, Redis OSS or a compatible cache."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-ttl-late
    text: "DynamoDB TTL deletes expired items typically within a few days of expiry, so expired items can still be read until then."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/howitworks-ttl.html
  - id: idem-sqs-window
    text: "SQS FIFO deduplication uses a MessageDeduplicationId within a 5-minute window to stop the same message being delivered again."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html
  - id: idem-high-throughput
    text: "High throughput FIFO sets deduplication scope to message group and the throughput limit to per message group ID."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/enable-high-throughput-fifo.html
  - id: idem-sfn-name
    text: "StartExecution with the same name is idempotent for Step Functions Standard workflows but not for Express workflows."
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_StartExecution.html
  - id: idem-ec2-token
    text: "For EC2 API actions that accept a client token, retrying a successful request with the same token and parameters succeeds without performing further actions."
    source: https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html
cards:
  - id: event-processing-patterns-020
    q: "An order producer resends an event after a timeout, and the new SQS message gets a new message ID. Which value should the consumer use as its idempotency key?"
    a: "An identifier from the **business request**, such as an order ID or client token, supplied by the caller."
    trap: true
    facts: [idem-client-token]
  - id: event-processing-patterns-021
    q: "Two consumers may receive the same payment event at the same time. How can a DynamoDB table let only one claim it?"
    a: "`PutItem` with `attribute_not_exists` on the key. Only the first write succeeds."
    facts: [idem-conditional]
  - id: event-processing-patterns-022
    q: "A Lambda function using Powertools idempotency times out halfway. Will a retry be blocked forever by the in-progress record?"
    a: "**No.** The in-progress record has its own expiry. A call after it runs the function again."
    trap: true
    facts: [idem-inprogress-expiry]
  - id: event-processing-patterns-023
    q: "A client reuses a request token with a different amount in a payment API. Should the service return the stored result?"
    a: "**No.** Reject it as a parameter mismatch, because the client may mean a different request.\nThe Amazon EC2 API does this with `IdempotentParameterMismatch`."
    facts: [idem-mismatch]
  - id: event-processing-patterns-024
    q: "A Lambda consumer uses Powertools idempotency with default settings, and events can be replayed a day later. What goes wrong?"
    a: "The record has expired: the default is **1 hour**, so the replay runs again. Raise the expiry beyond the replay window."
    trap: true
    facts: [idem-powertools-defaults]
  - id: event-processing-patterns-025
    q: "A consumer reads an idempotency item from DynamoDB whose TTL passed an hour ago. Can it assume TTL already removed it?"
    a: "**No.** Deletion can take days. Compare the expiry time in code."
    trap: true
    facts: [idem-ttl-late]
  - id: event-processing-patterns-026
    q: "Events carry a changing send timestamp, so Powertools idempotency treats every retry as new. What should change in a Lambda consumer?"
    a: "Key on a chosen part of the payload, such as the order ID, instead of the hash of the whole event."
    facts: [idem-powertools-defaults]
  - id: event-processing-patterns-027
    q: "A producer sends the same FIFO message again 20 minutes later. Does Amazon SQS drop it?"
    a: "**No.** Deduplication covers a 5-minute window. The consumer needs its own idempotency store."
    trap: true
    facts: [idem-sqs-window]
  - id: event-processing-patterns-028
    q: "A high throughput SQS FIFO queue receives the same deduplication ID in two different message groups. What is the deduplication scope?"
    a: "The **message group**, not the whole queue, so do not rely on it across groups."
    facts: [idem-high-throughput]
  - id: event-processing-patterns-029
    q: "An event consumer must not start the same Step Functions workflow twice and needs no extra table. Which workflow type and setting help?"
    a: "A **Standard** workflow with an execution name derived from the business ID. Express workflows are not idempotent on name."
    facts: [idem-sfn-name]
---
Duplicates come from redelivery, client retries and replays. The consumer makes the effect happen once by naming each request and remembering what it did.

### How it works

1. Take a key from the business request.
2. Claim it with a conditional write and mark it in progress.
3. Do the work, store the result and mark it complete.
4. For a repeated key, return the stored result. Reject the same key with different content.
5. Let an abandoned claim expire so that another run can take over.

| Mechanism | Covers | Limit |
|---|---|---|
| Store with conditional write | Any effect you guard | You manage expiry and recovery |
| Powertools utility | Lambda handlers, DynamoDB or a cache | 1 hour default |
| FIFO deduplication | Repeated sends | 5 minutes, not the effect |
| Service tokens or names | That API call | Only that service |

### Exam cues

- If the question says producer retries create new message IDs, think a business key, because it stays the same when the message ID changes.
- If the question says concurrent duplicates, think a conditional write, because two reads can both find no item before either one writes.
- If the question says Lambda idempotency with least code, think Powertools, because it stores the state and returns the saved result.
- If the question says duplicates after many minutes, think a durable store, because FIFO deduplication is short.

### Remember

- Powertools default expiry: 1 hour.
- TTL deletion can lag by days.
- FIFO deduplication: 5 minutes.
- Choose an expiry longer than your longest retry or replay.

> **Trap:** A record still present in DynamoDB may already be expired. Check the timestamp.
