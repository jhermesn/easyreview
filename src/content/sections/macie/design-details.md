---
title: "Detection and job controls"
level: associate
order: 40
facts:
  - id: custom-identifiers
    text: Custom data identifiers use a regular expression and optional keywords, ignore words, and proximity criteria to detect organization-specific data.
    source: https://docs.aws.amazon.com/macie/latest/user/custom-data-identifiers.html
  - id: job-schedule
    text: Discovery jobs can run once or periodically on a daily, weekly, or monthly basis.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: job-scope
    text: Jobs target selected buckets or buckets matching runtime criteria and can refine object scope and sampling depth.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html
  - id: managed-identifiers
    text: Managed data identifiers are built-in detection criteria for credentials, financial information, and personal information, including personally identifiable information (PII).
    source: https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html
  - id: automated-sampling
    text: Automated discovery evaluates inventory daily and analyzes the latest versions of representative eligible objects, providing broad visibility rather than analysis of every object.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-asdd-how-it-works.html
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
  - id: bucket-public-block-disabled
    text: "Macie's S3BlockPublicAccessDisabled finding means all bucket-level Block Public Access settings were turned off; account-level settings and other access policies still affect actual public access."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: finding-types
    text: Policy findings report bucket security or privacy reductions caused by changes after Macie is enabled, not unchanged pre-existing conditions; sensitive data findings report sensitive data detected in objects.
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: job-records
    text: A sensitive data finding records a positive detection; discovery results also record analyses with no sensitive data or with errors.
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs.html
  - id: results-repository
    text: "Macie discovery results can be encrypted with an AWS KMS key and saved in S3 for long-term retention and analysis with Amazon Athena."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-results-repository-s3.html#discovery-results-repository-s3-overview
  - id: encryption-reset-finding
    text: "Macie's S3BucketEncryptionDisabled finding reports that bucket default encryption was reset to S3's baseline SSE-S3 encryption, which still encrypts new objects with an S3 managed key."
    source: https://docs.aws.amazon.com/macie/latest/user/findings-types.html#findings-policy-types
  - id: bucket-sensitivity-score
    text: "Macie automated discovery assigns monitored S3 buckets sensitivity scores of -1 or 1 through 99, with corresponding labels."
    source: https://docs.aws.amazon.com/macie/latest/user/discovery-scoring-s3.html
cards:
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
  - id: macie-019
    q: "Amazon Macie reports S3BlockPublicAccessDisabled after an S3 bucket configuration change. Does that alone prove the bucket is publicly accessible?"
    a: "No. All bucket-level Block Public Access settings were disabled, but account-level settings and other access policies still determine public access."
    trap: true
    facts: [bucket-public-block-disabled, finding-types]
  - id: macie-020
    q: "A security team needs long-term storage and SQL analysis of Amazon Macie object analysis records, including unsuccessful analyses. What should it configure?"
    a: "A discovery results repository in S3 encrypted with an AWS KMS key, then query the stored results with Amazon Athena."
    facts: [job-records, results-repository]
  - id: macie-023
    q: "Amazon Macie reports S3BucketEncryptionDisabled for an S3 bucket. Are new uploads stored without server-side encryption?"
    a: "No. The bucket reverted to baseline SSE-S3 encryption, so new objects remain encrypted with an S3 managed key."
    trap: true
    facts: [encryption-reset-finding]
  - id: macie-025
    q: "A security team needs a quick way to prioritize monitored S3 buckets for sensitive data review. What does Amazon Macie automated discovery provide?"
    a: "It assigns each monitored bucket a sensitivity score and a corresponding label."
    facts: [bucket-sensitivity-score]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [macie-025]
---
Amazon Macie uses built-in and custom detection criteria to find sensitive data in S3. Automated discovery provides broad visibility through sampling, while discovery jobs let you set a scope, identifiers, and schedule.

### How it works

1. Automated discovery evaluates S3 inventory daily and analyzes the latest versions of representative eligible objects. It does not analyze every object.
2. For targeted analysis, create a discovery job for selected buckets or buckets that match runtime criteria. Refine the objects and sampling depth, then run the job once or on a daily, weekly, or monthly schedule.
3. Choose managed data identifiers for built-in detection of credentials, financial information, and personal information, or use custom data identifiers. A custom identifier uses a regular expression and can use optional keywords, ignore words, and proximity criteria. A job can use all managed identifiers, an inclusion or exclusion list, or none when using custom criteria.
4. Macie can classify an object only when its storage class is supported and its filename extension maps to a supported format, such as text, CSV, JSON, Parquet, Avro, or PDF. Unsupported storage classes or formats are skipped.
5. Macie publishes findings to EventBridge with source `aws.macie`; an EventBridge rule can send an alert through SNS or start Lambda. Sensitive data findings report detected content, and policy findings report security or privacy reductions caused by changes after Macie is enabled. Discovery results also record analyses with no sensitive data or with errors. Save results in an S3 repository encrypted with an AWS KMS key for long-term retention and analysis with Amazon Athena.

### Exam cues

- If the question says detect an organization-specific format, think a custom data identifier, because it can combine a regular expression with optional keyword and proximity criteria.
- If the question says run a targeted scan monthly, think a scheduled discovery job, because jobs can target buckets and refine object scope and sampling depth.
- If the question says automated discovery found no sensitive data in its sample, do not conclude every object is clear, because it analyzes representative eligible objects rather than every object.
- If the question says alert as soon as Macie publishes a finding, think an EventBridge rule, because Macie sends findings there automatically.
- If the question says an object has no supported filename extension or uses an unsupported storage class, think Macie will skip it, because both storage class and file format affect classification.
- If the question says investigate unsuccessful object analyses as well as detections, think a discovery results repository in S3, because results include analyses with no detection or errors and can be queried with Athena.
- If the question says a bucket has S3BlockPublicAccessDisabled, do not assume it is publicly accessible, because account-level settings and other access policies still affect access.
- If the question says S3BucketEncryptionDisabled, think the bucket's default encryption reset to baseline SSE-S3, because new objects remain encrypted with an S3-managed key.

### Remember

- Jobs run once or periodically: daily, weekly, or monthly.
- Automated discovery evaluates inventory daily and samples representative eligible objects.
- Automated discovery scores monitored buckets from -1 or 1 through 99, with corresponding labels.
- Store discovery results in S3 with AWS KMS encryption for long-term retention and Athena analysis.

> **Trap:** A Macie sample with no detection does not prove that every object is free of sensitive data. Automated discovery analyzes representative eligible objects, not every object.
