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
  - id: treat-public
    text: AWS advises treating prompts and generated content in consumer AI apps as public, because the organization cannot control what happens to the data entered.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: proxy-access
    text: Access governance should stop people from using an AI agent to reach information they have no permission to see themselves.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#multi-level-access-and-agent-permissions
  - id: monitoring-data
    text: Access to AI monitoring data should be limited by job function, with an audit trail of who opened it.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp03.html
  - id: invocation-logs
    text: Amazon Bedrock model invocation logging can keep prompts and responses, and it is turned off by default.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: bedrock-encryption
    text: Amazon Bedrock protects data in transit with TLS and encrypts custom models at rest; customers can manage the encryption keys with AWS KMS.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html
  - id: bedrock-shared
    text: With Amazon Bedrock, AWS protects the infrastructure, while the customer keeps control of its content and is responsible for security configuration.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
  - id: bedrock-training
    text: AWS and third-party model providers do not use Amazon Bedrock inputs or outputs to train Amazon or third-party models.
    source: https://aws.amazon.com/bedrock/faqs/
  - id: training-data-s3
    text: "For model customization, Amazon Bedrock needs a role with permission to read the training data from Amazon S3."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-iam-role.html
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
    facts: [bedrock-shared, least-privilege, data-policy]
  - id: ai-security-governance-086
    q: An employee pastes confidential material into a public AI chatbot and then asks it to forget the text. Is the problem solved?
    a: No. The disclosure happened when the text was submitted, and the company does not control what the provider does with it. Report it and prevent a repeat.
    trap: true
    facts: [treat-public, scope1-data]
  - id: ai-security-governance-087
    q: An internal AI assistant can read documents from several departments. How should it decide what to use in an answer?
    a: By the requesting user's own permissions. The assistant itself also needs least privilege, so nobody can use it to reach data they may not see.
    facts: [proxy-access, least-privilege]
  - id: ai-security-governance-088
    q: Stored AI prompts, responses and review records must serve auditors without exposing personal data widely. Which control fits?
    a: Role-based, least-privilege access by job function, with the access itself logged. Deleting everything would protect privacy but destroy the audit evidence.
    facts: [monitoring-data]
  - id: ai-security-governance-089
    q: A company assumes Amazon Bedrock keeps a record of every prompt and response for its auditors. Is that right?
    a: No. Model invocation logging is off by default, so the company must enable it and protect the logs.
    trap: true
    facts: [invocation-logs]
  - id: ai-security-governance-090
    q: Which encryption does Amazon Bedrock provide, and what can the customer choose?
    a: TLS for data in transit and encryption at rest for custom models. The customer can choose to manage the keys with AWS KMS.
    facts: [bedrock-encryption]
  - id: ai-security-governance-180
    q: "Where does Amazon Bedrock read the training data for model customization, and how does it get access?"
    a: "From Amazon S3, through an IAM role that may read the data."
    facts: [training-data-s3]
---
AI workloads need controls for sensitive data, model access and communications. These controls help protect training data and prompts.

### How it works

1. Classify data and restrict which categories can be used for training and inference.
2. Grant least-privilege access to foundation model endpoints and use private network communication between models and applications.
3. Encrypt training and fine-tuning datasets and vector databases at rest, with fine-grained access controls. Protect prompts, outputs and retrieved context in transit with TLS.

With Amazon Bedrock, prompts and outputs are not used to train the models. The customer still governs its data and access, and turns on invocation logging when prompts and responses must be kept as evidence.

### Exam cues

- If the question says public consumer app and confidential data, use public, non-proprietary data because the provider may use submissions to improve its models.
- If the question says an assistant reveals data from another department, think the user's own permissions, because the assistant must not widen anyone's access.
- If the question asks how to protect prompts in transit, think TLS.
- If the question asks how to protect training data or vector databases at rest, think encryption and fine-grained access controls.
- If the question asks how to reduce privacy risks in prompts, think data classification and restrictions on personal information.

### Remember

- Grant least-privilege access to foundation model endpoints.
- Model invocation logging in Amazon Bedrock is off by default.
- Encrypt datasets and vector databases at rest, and protect prompts and retrieved context in transit.
- Training data for customization: Amazon S3, read through an IAM role.

> **Trap:** Encryption alone does not decide which sensitive data should be used. Data governance policies also restrict data used for training and inference.
