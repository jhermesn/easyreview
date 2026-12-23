---
title: Reaching private load balancers through VPC links
level: professional
order: 120
facts:
  - id: link-eni
    text: "A VPC link V2 makes API Gateway create and manage network interfaces in your account, in the subnets and security groups you choose, and can be reused across resources and APIs."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html
  - id: immutable
    text: "A VPC link V2 is immutable: its subnets and security groups cannot be changed after creation."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html
  - id: inactive
    text: "After 60 days without traffic a VPC link V2 becomes `INACTIVE` and its network interfaces are deleted; requests fail until it is reprovisioned, which can take a few minutes."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html
  - id: http-targets
    text: "An HTTP API private integration can target an ALB, an NLB or an AWS Cloud Map service, all owned by the same account as the API and VPC link."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-private.html
  - id: rest-v2
    text: "REST APIs support VPC links V2, which reach an ALB without an NLB; the load balancer, VPC link and API must be in one account, and Cloud Map is not supported."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/private-integration.html
  - id: v1-legacy
    text: "VPC link V1 is a legacy type for REST APIs that AWS recommends not creating anymore."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/private-integration.html
  - id: v1-privatelink
    text: "A VPC link V1 creates a PrivateLink endpoint service in front of a Network Load Balancer, so targets see the NLB private addresses, not the caller's."
    source: https://aws.amazon.com/blogs/compute/understanding-vpc-links-in-amazon-api-gateway-private-integrations/
  - id: tls
    text: "REST private integrations use HTTP by default; for HTTPS, specify a `uri` with the server name, which is verified against the certificate on the endpoint."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-private-integration.html
  - id: cross-account
    text: "The VPC link must be in the API's account; a backend in another account is reached through PrivateLink, VPC peering or Transit Gateway."
    source: https://docs.aws.amazon.com/whitepapers/latest/best-practices-api-gateway-private-apis-integration/rest-api.html
  - id: private-api
    text: "A private REST API is called through an interface VPC endpoint, and its resource policy can restrict access with `aws:SourceVpce` conditions."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html
  - id: alb-503
    text: "An ALB returns 503 when its target groups have no registered targets or all registered targets are unused."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
  - id: alb-504
    text: "An ALB returns 504 when it cannot connect to the target in time or the target does not answer before the idle timeout."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
cards:
  - id: api-gateway-113
    q: "Which way does traffic go: an Amazon API Gateway private integration or a private REST API?"
    a: "**A private integration goes from API Gateway into your VPC** backend, through a VPC link.\nA private API is the reverse: VPC clients call API Gateway through an interface endpoint."
    facts: [rest-v2, private-api]
  - id: api-gateway-114
    q: "An API Gateway REST API must reach an internal Application Load Balancer. Is an extra Network Load Balancer in front still needed?"
    a: "**No.** Use a VPC link V2, which targets the ALB directly."
    trap: true
    facts: [rest-v2]
  - id: api-gateway-115
    q: "An API Gateway private integration must reach services registered in AWS Cloud Map. REST API or HTTP API?"
    a: "**HTTP API.** REST private integrations don't support Cloud Map."
    facts: [http-targets, rest-v2]
  - id: api-gateway-116
    q: "An API Gateway VPC link V2 needs a different security group. How do you change it?"
    a: "**Create a new VPC link** and point the integrations at it.\nSubnets and security groups can't be edited."
    trap: true
    facts: [immutable]
  - id: api-gateway-117
    q: "A rarely used API Gateway private integration fails on the first calls after two months of silence. What happened?"
    a: "**The VPC link went `INACTIVE`** after 60 days without traffic.\nIt takes a few minutes to recreate its network interfaces."
    facts: [inactive]
  - id: api-gateway-118
    q: "An API Gateway REST API uses a legacy VPC link V1, and backend logs behind the NLB show only NLB addresses. Why?"
    a: "**V1 goes through PrivateLink to the NLB.**\nTargets receive the NLB's private addresses, not the client's."
    facts: [v1-privatelink, v1-legacy]
  - id: api-gateway-119
    q: "An API Gateway REST API private integration must use TLS to an internal ALB. What tells API Gateway which name to check in the certificate?"
    a: "**An HTTPS `uri` with the server name** on the integration.\nIt is verified against the certificate on the endpoint."
    facts: [tls]
  - id: api-gateway-120
    q: "An API Gateway API in one account must reach a load balancer in another account's VPC. Can the VPC link target it directly?"
    a: "**No.** The link and its target must be in the API's account.\nBridge the VPCs with PrivateLink, peering or Transit Gateway."
    trap: true
    facts: [rest-v2, cross-account]
  - id: api-gateway-121
    q: "Calls through an API Gateway private integration to an ALB return the ALB's 503. What do you check first?"
    a: "**The target group:** no registered targets, or all of them unused."
    facts: [alb-503]
  - id: api-gateway-122
    q: "An ALB behind an API Gateway private integration returns 504. What does that point to?"
    a: "**The ALB could not get an answer from a target in time.**\nCheck connectivity and how long the backend takes."
    facts: [alb-504]
---
A VPC link lets API Gateway send requests to a backend that has no public address. The API stays public or private; the link only covers the path from API Gateway to your VPC.

### How it works

1. Create a VPC link V2 with subnets and security groups. API Gateway puts network interfaces there.
2. Create a private integration that names the VPC link and the load balancer or service.
3. For HTTPS, give the server name that the certificate must match.
4. The security group of the load balancer must accept traffic from the link.

| Link | API types | Targets |
|---|---|---|
| VPC link V2 | HTTP and REST | ALB, NLB; Cloud Map for HTTP APIs only |
| VPC link V1 (legacy) | REST | NLB |

### Exam cues

- If the question says a REST or HTTP API must reach an internal ALB, think VPC link V2, because it reaches an ALB without an NLB in between.
- If the question says only VPC clients may call the API, think private REST API with an interface endpoint, not a VPC link, because a VPC link carries traffic to the backend, not from clients.
- If the question says the backend is in another account, think PrivateLink, peering or Transit Gateway behind a link in the API's account, because the VPC link must be in the API's account.
- If the question says requests fail after a long idle period, think an inactive VPC link, because its network interfaces are deleted after 60 days without traffic.

### Remember

- Inactive after 60 days without traffic.
- V2 settings can't be edited.
- Link, load balancer and API share one account.

> **Trap:** A VPC link does not make an API private. It privatizes the backend path only.
