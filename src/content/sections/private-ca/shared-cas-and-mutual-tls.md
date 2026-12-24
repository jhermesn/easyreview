---
title: Private CA hierarchies, sharing and mutual TLS
level: professional
order: 20
facts:
  - id: root-account
    text: "AWS recommends keeping the root CA and subordinate CAs in different AWS accounts to protect the root."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/ca-best-practices.html
  - id: pathlen
    text: "The pathLenConstraint of a CA certificate limits how many CA levels can exist below it."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/ca-hierarchy.html
  - id: ram-permission
    text: "The default RAM permission for a shared CA does not include revocation for other accounts; a customer managed permission can add it."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/PcaRevokeCert.html
  - id: short-lived
    text: "A short-lived mode CA issues certificates valid for at most seven days, can run without revocation and costs less than a general-purpose CA."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/ca-usage-mode.html
  - id: short-lived-acm
    text: "ACM cannot issue certificates signed by a short-lived mode CA."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/ca-usage-mode.html
  - id: apigw-truststore
    text: "Mutual TLS on an API Gateway custom domain uses a truststore of CA certificates stored in an S3 bucket."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-mutual-tls.html
  - id: alb-modes
    text: "ALB mutual TLS verify mode authenticates client certificates at the load balancer; passthrough mode forwards the chain unverified for the target to check."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/mutual-authentication.html
  - id: eks-issuer
    text: "The aws-privateca-issuer plugin lets cert-manager on Kubernetes, including EKS, request certificates from AWS Private CA."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/PcaKubernetes.html
  - id: ecs-tls
    text: "ECS Service Connect can use AWS Private CA to issue, rotate and distribute TLS certificates that encrypt traffic between services."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-tls.html
  - id: audit
    text: "An audit report lists a CA's issued certificates with validity and revocation status, while CloudTrail records each API call and signing operation."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/PcaAuditReport.html
  - id: dr
    text: "For Region failure, you can create redundant root CAs in two Regions, or subordinate CAs in each Region under one root; the second keeps one root to distribute but leaves the root in one Region."
    source: https://docs.aws.amazon.com/privateca/latest/userguide/disaster-recovery-resilience.html
  - id: truststore-content
    text: The truststore of an API Gateway custom domain is a .pem text file in S3 with the CA certificates that you trust, including the full chain up to the root.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-mutual-tls.html
cards:
  - id: private-ca-010
    q: "An organization wants its AWS Private CA root protected from everyday issuance. How should the hierarchy be laid out?"
    a: "Keep the root CA in its own account and issue from subordinate CAs in other accounts."
    facts: [root-account]
  - id: private-ca-011
    q: "An AWS Private CA subordinate must be able to issue only end-entity certificates and never another CA. What sets this limit?"
    a: "A path length constraint of zero on its CA certificate."
    facts: [pathlen]
  - id: private-ca-012
    q: "An account that received a shared AWS Private CA through AWS RAM can issue certificates but cannot revoke them. What is needed?"
    a: "A RAM customer managed permission that includes revocation.\nThe default permission does not."
    facts: [ram-permission]
  - id: private-ca-013
    q: "Workloads replace their AWS Private CA certificates every few days and should avoid revocation infrastructure. Which CA mode fits?"
    a: "Short-lived certificate mode, with up to seven days of validity."
    facts: [short-lived]
  - id: private-ca-014
    q: "A team wants AWS Certificate Manager to issue certificates for an Application Load Balancer from a short-lived mode AWS Private CA. Will it work?"
    a: "No. Use a general-purpose CA.\nACM cannot issue from a short-lived mode CA."
    trap: true
    facts: [short-lived-acm]
  - id: private-ca-015
    q: "An Application Load Balancer must pass client certificates to the application, which applies its own validation rules. Which mutual TLS mode fits?"
    a: "Passthrough mode.\nVerify mode would validate at the load balancer."
    facts: [alb-modes]
  - id: private-ca-016
    q: "Pods on Amazon EKS need certificates from AWS Private CA with automated requests from Kubernetes. What should be used?"
    a: "cert-manager with the `aws-privateca-issuer` plugin."
    facts: [eks-issuer]
  - id: private-ca-017
    q: "Auditors need a list of certificates an AWS Private CA issued and which are revoked. What should be produced?"
    a: "A CA audit report.\nCloudTrail records the API calls, not a periodic certificate inventory."
    facts: [audit]
  - id: private-ca-018
    q: "Certificate issuance from AWS Private CA must survive a Region outage, and clients should trust only one root. What design fits, and what is its limit?"
    a: "Subordinate CAs in each Region under one root.\nThe root itself still lives in a single Region."
    facts: [dr]
  - id: private-ca-020
    q: Which file does mutual TLS on an Amazon API Gateway custom domain need in S3?
    a: "A `.pem` truststore with the CA certificates of the trusted issuers.\nClient private keys never go there."
    facts: [truststore-content]
---
A professional design spreads private certificate authorities across accounts and Regions and uses them to authenticate both ends of a connection. The mental model is a rarely used root that delegates daily work to subordinate CAs.

### How it works

1. Create the root in a protected account and subordinate CAs per environment or use.
2. Share a subordinate CA with AWS RAM. The permission decides what other accounts may do.
3. Choose general-purpose or short-lived mode, and set up revocation when certificates live long.
4. Configure mutual TLS where clients must prove identity, with a truststore of CA certificates.
5. Automate container certificates with the tools of the platform.
6. Review audit reports and CloudTrail.

| Where TLS is needed | Use |
| --- | --- |
| API clients of API Gateway | Custom domain mutual TLS with an S3 truststore |
| Clients of an ALB | Verify or passthrough mutual TLS |
| Pods on EKS | cert-manager with the Private CA issuer |
| Service to service on ECS | Service Connect TLS |

### Exam cues

- If the question says protect the root, think separate account and subordinate CAs for issuance.
- If the question says very short certificate life and lower cost, think short-lived mode, because it can skip revocation.
- If the question says let the application decide on client certificates, think ALB passthrough mode.
- If the question says Region-resilient issuance, think CAs in two Regions, because a CA is regional.

### Remember

- Short-lived mode: at most 7 days, and ACM cannot use it.
- The default shared-CA permission does not allow cross-account revocation.
- One root with regional subordinates means one set of trust to distribute.

> **Trap:** Sharing a CA for issuance does not by itself let the other account revoke what it issued.
