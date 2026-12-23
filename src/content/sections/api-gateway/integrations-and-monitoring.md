---
title: Integrations and monitoring
level: associate
order: 50
facts:
  - id: integration-types
    text: "REST API integration types are AWS (an AWS service action with mapped request and response), AWS_PROXY (Lambda proxy), HTTP (custom HTTP with mappings), HTTP_PROXY and MOCK."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html#api-gateway-api-integration-types
  - id: lambda-proxy
    text: With Lambda proxy integration (AWS_PROXY) you don't configure the integration request or response; API Gateway passes the client request to the function, and AWS recommends it for calling Lambda.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html#api-gateway-api-integration-types
  - id: custom-mapping
    text: Lambda custom and HTTP custom integrations need mapping templates for the integration request and response, but let you reuse those mappings across backends with similar formats.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html#api-gateway-api-integration-types
  - id: request-validation
    text: REST API gateway responses BAD_REQUEST_PARAMETERS and BAD_REQUEST_BODY default to status 400 when an enabled request validator rejects request parameters or the request body.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
  - id: integration-timeout
    text: The integration timeout is 50 milliseconds to 29 seconds for every integration type; Regional and private APIs can request a higher quota, edge-optimized APIs can't.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html#api-gateway-execution-service-limits-table
  - id: http-api-cors
    text: "When CORS is configured on an HTTP API, API Gateway answers preflight OPTIONS requests automatically, even without an OPTIONS route."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
  - id: proxy-502
    text: "If a Lambda proxy integration returns output in a format other than the expected statusCode, headers and body structure, API Gateway returns 502 Bad Gateway."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
  - id: latency-metrics
    text: The Latency metric covers the time from receiving a client request to returning the response, including IntegrationLatency, which is only the time the backend takes to respond.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html#api-gateway-metrics
  - id: cache-metrics
    text: With API caching on, CacheHitCount counts requests served from the cache and CacheMissCount counts requests served by the backend; their Average statistic gives the hit and miss rates.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html#api-gateway-metrics
  - id: request-count
    text: "The API Gateway Count metric measures the total requests in a period."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html#api-gateway-metrics
  - id: error-counts
    text: "API Gateway 4XXError and 5XXError metrics count client and server errors, respectively."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html#api-gateway-metrics
  - id: forbidden-responses
    text: "API Gateway defaults to status 403 for the ACCESS_DENIED gateway response when authorization fails and for WAF_FILTERED when AWS WAF blocks a request."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
  - id: execution-logs
    text: REST API execution logs record the steps API Gateway takes to process a request, including errors and execution traces.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-logging.html
  - id: access-logs
    text: REST API access logs record who called the API and how, in a format you choose from $context variables; they are enabled separately from execution logs.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-logging.html
