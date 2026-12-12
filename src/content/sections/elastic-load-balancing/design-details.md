---
title: "PLACEHOLDER elastic-load-balancing/design-details"
level: associate
order: 90
facts:
  - id: jwt-verify
    text: ALB JWT validation requires an HTTPS listener, RS256 signatures, issuer and expiration claims,
      and a publicly accessible JSON Web Key Set endpoint.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-verify-jwt.html#listener-verify-jwt
  - id: jwt-date
    text: ALB added JSON Web Token validation for service-to-service requests in November 2025.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/doc-history.html#doc-history
  - id: nlb-ip-routing-date
    text: In July 2026 NLB added listener rules that route IPv4 and IPv6 clients to separate target groups.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/doc-history.html
  - id: nlb-ip-routing
    text: NLB listener rules require dualstack and match the source IP address type, IPv4 or IPv6, rather than the CIDR ranges supported by ALB source-ip conditions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html#listener-rules
  - id: nlb-weighted-date
    text: In November 2025 NLB added weighted target groups for default actions.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/doc-history.html
  - id: nlb-client-ip-control
    text: "Network Load Balancer TCP and TLS target groups allow client IP preservation to be enabled or disabled; UDP, TCP_UDP, QUIC and TCP_QUIC target groups always preserve it."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html#client-ip-preservation
cards:
  - id: elastic-load-balancing-045
    q: An Application Load Balancer must validate service-to-service JWTs before routing. What must be configured?
    a: An HTTPS listener rule with JWT validation, RS256 tokens and a publicly accessible key set endpoint. ALB added this capability in November 2025.
    facts:
      - jwt-verify
      - jwt-date
  - id: elastic-load-balancing-053
    q: Can an NLB send IPv4 and IPv6 clients to different target groups and distribute traffic by weights?
    a: Yes. A dualstack NLB can use IP address type rules, added in July 2026, and weighted default actions, added in November 2025.
    facts: [nlb-ip-routing-date, nlb-ip-routing, nlb-weighted-date]
  - id: elastic-load-balancing-096
    q: "A Network Load Balancer uses TCP instance targets. Can the team disable client IP preservation, and does the same choice exist for UDP targets?"
    a: "Yes for TCP and TLS target groups. UDP, TCP_UDP, QUIC and TCP_QUIC target groups always preserve client IP addresses."
    facts: [nlb-client-ip-control]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
