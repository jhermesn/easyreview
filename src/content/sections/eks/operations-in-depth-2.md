---
title: Pod Identity policy and agent settings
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
EKS Pod Identity association policies limit role permissions, while agent settings affect how Pods reach credentials. Check both when restricting access or troubleshooting credential retrieval.

### How it works

1. To restrict an association, set `disableSessionTags` to `true` and add a session policy. The resulting permissions are the intersection of the role permissions and the session policy. If the association has a target role, the policy restricts the target role only.
2. For Pods using a proxy, exclude the agent's link-local addresses from the proxy with `no_proxy` or `NO_PROXY`.
3. The Pod Identity Agent listens on IPv4 and IPv6 by default. If IPv6 localhost addresses are unavailable, disable the agent's IPv6 configuration so it can start.

### Exam cues

- If the question says a shared IAM role needs fewer permissions for an association, think session policy, because it restricts the role's permissions by intersection and requires session tags to be disabled.
- If the question says a proxy prevents a Pod from obtaining credentials from the agent, think proxy exclusions, because requests to the agent's link-local addresses must bypass the proxy.
- If the question says the agent cannot start without IPv6 localhost addresses, think disabling its IPv6 configuration, because it listens on IPv6 by default.

### Remember

- Set `disableSessionTags` to `true` when using an association session policy.
- Exclude `169.254.170.23` and `fd00:ec2::23` with `no_proxy` or `NO_PROXY`.
- With a target role, the association session policy restricts that role only.

> **Trap:** A session policy cannot add permissions to the role. It only restricts the permissions available to the session.
