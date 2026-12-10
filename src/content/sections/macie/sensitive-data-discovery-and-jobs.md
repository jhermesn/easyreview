---
title: Sensitive data discovery and jobs
level: associate
order: 10
revised:
  - date: 2026-12-10
    note: Macie policy findings require a security-reducing change after Macie is enabled; unchanged pre-existing conditions do not generate those findings.
    cards: [macie-001, macie-006]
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
  - id: custom-identifiers
    text: Custom data identifiers use a regular expression and optional keywords, ignore words, and proximity criteria to detect organization-specific data.
    source: https://docs.aws.amazon.com/macie/latest/user/custom-data-identifiers.html
  - id: allow-lists
    text: Allow lists specify text or patterns to ignore, even when they match a managed or custom data identifier.
    source: https://docs.aws.amazon.com/macie/latest/user/allow-lists.html
  - id: automated-sampling
    text: Automated discovery evaluates inventory daily and analyzes the latest versions of representative eligible objects, providing broad visibility rather than analysis of every object.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-asdd-how-it-works.html
  - id: job-scope
    text: Jobs target selected buckets or buckets matching runtime criteria and can refine object scope and sampling depth.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: job-schedule
    text: Discovery jobs can run once or periodically on a daily, weekly, or monthly basis.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: job-incremental
    text: After the initial run, periodic jobs analyze only objects created or changed since the previous run; Include existing objects controls the initial scope.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: job-records
    text: A sensitive data finding records a positive detection; discovery results also record analyses with no sensitive data or with errors.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs.html
  - id: eventbridge
    text: Macie publishes findings to EventBridge automatically (source aws.macie), so rules can alert through SNS or start Lambda.
    source: https://docs.aws.amazon.com/macie/latest/user/monitoring-findings-eventbridge.html
  - id: supported-formats
    text: "Macie treats an S3 object as classifiable only when it uses a supported storage class and its file name extension maps to a supported file or storage format, such as text, CSV, JSON, Parquet, Avro or PDF."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-asdd-how-it-works.html#discovery-asdd-how-it-works-considerations
  - id: skipped-objects
    text: Macie skips S3 objects in unsupported storage classes, such as S3 Glacier Flexible Retrieval and S3 Glacier Deep Archive, or with unsupported file formats.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html
  - id: job-identifier-selection
    text: "A Macie discovery job can use every managed data identifier, an explicit inclusion or exclusion list, or no managed identifiers when using custom detection criteria."
    source: https://docs.aws.amazon.com/macie/latest/APIReference/jobs.html#jobs-model-createclassificationjobrequest
  - id: bucket-public-change
    text: "Macie reports S3BucketPublic when a bucket ACL or bucket policy changes to grant access to anonymous users or to all authenticated IAM identities."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: bucket-external-sharing
    text: "Macie reports S3BucketSharedExternally when a bucket ACL or policy changes to share access with an account outside the centrally managed Macie organization."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: bucket-public-block-disabled
    text: "Macie's S3BlockPublicAccessDisabled finding means all bucket-level Block Public Access settings were turned off; account-level settings and other access policies still affect actual public access."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: results-repository
    text: "Macie discovery results can be encrypted with an AWS KMS key and saved in S3 for long-term retention and analysis with Amazon Athena."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-results-repository-s3.html#discovery-results-repository-s3-overview
  - id: sensitive-finding-categories
    text: "Macie sensitive data finding types distinguish credentials, financial information, personal information, custom identifier matches, and combinations of these categories."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-sensitive-data-types
  - id: suppressed-findings
    text: "A Macie suppression rule archives matching findings automatically; the suppressed findings remain available for review for up to 90 days."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-suppression-view-findings.html
  - id: encryption-reset-finding
    text: "Macie's S3BucketEncryptionDisabled finding reports that bucket default encryption was reset to S3's baseline SSE-S3 encryption, which still encrypts new objects with an S3 managed key."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
