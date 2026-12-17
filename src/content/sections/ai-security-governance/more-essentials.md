---
title: Data lineage, ISO/IEC 42001, hallucination risks, and the GenAI scoping matrix
level: foundational
order: 50
facts:
  - id: lineage
    text: Data lineage tracks where data came from and how it was transformed, which lets teams follow any data element to its origin, rerun workflows and prove audit adherence.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec03-bp04.html
  - id: iso42001
    text: ISO/IEC 42001 is an international standard for establishing, implementing, maintaining and improving an Artificial Intelligence Management System (AIMS).
    source: https://aws.amazon.com/compliance/iso-42001-faqs/
  - id: cause
    text: Hallucinations come partly from the probabilistic nature of LLMs and partly from missing data; a model without facts to ground a response may make one up.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-quality
  - id: risk
    text: A hallucination, a confident but incorrect or fabricated answer, can lead to bad decisions, financial loss or compliance violations, which makes it a reliability and reputational concern for enterprises.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-quality
  - id: matrix
    text: The Generative AI Security Scoping Matrix sorts generative AI workloads into five scopes by how much of the model and data you own, to decide which security controls apply.
    source: https://aws.amazon.com/ai/generative-ai/security/scoping-matrix/
  - id: disciplines
    text: "The scoping matrix names five security disciplines: governance and compliance, legal and privacy, risk management, controls, and resilience."
    source: https://aws.amazon.com/ai/generative-ai/security/scoping-matrix/
  - id: scopes
    text: "Scope 1 is a public consumer app, scope 2 an enterprise app with embedded generative AI, scope 3 your own app on a pre-trained third-party model, scope 4 a fine-tuned third-party model, and scope 5 a model you train from scratch."
    source: https://aws.amazon.com/ai/generative-ai/security/scoping-matrix/
cards:
  - id: ai-security-governance-008
    q: An auditor asks a team to show which source records fed a model and how they were transformed. Which practice provides this?
    a: Data lineage tracking.
    facts: [lineage]
  - id: ai-security-governance-012
    q: An organization is applying ISO/IEC 42001 to its AI work. Which management system does the standard guide it to establish, implement, maintain and improve?
    a: An Artificial Intelligence Management System (AIMS).
    facts: [iso42001]
  - id: ai-security-governance-015
    q: Why do LLMs hallucinate?
    a: They generate probable text rather than look up facts, and when they lack grounding data they fill the gap with plausible-sounding content.
    facts: [cause]
  - id: ai-security-governance-017
    q: Why is a hallucination a business risk and not only a quality issue?
    a: Wrong answers given to customers or employees can cause financial loss, compliance violations and reputational damage.
    facts: [risk]
  - id: ai-security-governance-001
    q: What is the Generative AI Security Scoping Matrix used for?
    a: It groups generative AI workloads by model and data ownership to help identify applicable security controls.
    facts: [matrix]
  - id: ai-security-governance-004
    q: Name the five security disciplines in the Generative AI Security Scoping Matrix.
    a: Governance and compliance, legal and privacy, risk management, controls, resilience.
    facts: [disciplines]
  - id: ai-security-governance-007
    q: How does the Generative AI Security Scoping Matrix classify a self-trained model and an app using a pre-trained third-party model?
    a: "The matrix identifies applicable security controls based on model and data ownership. A self-trained model is scope 5; an app using a pre-trained third-party model is scope 3."
    trap: true
    facts: [scopes, matrix]
revised:
  - date: 2026-12-17
    note: "The ISO/IEC 42001 card now asks which management system the standard guides."
    cards: [ai-security-governance-012]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ai-security-governance-007]
---
AI governance includes tracing data, managing AI practices, understanding unreliable answers and choosing security controls for a workload.

### How it works

1. Track data origins and transformations with data lineage to trace sources, reproduce workflows and support audits.
2. Use ISO/IEC 42001 as the international standard for establishing and improving an Artificial Intelligence Management System.
3. Recognize that a large language model (LLM) can produce a confident but incorrect answer, called a hallucination. Probabilistic generation and missing grounding data can contribute; the result can cause financial loss, compliance violations or reputational harm.
4. Use the Generative AI Security Scoping Matrix to group a workload by model and data ownership and identify applicable security controls.

The matrix describes five scopes:

| Scope | Workload |
|---|---|
| 1 | Public consumer app |
| 2 | Enterprise app with embedded generative AI |
| 3 | Your app on a pre-trained third-party model |
| 4 | A fine-tuned third-party model |
| 5 | A model trained from scratch |

### Exam cues

- If the question says trace the source and transformations of training data, think data lineage, because it traces data through a workflow.
- If the question says establish an AI management system using an international standard, think ISO/IEC 42001, because it covers establishing and improving that system.
- If the question says an LLM invents an answer, think probabilistic generation and missing grounding data, because these can contribute to hallucinations.
- If the question says identify security controls for a generative AI workload, think the scoping matrix, because it groups workloads by ownership.

### Remember

- Hallucinations can lead to bad decisions, financial loss, compliance violations and reputational harm.
- The matrix has five scopes and five disciplines: governance and compliance, legal and privacy, risk management, controls, and resilience.

> **Trap:** A self-trained model and an app using a pre-trained third-party model are different scopes in the matrix. Use the workload scope to identify applicable security controls.
