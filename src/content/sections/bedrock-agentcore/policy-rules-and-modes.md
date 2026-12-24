---
title: Policy rules and enforcement modes
level: associate
order: 65
facts:
  - id: outside
    text: "Policy in AgentCore intercepts agent traffic through AgentCore Gateway and evaluates it outside the agent's code, which reduces the risk of bypass through agent manipulation."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
  - id: cedar
    text: "A Cedar policy states which principal may or may not perform which action (a tool call) on which resource (the gateway) under what conditions."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html
  - id: principal
    text: "With OAuth inbound authorization the principal comes from the token's sub claim and carries JWT claims as tags; with IAM it is the caller's IAM identity."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html
  - id: condition
    text: "Policy conditions can test the tool's input parameters, for example context.input.amount < 500."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-conditions.html
  - id: default-deny
    text: "The policy engine applies default deny and forbid wins: a call needs a matching permit, and any matching forbid blocks it."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html
  - id: modes
    text: "LOG_ONLY mode evaluates and logs the decision without enforcing it; ENFORCE mode allows or denies the operation."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-enforcement-modes.html
cards:
  - id: bedrock-agentcore-054
    q: "A prompt injection may persuade an agent to call a payment tool it should not use. Why is Policy in AgentCore a stronger control than an instruction in the system prompt?"
    a: "It evaluates the call at the gateway, outside the agent's code, so the model's output does not decide it."
    facts: [outside]
  - id: bedrock-agentcore-055
    q: "Refunds through an AgentCore Gateway tool must be allowed only below 500. How can this be expressed?"
    a: "A Cedar permit for that tool with a condition such as `context.input.amount < 500`."
    facts: [cedar, condition, default-deny]
  - id: bedrock-agentcore-056
    q: "A policy engine in ENFORCE mode on an AgentCore Gateway has one permit for a search tool. Can the agent call a delete tool that no policy mentions?"
    a: "No. The engine is default deny, so a call with no matching permit is refused."
    trap: true
    facts: [default-deny, modes]
  - id: bedrock-agentcore-057
    q: "A team wants to see what new AgentCore policies would block in production before they block anything. What should it do?"
    a: "Run the policy engine in `LOG_ONLY`, review the decisions, then switch to `ENFORCE`."
    facts: [modes]
  - id: bedrock-agentcore-061
    q: "Members of one group, identified by a JWT claim, may call a tool on an AgentCore Gateway and others may not. No data needs changing. What fits best?"
    a: "A Cedar policy that tests the claim on the principal.\nIt is declarative, with no Lambda code."
    facts: [principal, cedar]
  - id: bedrock-agentcore-099
    q: "In Policy in AgentCore, one Cedar policy permits a tool call and another policy forbids the same call. What happens in ENFORCE mode?"
    a: "The call is **denied**: a matching forbid always wins over a permit."
    facts: [default-deny, modes]
---
Policy in AgentCore decides whether an agent may make a tool call. The rules run at AgentCore Gateway, outside the agent, so a manipulated prompt cannot switch them off.

### How it works

1. A tool call reaches AgentCore Gateway with the caller's identity.
2. The policy engine looks for Cedar policies that match the principal, the tool, the gateway and the conditions.
3. Any matching forbid denies the call. Without a forbid, the call still needs a matching permit.
4. `ENFORCE` applies the decision. `LOG_ONLY` only records it.

| Part of a policy | Example |
|---|---|
| Principal | An OAuth user with JWT claims as tags, or an IAM identity |
| Action | One tool call |
| Resource | The gateway |
| Condition | `context.input.amount < 500` |

### Exam cues

- If the question says enforce a business limit on a tool argument, think Cedar condition, because it is checked outside the model.
- If the question says only some users may call a tool, think a condition on the JWT claims of the principal.
- If the question says try rules without breaking traffic, think `LOG_ONLY`, because it logs each decision without enforcing it.

### Remember

- Default deny: no matching permit, no call.
- Forbid wins over permit.
- `LOG_ONLY` to test, `ENFORCE` to block.

> **Trap:** An attached engine in `LOG_ONLY` blocks nothing, even with forbid rules.
