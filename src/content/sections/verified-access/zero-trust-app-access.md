---
title: VPN-less access with trust providers and policies
level: associate
order: 10
facts:
  - id: trust-context
    text: A trust provider sends trust context about users and devices to Verified Access, such as an email address, group membership or installed patches. The categories are user identity providers and device management systems.
    source: https://docs.aws.amazon.com/verified-access/latest/ug/trust-providers.html
  - id: components
    text: A Verified Access instance evaluates requests. An endpoint represents one application (a load balancer or network interface). A group collects endpoints with similar security needs, and its group policy is inherited by every endpoint in it.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/aws-verified-access-integration-with-3rd-party-identity-providers/
  - id: provider-limits
    text: Each Verified Access instance needs at least one trust provider, and can have a single identity trust provider plus multiple device trust providers.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/aws-verified-access-integration-with-3rd-party-identity-providers/
  - id: cedar-policy
    text: Verified Access policies are written in Cedar and can use trust data from identity and device providers to permit or forbid access to an application.
    source: https://aws.amazon.com/blogs/security/a-walk-through-aws-verified-access-policies/
  - id: no-vpn
    text: Verified Access gives access to corporate applications without a VPN by focusing the access model on applications instead of the corporate network, using context beyond the source IP such as identity and device posture.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/integrating-aws-verified-access-with-device-trust-providers/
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
    q: Which language do Verified Access access policies use?
    a: Cedar.
    facts: [cedar-policy]
---
AWS Verified Access applies zero-trust checks to each request for a corporate application. Mental model: a per-request gate that asks who the user is and whether the device is healthy.

### How it works

1. Create trust providers for users and, optionally, devices.
2. Create a Verified Access instance and attach the providers.
3. Create a group with a group policy and an endpoint per application.
4. Each request is evaluated against the Cedar policy using the trust data.

### Exam cues

- If the question says remove the VPN for corporate apps, think Verified Access, because access is decided per application.
- If the question says use device posture in the access decision, think a device trust provider.

### Remember

- Instance, endpoint, group, policy, trust provider.
- One identity provider, many device providers.
- Group policy is inherited by endpoints.

> **Trap:** Client VPN grants network-level access. Verified Access decides per request and per application.
