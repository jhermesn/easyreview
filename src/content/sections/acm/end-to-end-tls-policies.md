---
title: TLS policies from the viewer to the target
level: professional
order: 40
facts:
  - id: cf-hops
    text: "CloudFront sets the viewer security policy and the minimum TLS version used to a custom origin as separate settings."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html
  - id: no-validate
    text: "An Application Load Balancer does not validate certificates on HTTPS targets, so self-signed or expired certificates work there."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-routing-configuration
  - id: lattice
    text: "VPC Lattice also does not validate target certificates."
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/target-groups.html
  - id: apigw-validate
    text: "API Gateway checks that an HTTP integration certificate comes from a supported authority unless insecureSkipVerification is enabled for an HTTP API."
    source: https://docs.aws.amazon.com/apigateway/latest/api/API_TlsConfig.html
  - id: nlb-tcp
    text: "A TCP listener on port 443 of a Network Load Balancer passes encrypted traffic to targets without decrypting it."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html
  - id: nlb-mtls
    text: "Since November 2026, Network Load Balancer can authenticate client X.509 certificates with mutual TLS on its TLS listeners."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/network-load-balancer-mtls/
  - id: nlb-mtls-verify
    text: "Network Load Balancers support mutual TLS in verify mode only."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/mutual-authentication.html
  - id: apigw-policy
    text: "REST API custom domains let you choose a security policy; HTTP and WebSocket APIs support only TLS_1_2."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-custom-domain-tls-version.html
  - id: default-endpoint
    text: "Clients can reach a REST API through its default execute-api endpoint until you disable it, which bypasses custom domain settings such as mutual TLS."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-mutual-tls.html
  - id: restrict
    text: "Elastic Load Balancing condition keys in IAM policies and SCPs can restrict which security policies users may set."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: config-rule
    text: "The AWS Config rule elbv2-predefined-security-policy-ssl-check flags ALB HTTPS and NLB TLS listeners that do not use the listed security policies."
    source: https://docs.aws.amazon.com/config/latest/developerguide/elbv2-predefined-security-policy-ssl-check.html
  - id: s3-tls
    text: "An S3 bucket policy can use the s3:TlsVersion condition key to deny clients below a minimum TLS version."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazon-s3-policy-keys.html
  - id: export
    text: "ACM exportable public certificates can be installed on EC2, containers or on-premises hosts, and you handle their deployment."
    source: https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html
  - id: key-protection
    text: "ACM stores the private key of a certificate only in encrypted form. When you attach the certificate to a load balancer, ACM sends the encrypted key to that service, which gets a KMS grant to decrypt it."
    source: https://docs.aws.amazon.com/acm/latest/userguide/data-protection.html#kms
  - id: iam-certificates
    text: "IAM identity policies decide who can create, access or delete ACM certificates, and a policy can name one certificate ARN."
    source: https://docs.aws.amazon.com/acm/latest/userguide/security_iam_id-based-policy-examples.html
cards:
  - id: acm-031
    q: "An Application Load Balancer re-encrypts to targets that use self-signed certificates. Does this prove to the load balancer which target it reached?"
    a: "No. The traffic is encrypted, but the certificate is not validated."
    trap: true
    facts: [no-validate]
  - id: acm-032
    q: "An API Gateway HTTP integration fails because the backend certificate comes from a private CA. Why does the same certificate work behind an Application Load Balancer?"
    a: "API Gateway checks for a supported authority; the load balancer does not validate target certificates."
    facts: [apigw-validate, no-validate]
  - id: acm-034
    q: "A Network Load Balancer must itself authenticate client certificates on a TLS listener. Is that possible?"
    a: "Yes, with mutual TLS in verify mode, available since November 2026.\nPassthrough mode is not offered on the TLS listener."
    facts: [nlb-mtls, nlb-mtls-verify]
  - id: acm-035
    q: "A team must require TLS 1.3 on an Amazon API Gateway HTTP API custom domain. Can a security policy do this?"
    a: "No. HTTP APIs support only TLS_1_2.\nA REST API custom domain offers a choice of policies."
    trap: true
    facts: [apigw-policy]
  - id: acm-036
    q: "An Amazon API Gateway custom domain enforces mutual TLS, but some clients still call the API without certificates. What was missed?"
    a: "Disable the default execute-api endpoint."
    facts: [default-endpoint]
  - id: acm-037
    q: "A security team must stop member accounts from setting weak TLS policies on load balancers, and also find existing ones. What should it combine?"
    a: "An SCP on the load balancer security policy condition key, plus an AWS Config rule for existing listeners."
    facts: [restrict, config-rule]
  - id: acm-038
    q: "An on-premises web server needs a publicly trusted certificate managed in AWS Certificate Manager. What fits?"
    a: "An exportable public certificate.\nExport and deploy it, including after each renewal."
    facts: [export]
  - id: acm-039
    q: "Administrators of the EC2 instances behind a load balancer must never be able to read the TLS private key. Which design fits?"
    a: "**End TLS at the load balancer with an ACM certificate.**\nThe key is encrypted in ACM and used by the load balancer, so no copy is on the instances.\nA certificate installed on the instances exposes its key to their administrators."
    facts: [key-protection]
  - id: acm-040
    q: "Only a security team may delete or replace AWS Certificate Manager certificates, while application teams manage their own load balancers. What enforces it?"
    a: "**IAM policies on the ACM actions.** Give the certificate permissions to the security team only.\nA policy can also be limited to one certificate ARN."
    facts: [iam-certificates]
---
A request can cross several TLS connections, and each one has its own settings. The mental model is that securing the front door says nothing about the hops behind it.

### How it works

1. Viewer to CloudFront uses a security policy that sets the minimum version and ciphers.
2. CloudFront to origin has its own protocol and minimum version.
3. A load balancer listener has a security policy; the target group protocol decides if the next hop is encrypted.
4. The target or integration may or may not validate the certificate it receives.
5. Policies and detective rules keep the settings in place.

| Hop | Control | Certificate validated by the caller |
| --- | --- | --- |
| Viewer to CloudFront | Viewer security policy | Yes, by the viewer |
| Load balancer to HTTPS target | Target group protocol | No |
| VPC Lattice to target | Target group protocol | No |
| API Gateway to HTTP integration | Integration settings | Yes, by default |

For certificates, CloudFront viewer certificates come from ACM in `us-east-1`, load balancers use certificates in their own Region, and private names can use AWS Private CA.

Before tightening a policy, read access logs to find clients on old versions.

### Exam cues

- If the question says end-to-end encryption to the application, think NLB TCP passthrough or HTTPS targets, because both keep the last hop encrypted. Passthrough lets the application end the TLS session.
- If the question says authenticate the backend, think twice about ALB HTTPS targets, because it does not validate them.
- If the question says enforce TLS settings across accounts, think SCP to prevent and AWS Config to detect, because a policy blocks new weak settings and a rule finds existing ones.
- If the question says block old TLS to a bucket, think a bucket policy deny on `s3:TlsVersion`, because the condition key denies clients below a minimum version.
- If the question says server administrators must not reach the private key, think an ACM certificate on the load balancer, because the key is never installed on the instances.

### Remember

- ALB and VPC Lattice do not validate target certificates.
- HTTP and WebSocket APIs support only `TLS_1_2` as security policy.
- NLB mutual TLS is verify mode only.
- Disable the default execute-api endpoint when the custom domain carries the controls.
- ACM keeps private keys encrypted with AWS KMS, and IAM controls who can manage certificates.

> **Trap:** HTTPS to a target encrypts the hop but does not always prove who the target is.
