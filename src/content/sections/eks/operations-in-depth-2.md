---
title: "PLACEHOLDER eks/operations-in-depth-2"
level: professional
order: 90
facts:
  - id: session-policy
    text: A Pod Identity association session policy restricts role permissions by intersection and
      requires disableSessionTags to be true; with a target role it restricts that role only.
    source: https://docs.aws.amazon.com/eks/latest/APIReference/API_CreatePodIdentityAssociation.html#AmazonEKS-CreatePodIdentityAssociation-request-policy
  - id: agent-proxy
    text: Pods using a proxy must exclude the Pod Identity Agent link-local addresses 169.254.170.23
      and fd00:ec2::23 from the proxy using no_proxy or NO_PROXY.
    source: https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html#pod-id-considerations
  - id: agent-ipv6
    text: The Pod Identity Agent listens on IPv4 and IPv6 by default and cannot start when IPv6
      localhost addresses are unavailable unless its IPv6 configuration is disabled.
    source: https://docs.aws.amazon.com/eks/latest/userguide/pod-id-agent-setup.html#pod-id-agent-considerations
cards:
  - id: eks-047
    q: An EKS Pod Identity association needs a session policy to limit a shared IAM role. What setting
      is required, and can the policy add permissions?
    a: Disable session tags. The session policy intersects with role permissions, so it only restricts
      access. With a target role, it restricts the target role.
    trap: true
    facts:
      - session-policy
  - id: eks-049
    q: An EKS Pod using an HTTP proxy cannot obtain Pod Identity credentials from the node agent. What
      proxy configuration should be checked?
    a: Exclude 169.254.170.23 and fd00:ec2::23 using no_proxy or NO_PROXY so agent requests bypass
      the proxy.
    facts:
      - agent-proxy
  - id: eks-052
    q: An EKS Pod Identity Agent fails to start on nodes with IPv6 disabled. What configuration change
      should be checked?
    a: Disable the agent's IPv6 configuration. It listens on both IPv4 and IPv6 by default.
    facts:
      - agent-ipv6
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
