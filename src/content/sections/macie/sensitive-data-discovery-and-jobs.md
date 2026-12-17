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
2. Use managed data identifiers, the built-in detection criteria for credentials, financial information, and personal information.
3. Add allow lists for text or patterns that should be ignored, even when they match a managed or custom data identifier.
4. For a periodic discovery job, the initial scope depends on the `Include existing objects` setting. Later runs analyze objects created or changed since the previous run.

Sensitive data findings distinguish credentials, financial information, personal information, custom identifier matches, and combinations of these categories.

### Exam cues

- If the question says distinguish bucket security changes from sensitive content, think policy findings versus sensitive data findings, because they report different kinds of events.
- If the question says ignore known text even when an identifier matches it, think an allow list, because it specifies text or patterns to ignore.
- If the question says periodic discovery should focus on changes after its first run, think newly created or changed objects, because later runs analyze those objects.

### Remember

- After the initial run, periodic jobs examine newly created or changed objects.
- Allow lists suppress matching text even when a data identifier matches it.
- A sensitivity score of -1 means classification errors prevented successful analysis of any object in the bucket. An administrator can manually set a score of 100; Macie does not calculate that score automatically.

> **Trap:** A policy finding reports a security-reducing change after Macie was enabled, not an unchanged condition that already existed.
