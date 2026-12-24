---
title: IAM and SCP control of models
level: professional
order: 90
facts:
  - id: model-arn
    text: A foundation model ARN has a Region but no account ID, while guardrail, prompt, flow alias, knowledge base, provisioned model, custom model and application inference profile ARNs include the account ID.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: stream-actions
    text: The Converse API is authorized by bedrock:InvokeModel, and ConverseStream by bedrock:InvokeModelWithResponseStream.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: condition-keys
    text: Invocation actions support Bedrock condition keys such as bedrock:GuardrailIdentifier, bedrock:InferenceProfileArn and bedrock:PromptRouterArn.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: abac
    text: Amazon Bedrock supports attribute-based access control, where a policy allows an operation when the principal's tag matches the resource's tag.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html
  - id: scp-grant
    text: A service control policy grants no permissions; it only limits what IAM users and roles in member accounts can do, so they still need an allow.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: scp-management
    text: SCPs do not affect users or roles in the organization's management account.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: denied-type
    text: An access denied message can name the type of policy that denied the request, such as a service control policy, but when several types deny it only one is named.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html
  - id: profile-resources
    text: When a policy names an inference profile as a resource, it must also name the foundation model in each Region associated with the profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-prereq.html
  - id: product-id
    text: "The aws-marketplace:ProductId condition key controls the ability to subscribe to serverless models that have an AWS Marketplace product ID; models of providers such as Amazon, Meta and Mistral AI have none."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access-product-ids.html
  - id: invoke-deny
    text: "A model without a product ID can still be blocked by denying the actions that invoke it, on both the bedrock-runtime and bedrock-mantle endpoints."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access-product-ids.html
  - id: request-context
    text: "The global condition key aws:SourceIp limits calls to public IP ranges and is absent when the request comes through a VPC endpoint; aws:CurrentTime compares the date and time of the request."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
cards:
  - id: ai-security-governance-101
    q: An account administrator must not be able to give any role access to unapproved Amazon Bedrock models. Where does the restriction go?
    a: "In an **SCP** that denies all but the approved model ARNs.\nA role policy can be widened by the account's own administrator."
    facts: [scp-grant, model-arn]
  - id: ai-security-governance-102
    q: An SCP allows an approved Amazon Bedrock model, yet a role in a member account is still denied. The role has no Bedrock policy. Why?
    a: "An SCP **grants nothing**.\nThe role also needs an allow in IAM."
    trap: true
    facts: [scp-grant]
  - id: ai-security-governance-103
    q: A role is denied bedrock:InvokeModel on an Amazon Bedrock model but is allowed bedrock:InvokeModelWithResponseStream on it. Which conversation API still works?
    a: "**ConverseStream**.\nStreaming is authorized by its own action, so deny both."
    trap: true
    facts: [stream-actions]
  - id: ai-security-governance-104
    q: Many teams share one set of IAM statements, and each team may use only its own Amazon Bedrock application inference profile. Which approach avoids one policy per team?
    a: "**Attribute-based access control**.\nAllow the call when the team tag on the principal equals the tag on the profile."
    facts: [abac]
  - id: ai-security-governance-105
    q: Where does an Amazon Bedrock foundation model ARN differ from a guardrail or provisioned model ARN in a policy?
    a: "It has **no account ID**.\nThe other two belong to your account."
    facts: [model-arn]
  - id: ai-security-governance-106
    q: A policy lists an Amazon Bedrock cross-Region inference profile as the only resource for bedrock:InvokeModel, and calls are denied. What is missing?
    a: "The **foundation model ARNs** in each Region of the profile."
    facts: [profile-resources]
  - id: ai-security-governance-108
    q: An organization-wide SCP denies unapproved Amazon Bedrock models, but a workload in the management account still calls one. Why?
    a: "SCPs do **not apply to the management account**.\nRun workloads in member accounts."
    trap: true
    facts: [scp-management]
  - id: ai-security-governance-168
    q: "A policy uses AWS Marketplace product IDs to keep teams on approved Amazon Bedrock models, yet a team still calls an unapproved Meta model. Why?"
    a: "The product ID key acts on **subscribing**, and some providers' models have **no product ID**.\nDeny the invoke actions on the model ARN."
    trap: true
    facts: [product-id, invoke-deny]
  - id: ai-security-governance-169
    q: "Calls to Amazon Bedrock must come only from the office's public IP range and during working hours. Can IAM express this without a proxy?"
    a: "Yes, with conditions on **`aws:SourceIp`** and **`aws:CurrentTime`**.\nFor calls through a VPC endpoint, `aws:SourceIp` is missing, so use the VPC endpoint keys there."
    facts: [request-context]
---
Choosing which models an organization may use is an IAM problem: identity policies grant approved models to roles, and SCPs cap what any member account can grant.

### How it works

1. Keep the approved model list as code, and change it by pull request after evaluation and legal review.
2. Allow each role the exact model ARNs it uses, with both invocation actions only if it streams.
3. Deny everything outside the list with an SCP.
4. Test with a call that must fail, and read which policy type the message names.

| Resource | Account ID in ARN |
|---|---|
| Foundation model | No |
| Application inference profile, provisioned model, custom model | Yes |
| Guardrail, prompt, flow alias, knowledge base | Yes |

### Exam cues

- If the question says no administrator may override, think SCP, because it caps the whole member account.
- If the question says one policy for many teams, think principal tags matched against resource tags, because one statement then compares tags instead of naming each team.
- If the question says force a guardrail or a routing path, think a Bedrock condition key, because invocation actions support keys for guardrails, profiles and prompt routers.
- If the question says stream is still possible, think the separate streaming action, because ConverseStream is authorized by its own action.
- If the question says limit where or when calls come from, think global condition keys, because they read the request's address and time.

### Remember

- SCPs grant nothing and skip the management account.
- A denial message names one policy type, even if more would deny.
- Marketplace product IDs control subscriptions, not inference.

> **Trap:** A deny on `bedrock:InvokeModel` alone leaves a role with an allow on the streaming action able to stream.
