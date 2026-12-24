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
  - id: admin-automated
    text: "In an organization, only the Macie administrator sets up automated sensitive data discovery for member accounts. Custom data identifiers are not used until the administrator adds them to the settings."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-asdd-account-configure.html
  - id: encrypted-objects
    text: "Macie can read objects encrypted with SSE-S3 or an AWS managed KMS key, and with a customer managed KMS key once it has permission to use the key. It cannot decrypt objects that use customer-provided keys (SSE-C) or client-side encryption, and reports only their metadata."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-supported-encryption-types.html#discovery-supported-encryption-types-matrix
  - id: user-notifications
    text: "AWS User Notifications can send a notification for the Macie findings that match criteria you choose, for example to a chat channel."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-monitor-events-uno.html
  - id: report-only
    text: "The output of Macie sensitive data discovery is a finding that describes what was detected in an S3 object, for you to review and act on."
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: object-criteria
    text: "A discovery job can include or exclude objects by last modified date, prefix, size, file name extension and tag. Exclude conditions win over include conditions."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html#discovery-jobs-scope-criteria
  - id: redact-before
    text: "AWS guidance for sensitive documents removes personal data first, for example with an Amazon Comprehend redaction job, and then lets Macie verify the result before the data is used."
    source: https://docs.aws.amazon.com/solutions/securing-sensitive-data-in-rag-applications-using-amazon-bedrock/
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
  - id: macie-026
    q: "An organization uses Macie automated discovery and a custom data identifier exists, but member buckets never report matches for it. What is missing?"
    a: "The Macie administrator must add the custom data identifier to the settings of automated discovery.\nMember accounts cannot change these settings."
    trap: true
    facts: [admin-automated]
  - id: macie-027
    q: "Macie reports only metadata for some objects in a bucket. The objects are encrypted. Which kinds of encryption cause this?"
    a: "- Customer managed KMS key: only until Macie gets permission to use it.\n- Customer-provided keys (SSE-C) and client-side encryption: always, because Macie cannot decrypt these objects."
    facts: [encrypted-objects]
  - id: macie-028
    q: "Files with personal data must leave a restricted environment without any identifiable records. Is a Macie job on the bucket enough?"
    a: "No. Macie detects sensitive data and reports it in findings.\nRemove or mask the data in a processing step, use Macie to check the result, and transfer the files after that."
    trap: true
    facts: [report-only, redact-before]
  - id: macie-029
    q: "A one-time Macie job must scan only objects added since the last scan. How do you set it up?"
    a: "Add an object criterion on the last modified date.\nA periodic job does this by itself after its first run."
    facts: [object-criteria, job-incremental]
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
- If the question says remove personal data before a transfer, think a redaction step and then Macie as a check, because the output of Macie is a finding and not a cleaned file.

### Remember

- After the initial run, periodic jobs examine newly created or changed objects.
- Allow lists suppress matching text even when a data identifier matches it.
- A sensitivity score of -1 means classification errors prevented successful analysis of any object in the bucket. An administrator can manually set a score of 100; Macie does not calculate that score automatically.
- Macie cannot read objects encrypted with customer-provided keys (SSE-C) or on the client side.
- Macie reports sensitive data. Masking or deleting it is your own step.

> **Trap:** A policy finding reports a security-reducing change after Macie was enabled, not an unchanged condition that already existed.
