---
title: ALB authentication and certificates
level: associate
order: 60
facts:
  - id: auth-offload
    text: An Application Load Balancer can authenticate users before routing requests, so applications don't have to implement sign-in themselves.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-authenticate-users.html#listener-authenticate-users
  - id: auth-idps
    text: ALB authentication works with OIDC-compliant identity providers directly, or with Amazon Cognito user pools for social sign-in (Amazon, Facebook, Google) and corporate SAML, OIDC or OAuth identities.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-authenticate-users.html#listener-authenticate-users
  - id: auth-https
    text: The authenticate-cognito and authenticate-oidc listener rule actions are supported only on HTTPS listeners, and the ALB keeps the user signed in with a secure session cookie.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-authenticate-users.html#listener-authenticate-users
  - id: sni
    text: An ALB HTTPS listener's certificate list lets one load balancer serve multiple domains on the same port with a different certificate per domain, chosen through Server Name Indication (SNI).
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html#sni-certificate-list
  - id: acm-new-domains
    text: An ACM certificate cannot have domain names added or removed, so a change requires a new certificate.
    source: https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html
  - id: acm-domain-validation
    text: ACM requires validation of all domain names when requesting the replacement certificate.
    source: https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html
  - id: alb-listener-protocols
    text: Application Load Balancer listeners support HTTP and HTTPS.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-configuration
  - id: alb-listener-termination
    text: An Application Load Balancer HTTPS listener decrypts the client connection at the load balancer.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-configuration
  - id: listener-tls-policy
    text: "An Application Load Balancer HTTPS security policy determines which TLS protocol versions and cipher suites the listener accepts."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#tls-security-policies
  - id: tls-client-compatibility
    text: "Application Load Balancer security policies can restrict TLS versions for compliance or allow deprecated ciphers needed by legacy clients."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#tls-security-policies
  - id: tls-forward-secrecy
    text: "Application Load Balancer policies provide forward secrecy when they allow only TLS 1.3 or all their ciphers use ECDHE or TLS 1.3 key exchange; connections using RSA key exchange lack that protection."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#tls-security-policies
  - id: tls-policy-defaults
    text: "For an Application Load Balancer HTTPS listener created without an explicit security policy, the console uses ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09, while the CLI, CloudFormation and CDK use ELBSecurityPolicy-2016-08."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: backend-tls-policy
    text: "Application Load Balancer selects the backend TLS security policy from its listener policies; it cannot be selected independently, and TLS 1.3, FIPS and post-quantum listener policies can select newer backend policies than ELBSecurityPolicy-2016-08."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
cards:
  - id: elastic-load-balancing-088
    q: Where does an Application Load Balancer HTTPS listener decrypt client traffic?
    a: At the load balancer.
    facts: [alb-listener-termination]
  - id: elastic-load-balancing-060
    q: "An Application Load Balancer must authenticate users before forwarding requests to an application. What can the team configure?"
    a: "Configure authentication on an HTTPS listener using an OIDC identity provider or an Amazon Cognito user pool."
    facts: [auth-offload, auth-idps, auth-https]
  - id: elastic-load-balancing-061
    q: An ALB authenticate-oidc action fails to save on an HTTP listener on port 80. Why?
    a: "User authentication actions are supported only on HTTPS listeners."
    trap: true
    facts: [auth-https]
  - id: elastic-load-balancing-062
    q: One Application Load Balancer must serve three websites with different domain names and TLS certificates on port 443. How?
    a: "Add all three certificates to the HTTPS listener's certificate list; the ALB picks the right one with SNI."
    facts: [sni]
  - id: elastic-load-balancing-087
    q: An Application Load Balancer uses an ACM certificate and a team needs another domain on that certificate. What must the team do?
    a: Request a new ACM certificate with the revised domain list and validate each domain.
    facts: [acm-new-domains, acm-domain-validation]
  - id: elastic-load-balancing-089
    q: "An Application Load Balancer must reject TLS versions and ciphers prohibited by a security standard. What listener setting controls this?"
    a: "Select an HTTPS listener security policy whose protocols and cipher suites meet the standard."
    facts: [listener-tls-policy]
  - id: elastic-load-balancing-090
    q: "An Application Load Balancer must meet a TLS compliance requirement while serving older clients. What should the team check before changing the policy?"
    a: "Check that the policy meets the required protocol restrictions and supports the ciphers those clients need."
    facts: [tls-client-compatibility]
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
---
An Application Load Balancer can do two jobs that apps often repeat: signing users in, and serving the right TLS certificate for each domain.

### How it works

1. Add an `authenticate-cognito` or `authenticate-oidc` action before the `forward` action in an HTTPS listener rule.
2. Unauthenticated users are redirected to the identity provider; after sign-in, the ALB sets a secure session cookie.
3. For several domains, add their certificates to the HTTPS listener's certificate list; the client's SNI hostname selects the certificate.
4. Select a security policy for the listener's TLS protocol versions and cipher suites, the cryptographic algorithms used by the connection. Check both compliance requirements and the capabilities of clients that must connect.
5. For forward secrecy, which protects past sessions if a long-term key is exposed, choose a TLS 1.3-only policy or one whose ciphers all use ECDHE or TLS 1.3 key exchange. ECDHE uses temporary elliptic-curve Diffie-Hellman keys. Connections using RSA key exchange do not have forward secrecy.
6. If targets use HTTPS, ALB derives the backend TLS policy from listener policies. It can select TLS 1.3, FIPS or post-quantum variants; the backend policy cannot be chosen independently.

### Exam cues

- If the question says require specific TLS versions and ciphers, think an HTTPS listener security policy, because it determines what clients can negotiate.
- If the question says a stricter TLS policy breaks older clients, think protocol and cipher compatibility, because the selected policy must also support those clients.
- If the question says backend TLS always uses the 2016 policy, think listener policy selection, because newer listener policies can select newer backend policies.
- If the question says an ALB must decrypt client HTTPS traffic, think an HTTPS listener, because it terminates the client connection.
- If the question says add a domain to an ACM certificate, think request and validate a new certificate, because existing certificates cannot change their domain names.
- If the question says sign users in at the load balancer, social or corporate identities, no app changes, think ALB authentication with Cognito or OIDC.
- If the question says several HTTPS domains on one load balancer, think the certificate list with SNI.

### Remember

- ALB listeners support HTTP and HTTPS.
- Authentication actions need an HTTPS listener.
- Cognito user pools bring social and SAML identities; OIDC IdPs connect directly.
- SNI lets one listener serve many certificates.
- Omitted HTTPS security policy: console uses `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`; CLI, CloudFormation and CDK use `ELBSecurityPolicy-2016-08`.
- Forward secrecy requires TLS 1.3 or ECDHE key exchange on every permitted connection.

> **Trap:** Sign-in at the load balancer is an Application Load Balancer listener rule action, and only on HTTPS. An HTTP listener, or a load balancer type without listener rules for it, can't do it.
