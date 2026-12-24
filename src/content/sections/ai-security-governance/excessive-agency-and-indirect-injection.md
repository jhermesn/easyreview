---
title: Excessive agency and indirect injection
level: associate
order: 120
facts:
  - id: agency
    text: Excessive agency is the risk that an agent solves a problem by taking actions broader than its scope.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec05-bp01.html
  - id: agency-controls
    text: AWS recommends least-privilege roles with specific resource ARNs for agents, permissions boundaries, and user confirmation of agent actions.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec05-bp01.html
  - id: outside-code
    text: Policy in AgentCore evaluates tool calls that pass through a gateway with deterministic rules outside the agent's code.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html
  - id: deterministic-risk
    text: The decision on whether an action needs approval should rest on deterministic logic, because a model that reads the same untrusted content can be steered to rate it as low risk.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html
  - id: keep-input
    text: A Step Functions state can use ResultPath to keep its original input alongside, or instead of, the task result.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultpath.html
  - id: indirect
    text: Data returned by an API or knowledge base can contain instructions that a Bedrock agent then follows, and user confirmation guards chosen actions against this.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-userconfirmation.html
  - id: tool-results
    text: The Guardrails prompt attack filter does not evaluate tool results or tool definitions in the Converse request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
  - id: apply
    text: The ApplyGuardrail API assesses any text against a guardrail without invoking a model, at any point of the application flow.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
  - id: normalize
    text: Application code should sanitize and normalize inputs, removing unnecessary Unicode characters and hidden or obfuscated text, and should not rely on prompts and guardrails alone.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-input-validation.html
  - id: stop
    text: Long-running agent workflows need stopping conditions such as timeouts.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost05-bp01.html
  - id: egress
    text: AWS Network Firewall domain list rule groups can allow or deny outbound traffic by domain name.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html
  - id: classic
    text: Amazon Bedrock Agents is now Agents Classic and has been closed to new customers since July 30, 2026.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html
cards:
  - id: ai-security-governance-134
    q: An agent that only answers order status questions runs with a role that can also cancel orders. What is this risk called, and what fixes it?
    a: "**Excessive agency**.\nGive the agent a least-privilege role with only the read actions and resources."
    facts: [agency, agency-controls]
  - id: ai-security-governance-135
    q: An agent's system prompt says never to refund above a limit, but the refund tool accepts any amount. Is the limit enforced?
    a: "No. Put the check **outside the model**, in the tool or in a policy layer such as Policy in AgentCore."
    trap: true
    facts: [outside-code]
  - id: ai-security-governance-136
    q: A support agent reads web pages and then may email customers. A page holds hidden orders to send data out. Is filtering the user's message enough?
    a: "No. This is **indirect injection**: the instructions arrive in retrieved content.\nScan that content and require confirmation for the email."
    trap: true
    facts: [indirect, apply]
  - id: ai-security-governance-137
    q: An Amazon Bedrock guardrail with prompt attack filters is applied to a Converse tool loop. Are injected instructions inside a tool result caught by it?
    a: "No. The filter does not evaluate **tool results**.\nCheck them yourself, for example with ApplyGuardrail, before returning them to the model."
    trap: true
    facts: [tool-results, apply]
  - id: ai-security-governance-138
    q: A team lets the same model that reads incoming emails decide whether its own requested action needs human approval. What is wrong?
    a: "An injected email can make it rate the action as low risk.\nUse **deterministic rules** to decide."
    facts: [deterministic-risk]
  - id: ai-security-governance-139
    q: A Step Functions workflow waits for a person to approve a payment proposed by a model. How can the next step use the values that were reviewed?
    a: "Keep the original input with **ResultPath** and pay from it.\nDo not ask the model to produce the values again."
    facts: [keep-input]
  - id: ai-security-governance-140
    q: Attackers hide instructions in documents with invisible Unicode characters. What should happen before a classifier or model reads the text?
    a: "**Normalize and sanitize** it in application code, removing unnecessary characters.\nDo not rely on the prompt or guardrail alone."
    facts: [normalize]
  - id: ai-security-governance-141
    q: An agent with web access must not send data to unknown internet hosts even if it is manipulated. Which network control fits?
    a: "**AWS Network Firewall** with a domain allow list on the outbound path."
    facts: [egress]
---
An agent turns model output into actions, so a wrong or manipulated answer can change real systems. Limit what it can do, and treat everything it reads as data that may try to give orders.

### How it works

1. Give each agent and tool a role with the actions and resources its task needs.
2. Sanitize and normalize input in code.
3. Scan retrieved content and tool results as untrusted text.
4. Check each tool call with rules outside the model.
5. Pause high-impact actions for a person and run the reviewed values.
6. Set stopping conditions so a loop ends.

| Attack path | Where the instruction hides | Control |
|---|---|---|
| Direct injection | The user's message | Prompt attack filter with input tags |
| Indirect injection | Documents, pages, emails, tool results | Scan the content, restrict actions, confirm |

### Exam cues

- If the question says the agent can do more than its job, think least privilege, because excessive agency needs a permission to act on.
- If the question says instructions came from a retrieved source, think indirect injection.
- If the question says must be enforced even if the model is tricked, think a check outside the model.
- If the question says data must not leave, think outbound domain filtering.

### Remember

- The prompt attack filter skips tool results and tool definitions.
- Amazon Bedrock Agents, where user confirmation is configured per action, is now Agents Classic and closed to new customers.

> **Trap:** A system prompt is guidance to the model, not a permission check.
