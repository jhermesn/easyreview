---
title: Policy and gateway interceptors
level: professional
order: 70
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
  - id: analysis
    text: "Policies can be written in natural language; candidates are validated against the tool schema, and automated reasoning flags overly permissive, overly restrictive or unsatisfiable rules."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
  - id: modes
    text: "LOG_ONLY mode evaluates and logs the decision without enforcing it; ENFORCE mode allows or denies the operation."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-enforcement-modes.html
  - id: update-gateway
    text: "A principal with bedrock-agentcore:UpdateGateway can switch the engine to LOG_ONLY or remove it from the gateway."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-enforcement-modes.html
  - id: guardrails
    text: "A policy can also decide on a score from an information provider such as Guardrails, for example a content safety or prompt attack score."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
  - id: interceptors
    text: "Gateway interceptors are Lambda functions that run on each invocation: a REQUEST interceptor before the target call and a RESPONSE interceptor before the reply to the caller."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-interceptors.html
  - id: interceptor-use
    text: "Interceptors suit custom authorization logic and transforming or filtering requests and responses, including redaction."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-interceptors-types.html
  - id: one-each
    text: "A gateway can have at most one REQUEST and at most one RESPONSE interceptor."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-interceptors.html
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
  - id: bedrock-agentcore-058
    q: "Developers must not be able to weaken the policy enforcement of an AgentCore Gateway. Which IAM permission must be tightly held?"
    a: "`bedrock-agentcore:UpdateGateway`, which can change the mode or remove the engine."
    facts: [update-gateway]
  - id: bedrock-agentcore-059
    q: "Results from a tool behind an AgentCore Gateway contain account numbers that must be masked before the agent sees them. Which gateway feature can do this?"
    a: "A RESPONSE interceptor, a Lambda function that redacts the result.\nAn allow or deny rule would not rewrite it."
    facts: [interceptors, interceptor-use]
  - id: bedrock-agentcore-060
    q: "A team wants three separate Lambda request interceptors chained on one AgentCore Gateway. Is that possible?"
    a: "No. A gateway takes one REQUEST and one RESPONSE interceptor.\nCombine the logic in one function."
    facts: [one-each]
  - id: bedrock-agentcore-061
    q: "Members of one group, identified by a JWT claim, may call a tool on an AgentCore Gateway and others may not. No data needs changing. What fits best?"
    a: "A Cedar policy that tests the claim on the principal.\nIt is declarative, with no Lambda code."
    facts: [principal, cedar]
---
An agent decides which tool to call from text that anyone may have influenced. Policy in AgentCore and gateway interceptors put controls on the path to the tool, where the model cannot argue with them.

### How it works

1. A call reaches AgentCore Gateway with the caller's identity.
2. A request interceptor, if any, can check or change it.
3. The policy engine decides from principal, tool, arguments and conditions.
4. An allowed call reaches the target; a response interceptor can filter the result.

| Control | Does | Pick it for |
|---|---|---|
| Policy | Allow or deny by rule | Who may call what, with which values |
| Interceptor | Runs your Lambda code | Changing headers or data, filtering, custom checks |
| Guardrail | Scores content | Harmful content and prompt attacks |

### Exam cues

- If the question says enforce a business limit on a tool argument, think Cedar condition, because it is checked outside the model.
- If the question says mask or rewrite a response, think response interceptor, because it runs before the reply and can redact or transform it.
- If the question says try rules without breaking traffic, think `LOG_ONLY`, because it logs each decision without enforcing it.
- If the question says natural language rules, think Cedar policies that you still test, because the text is only converted into candidates.

### Remember

- Default deny, forbid wins.
- One request and one response interceptor per gateway.
- `UpdateGateway` can turn enforcement off.

> **Trap:** An attached engine in `LOG_ONLY` blocks nothing, even with forbid rules.
