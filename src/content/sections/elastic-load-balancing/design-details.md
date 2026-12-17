---
title: Token validation and network routing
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
Application Load Balancers (ALBs) can validate JSON Web Tokens (JWTs) for service-to-service requests. Network Load Balancers (NLBs) offer choices for routing by client address type and preserving client IP addresses.

### How it works

1. Configure JWT validation on an ALB HTTPS listener rule. Tokens need an RS256 signature and issuer and expiration claims. The JSON Web Key Set endpoint must be publicly accessible.
2. On a dualstack NLB, use listener rules to send IPv4 and IPv6 clients to separate target groups. The rules match the source IP address type, while ALB source IP conditions support CIDR ranges.
3. Use weighted target groups in an NLB default action when traffic should be distributed among groups.
4. Choose client IP preservation for NLB TCP or TLS target groups. UDP, TCP_UDP, QUIC and TCP_QUIC target groups always preserve it.

### Exam cues

- If the question says validate service-to-service tokens before routing, think ALB JWT validation, because an HTTPS listener rule can validate the tokens.
- If the question says send IPv4 and IPv6 clients to different target groups, think dualstack NLB listener rules, because they match the client address type.
- If the question says disable client IP preservation for TCP targets, think the NLB target group setting, because TCP and TLS groups allow that choice.

### Remember

- ALB JWT validation requires RS256, issuer and expiration claims, and a publicly accessible key set endpoint.
- ALB JWT validation and NLB weighted default actions were added in November 2025.
- NLB address type listener rules were added in July 2026.

> **Trap:** NLB listener rules match IPv4 or IPv6 address type, not CIDR ranges. Client IP preservation can be disabled for TCP and TLS target groups, but not for UDP, TCP_UDP, QUIC or TCP_QUIC groups.
