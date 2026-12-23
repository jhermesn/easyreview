---
title: Verified Access for many accounts and for TCP applications
level: professional
order: 20
facts:
  - id: both-allow
    text: A request to a Verified Access endpoint that has its own policy needs an allow from that policy and from the group policy.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/sharing-groups.html
  - id: sharing
    text: A central account can own the trust providers, instance, groups and group policies and share a group through AWS RAM, so application accounts create endpoints for their own applications in it.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/sharing-groups.html
  - id: owner-control
    text: The group owner can view, change or turn off the endpoint policies of consumer endpoints and can delete those endpoints. A consumer cannot share the group again.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/sharing-groups.html
  - id: lb-target
    text: A load balancer endpoint needs an internal Application Load Balancer or Network Load Balancer.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/create-load-balancer-endpoint.html
  - id: client
    text: The AWS Verified Access Connectivity Client connects user devices to non-HTTP applications, adding user identity and device context for policy checks. Access is authorized continuously while it is connected.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/connectivity-client.html
  - id: protocols
    text: Verified Access covers HTTP(S) applications and non-HTTP applications over TCP, SSH and RDP, such as databases, Git repositories and groups of EC2 instances.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/network.html
  - id: waf
    text: An AWS WAF web ACL can be associated with a Verified Access instance.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/waf-integration.html
  - id: logs
    text: Verified Access logs every access attempt in OCSF format, to CloudWatch Logs, Amazon S3 or Data Firehose.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/access-logs.html
  - id: trust-in-logs
    text: Trust context from the trust providers is included in logs only if you enable it, which needs log version ocsf-1.0.0-rc.2.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/include-trust-context.html
  - id: claims
    text: Verified Access passes user claims to the application in the x-amzn-ava-user-context header as a signed JWT, and the application must verify the signature and signer before authorizing on them.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/user-claims-passing.html
  - id: client-vpn
    text: AWS Client VPN is a managed client-based VPN that gives access to AWS resources and on-premises networks through an OpenVPN tunnel.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html
  - id: alb-oidc
    text: An Application Load Balancer can authenticate users with an OpenID Connect provider through an authenticate-oidc action on an HTTPS listener.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-authenticate-users.html
  - id: endpoint-types
    text: "A Verified Access endpoint can send application requests to a load balancer, a network interface, a network CIDR block, or an Amazon RDS instance, cluster or DB proxy."
    source: https://docs.aws.amazon.com/verified-access/latest/ug/verified-access-endpoints.html
cards:
  - id: verified-access-006
    q: A security team wants one AWS Verified Access policy baseline while application accounts publish their own load balancers. What do you set up?
    a: "The security account owns the instance and group and shares the group with AWS RAM.\nApplication accounts create endpoints in that group."
    facts: [sharing]
  - id: verified-access-007
    q: An application team adds a permissive AWS Verified Access endpoint policy to an endpoint in a shared group whose group policy is strict. Can the team widen access?
    a: "No.\nBoth the group policy and the endpoint policy must allow the request."
    trap: true
    facts: [both-allow]
  - id: verified-access-008
    q: Engineers must reach EC2 instances over SSH through AWS Verified Access. What must their laptops have?
    a: "The Verified Access Connectivity Client.\nIt carries non-HTTP traffic with identity and device context."
    facts: [client, protocols]
  - id: verified-access-009
    q: An application behind an internet-facing load balancer must be published with AWS Verified Access. What has to change?
    a: "Put it behind an internal Application or Network Load Balancer for the endpoint."
    trap: true
    facts: [lb-target]
  - id: verified-access-010
    q: A web application behind AWS Verified Access also needs protection from SQL injection. Where do you attach the AWS WAF web ACL?
    a: "To the Verified Access instance."
    facts: [waf]
  - id: verified-access-011
    q: Auditors need the device and user attributes behind each AWS Verified Access decision. Access logging is already on. What else is needed?
    a: "Enable trust context in the logs, using log version `ocsf-1.0.0-rc.2`.\nWithout it the data field is empty."
    trap: true
    facts: [trust-in-logs, logs]
  - id: verified-access-012
    q: An application behind AWS Verified Access must know which user is calling. What should it read and check?
    a: "The `x-amzn-ava-user-context` JWT.\nVerify the signature and the signer before authorizing on its claims."
    facts: [claims]
  - id: verified-access-013
    q: Remote users need general network access to many AWS and on-premises hosts, not per-application checks. Is AWS Verified Access or AWS Client VPN the closer fit?
    a: "AWS Client VPN.\nIt provides network access through a VPN tunnel. Verified Access decides per application request."
    facts: [client-vpn, sharing]
  - id: verified-access-014
    q: One HTTPS application needs only single sign-on with an OpenID Connect provider and no device checks. Is AWS Verified Access required?
    a: "No.\nAn Application Load Balancer `authenticate-oidc` action covers it. Verified Access adds device trust and Cedar policies."
    trap: true
    facts: [alb-oidc]
---
AWS Verified Access checks user identity and device before it lets a request reach a company application. Across many accounts, a shared group gives every application the same central rules, and non-HTTP endpoints extend them to SSH, RDP and databases. Mental model: security owns the gate and its rules, application teams plug their applications into it.

### How it works

1. A central account creates trust providers, an instance and groups with group policies.
2. It shares groups with AWS RAM.
3. Application accounts create endpoints for internal load balancers, network interfaces, RDS or CIDR ranges.
4. Users open HTTP applications directly. For TCP, SSH or RDP they run the Connectivity Client.
5. Logs record each attempt, with trust data if enabled.

| Need | Fit |
|---|---|
| Per-application access with identity and device posture | Verified Access |
| Network access to many hosts after sign-in | Client VPN |
| Single sign-on for one web application | ALB with OIDC |

### Exam cues

- If the question says central security team, many application accounts, think share a Verified Access group with AWS RAM.
- If the question says zero trust for SSH, RDP or databases, think non-HTTP endpoints with the Connectivity Client.
- If the question says log the trust data, enable trust context.

### Remember

- Group and endpoint policy must both allow.
- Load balancer targets must be internal ALB or NLB.
- WAF attaches to the instance.
- Logs: OCSF to CloudWatch Logs, S3 or Firehose.

> **Trap:** The group owner can turn off a consumer endpoint policy, leaving only the group policy in control.
