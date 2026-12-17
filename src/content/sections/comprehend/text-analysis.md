---
title: Text analysis
level: foundational
order: 10
facts:
  - id: nlp
    text: Amazon Comprehend uses natural language processing (NLP) to extract insights about documents by recognizing entities, key phrases, language, sentiment and other common elements.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html#what-is
  - id: examples
    text: Amazon Comprehend can search social media feeds for product mentions or scan a document repository for key phrases.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html#what-is
  - id: modes
    text: Amazon Comprehend runs real-time analysis for small workloads or asynchronous jobs for large document sets, with pre-trained models or custom models for classification and entity recognition.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html#what-is
  - id: comprehend-medical
    text: "Amazon Comprehend Medical uses NLP to detect medical information such as conditions, medications and test results in unstructured clinical text like physician notes and discharge summaries."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/comprehendmedical-welcome.html#comprehendmedical-welcome
  - id: pii-detection
    text: "Amazon Comprehend detects PII entities in English or Spanish text and can locate them or redact them."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html#how-pii
  - id: medical-detect-phi
    text: "Amazon Comprehend Medical DetectPHI identifies protected health information in clinical text."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-phi.html
cards:
  - id: comprehend-001
    q: A company wants to know whether customer reviews are positive or negative. Which AWS service fits?
    a: Amazon Comprehend, which detects sentiment in text with natural language processing.
    facts: [nlp]
  - id: comprehend-002
    q: Which AWS service extracts entities and key phrases from a large set of text documents?
    a: Amazon Comprehend.
    facts: [nlp, modes]
  - id: comprehend-003
    q: A marketing team wants to find mentions of its products in social media posts. Which AWS service helps?
    a: Amazon Comprehend.
    facts: [examples]
  - id: comprehend-004
    q: Does Amazon Comprehend read text out of scanned images of documents?
    a: No. Comprehend analyzes text it is given; extracting text from scanned documents is Amazon Textract.
    trap: true
    facts: [nlp]
  - id: comprehend-006
    q: "Which AWS service detects medical entities such as conditions and medications in unstructured clinical text?"
    a: "Amazon Comprehend Medical, the clinical-text version of Comprehend."
    facts: [comprehend-medical]
  - id: comprehend-009
    q: "Which AWS service can detect and redact personally identifiable information (PII) in text?"
    a: "Amazon Comprehend, which detects PII entities in English or Spanish text and can locate or redact them."
    facts: [pii-detection]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [comprehend-009]
---
Amazon Comprehend uses natural language processing to extract insights from documents, such as entities, key phrases, language and sentiment.

### How it works

1. Send text for real-time analysis or submit a large document set for an asynchronous job.
2. Comprehend returns entities, key phrases, language and sentiment.
3. For clinical text, use Amazon Comprehend Medical to detect medical information such as conditions and medications.

### Exam cues

- If the question says identify protected health information in clinical text, think Amazon Comprehend Medical DetectPHI, because it detects that category of information.
- If the question says sentiment, entities or key phrases in text, think Amazon Comprehend.
- If the question says extract medical information from physician notes, think Amazon Comprehend Medical, because it analyzes clinical text.

### Remember

- Real-time for small workloads, asynchronous jobs for large sets.

> **Trap:** Do not confuse general PII detection with DetectPHI. Amazon Comprehend Medical DetectPHI identifies protected health information in clinical text.
