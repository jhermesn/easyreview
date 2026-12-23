---
title: REST API, HTTP API, ALB or function URL
level: professional
order: 130
facts:
  - id: apigw-billing
    text: "REST and HTTP APIs are billed for the calls received and the data transferred out, with no minimum fee."
    source: https://aws.amazon.com/api-gateway/pricing/
  - id: alb-billing
    text: "An Application Load Balancer is charged for each hour it runs and for the Load Balancer Capacity Units (LCUs) used."
    source: https://aws.amazon.com/elasticloadbalancing/pricing/
  - id: rest-only
    text: "REST APIs have API keys, per-client rate limiting, request validation, AWS WAF, private endpoints, caching and canary deployments, which HTTP APIs don't; HTTP APIs have fewer features so they can be offered at a lower price."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
  - id: apigw-payload
    text: "The API Gateway REST API payload limit is 10 MB."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
  - id: alb-lambda-limit
    text: "Behind an ALB, the request body sent to a Lambda function and the response JSON are each limited to 1 MB."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html
  - id: lambda-sync-payload
    text: "A synchronous Lambda invocation allows 6 MB each for request and response, and 200 MB for a streamed response."
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: furl-cost-auth
    text: "A Lambda function URL adds no charge for the endpoint, is public or uses IAM authentication, and has no request validation or transformation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/furls-http-invoke-decision.html
  - id: alb-routing
    text: "An ALB routes by listener rules on conditions such as host header, path and HTTP header."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html
  - id: alb-oidc
    text: "An ALB can authenticate users with an OIDC-compliant identity provider or an Amazon Cognito user pool."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-authenticate-users.html
  - id: nlb
    text: "A Network Load Balancer works at layer 4 with TCP, UDP and TLS, and can have Elastic IP addresses when internet-facing."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html
  - id: ga-static
    text: "Global Accelerator provides static anycast IP addresses and can have Application Load Balancers as endpoints."
    source: https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html
  - id: routing-rules
    text: "Routing rules on an API Gateway custom domain can send requests to REST APIs by HTTP header and base path."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-routing-mode.html
cards:
  - id: api-gateway-123
    q: "A new service gets a few requests an hour with long idle periods. Amazon API Gateway or an Application Load Balancer in front of Lambda, on cost?"
    a: "**API Gateway.** It bills calls and data with no minimum.\nAn ALB is charged for every hour it runs, even when idle."
    facts: [apigw-billing, alb-billing]
  - id: api-gateway-124
    q: "An API needs AWS WAF and per-client API keys, and someone proposes an API Gateway HTTP API because it is cheaper. Does it work?"
    a: "**No. Use a REST API.**\nHTTP APIs have neither AWS WAF nor API keys."
    trap: true
    facts: [rest-only]
  - id: api-gateway-125
    q: "A Lambda function must accept 3 MB request bodies over HTTP. Is an Application Load Balancer in front of it a fit?"
    a: "**No.** ALB limits Lambda request bodies to 1 MB.\nAn API Gateway REST API or a function URL takes this size."
    trap: true
    facts: [alb-lambda-limit, apigw-payload, lambda-sync-payload]
  - id: api-gateway-126
    q: "One internal tool calls a single Lambda function with IAM-signed HTTPS requests and needs no API management. API Gateway or a Lambda function URL?"
    a: "**A function URL** with IAM authentication.\nIt adds no endpoint charge."
    facts: [furl-cost-auth]
  - id: api-gateway-128
    q: "Containers and EC2 instances must sit behind one HTTPS address, routed by path, with users signing in through OIDC. API Gateway or ALB?"
    a: "**An Application Load Balancer.**\nIt routes by listener rules and authenticates users itself."
    facts: [alb-routing, alb-oidc]
  - id: api-gateway-129
    q: "Clients can only allowlist fixed IP addresses, and the service behind them is an Application Load Balancer. What provides the addresses?"
    a: "**AWS Global Accelerator** with the ALB as its endpoint.\nIt gives static anycast addresses."
    facts: [ga-static]
  - id: api-gateway-130
    q: "An internet-facing service speaks raw TCP and clients need fixed IP addresses. Which load balancer fits?"
    a: "**A Network Load Balancer.**\nIt works at layer 4 and can use Elastic IP addresses."
    facts: [nlb]
  - id: api-gateway-131
    q: "Two versions of a REST API must share one API Gateway custom domain, chosen by a request header. What do you use?"
    a: "**Custom domain routing rules.**\nThey match on HTTP header and base path."
    facts: [routing-rules]
---
Several services can accept HTTP from clients. Choose by the features you must have, the size and duration of requests, and how you pay for traffic.

### How it works

1. List what the client needs: protocol, authentication, payload size and response time.
2. Remove options that lack a required feature.
3. Compare cost for the traffic shape: per call for API Gateway, per hour and LCU for an ALB.

| Need | Choose |
|---|---|
| API keys, validation, caching, WAF, private endpoint, canary | REST API |
| Simple, cheaper HTTP API | HTTP API |
| One function, IAM or public, nothing else | Function URL |
| Steady web traffic to containers or instances, path and host rules | ALB |
| TCP, UDP, TLS, fixed addresses | NLB |

Limits also decide: API Gateway REST takes 10 MB, an ALB passes 1 MB to and from Lambda, and a direct Lambda invocation takes 6 MB.

### Exam cues

- If the question says low or unpredictable traffic with nothing running while idle, think API Gateway or a function URL, because an API is billed per call and a function URL adds no charge, while an ALB bills every hour.
- If the question says high, steady volume and lowest cost, think ALB and compare its hours and LCUs with the per-call price, because API Gateway charges for every call.
- If the question says usage plans or WAF on the API itself, think REST API, because HTTP APIs do not have them.
- If the question says OIDC sign-in for a web app on containers, think ALB, because it can authenticate users with an identity provider before the request reaches the app.
- If the question says static IP addresses, think NLB or Global Accelerator, because an NLB can have Elastic IP addresses and Global Accelerator gives anycast ones.

### Remember

- Lambda behind ALB: 1 MB each way.
- API Gateway REST payload: 10 MB.
- Function URL: IAM or public.

> **Trap:** The cheaper HTTP API is wrong as soon as the question needs a feature only REST APIs have.
