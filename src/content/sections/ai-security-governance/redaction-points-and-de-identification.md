---
title: "Redaction points and de-identification"
level: professional
order: 135
facts:
  - id: pii-offsets
    text: "Amazon Comprehend returns each PII entity with its type, a confidence score and its start and end position, for English or Spanish text."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
  - id: realtime-batch
    text: "Comprehend can locate PII in one document in real time, while redacted copies come from an asynchronous batch job."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
  - id: log-read-mask
    text: "CloudWatch Logs data protection masks values when log data leaves the service, and users with logs:Unmask still see them, so the stored event is not free of PII."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: invocation-input
    text: "Guardrail masking does not change the input field of model invocation logs."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: detect-phi
    text: "The DetectPHI operation of Amazon Comprehend Medical finds only protected health information in clinical text."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-phi.html
  - id: storage-redaction
    text: "An AWS pattern for RAG redacts documents with Comprehend, checks the result with Macie and quarantines flagged files before a knowledge base ingests them."
    source: https://aws.amazon.com/blogs/machine-learning/protect-sensitive-data-in-rag-applications-with-amazon-bedrock/
  - id: query-guardrail
    text: "In the same pattern, a guardrail checks the question before retrieval and can mask sensitive data in the answer, depending on the user's role."
    source: https://aws.amazon.com/blogs/machine-learning/protect-sensitive-data-in-rag-applications-with-amazon-bedrock/
  - id: generalize
    text: "Generalization lowers the detail of a field, for example by reducing a full date to month and year, while dropping a field removes it."
    source: https://aws.amazon.com/blogs/apn/data-de-identification-in-healthcare-a-360-degree-view-from-apexon/
  - id: diff-privacy
    text: "Differential privacy, as in AWS Clean Rooms, adds calibrated noise to query results and allows only aggregate insights, which hides the contribution of any one person."
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/differential-privacy.html
cards:
  - id: ai-security-governance-172
    q: "A retained application log must never contain a clear-text PII value, and it also records prompts for Amazon Bedrock. Is a CloudWatch Logs data protection policy enough?"
    a: "No. It masks on the way out, and a user with `logs:Unmask` sees the value.\n**Redact in the application before the log is written.**"
    trap: true
    facts: [log-read-mask]
  - id: ai-security-governance-173
    q: "A support text must stay readable for a model, but names and card numbers must go. What does token-level redaction do, and how can a Lambda function apply it?"
    a: "It replaces **only the sensitive words** and keeps the rest.\nThe function takes the positions from Amazon Comprehend, or matches from a regular expression, and swaps each one."
    facts: [pii-offsets]
  - id: ai-security-governance-174
    q: "A live chat must redact PII before each Amazon Bedrock call. Does an Amazon Comprehend redaction job fit?"
    a: "No, the redaction job is an **asynchronous batch**.\nCall real-time PII detection and replace the returned positions, or use a guardrail."
    trap: true
    facts: [realtime-batch, pii-offsets]
  - id: ai-security-governance-175
    q: "Clinical files feed an Amazon Bedrock knowledge base, and the team redacts them before ingestion. Which paths can still carry PHI?"
    a: "The **user's question** and the **model's answer**, plus the logs of both.\nEach needs its own detection and redaction."
    facts: [storage-redaction, query-guardrail, invocation-input]
  - id: ai-security-governance-177
    q: "Analysts must share totals about users with a partner, and nobody may work out whether one person is in the data. Which technique fits?"
    a: "**Differential privacy**, for example in AWS Clean Rooms.\nNoise in aggregate results hides one person's contribution. Masking names alone does not."
    facts: [diff-privacy]
  - id: ai-security-governance-178
    q: "Records for model input need dates for trend analysis, but exact birth dates help to identify people. Should the field be dropped?"
    a: "Not if the trend needs it. **Generalize** it to month and year or an age band.\nThe field stays useful and is less specific to one person."
    facts: [generalize]
---
A control protects data only from the point where it runs. Decide first which copies may never hold a clear value, then place redaction before that copy is written.

### How it works

1. List every path the text takes: source files, index, question, prompt, answer, tool calls and logs.
2. Redact files before ingestion, and quarantine what a second scan still flags.
3. Redact the question before retrieval and the answer before the user sees it.
4. Redact each record in the application before it is logged, when the log may not hold the value at all.
5. For analysis, lower precision or add noise instead of removing whole fields.

| Technique | Result | Fits |
|---|---|---|
| Token-level redaction | Only the sensitive words are replaced | Text a model must still understand |
| Drop a field | The field is gone | Nothing depends on it |
| Generalization | Less exact values | Trends without exact dates or places |
| Differential privacy | Noisy aggregates | Shared statistics about many people |
| Masking at read time | Stored value stays, readers see a mask | Limiting who sees existing data |

In token-level redaction, a token is a word or value in the text. It is not a model token used for billing.

### Exam cues

- If the question says the value must never be stored, think redaction before the write, because masking at read time keeps the original.
- If the question says keep the text usable for the model, think token-level redaction, because the sentence stays intact.
- If the question says aggregate results without exposing a person, think differential privacy, because noise hides one contribution.
- If the question says PHI in clinical text, think Comprehend Medical, because DetectPHI looks for exactly that.

### Remember

- Comprehend: real-time detection for one document, batch job for redacted copies.
- Log data protection: `logs:Unmask` reveals the value.
- A RAG system has three content paths: documents, questions and answers.

> **Trap:** Redacted source files do not make the application free of personal data. Users type it into their questions.
