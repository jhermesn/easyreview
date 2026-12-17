---
title: Data governance for AI
level: foundational
order: 20
facts:
  - id: privacy-techniques
    text: Sensitive training data can be protected with data removal, masking, tokenization and principal component analysis (PCA), using anonymized data instead of raw PII where it suffices.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec03-bp03.html
  - id: minimize
    text: Keep only data relevant to the use case; automated data lifecycle management identifies data, redacts it when necessary and removes it when it's no longer needed, instead of keeping it indefinitely.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec03-bp05.html
  - id: residency
    text: Where data must stay within a geography, Amazon Bedrock geographic cross-Region inference keeps processing within a boundary such as the US or EU.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: regulations
    text: Generative AI systems that ingest sensitive information raise compliance questions under privacy regulations such as GDPR, CCPA and HIPAA, so compliance teams should be involved early.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-privacy
cards:
  - id: ai-security-governance-009
    q: How can direct identifiers in sensitive data be protected before model training?
    a: De-identify the data by masking or tokenizing direct identifiers (or removing them) before training.
    facts: [privacy-techniques]
  - id: ai-security-governance-010
    q: In Amazon Bedrock geographic cross-Region inference, what does a data residency requirement control, and what separate data-lifecycle duration does retention control?
    a: "Residency controls the geography where data must stay and processing occurs.\nRetention controls how long data is kept before removal."
    facts: [residency, minimize]
  - id: ai-security-governance-011
    q: A team keeps every customer chat log forever in case it's useful for training later. Which governance practice does this break?
    a: Data minimization and lifecycle management. Keep only relevant data and delete it when no longer needed.
    facts: [minimize]
  - id: ai-security-governance-013
    q: Is encrypting a training dataset enough to make it safe to use PII for training?
    a: "No. Encryption protects data at rest; governance should still remove, mask or tokenize PII the model doesn't need."
    trap: true
    facts: [privacy-techniques, minimize]
---
Data governance helps control which data AI uses, where it is processed and how long it is kept. It also helps protect sensitive data used for training.

### How it works

1. Keep data relevant to the use case and remove it when it is no longer needed.
2. Protect sensitive training data by removing, masking or tokenizing identifiers, or using anonymized data where it suffices.
3. Consider residency requirements when choosing where data is processed, and involve compliance teams early when sensitive information is involved.

### Exam cues

- If the question asks where data is processed, think residency; if it asks how long data is kept, think retention.
- If the question asks how to train without exposing identities, think masking, tokenization or removal of identifiers.
- If the question says data is kept indefinitely, think minimization and lifecycle management.

### Remember

- Keep only relevant data, redact it when necessary and delete it when no longer needed.
- Amazon Bedrock geographic cross-Region inference keeps processing within a geographic boundary such as the US or EU.

> **Trap:** Data residency and retention answer different questions: where data is processed versus how long it is kept.
