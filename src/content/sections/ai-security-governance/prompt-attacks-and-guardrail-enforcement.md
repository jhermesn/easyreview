---
title: Prompt attacks and enforcing guardrails
level: foundational
order: 40
facts:
  - id: attack-types
    text: Amazon Bedrock Guardrails detects jailbreaks, prompt injection, and prompt leakage, which is available only in the standard tier.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
  - id: injection
    text: Prompt injection uses natural-language instructions that web exploit rules do not detect, so test it separately from AWS WAF coverage.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/bedrock-integration.html
  - id: condition-key
    text: The bedrock:GuardrailIdentifier condition key can reject requests that omit or change the required guardrail, but it does not attach a guardrail.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/bedrock-integration.html
  - id: validate
    text: Validate inputs in the application, for example in Lambda, before passing them to a model or agent, and test with adversarial inputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/bedrock-integration.html
cards:
  - id: ai-security-governance-019
    q: Users of a GenAI chat app type prompts that tell the model to ignore the developer's instructions. Which Amazon Bedrock feature detects this?
    a: Guardrails prompt attack detection, which covers jailbreaks and prompt injection.
    facts: [attack-types]
  - id: ai-security-governance-020
    q: A team assumes AWS WAF covers prompt injection against its Bedrock application. Why is that wrong?
    a: Prompt injection uses natural language that web exploit rules do not detect. Use guardrails and input validation as well.
    trap: true
    facts: [injection, validate]
  - id: ai-security-governance-021
    q: How can an IAM policy force every Bedrock model invocation to use an approved guardrail?
    a: Use a deny with the bedrock:GuardrailIdentifier condition key, which rejects requests that omit or change the guardrail. It does not attach the guardrail.
    facts: [condition-key]
---
Generative AI apps face attacks that use ordinary language. Guardrails filter them, and IAM conditions can require that guardrails are used.

### How it works

1. Enable prompt attack detection in a guardrail and deploy a version.
2. Require the guardrail through the bedrock:GuardrailIdentifier condition.
3. Validate inputs in the application before the model call.
4. Test each invocation path with adversarial prompts.

### Exam cues

- If the question says jailbreak or prompt injection, think Bedrock Guardrails prompt attack filters.
- If the question says force teams to use a guardrail, think the GuardrailIdentifier condition key.

### Remember

- Prompt leakage detection needs the standard tier.
- The condition key enforces but does not attach.

> **Trap:** WAF rules do not stop prompt injection.
