---
title: VPN-less access with trust providers and policies
level: associate
order: 10
facts:
  - id: trust-context
    text: A trust provider sends trust context about users and devices to Verified Access, such as an email address, group membership or installed patches. The categories are user identity providers and device management systems.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/trust-providers.html
  - id: components
    text: A Verified Access instance evaluates requests. An endpoint represents one application. A group collects endpoints with similar security needs, and its group policy is inherited by every endpoint in it.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/how-it-works.html
  - id: provider-limits
    text: Each Verified Access instance needs at least one trust provider, and can have a single identity trust provider plus multiple device trust providers.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/how-it-works.html
  - id: cedar-policy
    text: Verified Access policies are written in Cedar and can use trust data from identity and device providers to permit or forbid access to an application.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/auth-policies.html
  - id: no-vpn
    text: Verified Access removes the VPN requirement for corporate apps. It checks each application request against security requirements using user identity and device context.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/what-is-verified-access.html
  - id: endpoint-targets
    text: "AWS Verified Access endpoint types include load balancer, network interface, network CIDR, and Amazon RDS targets."
    source: https://docs.aws.amazon.com/verified-access/latest/ug/verified-access-endpoints.html#endpoint-types
  - id: identity-providers
    text: User identity comes from IAM Identity Center or from a provider that supports OpenID Connect. The IAM Identity Center instance must be an organization instance, not an account instance, in the same Region.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/user-trust.html
  - id: device-providers
    text: The device trust providers that integrate with Verified Access are CrowdStrike, Jamf and JumpCloud.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/device-trust.html
cards:
  - id: verified-access-001
    q: Remote employees need access to internal web applications hosted in AWS based on their identity and device security state, without a VPN. Which service fits?
    a: AWS Verified Access. Policies evaluate each request using trust data from identity and device trust providers.
    facts: [no-vpn, trust-context]
  - id: verified-access-002
    q: In AWS Verified Access, where do you put a policy that should apply to all the sales applications?
    a: In the group policy of a Verified Access group that holds the sales endpoints. Endpoints inherit it.
    facts: [components]
  - id: verified-access-003
    q: How many identity trust providers can one Verified Access instance have?
    a: One identity trust provider, plus multiple device trust providers. At least one provider is required.
    facts: [provider-limits]
  - id: verified-access-004
    q: Employees may access an internal app through AWS Verified Access only when their identity and device security state meet company requirements. What should the team configure?
    a: A Cedar access policy that evaluates trust data from the identity and device providers.
    facts: [cedar-policy]
  - id: verified-access-005
    q: "An AWS Verified Access application sits behind a load balancer, while another application uses a specific network interface. Which endpoint types fit?"
    a: "A load balancer endpoint for the first application and a network interface endpoint for the second. Verified Access also supports network CIDR and RDS endpoint types."
    facts: [endpoint-targets]
  - id: verified-access-015
    q: Employees sign in with an identity provider that supports OpenID Connect. Must the company move them to AWS IAM Identity Center before it can use AWS Verified Access?
    a: No. Verified Access accepts an OpenID Connect compatible provider or IAM Identity Center as its identity trust provider.
    facts: [identity-providers]
  - id: verified-access-016
    q: A standalone AWS account has an account instance of IAM Identity Center and wants it as the trust provider of AWS Verified Access. Why does this fail?
    a: "Verified Access needs an organization instance of IAM Identity Center, in the same Region.\nAn OpenID Connect provider is the alternative."
    trap: true
    facts: [identity-providers]
---
AWS Verified Access applies zero-trust checks to each request for a corporate application. Mental model: a per-request gate that asks who the user is and whether the device is healthy.

### How it works

1. Create trust providers. Users come from IAM Identity Center or an OpenID Connect provider. Device state, which is optional, comes from CrowdStrike, Jamf or JumpCloud.
2. Create a Verified Access instance and attach the providers.
3. Create a group with a group policy and an endpoint per application. Choose a load balancer or network interface target for those application designs; network CIDR and RDS endpoint types are also available.
4. Each request is evaluated against the Cedar policy using the trust data.

### Exam cues

- If the question says remove the VPN for corporate apps, think Verified Access, because access is decided per application.
- If the question says use device posture in the access decision, think a device trust provider.

### Remember

- Endpoint target types include load balancer, network interface, network CIDR, and RDS.
- Instance, endpoint, group, policy, trust provider.
- One identity provider, many device providers.
- IAM Identity Center must be an organization instance.
- Group policy is inherited by endpoints.

> **Trap:** Client VPN grants network-level access. Verified Access decides per request and per application.
