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

Amazon Macie inventories S3 general purpose buckets, evaluates their security and access settings, and discovers sensitive data in objects. Managed data identifiers are built-in criteria for detecting credentials, financial information, and personal information, including personally identifiable information (PII).

### How it works

1. Macie inventories buckets and evaluates their security and access settings while discovering sensitive data in S3 objects.
2. Sensitive data findings report detected content. Policy findings report security or privacy reductions caused by changes after Macie is enabled, not unchanged pre-existing conditions.
3. Managed data identifiers provide built-in criteria for credentials, financial information, and personal information. Sensitive data finding types distinguish these categories, custom identifier matches, and combinations of categories.
4. Allow lists specify text or patterns to ignore, even when they match a managed or custom data identifier.
5. After its initial run, a periodic discovery job analyzes only objects created or changed since the previous run. The Include existing objects setting controls the initial scope.

### Exam cues

- If the question says find sensitive data in S3 and report bucket security issues, think Amazon Macie, because it inventories buckets, evaluates settings, and discovers sensitive data in objects.
- If the question distinguishes detected object content from bucket security changes, think sensitive data findings for content and policy findings for security or privacy reductions caused by changes after Macie was enabled.
- If the question says detect credentials, financial information, or personal information, think managed data identifiers, because they provide built-in detection criteria for those categories.

### Remember

- Allow lists suppress matching text even when a data identifier matches it.
- After the initial run, a periodic job analyzes objects created or changed since its previous run.
- A sensitivity score of -1 means classification errors prevented successful analysis of any object in the bucket.
- An administrator or standalone account can manually set a score to 100; Macie does not calculate 100 automatically.

> **Trap:** Do not treat an unchanged pre-existing bucket condition as a Macie policy finding. Policy findings report security or privacy reductions caused by changes after Macie is enabled.
