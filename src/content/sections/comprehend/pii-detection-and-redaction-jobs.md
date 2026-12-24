---
title: PII detection and redaction jobs
level: associate
order: 30
facts:
  - id: detect
    text: "DetectPiiEntities returns each PII entity with its type, a probability score and start and end character offsets, for English or Spanish text."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
  - id: contains
    text: "ContainsPiiEntities returns only the labels of the PII types found in a text."
    source: https://docs.aws.amazon.com/comprehend/latest/APIReference/API_ContainsPiiEntities.html
  - id: redact-async
    text: "Redaction by Comprehend uses an asynchronous StartPiiEntitiesDetectionJob in ONLY_REDACTION mode, which writes redacted copies of S3 documents to an output location."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/redact-api-pii.html
  - id: redact-options
    text: "A redaction job lets you choose the entity types and replace each entity with its type name or with a mask character."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/redact-api-pii.html
  - id: offsets-mode
    text: "In ONLY_OFFSETS mode the job reports where PII is, with types and confidence scores, instead of writing redacted copies."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/async-pii-api.html
  - id: object-lambda
    text: "A Comprehend Lambda function on an S3 Object Lambda Access Point can redact PII from documents as they are retrieved."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/using-access-points.html
  - id: object-lambda-closed
    text: "Since November 7, 2025, S3 Object Lambda is available only to existing customers and select partners; AWS suggests invoking Lambda by other means, such as CloudFront, API Gateway or function URLs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazons3-ol-change.html
  - id: guardrails
    text: "Bedrock Guardrails sensitive information filters block or mask PII in input prompts or model responses, and are probabilistic."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: macie
    text: "Amazon Macie discovers sensitive data in Amazon S3 with machine learning and pattern matching."
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
cards:
  - id: comprehend-034
    q: "Your code calls Amazon Comprehend `DetectPiiEntities` on a support message. Does the response give you the text with PII masked?"
    a: "No. It gives **types, scores and offsets**, and your code replaces the spans.\nA redaction job is the way to have Comprehend write masked text."
    trap: true
    facts: [detect, redact-async]
  - id: comprehend-035
    q: "An application only needs to know which PII types a message contains, to decide where to route it. Which Amazon Comprehend call fits?"
    a: "`ContainsPiiEntities`.\nIt returns labels, with no positions."
    facts: [contains]
  - id: comprehend-012
    q: "Thousands of text files in S3 must have redacted copies, with each value replaced by its type name such as `[NAME]`. What do you run in Amazon Comprehend?"
    a: "An asynchronous PII job in **ONLY_REDACTION** mode, with mask mode set to the entity type."
    facts: [redact-async, redact-options]
  - id: comprehend-013
    q: "An Amazon Comprehend PII job must report where PII sits in S3 documents and leave the text unchanged. Which mode?"
    a: "**ONLY_OFFSETS**.\nThe output lists types, positions and confidence scores."
    facts: [offsets-mode]
  - id: comprehend-014
    q: "Documents will be indexed for a RAG application and must hold no personal data. Is an Amazon Bedrock guardrail on the answers enough?"
    a: "No. **Redact before indexing**, for example with a Comprehend job.\nA guardrail acts on prompts and responses, not on what is already stored."
    trap: true
    facts: [redact-async, guardrails]
  - id: comprehend-015
    q: "A new AWS account wants to redact S3 documents at read time with Amazon Comprehend and S3 Object Lambda. What is the obstacle?"
    a: "S3 Object Lambda is **closed to new customers** since November 2025.\nCall a Lambda redaction step another way, such as through API Gateway or a function URL."
    trap: true
    facts: [object-lambda, object-lambda-closed]
  - id: comprehend-016
    q: "Which AWS service finds S3 buckets and objects that hold sensitive data, rather than analyzing text your application sends?"
    a: "**Amazon Macie**.\nComprehend analyzes the text you submit or point a job at."
    facts: [macie, detect]
  - id: comprehend-017
    q: "A redaction pipeline with Amazon Comprehend must catch personal data in German text. Will the built-in PII detection work?"
    a: "No. PII detection covers **English and Spanish**.\nPlan a different control for other languages."
    trap: true
    facts: [detect]
---
Amazon Comprehend finds personally identifiable information (PII) in text. A real-time call tells you where it is, and a batch job can write redacted copies.

### How it works

1. Use `DetectPiiEntities` or `ContainsPiiEntities` on single texts in real time.
2. For documents in S3, start a PII job and choose offsets or redaction.
3. Redact before the text is stored where people or models can read it, such as a search index or a training set.
4. Set a score threshold that fits the risk, and add a second control for what detection misses.

| Need | Choose |
|---|---|
| Positions in one text | `DetectPiiEntities` |
| Only which types exist | `ContainsPiiEntities` |
| Redacted copies in bulk | PII job, redaction mode |
| Filter prompts and answers | Bedrock Guardrails |
| Find sensitive data in S3 | Macie |

### Exam cues

- If the question says redacted copies of many documents, think an asynchronous redaction job.
- If the question says only whether a text has PII, think `ContainsPiiEntities`.
- If the question says keep PII out of an index or training data, think redaction before ingestion.
- If the question says PII in model responses, think a guardrail.

### Remember

- Real-time calls return findings, not redacted text.
- Redaction is an asynchronous job: entity types, then mask character or type name.
- English and Spanish.
- S3 Object Lambda: existing customers only.

> **Trap:** An instruction in a system prompt asking the model not to reveal PII does not remove the data. Redact it before the model can read it.
