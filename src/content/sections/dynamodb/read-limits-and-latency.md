---
title: "Read limits, filters and latency"
level: associate
order: 145
facts:
  - id: filter-no-keys
    text: "A DynamoDB Query filter expression can't contain partition key or sort key attributes; those conditions go in the key condition expression."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html
  - id: limit-before-filter
    text: "The Limit of a DynamoDB Scan applies before the filter expression, so a page can hold fewer matching items than the limit, or none."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html
  - id: reads-only-param
    text: "ConsistentRead is a parameter of DynamoDB read operations such as GetItem, Query and Scan, not of writes such as PutItem and UpdateItem."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html
  - id: eventual-latency
    text: "Eventually consistent DynamoDB reads can come from several Availability Zones, which allows a zone near the requester and lowers latency; they also cost less."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html
  - id: reuse-connections
    text: "The first DynamoDB request on a new HTTPS connection has more latency than later ones, so AWS recommends that clients reuse connections, for example with keep-alive."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html
cards:
  - id: dynamodb-175
    q: "A DynamoDB Query puts a sort key range in its filter expression and gets an error. Where does the condition belong?"
    a: "In the key condition expression. A filter expression can't contain key attributes."
    trap: true
    facts: [filter-no-keys]
  - id: dynamodb-176
    q: "A DynamoDB Scan with a `Limit` of 20 and a filter returns 3 items, although more items match. Why?"
    a: "`Limit` counts the items evaluated before the filter.\nContinue with `LastEvaluatedKey` to read more items."
    trap: true
    facts: [limit-before-filter]
  - id: dynamodb-166
    q: "A developer adds `ConsistentRead` to a DynamoDB `UpdateItem` request. What is wrong?"
    a: "The parameter belongs to read operations.\nSet it on the `GetItem`, `Query` or `Scan` that reads the value."
    facts: [reads-only-param]
  - id: dynamodb-167
    q: "An application makes a few DynamoDB reads per minute, and each one is slow. Which two client changes lower latency without another service?"
    a: "Reuse connections with keep-alive, and use eventually consistent reads where the application allows them."
    facts: [eventual-latency, reuse-connections]
---
Reads from Amazon DynamoDB have small rules that decide whether a request is accepted, how many items come back and how fast. This section covers where a condition belongs, what a limit counts, and which choices lower latency.

### How it works

1. Put key conditions in the key condition expression. Use the filter for other attributes only.
2. Read pages until `LastEvaluatedKey` is empty. Do not treat a short page as the end.
3. Choose strong consistency for a read only when it needs the latest value.
4. Create the client once and keep its connections open.

### Exam cues

- If the question says a filter on the sort key fails, think the key condition expression, because filters exclude key attributes.
- If the question says fewer items than `Limit`, think the filter, because the limit applies first.
- If the question says a low request rate has high latency, think connection reuse, because each new connection adds setup time.

### Remember

- `Limit` counts evaluated items, not returned items.
- `ConsistentRead`: read operations only.
- Eventually consistent reads: lower cost and often lower latency.

> **Trap:** A page with no items does not mean that the Scan is finished. Check `LastEvaluatedKey`.
