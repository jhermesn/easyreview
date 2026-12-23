---
title: OIDC for external workloads and tokens from AWS to other clouds
level: professional
order: 240
facts:
  - id: wif-discovery
    text: An IAM OIDC identity provider needs an issuer URL that publishes a discovery document and a JSON Web Key Set, which IAM uses to verify signed tokens.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html
  - id: wif-thumbprint
    text: AWS verifies the provider's key endpoint with its own trusted root certificate authorities and uses the configured thumbprints only as a fallback.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html
  - id: wif-sub-scope
    text: For GitHub Actions, AWS recommends limiting the sub condition to specific repositories or branches, and without a limit, repositories outside your control can assume the role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html
  - id: wif-environment
    text: When a trust policy uses GitHub environments, AWS strongly recommends protection rules that restrict which branches and tags can deploy to them.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html
  - id: eks-oidc-users
    text: An EKS cluster can authenticate users of an external OIDC provider to the Kubernetes API, with Kubernetes RBAC assigning their permissions, without disabling IAM authentication.
    source: https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html
  - id: outbound-token
    text: With outbound identity federation, an AWS workload calls sts:GetWebIdentityToken for a signed JWT that an external service can verify, with the requesting IAM principal as sub by default.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_outbound.html
  - id: outbound-enable
    text: Outbound identity federation is enabled per account, and the external service is configured to trust that account's unique issuer URL.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_outbound_getting_started.html
  - id: outbound-controls
    text: IAM condition keys can restrict the audience, lifetime and signing algorithm of requested web identity tokens.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_outbound_policies.html
  - id: outbound-lifetime
    text: A web identity token lasts from 60 seconds to 1 hour, 5 minutes by default.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetWebIdentityToken.html
  - id: outbound-regional
    text: GetWebIdentityToken is not available on the global STS endpoint.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_outbound_getting_started.html
  - id: cert-workloads
    text: Workloads outside AWS that hold X.509 certificates from your PKI can use IAM Roles Anywhere to get temporary credentials instead of long-term access keys.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
cards:
  - id: iam-213
    q: A CI platform outside AWS can issue OpenID Connect tokens. What must its issuer publish so that IAM can register it as a provider and verify the tokens?
    a: "A discovery document and a JSON Web Key Set at the issuer URL."
    facts: [wif-discovery]
  - id: iam-214
    q: Does the thumbprint on an IAM OIDC identity provider decide which external workflows can assume a role?
    a: "No. It only serves as a fallback for checking the key endpoint's certificate.\nThe role's claim conditions, such as `sub`, decide who gets in."
    trap: true
    facts: [wif-thumbprint, wif-sub-scope]
  - id: iam-215
    q: An IAM role for GitHub Actions accepts any `sub` value under the company's GitHub organization. Only one repository should deploy. What should change?
    a: "Limit the `sub` condition to that repository and branch.\nAn organization-wide pattern admits its other repositories."
    facts: [wif-sub-scope]
  - id: iam-216
    q: An IAM role trust for GitHub Actions is limited to a deployment environment. What else is strongly recommended in GitHub?
    a: "Protection rules on the environment that restrict which branches and tags can deploy to it."
    facts: [wif-environment]
  - id: iam-217
    q: Developers must use their external OpenID Connect provider accounts to run kubectl against an Amazon EKS cluster. What is configured?
    a: "Associate the OIDC provider with the cluster and grant permissions with Kubernetes RBAC.\nAn IAM OIDC provider for roles is a different setup."
    facts: [eks-oidc-users]
  - id: iam-218
    q: A Lambda function must call a service in another cloud that accepts OpenID Connect tokens, without a stored API key. What can AWS provide?
    a: "A signed JWT from `sts:GetWebIdentityToken`.\nThe other side trusts the account's issuer URL and checks audience and subject."
    facts: [outbound-token, outbound-enable]
  - id: iam-219
    q: A security team must ensure that IAM roles request outbound web identity tokens only for one partner API. What enforces this?
    a: "A policy condition on the token audience for `sts:GetWebIdentityToken`."
    facts: [outbound-controls]
  - id: iam-220
    q: A call to `GetWebIdentityToken` fails when the SDK is set to the global AWS STS endpoint. What should change?
    a: "Use a Regional STS endpoint.\nThe operation is not offered on the global one."
    facts: [outbound-regional]
  - id: iam-221
    q: On-premises machines have certificates from a company CA but no OpenID Connect issuer. How can they get temporary AWS credentials?
    a: "With IAM Roles Anywhere.\nIt replaces long-term IAM user access keys for these workloads."
    facts: [cert-workloads]
  - id: iam-223
    q: An external service needs an AWS web identity token from `sts:GetWebIdentityToken` that stays valid for a full day. Can one be issued?
    a: "No. The token lasts at most 1 hour, 5 minutes by default.\nRequest a new one when needed."
    facts: [outbound-lifetime]
---
Identity can be federated in two directions. An outside workload can exchange its own OIDC token for an AWS role, and an AWS workload can present an AWS-signed token to a service elsewhere. Neither needs a stored long-term key.

### How it works

1. Inbound: register the external issuer as an IAM OIDC provider and create a role for it.
2. Restrict the role by the token's claims. The workload then calls `AssumeRoleWithWebIdentity`.
3. Outbound: enable the feature, and register the account's issuer URL in the external service.
4. The AWS workload requests a token for an audience and sends it; the service verifies signature and claims.

| Workload has | Use |
|---|---|
| An OIDC token from outside AWS | IAM OIDC provider and a role |
| Only an X.509 certificate | IAM Roles Anywhere |
| An AWS role and needs another cloud or SaaS | Outbound identity federation |

Pods in an EKS cluster get AWS credentials through Pod Identity or IAM roles for service accounts, which is a separate topic from signing people in to the cluster.

### Exam cues

- If the question says pipeline outside AWS with no stored keys, think OIDC federation, because the token is exchanged for temporary credentials.
- If the question says other repositories could assume the role, think tighter `sub` conditions, because claims are the control.
- If the question says an AWS workload must authenticate to a third party, think `GetWebIdentityToken`, because the token is signed by AWS and short-lived.
- If the question says certificates and no OIDC issuer, think Roles Anywhere, because it accepts X.509 identities.

### Remember

- Outbound tokens: 60 seconds to 1 hour, 5 minutes by default.
- IAM conditions can limit audience, lifetime and signing algorithm.
- Enable outbound federation in each account that uses it.

> **Trap:** An OIDC provider in IAM trusts an issuer, not your repository. Without claim conditions, the role is open to others who use that issuer.
