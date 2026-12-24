---
title: Model gateway and multi-account access
level: professional
order: 60
facts:
  - id: single-access
    text: "A generative AI gateway gives one point of access with unified APIs to models from different providers, and can apply rate limits, usage quotas and cost tracking for each tenant."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/multi-tenant-generative-ai-platform-scenario.html
  - id: self-built
    text: "A self-built gateway can run the open-source LiteLLM proxy in containers on Amazon ECS or EKS behind a load balancer, with persistent stores for tenant settings and usage."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/multi-tenant-generative-ai-platform-scenario.html
  - id: quota-account
    text: A Bedrock quota applies to your account for a given model and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
  - id: assume-external
    text: When a third party assumes a role in your account, an external ID in the trust policy restricts the assumption to specific circumstances, and it is not treated as a secret.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html
  - id: session-tags
    text: Session tags passed when a role is assumed can be used in policy conditions through aws:PrincipalTag.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html
  - id: scp-limits
    text: An SCP sets the maximum permissions of IAM users and roles in member accounts, grants nothing and does not affect the management account.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: account-guardrail
    text: A single account can enforce a chosen guardrail version on all its Bedrock model invocations, combined with any guardrail that the application names.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html
  - id: stream-permission
    text: ConverseStream needs the bedrock:InvokeModelWithResponseStream permission, while Converse needs bedrock:InvokeModel.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: managed-preview
    text: Since December 2026, Amazon Bedrock Gateway is in preview for select customers, as a managed gateway that controls model access and logs requests for Bedrock and supported external providers.
    source: https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/
  - id: managed-budgets
    text: The Bedrock Gateway preview enforces daily, weekly or monthly dollar limits per user, group or IAM role before a request reaches a model.
    source: https://aws.amazon.com/bedrock/gateway/
  - id: external-terms
    text: If the Bedrock gateway routes to a third-party endpoint, including on failover, the prompt and response leave AWS and that provider's terms and retention apply.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
  - id: source-identity
    text: "A source identity set when a role is assumed appears in the CloudTrail events of the session, cannot be changed afterwards and persists through role chaining."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_control-access_monitor.html
  - id: verified-tags
    text: "Session tags can come from the identity provider's verified sign-in, for example as attributes in a SAML assertion."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html
cards:
  - id: genai-architecture-045
    q: One team's batch load in a central model account throttles other teams' Amazon Bedrock chat calls. Would separate model accounts per team limit this?
    a: "**Yes**. Quotas apply per account, model and Region.\nThe price is that controls and logs must then be managed across accounts."
    facts: [quota-account]
  - id: genai-architecture-046
    q: A company makes every application use its own model gateway, but developers hold IAM permission to call Amazon Bedrock directly. Is the gateway a control?
    a: "**No**. It can be bypassed.\nRestrict direct calls with IAM and **SCPs**, and keep the gateway as the path."
    facts: [scp-limits]
    trap: true
  - id: genai-architecture-047
    q: A team expects an SCP on AWS Organizations to give developers access to Amazon Bedrock models in a new account. Will it?
    a: "**No**. An SCP only limits.\nThe account still needs an identity policy that allows the calls."
    facts: [scp-limits]
    trap: true
  - id: genai-architecture-048
    q: An outside vendor's gateway assumes a role in a company's account to call Amazon Bedrock. What protects against it being used for the wrong customer?
    a: "An **external ID** condition in the role's trust policy.\nIt is not a secret."
    facts: [assume-external]
  - id: genai-architecture-049
    q: A gateway assumes one shared role to call Amazon Bedrock for many teams, and policies must differ by team. What can it pass?
    a: "**Session tags** on assume role.\nPolicies test them with `aws:PrincipalTag`."
    facts: [session-tags]
  - id: genai-architecture-051
    q: A gateway role can call Amazon Bedrock Converse, but its streaming requests are denied. Which permission is missing?
    a: "`bedrock:InvokeModelWithResponseStream`."
    facts: [stream-permission]
  - id: genai-architecture-052
    q: A company wants a managed gateway with dollar budgets per user for Amazon Bedrock and external models. What exists on AWS, and what is the catch?
    a: "**Amazon Bedrock Gateway**, launched December 2026.\nIt is a **preview for select customers**, so plan a self-built gateway if you cannot join."
    facts: [managed-preview, managed-budgets]
  - id: genai-architecture-053
    q: Amazon Bedrock is the primary provider in a Bedrock Gateway, with an external endpoint as backup. Does all data stay in AWS?
    a: "**Not on failover**. The prompt and response then leave AWS under the provider's terms."
    facts: [external-terms]
    trap: true
  - id: genai-architecture-063
    q: "A company builds its own gateway on AWS for models from several providers and needs a usage record for each team. What can the gateway run on?"
    a: "An **LLM proxy in containers**, such as LiteLLM, on ECS or EKS behind a load balancer.\nPersistent stores hold tenant settings and usage."
    facts: [self-built, single-access]
  - id: genai-architecture-070
    q: "Many people reach Amazon Bedrock through one shared role, and an audit must show who made each call, even after the role assumes another one. What should be set?"
    a: "**Source identity** when the role is assumed.\nIt stays in CloudTrail for the whole chain and cannot be changed later."
    facts: [source-identity]
  - id: genai-architecture-071
    q: "A model gateway on AWS sets the team session tag from a field in the request body. What is the risk?"
    a: "A caller can **claim another team**.\nTake tags and source identity from the verified sign-in, never from the request."
    trap: true
    facts: [verified-tags, session-tags]
---
A model gateway is one internal entry point for model calls. It gives teams a single API and gives the organization one place for access, budgets and records.

### How it works

1. Each team authenticates to the gateway.
2. The gateway checks which models the team may use and what budget remains.
3. It applies the guardrail and calls the model, with a role or profile that identifies the team.
4. It records usage and cost, and returns the answer, streamed if the caller asked for it.

| Design | Gains | Costs |
| --- | --- | --- |
| Central model account behind a gateway | One place for control and records | Shared quotas and a common point of failure |
| Models called in each account | Separate quotas and failure scope per team | Controls must be enforced across accounts |
| Both | Direct calls under organization controls, gateway for budgets and other providers | Two paths to govern |

### Exam cues

- If the question says budgets per team, one API or several providers, think gateway.
- If it says no one may bypass the rule, think IAM, SCPs and enforced guardrails, because a proxy alone is optional to callers.
- If it says one team must not exhaust another's quota, think separate accounts or limits in the gateway.
- If it says managed gateway, check that preview status is acceptable.
- If it says who acted through a shared role, think source identity, because it survives role chaining.

### Remember

- Bedrock quotas are per account, model and Region.
- SCPs limit and never grant.
- Bedrock Gateway: preview, December 2026, dollar budgets.

> **Trap:** Publishing a gateway does not close the direct path. Without IAM and SCP limits, callers can skip it.
