---
title: Listener TLS policies and rules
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
Application Load Balancer (ALB) HTTPS listeners and listener rules have specific defaults and matching behavior that matter when automating deployments or enforcing strict TLS requirements. Treat the listener security policy as the control point for both client and backend TLS negotiation, and treat listener ports and condition rules as explicit contracts.

### How it works

1. Choose an ALB HTTPS security policy that matches your cryptographic requirements. A policy provides forward secrecy, which protects past sessions if a long-term key is exposed, only when it allows TLS 1.3 alone or every cipher in the policy uses ECDHE (temporary elliptic-curve Diffie-Hellman) or TLS 1.3 key exchange; connections using RSA key exchange lack forward secrecy.
2. Specify the security policy explicitly when creating an HTTPS listener. If you omit it, the AWS Management Console defaults to `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`, while the AWS CLI, AWS CloudFormation, and AWS CDK default to `ELBSecurityPolicy-2016-08`.
3. For HTTPS targets, ALB derives the backend TLS security policy from the listener policies and cannot configure it independently. Using TLS 1.3, FIPS, or post-quantum listener policies allows ALB to select newer backend policies than `ELBSecurityPolicy-2016-08`.
4. Configure ALB listener rule conditions with their matching rules in mind. Host matching is not case-sensitive, and a wildcard such as `*.example.com` matches `test.example.com` but not the bare domain `example.com`, whereas path patterns are case-sensitive.
5. Manage listeners idempotently through the Elastic Load Balancing API. Calling `CreateListener` with identical settings on an existing listener succeeds without creating a duplicate, while requesting a conflicting listener on a port already in use returns `DuplicateListener`.

### Exam cues

- If the question says an ALB must guarantee forward secrecy for every negotiated connection, think a TLS 1.3-only policy or one whose ciphers all use ECDHE or TLS 1.3 key exchange, because RSA key exchange does not provide forward secrecy.
- If the question says an HTTPS listener moved from the console to CloudFormation, CLI, or CDK without specifying a security policy, think `ELBSecurityPolicy-2016-08`, because those tools default to it while the console defaults to `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`.
- If the question says backend HTTPS connections from an ALB need a newer policy than `ELBSecurityPolicy-2016-08`, think the listener security policy, because ALB derives the backend policy from listener policies such as TLS 1.3, FIPS, or post-quantum variants.
- If the question says an ALB path rule misses mixed-case URLs while host rules match, think path pattern case sensitivity, because path patterns are case-sensitive while host matching is not.
- If the question says `CreateListener` fails on an occupied port with different settings, think `DuplicateListener`, because only calls with identical settings are idempotent.

### Remember

- Forward secrecy requires TLS 1.3 or ECDHE key exchange on every permitted cipher; RSA key exchange lacks it.
- Omitted HTTPS security policy default: console uses `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`; CLI, CloudFormation, and CDK use `ELBSecurityPolicy-2016-08`.
- Backend TLS security policy cannot be selected independently; ALB derives it from the listener policies.
- ALB host condition `*.example.com` matches `test.example.com` but not `example.com`; host matching ignores case, while path patterns are case-sensitive.
- `CreateListener` succeeds idempotently for identical settings and returns `DuplicateListener` when a conflicting listener already uses the port.

> **Trap:** Recreating a console-configured ALB HTTPS listener in CloudFormation, CLI, or CDK without setting a security policy silently changes the default from `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09` to `ELBSecurityPolicy-2016-08`, and also affects the derived backend TLS policy. Always set the security policy explicitly.
