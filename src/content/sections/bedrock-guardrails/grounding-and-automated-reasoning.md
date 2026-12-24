---
title: Grounding checks and Automated Reasoning
level: professional
order: 30
facts:
  - id: two-scores
    text: "Contextual grounding produces a grounding score (is the response supported by the source) and a relevance score (does it answer the query), each with its own threshold."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: threshold
    text: "Thresholds range from 0 to 0.99. A response scoring below a threshold is treated as a hallucination, so a higher threshold blocks more."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: inputs
    text: "The check needs a grounding source, a query and the content to guard. Converse and ApplyGuardrail mark the source and query with qualifiers on content blocks, and it runs on the output only."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: limits
    text: "Limits are 100,000 characters for the grounding source, 1,000 for the query and 5,000 for the response. Summarization, paraphrasing and question answering are supported. Classic tier does not support conversational use."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: ar-logic
    text: "Automated Reasoning checks turn a source document of rules into formal logic rules and variables, then validate statements against them with explanations that cite the rules."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html
  - id: ar-findings
    text: "Findings include VALID, INVALID (with contradicting rules), SATISFIABLE (claims can be true but conditions may be missing), IMPOSSIBLE and TRANSLATION_AMBIGUOUS."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/integrate-automated-reasoning-checks.html
  - id: ar-detect
    text: "Automated Reasoning checks only detect and do not block: the application decides to serve, rewrite or ask for clarification."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html
  - id: ar-limits
    text: "Automated Reasoning checks support US English only, have no streaming support, do not detect prompt injection or off-topic text and are offered in a limited set of US, EU and Sydney Regions."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html
  - id: ar-workflow
    text: "The workflow is to create the policy, review it, test it with expected results, save an immutable version and attach that version to a guardrail."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html
  - id: similarity
    text: "In an AWS experiment, detecting hallucinations by embedding similarity had high precision but very low accuracy and recall, so it catches mainly the most obvious cases."
    source: https://aws.amazon.com/blogs/machine-learning/detect-hallucinations-for-rag-based-systems/
  - id: ar-source
    text: A source document for an Automated Reasoning policy is limited to 5 MB and 50,000 characters; AWS advises starting with a focused section and adding the rest through iterative policy building.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/create-automated-reasoning-policy.html
  - id: ar-build
    text: CreateAutomatedReasoningPolicy creates the policy, and StartAutomatedReasoningPolicyBuildWorkflow extracts rules and variables from the source document.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/create-automated-reasoning-policy.html
cards:
  - id: bedrock-guardrails-021
    q: An Amazon Bedrock guardrail blocks too many correct paraphrased answers in its contextual grounding check. Which change helps?
    a: "Lower the grounding threshold, then test with your own data.\nA higher threshold blocks more."
    trap: true
    facts: [threshold]
  - id: bedrock-guardrails-022
    q: An application calls Amazon Bedrock ApplyGuardrail to check grounding of an answer from an external model. What must it send?
    a: "The source and query, marked with qualifiers, plus the answer, with source `OUTPUT`."
    facts: [inputs]
  - id: bedrock-guardrails-023
    q: Can an Amazon Bedrock contextual grounding check validate a user's prompt before the model answers?
    a: "No. It needs the model response and runs on output only."
    trap: true
    facts: [inputs]
  - id: bedrock-guardrails-024
    q: A company must prove whether chatbot answers follow its eligibility rules and see which rule was broken. Which Amazon Bedrock Guardrails feature fits?
    a: "**Automated Reasoning checks**.\nThey validate against formal rules and cite them. Grounding only scores support in a source."
    facts: [ar-logic, ar-findings, two-scores]
  - id: bedrock-guardrails-026
    q: An Amazon Bedrock Automated Reasoning check returns SATISFIABLE for an answer. What does it mean for the application?
    a: "The answer can be true, but not in every case the rules cover.\nAsk for the missing conditions or add a caveat."
    facts: [ar-findings, ar-detect]
  - id: bedrock-guardrails-027
    q: A streaming assistant answers in Spanish and needs Amazon Bedrock Automated Reasoning checks. Is this supported?
    a: "No. The checks support US English only and need complete responses, not streams."
    facts: [ar-limits]
  - id: bedrock-guardrails-028
    q: An Amazon Bedrock application compares embeddings of the answer and the source. The similarity is high. Is the answer proven correct?
    a: "No. This signal misses many hallucinations.\nUse it as a cheap extra, not as proof."
    trap: true
    facts: [similarity]
  - id: bedrock-guardrails-053
    q: "A handbook with many subjects is above the size limit for an Amazon Bedrock Automated Reasoning policy. How do you use it?"
    a: "**Split it into focused sections**, build and test the policy with one, then add the others step by step.\n- The limit is 5 MB and 50,000 characters for each document."
    facts: [ar-source]
  - id: bedrock-guardrails-054
    q: "A pipeline calls CreateAutomatedReasoningPolicy in Amazon Bedrock, but the policy has no rules. Which call is missing?"
    a: "**`StartAutomatedReasoningPolicyBuildWorkflow`**, which reads the document and extracts rules and variables."
    facts: [ar-build]
---
Grounding checks ask whether an answer matches a text you supply. Automated Reasoning asks whether it follows written rules, using logic instead of a score.

| Need | Use |
|---|---|
| Answer supported by retrieved text and on the question | Contextual grounding checks |
| Answer consistent with policy rules, with an explanation | Automated Reasoning checks |
| Cheap extra signal for obvious errors | Embedding similarity |

### How it works

1. For grounding, send the source, the query and the answer; each score is compared with its threshold.
2. For Automated Reasoning, create a policy from a document and review the extracted rules.
3. Test it, save a version and attach it to a guardrail.
4. Read the findings and decide: serve, rewrite, ask the user or block.

For a low score or a failed finding, typical design choices are to regenerate with better context, show the quoted source, or hand the case to a person.

### Exam cues

- If the question says hallucination against retrieved documents, think contextual grounding.
- If the question says mathematically verifiable or which rule was violated, think Automated Reasoning.
- If the question says stricter for medical or financial text, think a higher grounding threshold.
- If the question says block automatically on a rule violation, think application code, because Automated Reasoning only detects.

### Remember

- Thresholds: 0 to 0.99. Higher blocks more.
- Limits: source 100,000, query 1,000, response 5,000 characters.
- Automated Reasoning: US English, no streaming, detect only.
- Source document: up to 5 MB and 50,000 characters.

> **Trap:** Automated Reasoning does not stop prompt injection or off-topic answers. Combine it with content filters and denied topics.
