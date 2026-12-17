---
title: Private API connectivity
level: associate
order: 80
facts:
  - id: cloudfront-forward-headers
    text: "When CloudFront sits in front of a Regional API Gateway endpoint for dynamic content without caching, configure its cache behavior to forward all request headers."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/protecting-api-endpoints-bp4.html
  - id: regional
    text: A Regional API Gateway endpoint is meant for clients in the same Region, such as EC2 callers, and can sit behind your own CloudFront distribution or use Route 53 latency routing across Regions.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-endpoint-types.html#api-gateway-api-endpoint-types-regional
  - id: private
    text: "A private API Gateway REST API is accessed through an interface VPC endpoint; an on-premises network can also reach it through a Direct Connect connection to the VPC."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html
  - id: private-dns-public-api
    text: "When private DNS is enabled on an execute-api interface VPC endpoint, default public API hostnames in that VPC resolve to the private endpoint; a public custom domain name avoids this."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-api-create.html
  - id: private-sg-443
    text: "The security group on an API Gateway interface VPC endpoint must allow inbound TCP port 443 from the VPC client CIDR or security group."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-api-create.html
cards:
  - id: api-gateway-047
    q: "An Amazon CloudFront distribution sits in front of a Regional API Gateway endpoint for dynamic content without caching. How should you configure the cache behavior?"
    a: "Configure CloudFront to forward all request headers to the Regional API Gateway origin."
    facts: [cloudfront-forward-headers, regional]
  - id: api-gateway-056
    q: "A VPC has an execute-api interface endpoint with private DNS enabled, and workloads inside it can no longer reach a public API Gateway API's default URL. Why, and what is one workaround?"
    a: "Private DNS overrides `*.execute-api.<region>.amazonaws.com` in the VPC to point at the interface endpoint.\nPut a public custom domain name in front of the public API, or disable private DNS on the endpoint."
    trap: true
    facts: [private, private-dns-public-api]
  - id: api-gateway-057
    q: "EC2 instances in a VPC time out when calling a private API Gateway REST API through an interface VPC endpoint. What security group rule is required on the endpoint?"
    a: "Allow inbound TCP port 443 from the requesting client CIDR range or security group."
    facts: [private, private-sg-443]
  - id: api-gateway-060
    q: "An on-premises application must call a private Amazon API Gateway REST API over an existing Direct Connect connection to a VPC. Which access path fits?"
    a: "Use the API Gateway interface VPC endpoint in the connected VPC. Private API access can extend to the on-premises network through Direct Connect."
    facts: [private]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [api-gateway-047]
---
Private API Gateway REST APIs use an interface VPC endpoint for access. Regional endpoints are intended for clients in the same Region and can also sit behind your CloudFront distribution.

### How it works

1. Access a private REST API through an interface VPC endpoint. An on-premises network can reach it through a Direct Connect connection to the VPC.
2. Allow inbound TCP port 443 from the VPC client CIDR or security group in the endpoint's security group.
3. If private DNS is enabled on the endpoint, default public API Gateway hostnames resolve to that endpoint inside the VPC. A public custom domain name avoids this behavior for a public API.
4. A Regional endpoint can serve same-Region clients, sit behind your CloudFront distribution, or use Route 53 latency routing across Regions.
5. For dynamic content without caching behind CloudFront, configure its cache behavior to forward all request headers to the Regional endpoint.

### Exam cues

- If a VPC workload must call a private API, think interface VPC endpoint, because that is the private API access path.
- If an on-premises application must call a private API over Direct Connect, think interface VPC endpoint in the connected VPC.
- If a public API's default URL stops working inside a VPC after private DNS is enabled, think hostname resolution to the interface endpoint; use a public custom domain name.
- If dynamic content uses a Regional API behind CloudFront without caching, think forward all request headers to the origin.

### Remember

- The endpoint security group needs inbound TCP 443 from the clients.
- Private DNS changes how default API Gateway hostnames resolve inside the VPC.
- Forward all request headers when CloudFront fronts a Regional API for dynamic content without caching.

> **Trap:** With private DNS enabled, default public API Gateway hostnames in the VPC resolve to the interface endpoint. Use a public custom domain name to reach a public API.
