---
title: "PLACEHOLDER elastic-load-balancing/operations-in-depth-2"
level: professional
order: 80
facts:
  - id: tls-forward-secrecy
    text: "Application Load Balancer policies provide forward secrecy when they allow only TLS 1.3 or all their ciphers use ECDHE or TLS 1.3 key exchange; connections using RSA key exchange lack that protection."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#tls-security-policies
  - id: tls-policy-defaults
    text: "For an Application Load Balancer HTTPS listener created without an explicit security policy, the console uses ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09, while the CLI, CloudFormation and CDK use ELBSecurityPolicy-2016-08."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: backend-tls-policy
    text: "Application Load Balancer selects the backend TLS security policy from its listener policies; it cannot be selected independently, and TLS 1.3, FIPS and post-quantum listener policies can select newer backend policies than ELBSecurityPolicy-2016-08."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: host-wildcard
    text: "In an ALB host condition, *.example.com matches test.example.com but not example.com; host matching is not case-sensitive, while path patterns are case-sensitive."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html#host-conditions
  - id: listener-port-unique
    text: CreateListener returns DuplicateListener when a conflicting listener already uses the specified port on the load balancer.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_CreateListener.html#API_CreateListener_Errors
  - id: listener-idempotent
    text: CreateListener calls with identical settings succeed without creating multiple listeners.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_CreateListener.html#API_CreateListener
cards:
  - id: elastic-load-balancing-091
    q: "An Application Load Balancer requires forward secrecy for every negotiated connection. Which security policies fit?"
    a: "Use a TLS 1.3-only policy or one whose ciphers all use ECDHE or TLS 1.3 key exchange. Avoid policies that permit RSA key exchange."
    facts: [tls-forward-secrecy]
  - id: elastic-load-balancing-092
    q: "An Application Load Balancer HTTPS listener is recreated with CloudFormation after being configured through the console. Will omitting its security policy preserve the same default?"
    a: "No. The console defaults to ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09; CloudFormation, CLI and CDK default to ELBSecurityPolicy-2016-08. Set the required policy explicitly."
    facts: [tls-policy-defaults]
  - id: elastic-load-balancing-093
    q: "An Application Load Balancer uses HTTPS targets and a TLS 1.3 listener policy. Must its backend connections use ELBSecurityPolicy-2016-08?"
    a: "No. ALB derives the backend policy from the listener policies, including TLS 1.3, FIPS and post-quantum variants. You cannot choose a backend policy independently."
    facts: [backend-tls-policy]
  - id: elastic-load-balancing-064
    q: Are Application Load Balancer host and path condition matches case-sensitive?
    a: Host matching is not case-sensitive, while path patterns are case-sensitive.
    facts: [host-wildcard]
  - id: elastic-load-balancing-086
    q: An Elastic Load Balancing listener already uses a port. What happens when CreateListener requests a different listener on that port?
    a: CreateListener returns a DuplicateListener error. A request with identical settings is idempotent.
    facts: [listener-port-unique, listener-idempotent]
revised:
  - date: 2026-11-23
    note: The card now compares case sensitivity for host and path conditions.
    cards: [elastic-load-balancing-064]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
