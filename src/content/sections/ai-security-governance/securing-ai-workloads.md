---
title: Scoping and securing AI workloads
level: foundational
order: 10
facts:
  - id: scope1-data
    text: For scope 1 consumer apps, use public, non-proprietary data, because the provider may use submitted data to improve its models.
    source: https://aws.amazon.com/ai/generative-ai/security/scoping-matrix/
  - id: least-privilege
    text: Grant least-privilege access to foundation model endpoints and use private network communication between models and applications.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gensec01.html
  - id: encryption
    text: Training datasets, fine-tuning datasets and vector databases should be encrypted at rest with fine-grained access controls, and prompts, outputs and retrieved context should be protected in transit with TLS.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-pipeline
  - id: data-policy
    text: Data governance policies should classify data and restrict what can be used for training and inference, for example excluding PII from prompts unless it is anonymized.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html#security-privacy
cards:
  - id: ai-security-governance-002
    q: How can a team protect training data and prompts in an AI workload?
    a: Encrypt datasets and vector databases at rest, and protect prompts and outputs in transit with TLS.
    facts: [encryption]
  - id: ai-security-governance-003
    q: How can data governance reduce privacy risks in AI training and inference?
    a: Classify data and restrict its use, such as excluding personal information from prompts unless anonymized.
    facts: [data-policy]
  - id: ai-security-governance-005
    q: Which controls protect a RAG application's vector database and prompts?
    a: Encryption at rest with fine-grained access control for the data stores, TLS in transit for prompts and retrieved context, and least-privilege IAM.
    facts: [encryption, least-privilege]
  - id: ai-security-governance-006
    q: Under the shared responsibility model, who secures the data, prompts and access policies of an app built on Amazon Bedrock?
    a: The customer. AWS secures the infrastructure that runs the service.
    facts: [least-privilege, data-policy]
---
AI workloads need controls for sensitive data, model access and communications. These controls help protect training data and prompts.

### How it works

1. Classify data and restrict which categories can be used for training and inference.
2. Grant least-privilege access to foundation model endpoints and use private network communication between models and applications.
3. Encrypt training and fine-tuning datasets and vector databases at rest, with fine-grained access controls. Protect prompts, outputs and retrieved context in transit with TLS.

### Exam cues

- If the question says public consumer app and confidential data, use public, non-proprietary data because the provider may use submissions to improve its models.
- If the question asks how to protect prompts in transit, think TLS.
- If the question asks how to protect training data or vector databases at rest, think encryption and fine-grained access controls.
- If the question asks how to reduce privacy risks in prompts, think data classification and restrictions on personal information.

### Remember

- Grant least-privilege access to foundation model endpoints.
- Encrypt datasets and vector databases at rest, and protect prompts and retrieved context in transit.

> **Trap:** Encryption alone does not decide which sensitive data should be used. Data governance policies also restrict data used for training and inference.
