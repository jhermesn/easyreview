---
title: Policy authoring and gateway interceptors
level: professional
order: 70
facts:
  - id: analysis
    text: "Policies can be written in natural language; candidates are validated against the tool schema, and automated reasoning flags overly permissive, overly restrictive or unsatisfiable rules."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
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
  - id: bedrock-agentcore-100
    q: "A security team wants to write AgentCore policies in plain English. Can the text be enforced as it is, without review?"
    a: "**No**. The text is turned into candidate Cedar policies.\nThey are validated against the tool schema and checked for rules that are too broad or too strict."
    trap: true
    facts: [analysis]
  - id: bedrock-agentcore-101
    q: "An AgentCore Gateway policy must block tool calls whose input looks like a prompt attack. What can the policy use to decide?"
    a: "A **score from Guardrails**, used as an information provider in the policy condition."
    facts: [guardrails]
---
Policy in AgentCore allows or denies tool calls at the gateway. This section covers how policies are written and protected, and when a gateway interceptor, your own Lambda code, is the better control.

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

- If the question says mask or rewrite a response, think response interceptor, because it runs before the reply and can redact or transform it.
- If the question says natural language rules, think Cedar policies that you still test, because the text is only converted into candidates.

### Remember

- One request and one response interceptor per gateway.
- `UpdateGateway` can turn enforcement off.

> **Trap:** A policy can allow or deny a call but does not rewrite data. Masking a result needs a response interceptor.
