---
title: Traces, segments, and propagation
level: associate
order: 10
revised:
  - date: 2026-12-17
    note: "Trace context creation and the request, response, timing and error details in segments are now explicit."
    cards: []
facts:
  - id: forwarded-ip
    text: "For forwarded requests X-Ray records the client IP from X-Forwarded-For, which can be forged."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-segments
  - id: trace
    text: An X-Ray trace collects segments associated with one request and shows its path through
      services.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-traces
  - id: segment
    text: A segment records a resource or service handling a request, including its name, request details,
      start and end times, response details, and errors or exceptions.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-segments
  - id: subsegment
    text: A subsegment describes part of a segment, such as an outgoing service call, SQL query, or
      custom block of code.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html#api-segmentdocuments-subsegments
  - id: inferred
    text: X-Ray derives inferred segments and graph nodes for services such as DynamoDB from
      instrumented client subsegments.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-subsegments
  - id: api
    text: API Gateway REST API stages can make sampling decisions and add trace headers to requests
      without one.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-apigateway.html
  - id: lambda
    text: Lambda Active tracing sends segments for sampled requests and follows the upstream sampling
      decision.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html
  - id: size
    text: An X-Ray segment document can be at most 64 kB.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html
  - id: client-header
    text: Trace headers can come from clients; an application can remove incoming headers to avoid
      client-supplied trace IDs or sampling choices.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader
  - id: sdk-maintenance
    text: "On February 25, 2026, the AWS X-Ray SDKs and daemon entered maintenance mode, with releases limited to security fixes; AWS recommends OpenTelemetry-based instrumentation instead."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html
  - id: initial-trace-header
    text: "When a request has no tracing header, its first X-Ray-integrated service adds one; propagating that header carries the trace ID and sampling decision to downstream services."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader
diagrams:
  - id: xray-request-trace
    title: One trace across API Gateway, Lambda and DynamoDB
    width: 1260
    height: 392
    nodes:
      - id: client
        label: Client
        icon: res-client
        h: 72
        x: 28
        y: 143
        w: 120
        tone: user
        info: A request with no tracing header gets one from the **first X-Ray-integrated service** it hits.
      - id: api
        label: API Gateway
        sub: active tracing on stage
        icon: api-gateway
        h: 86
        x: 322
        y: 136
        w: 170
        tone: network
        info: Makes the **sampling decision** using your sampling rules and adds `X-Amzn-Trace-Id` with
          `Sampled=1` or `0`. REST APIs only.
      - id: lambda
        label: Lambda
        sub: Active tracing
        icon: lambda
        h: 86
        x: 714
        y: 136
        w: 150
        tone: compute
        info: With Active tracing, Lambda sends service and function segments for sampled requests and
          follows the upstream sampling decision.
      - id: db
        label: DynamoDB
        sub: inferred node
        icon: dynamodb
        h: 86
        x: 1064
        y: 136
        w: 140
        tone: database
        info: DynamoDB sends no segment itself. An **instrumented AWS SDK client** records a subsegment, and
          X-Ray draws the node from it.
    edges:
      - from: client
        to: api
        step: 1
        label: request
      - from: api
        to: lambda
        step: 2
        label: trace header
      - from: lambda
        to: db
        step: 3
        label: SDK call
    steps:
      - The request enters API Gateway, which decides whether to sample it and adds the tracing
        header.
      - Lambda receives the header and, with Active tracing, sends its segments when the request is
        sampled, so the nodes connect into one trace.
      - An instrumented SDK client adds a subsegment for the DynamoDB call, which shows its latency
        and errors.
cards:
  - id: xray-049
    q: "Why should an X-Ray client IP from a forwarded request not be treated as authenticated identity?"
    a: "X-Ray reads it from X-Forwarded-For, and the header can be forged."
    facts: [forwarded-ip]
  - id: xray-002
    q: What problem does AWS X-Ray solve for a request that crosses several services?
    a: It joins the recorded work into a trace so you can inspect the request path, timing, and
      responses across services.
    facts:
      - trace
      - segment
  - id: xray-003
    q: How do X-Ray traces, segments, and subsegments differ?
    a: A trace groups one request. A segment describes a service handling it. A subsegment describes
      part of that work, such as a downstream call; client subsegments can also produce inferred
      nodes.
    facts:
      - trace
      - segment
      - subsegment
      - inferred
  - id: xray-036
    q: "A new service needs distributed tracing that reaches AWS X-Ray (2026 onward). Should it add the X-Ray SDK and daemon?"
    a: "No. Since February 2026 they are in maintenance mode; use OpenTelemetry-based instrumentation."
    facts: [sdk-maintenance]
  - id: xray-056
    q: "How does AWS X-Ray establish trace context when a request reaches an integrated service without a tracing header?"
    a: "The first X-Ray-integrated service adds the header. Downstream propagation carries the trace ID and sampling decision across service calls."
    facts: [initial-trace-header]
  - id: xray-057
    q: "What information can an AWS X-Ray segment record about a service handling an HTTP request?"
    a: "The service name, request details, start and end times, response details, and errors or exceptions."
    facts: [segment]
---
X-Ray follows recorded requests across a distributed application, meaning an application whose work spans services. A trace is the request's connected record; segments describe service work and subsegments describe smaller operations within that work.

### How it works

1. The first X-Ray-integrated service adds a tracing header when a request has none. The header carries the trace ID and sampling decision downstream. For API Gateway REST APIs, a stage can sample incoming requests and add a missing header.
2. Services send segments describing their name, request details, timing, response, and errors or exceptions. Instrumented clients add subsegments for calls to other services or databases.
3. X-Ray collects segments associated with a request. For a dependency such as DynamoDB, it creates an inferred node from the client subsegment.

An inferred node is X-Ray's reconstruction of a dependency from client observations. Lambda Active tracing follows upstream sampling and produces segments for sampled requests.

### Exam cues

- If the question says identify a forwarded client from an X-Ray trace, think untrusted header, because X-Forwarded-For can be forged.
- If the question says a request crosses several services, think an X-Ray trace, because it groups the recorded segments for that request.
- If the question says one service operation needs more detail, think a subsegment, because it records part of the work within a segment.
- If the question says DynamoDB has an inferred node, think instrumented client subsegments, because X-Ray derives the node from the client record.

### Remember

- A segment document has a maximum size of 64 kB.
- Incoming trace headers can come from clients; applications can remove them to avoid client-controlled trace IDs and sampling decisions.
- X-Ray SDKs and daemon: maintenance mode since February 25, 2026; use OpenTelemetry for new instrumentation.

> **Trap:** An inferred node does not mean the dependency emitted its own trace segment. X-Ray derives it from the client subsegment.
