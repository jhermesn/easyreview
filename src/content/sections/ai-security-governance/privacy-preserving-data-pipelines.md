---
title: Privacy pipelines and data retention
level: professional
order: 130
facts:
  - id: block-mask
    text: A Guardrails sensitive information filter can block a whole request or response, or mask the value with its PII type, and custom regular expressions cover patterns of your own.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: tool-gap
    text: The sensitive information filter does not evaluate tool call arguments, tool results or tool definitions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: logs-original
    text: Guardrail masking does not apply to model invocation logs; the input field in CloudWatch Logs holds the original request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
  - id: log-mask
    text: A CloudWatch Logs data protection policy detects sensitive data as it is ingested and masks it on the way out, and only users with logs:Unmask can view it unmasked.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: log-mask-old
    text: Log events ingested before a data protection policy was set are not masked.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: comprehend-redact
    text: Amazon Comprehend can redact PII in an asynchronous batch job that returns a redacted copy of English or Spanish text.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
  - id: stable-tokens
    text: Tokens can keep the property that the same data always gives the same token, and de-tokenization returns the original value.
    source: https://aws.amazon.com/blogs/security/how-to-use-tokenization-to-improve-data-security-and-reduce-audit-scope/
  - id: synthetic-literals
    text: Privacy-enhanced synthetic data in AWS Clean Rooms does not stop literal values of the original data, including PII, from appearing in the output.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/synthetic-data-generation.html
  - id: rare-values
    text: A value tied to only one person, such as the only zip code of one user, can reveal that the person was in the original dataset.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/synthetic-data-generation.html
  - id: retention-modes
    text: Amazon Bedrock data retention is a mode set per Region for an account or project; none means zero retention apart from a documented exception for flagged child abuse material, default follows each model's policy, and a call to a model that requires more retention than the mode allows is blocked.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
  - id: macie-jobs
    text: Amazon Macie sensitive data discovery jobs scan S3 buckets once or on a recurring schedule.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs.html
  - id: macie-events
    text: Macie can send its findings to Amazon EventBridge as events.
    source: https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html
cards:
  - id: ai-security-governance-117
    q: A team masks PII with Amazon Bedrock Guardrails and has invocation logging on. Are the logged prompts free of PII?
    a: "No. The input field keeps the **original request**.\nProtect or mask the logs as well."
    trap: true
    facts: [logs-original]
  - id: ai-security-governance-119
    q: A CloudWatch Logs data protection policy is added to a group that already holds prompts with PII. Are the old events now masked?
    a: "No. Only events ingested **after** the policy are masked."
    trap: true
    facts: [log-mask-old]
  - id: ai-security-governance-120
    q: An agent passes a customer's email address to a tool in its tool call arguments. Will an Amazon Bedrock Guardrails PII filter mask it there?
    a: "No. Tool call arguments are **not evaluated**.\nValidate or redact in the tool itself."
    trap: true
    facts: [tool-gap]
  - id: ai-security-governance-121
    q: A large set of English documents must have PII removed before it is indexed for a model. Which AWS service job fits?
    a: "An **Amazon Comprehend** PII redaction batch job.\nIt returns redacted copies, so the originals never reach the index."
    facts: [comprehend-redact]
  - id: ai-security-governance-122
    q: A model must summarize a text about several people without seeing their names, and the names must reappear in the answer. Which technique fits better than redacting every name to the same label?
    a: "**Reversible tokenization** with consistent tokens.\nEach person stays distinct, and the application restores the names afterwards."
    facts: [stable-tokens]
  - id: ai-security-governance-123
    q: A team generates privacy-enhanced synthetic data in AWS Clean Rooms and assumes no real PII value can appear in it. Is that safe?
    a: "No. **Literal values** from the source can still appear.\nRemove or generalize rare values first and check the output."
    trap: true
    facts: [synthetic-literals, rare-values]
  - id: ai-security-governance-124
    q: A privacy policy forbids any retention of prompts by Amazon Bedrock. A model the team wants requires retention. What happens with the retention mode set to none?
    a: "The request is **blocked** with an error.\nPick a model that works without retention, or change the policy through review."
    facts: [retention-modes]
  - id: ai-security-governance-125
    q: Source buckets for a knowledge base must be checked for sensitive data on a regular basis, and a hit must stop ingestion. Which design fits?
    a: "Recurring **Amazon Macie** jobs, with an EventBridge rule on findings that halts ingestion."
    facts: [macie-jobs, macie-events]
---
Personal data is easiest to control before it spreads. Put the first control where data enters, and treat masking of answers as the last layer. Each copy of the text, including logs, needs its own protection.

### How it works

1. Scan source buckets with recurring Macie jobs.
2. Redact or tokenize before indexing and before the prompt.
3. Apply a guardrail to inputs and responses.
4. Mask the logs, which keep the original request.
5. Set the Bedrock data retention mode your privacy review requires.

| Technique | Keeps | Watch out |
|---|---|---|
| Block | Nothing is processed | The user gets a fixed message |
| Mask with PII type | Sentence structure | Different people share a label |
| Consistent reversible tokens | Who is who | The restore step needs restricted access |
| Synthetic data | Statistical shape | Real literal values can appear |

Removing names does not make data anonymous. Rare values, alone or combined, can point to one person.

### Exam cues

- If the question says PII in logs despite a guardrail, think CloudWatch Logs data protection.
- If the question says restore names in the answer, think reversible tokenization.
- If the question says zero retention, think retention mode none, and check that the model supports it.
- If the question says recurring discovery in S3, think Macie jobs.

### Remember

- Guardrail masking does not change invocation logs.
- Log data protection does not mask older events.
- Retention mode is set per Region; none blocks models that require retention.

> **Trap:** Tool arguments and tool results pass the sensitive information filter unchecked.
