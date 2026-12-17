---
title: Sensitive data discovery and jobs
level: associate
order: 10
revised:
  - date: 2026-12-10
    note: Macie policy findings require a security-reducing change after Macie is enabled; unchanged pre-existing conditions do not generate those findings.
    cards: [macie-001, macie-006]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [macie-021]
facts:
  - id: s3-scope
    text: Macie inventories S3 general purpose buckets, evaluates security and access settings, and discovers sensitive data in S3 objects.
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: finding-types
    text: Policy findings report bucket security or privacy reductions caused by changes after Macie is enabled, not unchanged pre-existing conditions; sensitive data findings report sensitive data detected in objects.
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: managed-identifiers
    text: Managed data identifiers are built-in detection criteria for credentials, financial information, and personal information, including personally identifiable information (PII).
    source: https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html
  - id: allow-lists
    text: Allow lists specify text or patterns to ignore, even when they match a managed or custom data identifier.
    source: https://docs.aws.amazon.com/macie/latest/user/allow-lists.html
  - id: job-incremental
    text: After the initial run, periodic jobs analyze only objects created or changed since the previous run; Include existing objects controls the initial scope.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: sensitive-finding-categories
    text: "Macie sensitive data finding types distinguish credentials, financial information, personal information, custom identifier matches, and combinations of these categories."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-sensitive-data-types
  - id: bucket-classification-error
    text: "A Macie sensitivity score of -1 means object classification errors have prevented successful analysis of any object in the bucket."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-scoring-s3.html
  - id: bucket-manual-score
    text: "A Macie administrator or standalone account can manually set a bucket's sensitivity score to 100; Macie never calculates that score automatically."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-scoring-s3.html
cards:
  - id: macie-001
    q: Which AWS service discovers personally identifiable information in S3 objects and reports bucket security issues?
    a: Amazon Macie. Sensitive data findings describe detected content; policy findings describe security-reducing bucket changes made after Macie was enabled.
    facts:
      - s3-scope
      - finding-types
      - managed-identifiers
  - id: macie-006
    q: "A security team needs to distinguish sensitive data discovered in S3 objects from bucket access risks. How does Amazon Macie report them?"
    a: "Sensitive data findings report detected content. Policy findings report security-reducing bucket changes after Macie was enabled, not unchanged pre-existing conditions."
    facts:
      - finding-types
  - id: macie-021
    q: "A security team uses Amazon Macie to classify sensitive data in S3. What kinds of data can managed data identifiers detect?"
    a: "They detect categories including credentials, financial information and personal information."
    facts: [managed-identifiers]
---

Amazon Macie discovers sensitive content in S3 general purpose buckets and monitors bucket security settings. Personally identifiable information (PII) means data that can identify a person. Macie separates risks in access settings from sensitive content found inside objects.

### How it works

1. Inventory buckets and evaluate their security and access settings. Policy findings report security-reducing changes made after Macie was enabled; an unchanged pre-existing condition does not generate that change finding.
2. Choose automated discovery for broad sampling or a discovery job for a defined scope. Automated discovery evaluates inventory daily and analyzes representative eligible objects.
3. Select managed data identifiers, the built-in detection criteria, or custom identifiers for proprietary patterns. Jobs can use all managed identifiers, an inclusion or exclusion list, or none when using custom criteria. A regular expression is a text pattern; optional nearby keywords refine a custom match.
4. Add allow lists for text or patterns that should be ignored. Review sensitive data findings and discovery results, including analysis errors and objects with no detection. Store discovery results in an S3 repository encrypted with an AWS KMS key for long-term retention and Athena queries.

Sensitive data findings distinguish credentials, financial information, personal information and custom identifier matches. A Multiple finding covers combinations of these categories.

| Policy finding | Change reported |
|---|---|
| S3BlockPublicAccessDisabled | All bucket-level Block Public Access settings disabled; other access controls still apply |
| S3BucketEncryptionDisabled | Default encryption reset to baseline SSE-S3; new objects remain encrypted |

| Detection choice | Purpose | Scope |
|---|---|---|
| Automated discovery | Broad visibility | Representative eligible objects |
| One-time job | Targeted analysis | Selected buckets or runtime criteria |
| Periodic job | Recurring analysis | Daily, weekly, or monthly increments |

### Exam cues

- If the question says locate sensitive data broadly across S3, think automated discovery, because it distributes sampling across eligible data.
- If the question says inspect selected buckets monthly, think a scheduled discovery job, because the job has its own scope and schedule.
- If the question says detect a proprietary identifier format, think a custom data identifier, because its regular expression can match that format.
- If the question says audit every attempted object analysis, think discovery results in S3 and Athena, because findings alone omit analyses without sensitive data.
- If the question says Macie did not inspect plain text or archived S3 objects, think filename extensions and storage classes, because Macie skips objects with unsupported formats, missing extensions, or unsupported storage classes such as S3 Glacier Flexible Retrieval and S3 Glacier Deep Archive.

### Remember

- Automated discovery evaluates inventory daily and samples objects.
- Jobs run once, daily, weekly, or monthly.
- After the initial run, periodic jobs examine newly created or changed objects.
- Allow lists suppress matching text even when a data identifier matches it.
- Automated discovery assigns scores of -1 or 1 through 99. A score of -1 means classification errors prevented successful object analysis; only a manual override assigns 100.
- S3BucketEncryptionDisabled means a reset to SSE-S3, not unencrypted new uploads.
- Macie skips objects with unsupported storage classes (such as S3 Glacier Flexible Retrieval and S3 Glacier Deep Archive) or unsupported file formats and missing filename extensions.

> **Trap:** No sensitive data finding is not proof of a complete, error-free scan. Review the scope and discovery results; some analyses may have failed or examined only a sample.
