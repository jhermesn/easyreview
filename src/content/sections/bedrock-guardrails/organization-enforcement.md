---
title: Enforcing guardrails across accounts
level: professional
order: 40
facts:
  - id: levels
    text: "A guardrail can be named in a request, enforced for all invocations of one account in a Region, or enforced through an AWS Organizations Amazon Bedrock policy on the root, OUs or accounts."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html
  - id: union
    text: "When organization, account and request guardrails apply together, all run and the most restrictive control wins."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html
  - id: org-owner
    text: "The organization policy names a guardrail ARN with a version other than DRAFT. The guardrail must be in the management account, in the policy's Region, with a resource policy that lets member accounts call ApplyGuardrail."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_bedrock_syntax.html
  - id: invalid
    text: "Enforcement does not support Automated Reasoning policies. If the organization policy is invalid, for example because the guardrail is not shared, accounts keep the last valid policy, or have none."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html
  - id: condition
    text: "An IAM deny using bedrock:GuardrailIdentifier rejects Converse and InvokeModel calls, streaming or not, that lack the specified guardrail and version."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html
  - id: internal-calls
    text: "Roles with that deny can get access denied on RetrieveAndGenerate and InvokeAgent, because these make internal model calls that may not carry the guardrail. Callers can also use input tags to skip prompt parts, though responses are always checked."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html
  - id: scp
    text: "Service control policies set the maximum permissions for principals in member accounts and do not affect the management account."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: actions
    text: "Amazon Bedrock has separate IAM actions to update and delete a guardrail and to put and delete an enforced guardrail configuration."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonbedrock.html
  - id: profile
    text: "Cross-Region guardrail inference uses a guardrail profile within one geography, and IAM policies must allow ApplyGuardrail on the guardrail and on the profile in every destination Region."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrail-profiles-permissions.html
cards:
  - id: bedrock-guardrails-029
    q: A company needs one Amazon Bedrock guardrail on every model call in all accounts of an OU, without code changes. What should it use?
    a: "An **Amazon Bedrock policy** in AWS Organizations attached to the OU.\nIt applies even when a request names no guardrail."
    facts: [levels]
  - id: bedrock-guardrails-030
    q: Which account and guardrail version can an AWS Organizations Amazon Bedrock policy reference?
    a: "A numbered version of a guardrail in the **management account**, shared by a resource policy. DRAFT is not allowed."
    trap: true
    facts: [org-owner]
  - id: bedrock-guardrails-031
    q: An organization enforces an Amazon Bedrock guardrail and a team adds its own, weaker one to a request. Which one applies?
    a: "Both. The most restrictive control wins, so a team can add rules but not weaken the baseline."
    facts: [union]
  - id: bedrock-guardrails-032
    q: Calls to Amazon Bedrock could bypass a company's proxy that adds a guardrail. Which IAM control stops direct calls without it?
    a: "A deny with the `bedrock:GuardrailIdentifier` condition key.\nIt rejects the call and does not add the guardrail."
    facts: [condition]
  - id: bedrock-guardrails-033
    q: After a role gets a deny on bedrock:GuardrailIdentifier, its Amazon Bedrock RetrieveAndGenerate calls fail even with a guardrail set. Why?
    a: "The operation makes internal model calls, some without the guardrail, so the deny applies.\nUse a separate role for these APIs."
    facts: [internal-calls, condition]
  - id: bedrock-guardrails-034
    q: Member account administrators could remove an account-level enforced Amazon Bedrock guardrail. Which organization control prevents it?
    a: "An **SCP** that denies the delete and put actions on the enforced configuration."
    facts: [scp, actions]
  - id: bedrock-guardrails-035
    q: An organization-enforced Amazon Bedrock guardrail has an Automated Reasoning policy. What happens?
    a: "It is not supported. Organizations reports an invalid effective policy and does not apply it."
    trap: true
    facts: [invalid]
  - id: bedrock-guardrails-036
    q: An Amazon Bedrock guardrail with cross-Region inference returns access denied although the role may apply the guardrail. What is probably missing?
    a: "Permission on the **guardrail profile** in each destination Region. A Region restriction must also allow them."
    facts: [profile]
---
Enforcement moves the guardrail decision from each application to the account or the organization.

| Level | Set by | Scope |
|---|---|---|
| Request | Application | One call |
| Account | PutEnforcedGuardrailConfiguration | All calls in that account and Region |
| Organization | Amazon Bedrock policy | Root, OUs or accounts |

### How it works

1. Create the guardrail in each Region to be enforced and create a numbered version.
2. Share it with the organization through a resource-based policy.
3. Give member roles `bedrock:ApplyGuardrail`.
4. Enable the Amazon Bedrock policy type, then attach the policy.
5. Verify with DescribeEffectivePolicy and a test call.

A cautious rollout is a pilot OU first, with policies in detect mode, then block once interventions look right.

### Exam cues

- If the question says every account with no code changes, think an Organizations Amazon Bedrock policy, because it attaches to the root, OUs or accounts and needs nothing in the request.
- If the question says one account only, think account-level enforcement, because it covers all invocations of that account in a Region.
- If the question says stop calls that omit the guardrail, think the GuardrailIdentifier condition key, because a deny on it rejects requests without the named guardrail.
- If the question says members must not change the enforcement, think SCP on the member accounts, because an SCP caps what their principals can do.
- If the question says Region restrictions break guardrails, think the guardrail profile's destination Regions, because IAM must allow ApplyGuardrail in each of them.

### Remember

- Guardrails from all levels combine, most restrictive wins.
- Organization enforcement needs a numbered version in the management account.
- No Automated Reasoning in enforced guardrails.

> **Trap:** The condition key forces callers to send a guardrail. It does not attach one.

> **Trap:** SCPs do not restrict the management account.
