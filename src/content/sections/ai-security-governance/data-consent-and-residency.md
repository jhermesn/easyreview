---
title: Consent, residency and sovereignty of AI data
level: foundational
order: 22
facts:
  - id: purpose
    text: Data collected to deliver a service may need further consent before it is used to train a machine learning model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec01-bp01.html
  - id: synthetic
    text: Synthetic data can replace real data for training and testing when privacy or licensing is a problem.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlsec01-bp01.html
  - id: sovereignty
    text: Data sovereignty makes data subject to the laws of the place where it is stored, processed or transmitted.
    source: https://aws.amazon.com/what-is/data-sovereignty/
  - id: residency
    text: Where data must stay within a geography, Amazon Bedrock geographic cross-Region inference keeps processing within a boundary such as the US or EU.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: residency-logs
    text: Data residency requirements can extend to log data, so control objectives should state where logged data elements may be kept.
    source: https://docs.aws.amazon.com/wellarchitected/latest/data-residency-hybrid-cloud-services-lens/drhcsec01-bp02.html
cards:
  - id: ai-security-governance-082
    q: A company holds customer data collected to deliver a service and wants to train an AI model with it. Is having the data enough?
    a: No. Check that the permission covers this purpose. New consent may be needed; until then, use permitted or synthetic data.
    trap: true
    facts: [purpose, synthetic]
  - id: ai-security-governance-083
    q: A residency rule covers the data used by an AI system, and its main database is in the right country. What else needs checking?
    a: Where the data is processed and where logs, backups and derived copies are kept. Verify the actual configuration before approving a move.
    trap: true
    facts: [sovereignty, residency-logs]
  - id: ai-security-governance-084
    q: Does encrypting data satisfy a requirement that it stay in one country?
    a: No. Encryption protects the content, while residency is about location. Encrypted data stored or processed elsewhere is still elsewhere.
    trap: true
    facts: [sovereignty, residency]
---
Two questions decide whether an AI project may use a dataset: does the permission cover this purpose, and where may the data be? Having the data and encrypting it answer neither.

### How it works

1. Check why the data was collected and what people agreed to.
2. If the permission does not cover training or another AI use, get new consent, or design with permitted or synthetic data.
3. List every place where the data is stored, processed or sent, including logs, backups and derived copies.
4. Compare those places with the residency rule, and check the actual configuration before approving a move.

| Term | Question it answers |
|---|---|
| Consent | May we use the data for this purpose? |
| Data residency | In which place must the data stay? |
| Data sovereignty | Whose laws apply to the data? |

### Exam cues

- If the question says data was collected for another service, think purpose and consent, because permission does not carry over by itself.
- If the question says the main database is in the right country, think logs and copies, because the rule can cover them too.
- If the question says keep Amazon Bedrock processing inside the US or EU, think geographic cross-Region inference, because it stays within that boundary.

### Remember

- Synthetic data can replace real data when privacy or licensing is a problem.
- Data is subject to the laws of the place where it is stored, processed or transmitted.

> **Trap:** Encryption does not meet a residency requirement. Encrypted data in another country is still in another country.
