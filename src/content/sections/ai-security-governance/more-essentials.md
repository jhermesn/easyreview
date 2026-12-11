---
title: "PLACEHOLDER ai-security-governance/more-essentials"
level: foundational
order: 50
facts:
  - id: lineage
    text: Data lineage tracks where data came from and how it was transformed, so you can trace a data element back to its source, reproduce workflows and show audit adherence.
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
    q: A company wants certification that its AI management practices meet an international standard. Which standard fits?
    a: ISO/IEC 42001, for Artificial Intelligence Management Systems.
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
    q: Does a scope 5 self-trained model need fewer controls than a scope 3 app because the company owns everything?
    a: "No. Owning the model and training data means owning more of the security responsibility, not less."
    trap: true
    facts: [scopes, matrix]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