cards:
  - id: macie-001
    q: Which AWS service discovers personally identifiable information in S3 objects and reports bucket security issues?
    a: Amazon Macie. Sensitive data findings describe detected content; policy findings describe security-reducing bucket changes made after Macie was enabled.
    facts:
      - s3-scope
      - finding-types
      - managed-identifiers
  - id: macie-003
    q: A company stores internal identifiers in S3 with a proprietary format. How can Amazon Macie detect them?
    a: Create a custom data identifier with a regular expression and optional nearby keywords or ignore words.
    facts:
      - custom-identifiers
  - id: macie-004
    q: A security team needs a targeted monthly Macie scan of selected S3 buckets in addition to broad discovery. What fits?
    a: A monthly sensitive data discovery job. Set the bucket scope, object criteria, sampling depth, and identifiers for that job.
    facts:
      - job-schedule
      - job-scope
      - managed-identifiers
      - custom-identifiers
  - id: macie-005
    q: Amazon Macie automated discovery found no sensitive data in a bucket sample. Does that establish that every object is free of sensitive data?
    a: No. Automated discovery samples representative eligible objects. Use a targeted job with an appropriate scope for deeper analysis.
    trap: true
    facts:
      - automated-sampling
      - job-scope
  - id: macie-006
    q: "A security team needs to distinguish sensitive data discovered in S3 objects from bucket access risks. How does Amazon Macie report them?"
    a: "Sensitive data findings report detected content. Policy findings report security-reducing bucket changes after Macie was enabled, not unchanged pre-existing conditions."
    facts:
      - finding-types
  - id: macie-007
    q: "A company needs Amazon Macie to inspect selected S3 buckets for sensitive data on a recurring schedule. What should it configure?"
    a: "A periodic sensitive data discovery job with the selected bucket scope. Jobs can run daily, weekly or monthly."
    facts:
      - job-scope
      - job-schedule
  - id: macie-012
    q: How does a security team get an alert as soon as Amazon Macie finds sensitive data?
    a: An EventBridge rule on Macie findings (source aws.macie) that targets SNS.
    facts: [eventbridge]
  - id: macie-015
    q: An S3 bucket stores plain text logs without filename extensions alongside objects in S3 Glacier Deep Archive. Will Amazon Macie inspect them for sensitive data?
    a: No. Macie skips objects in unsupported storage classes (such as S3 Glacier Flexible Retrieval and S3 Glacier Deep Archive) and requires a supported filename extension to classify files.
    trap: true
    facts: [supported-formats, skipped-objects]
  - id: macie-016
    q: "An Amazon Macie discovery job should inspect proprietary identifiers without using any managed data identifiers. Which configuration fits?"
    a: "Select no managed data identifiers and specify the custom data identifiers for the job. Other selection modes use all managed identifiers or include or exclude selected ones."
    facts: [job-identifier-selection, custom-identifiers]
  - id: macie-017
    q: "An S3 bucket policy is changed after Amazon Macie is enabled to allow anonymous access. Which Macie finding identifies this change?"
    a: "S3BucketPublic, a policy finding for an ACL or bucket policy change granting anonymous access or access to all authenticated IAM identities."
    facts: [bucket-public-change, finding-types]
  - id: macie-018
    q: "An S3 bucket policy starts sharing data with an account outside the Amazon Macie organization. Which Macie finding should responders investigate?"
    a: "S3BucketSharedExternally, the policy finding for a change that shares the bucket outside the Macie organization."
    facts: [bucket-external-sharing, finding-types]
  - id: macie-019
    q: "Amazon Macie reports S3BlockPublicAccessDisabled after an S3 bucket configuration change. Does that alone prove the bucket is publicly accessible?"
    a: "No. All bucket-level Block Public Access settings were disabled, but account-level settings and other access policies still determine public access."
    trap: true
    facts: [bucket-public-block-disabled, finding-types]
  - id: macie-020
    q: "A security team needs long-term storage and SQL analysis of Amazon Macie object analysis records, including unsuccessful analyses. What should it configure?"
    a: "A discovery results repository in S3 encrypted with an AWS KMS key, then query the stored results with Amazon Athena."
    facts: [job-records, results-repository]
  - id: macie-021
    q: "Amazon Macie detects both credentials and personal information in one S3 object. Which sensitive data finding type covers the combination?"
    a: "SensitiveData:S3Object/Multiple. Other types distinguish credentials, financial information, personal information, and custom identifier matches."
    facts: [sensitive-finding-categories]
  - id: macie-022
    q: "An Amazon Macie suppression rule matches a finding. Where can investigators review it, and for how long?"
    a: "Review archived findings. Suppression archives the finding automatically, and it remains available for up to 90 days."
    facts: [suppressed-findings]
  - id: macie-023
    q: "Amazon Macie reports S3BucketEncryptionDisabled for an S3 bucket. Are new uploads stored without server-side encryption?"
    a: "No. The bucket reverted to baseline SSE-S3 encryption, so new objects remain encrypted with an S3 managed key."
    trap: true
    facts: [encryption-reset-finding]
---

Amazon Macie discovers sensitive content in S3 general purpose buckets and monitors bucket security settings. Personally identifiable information (PII) means data that can identify a person. Macie separates risks in access settings from sensitive content found inside objects.

### How it works

1. Inventory buckets and evaluate their security and access settings. Policy findings report security-reducing changes made after Macie was enabled; an unchanged pre-existing condition does not generate that change finding.
2. Choose automated discovery for broad sampling or a discovery job for a defined scope. Automated discovery evaluates inventory daily and analyzes representative eligible objects.
3. Select managed data identifiers, the built-in detection criteria, or custom identifiers for proprietary patterns. Jobs can use all managed identifiers, an inclusion or exclusion list, or none when using custom criteria. A regular expression is a text pattern; optional nearby keywords refine a custom match.
4. Add allow lists for text or patterns that should be ignored. Review sensitive data findings and discovery results, including analysis errors and objects with no detection. Store discovery results in an S3 repository encrypted with an AWS KMS key for long-term retention and Athena queries.

Sensitive data findings distinguish credentials, financial information, personal information and custom identifier matches. A Multiple finding covers combinations of these categories. Suppression rules archive matching findings automatically; investigators can still review them for up to 90 days.

| Policy finding | Change reported |
|---|---|
| S3BucketPublic | ACL or policy grants anonymous access or access to all authenticated IAM identities |
| S3BucketSharedExternally | ACL or policy shares the bucket outside the Macie organization |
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
- Suppression rules archive findings; suppressed findings remain reviewable for up to 90 days.
- S3BucketEncryptionDisabled means a reset to SSE-S3, not unencrypted new uploads.
- Macie skips objects with unsupported storage classes (such as S3 Glacier Flexible Retrieval and S3 Glacier Deep Archive) or unsupported file formats and missing filename extensions.

> **Trap:** No sensitive data finding is not proof of a complete, error-free scan. Review the scope and discovery results; some analyses may have failed or examined only a sample.
