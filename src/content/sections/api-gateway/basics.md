---
title: "API Gateway basics"
level: foundational
order: 5
facts:
  - id: apis
    text: "Amazon API Gateway creates, publishes, maintains, monitors and secures REST, HTTP and WebSocket APIs at any scale."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html#welcome
  - id: aws-integration
    text: An API Gateway REST API can integrate directly with AWS services, for example as a proxy to Amazon Kinesis, without a Lambda function in between.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/integrating-api-with-aws-services-kinesis.html
  - id: websocket-cost
    text: "API Gateway WebSocket API pricing includes connection minutes."
    source: https://aws.amazon.com/api-gateway/pricing/
  - id: cache-cost
    text: "Optional API Gateway API caching is charged by the hour according to cache size."
    source: https://aws.amazon.com/api-gateway/pricing/
  - id: serverless-part
    text: "Amazon API Gateway and AWS Lambda together form the part of the AWS serverless infrastructure that faces applications."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html
  - id: pay-per-use
    text: "API Gateway has no minimum fee. HTTP and REST APIs cost per API call received plus data transferred out; WebSocket APIs cost per message and connection minute."
    source: https://aws.amazon.com/api-gateway/pricing/
cards:
  - id: api-gateway-048
    q: "A team needs a managed front door for a REST API backed by Lambda functions. Which service fits?"
    a: "Amazon API Gateway."
    facts: [apis]
  - id: api-gateway-030
    q: Can Amazon API Gateway send requests straight to Amazon Kinesis without a Lambda function?
    a: Yes. A REST API can use an AWS service integration as a Kinesis proxy.
    facts: [aws-integration]
  - id: api-gateway-055
    q: "Which API types can a team create and manage with Amazon API Gateway?"
    a: "REST, HTTP and WebSocket APIs at any scale."
    facts: [apis]
  - id: api-gateway-160
    q: "Does a team have to run servers to publish an API with Amazon API Gateway?"
    a: "No. API Gateway is part of the AWS serverless infrastructure, together with AWS Lambda."
    facts: [serverless-part]
  - id: api-gateway-161
    q: "How is an HTTP or REST API in Amazon API Gateway charged?"
    a: "Per API call received, plus the data transferred out.\nThere is no minimum fee, so an API without traffic adds no request cost."
    facts: [pay-per-use]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [api-gateway-055]
---
Amazon API Gateway is a managed front door for APIs that call Lambda functions or other backends.

### How it works

1. Define the API and its routes.
2. Connect each route to a backend such as Lambda.
3. Clients call the API through API Gateway.

### Exam cues

- If the question says estimate a WebSocket API or REST API cache, think connection minutes and cache hours, because both contribute to API Gateway charges.
- If the question says create or secure an API, think API Gateway.

### Remember

- REST, HTTP and WebSocket APIs.

> **Trap:** API Gateway exposes APIs; it does not run the business logic, which lives in the backend.
