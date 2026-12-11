---
title: Detecting and reducing hallucinations
level: foundational
order: 30
facts:
  - id: cause
    text: Hallucinations come partly from the probabilistic nature of LLMs and partly from missing data; a model without facts to ground a response may make one up.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-quality
  - id: rag
    text: Retrieval augmented generation reduces hallucinations by supplying facts from a knowledge base so answers are grounded in authoritative sources.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-quality
  - id: prompt-constraints
    text: Prompts can tell the model to acknowledge uncertainty instead of guessing, and secondary models can cross-check outputs against a knowledge base.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-quality
  - id: grounding-check
    text: Amazon Bedrock Guardrails contextual grounding checks flag responses that aren't grounded in the reference source or relevant to the query.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: guardrails-practice
    text: Implement guardrails to mitigate harmful or incorrect model responses.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec02-bp01.html
cards:
  - id: ai-security-governance-014
    q: Name three ways to reduce hallucinations in a generative AI application.
    a: "Any three of: RAG grounding, contextual grounding checks in Bedrock Guardrails, prompts that allow \"I don't know\", cross-checking output with another model, human review."
    facts: [rag, grounding-check, prompt-constraints]
  - id: ai-security-governance-016
    q: An assistant answers questions about policy documents and must never invent policies. Which combination fits on AWS?
    a: RAG with Amazon Bedrock Knowledge Bases, plus Guardrails contextual grounding checks to block answers not supported by the documents.
    facts: [rag, grounding-check]
  - id: ai-security-governance-018
    q: Does a bigger model guarantee no hallucinations?
    a: "No. Hallucination comes from probabilistic generation and missing facts; grounding and validation reduce it."
    trap: true
    facts: [cause, rag]
---
A hallucination is an invented answer that can arise when a model lacks grounding data. Grounding and checks can help reduce or detect unsupported responses.

### How it works

1. **Ground:** retrieval augmented generation (RAG) supplies facts from a knowledge base.
2. **Constrain:** prompts can tell the model to acknowledge uncertainty instead of guessing.
3. **Check:** Amazon Bedrock Guardrails contextual grounding checks flag answers that lack support in the reference source or relevance to the query. A second model can also cross-check output against a knowledge base.

### Exam cues

- If the question says answers must stay true to company documents, think RAG plus contextual grounding checks.
- If the question says the model should avoid guessing, think prompts that allow it to acknowledge uncertainty.

### Remember

- Hallucinations can come from probabilistic generation and missing grounding data.
- Ground answers with facts and check them against a reference source.

> **Trap:** A bigger model does not guarantee an end to hallucinations. Grounding and checks can reduce them.