cards:
  - id: api-gateway-040
    q: Which REST API integration type should you use to call a Lambda function with the least setup?
    a: Lambda proxy integration (AWS_PROXY). API Gateway passes the whole request to the function, with no integration request or response mappings to configure.
    facts: [integration-types, lambda-proxy]
  - id: api-gateway-043
    q: A REST API backend keeps receiving malformed requests. How can API Gateway stop them before they reach the integration?
    a: Turn on request validation for the method. Invalid requests get a 400 response and never reach the backend.
    facts: [request-validation]
  - id: api-gateway-044
    q: A Lambda function behind a Regional REST API needs 45 seconds. Does the default integration timeout allow it?
    a: No. The default maximum is 29 seconds. A Regional or private API can request a higher integration timeout quota; an edge-optimized API can't, so long jobs usually move to an asynchronous pattern.
    trap: true
    facts: [integration-timeout]
  - id: api-gateway-050
    q: "A browser app on another origin calls an API Gateway HTTP API and fails on the preflight request. What fixes it?"
    a: "**Configure CORS on the HTTP API.** API Gateway then answers preflight OPTIONS requests automatically and adds the CORS headers."
    facts: [http-api-cors]
  - id: api-gateway-051
    q: "An Amazon API Gateway REST API calls multiple HTTP backends that share a similar format, and you want to transform requests and responses with reusable templates. Which integration type fits?"
    a: "Use a custom HTTP integration (or Lambda custom integration for Lambda) with mapping templates.\nYou can reuse those mappings across backends with similar formats."
    facts: [custom-mapping, integration-types]
  - id: api-gateway-042
    q: An API's Latency metric is high, but IntegrationLatency is low. Where is the time going?
    a: In API Gateway itself rather than the backend, since Latency includes IntegrationLatency plus API Gateway overhead.
    facts: [latency-metrics]
  - id: api-gateway-045
    q: How do you measure whether an API Gateway cache is effective?
    a: Watch CacheHitCount and CacheMissCount. Their Average statistic gives the cache hit and miss rates.
    facts: [cache-metrics]
  - id: api-gateway-082
    q: "An Amazon API Gateway REST API returns 403. Can the response come from either failed authorization or an AWS WAF block?"
    a: "Yes. ACCESS_DENIED and WAF_FILTERED both default to 403; the status alone does not distinguish them."
    facts: [forbidden-responses]
  - id: api-gateway-083
    q: "Does a default 400 gateway response from an Amazon API Gateway REST API identify only a request-body validation failure?"
    a: "No. Request-parameter validation failures and request-body validation failures both default to 400."
    trap: true
    facts: [request-validation]
  - id: api-gateway-134
    q: Some calls to an API Gateway REST API end in errors and timeouts, and the backend logs show nothing. Which log explains what happened inside API Gateway?
    a: "The execution log. It traces how API Gateway processed the request, including errors.\nThe access log only tells who called the API and how."
    trap: true
    facts: [execution-logs, access-logs]
revised:
  - date: 2026-12-18
    note: "Clarified default validation failures and authorization or WAF denial responses."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [api-gateway-051]
---
An integration connects an API method to its backend. The integration type decides how much mapping you configure.

### How it works

1. A client calls a method. If request validation is on, invalid request parameters or an invalid request body produce a default 400 response before the backend is called.
2. The integration request sends the call to the backend: as is for proxy types, or through mapping templates for AWS and HTTP custom types.
3. The backend has up to the integration timeout to answer (29 seconds by default).
4. API Gateway returns the response. With HTTP API CORS configured, API Gateway also answers preflight OPTIONS requests automatically.
5. Monitor `Latency`, the full time from request to response, beside `IntegrationLatency`, the backend's share of it. With caching on, the `Average` of `CacheHitCount` and `CacheMissCount` gives the hit and miss rates.
6. To follow one request, turn on execution logs for the processing steps and access logs for who called and how. Each is enabled on its own.

| Integration type | Backend | Mappings |
|---|---|---|
| AWS_PROXY | Lambda function | None |
| AWS | AWS service action, or Lambda custom | Request and response |
| HTTP_PROXY | HTTP endpoint | None |
| HTTP | HTTP endpoint | Request and response |

### Exam cues

- If the question says a REST API returns 403, think authorization failure or an AWS WAF block, because both gateway response types default to that status.
- If the question says compare request volume and errors, think `Count`, `4XXError` and `5XXError`, because they measure requests and client or server errors.
- If the question says call Lambda with the least configuration, think Lambda proxy integration.
- If the question says reject bad input before it reaches the backend, think request validation.
- If a browser fails an HTTP API preflight request, configure CORS so API Gateway answers OPTIONS requests automatically.
- If the question says `Latency` is high but `IntegrationLatency` is low, think time spent in API Gateway rather than the backend, because `Latency` includes the integration time plus the gateway's own work.
- If the question says measure how well an API cache works, think `CacheHitCount` and `CacheMissCount`, because their averages give the hit and miss rates.
- If the question says find out why API Gateway failed or timed out on a request, think execution logs, because they trace each processing step.

### Remember

- `BAD_REQUEST_PARAMETERS` and `BAD_REQUEST_BODY` default to 400.
- `ACCESS_DENIED` and `WAF_FILTERED` default to 403.
- Integration timeout: 50 ms to 29 seconds; raise it only for Regional or private APIs.

> **Trap:** Regional and private APIs can request a higher integration timeout quota, but edge-optimized APIs cannot.
