---
title: Finding personal data in pipelines
level: associate
order: 20
facts:
  - id: discovery-scope
    text: Macie discovers sensitive content in S3 objects and reports findings; discovery jobs can run once or recur on a schedule.
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: finding-events
    text: Macie publishes findings as EventBridge events, which can be routed to Lambda for further processing.
    source: https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html
  - id: cell-scan
    text: Glue Detect PII can examine every row for personal entities and return their detection results in an additional column.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: sampled-fields
    text: Glue's field detection scans a configurable sample of rows to identify columns containing personal entities, reducing resource use.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: column-threshold
    text: Glue's field detection labels a column only when the share of sampled rows matching an entity reaches the configured threshold.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: transformation-actions
    text: Glue Detect PII supports detection-only output, complete or partial redaction, and hashing of detected values.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: entity-patterns
    text: Glue provides managed personal-data patterns and supports custom entities defined by regular expressions with optional context words.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: sensitivity
    text: Glue's Low detection sensitivity reduces false positives compared with High sensitivity, which detects more entities.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: profile-opt-in
    text: DataBrew profile jobs do not detect personal entities when EntityDetectorConfiguration is absent; configuring it selects the entity types to detect.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.configuration.html
  - id: text-pii
    text: Comprehend detects personal entities in English or Spanish text and can produce redacted copies through asynchronous jobs.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
  - id: clinical-review
    text: Comprehend Medical DetectPHI finds identifying information in clinical text; AWS recommends confidence-threshold evaluation and additional review for specific compliance uses.
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-phi.html
  - id: classification-permissions
    text: Lake Formation evaluates LF-Tag permissions against catalog resource tags; columns inherit table tags unless overridden, and IAM tags are separate.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: wrangler-comprehend
    text: "A custom transform in a SageMaker Data Wrangler flow can call Amazon Comprehend to find and redact personal data in a text column, as one step of data preparation."
    source: https://aws.amazon.com/blogs/machine-learning/automatically-redact-pii-for-machine-learning-using-amazon-sagemaker-data-wrangler/
cards:
  - id: data-governance-009
    q: An AWS Glue job must record personal entities found in each row without changing the values. Which Detect PII choices fit?
    a: Choose cell detection and enrich the output with detection results. Glue adds a column describing detected entities.
    facts: [cell-scan, transformation-actions]
  - id: data-governance-010
    q: An AWS Glue field-detection scan finds a rare personal identifier in fewer sampled rows than its configured threshold. Will the column be labeled for that entity?
    a: No. The matching share of sampled rows must reach the detection threshold.
    trap: true
    facts: [sampled-fields, column-threshold]
  - id: data-governance-011
    q: An AWS Glue pipeline uses a personal identifier format absent from managed detection patterns. How can detection be extended?
    a: Define a custom entity using a regular expression and optional context words.
    facts: [entity-patterns]
  - id: data-governance-012
    q: An AWS Glue Detect PII job flags too many ordinary values as personal entities. Which sensitivity setting reduces false positives?
    a: Low sensitivity. It detects fewer entities than High sensitivity.
    facts: [sensitivity]
  - id: data-governance-014
    q: A pipeline must redact personal entities from English free-text documents using Amazon Comprehend. Which processing mode creates redacted copies?
    a: An asynchronous PII redaction job. Comprehend returns a redacted copy of the input text.
    facts: [text-pii]
  - id: data-governance-015
    q: A clinical-text pipeline uses Amazon Comprehend Medical DetectPHI for a compliance task. What should accompany the detection output?
    a: Evaluate confidence thresholds and use additional human review or other accuracy checks for the compliance use case.
    facts: [clinical-review]
  - id: data-governance-016
    q: A pipeline should invoke AWS Lambda when Amazon Macie reports sensitive S3 content. How should the finding reach the function?
    a: Route the Macie finding through Amazon EventBridge to Lambda.
    facts: [finding-events]
  - id: data-governance-056
    q: "A SageMaker Data Wrangler flow prepares a table for training, and one free-text column holds names and card numbers. How can the same flow remove them?"
    a: "Add a **custom transform** that calls **Amazon Comprehend** and redacts what it finds.\nMacie reports sensitive data in S3 objects; it does not change a column."
    facts: [wrangler-comprehend, discovery-scope]
diagrams:
  - id: finding-processing
    title: Processing a sensitive-data finding
    width: 740
    height: 180
    nodes:
      - { id: discovery, label: Macie, x: 30, y: 40, w: 180, h: 72, tone: security, icon: macie }
      - { id: events, label: EventBridge, x: 280, y: 40, w: 180, h: 72, tone: integration, icon: eventbridge }
      - { id: handler, label: Lambda, x: 530, y: 40, w: 180, h: 72, tone: compute, icon: lambda }
    edges:
      - { from: discovery, to: events, step: 1 }
      - { from: events, to: handler, step: 2 }
    steps:
      - Macie publishes the finding as an EventBridge event.
      - EventBridge routes the finding to a Lambda function for processing.
    facts: [finding-events]
---
Personal-data detection locates values that need protection before a pipeline shares them. Personally identifiable information (PII) can identify an individual. Use a discovery service for stored objects, a transform for rows inside an ETL job, or a text service for documents.

### How it works

1. Select the detection point. Macie reports sensitive content in S3 objects; Glue Detect PII runs as a data transformation.
2. In Glue, choose cell detection for all rows or sampled field detection to identify likely personal columns. Set the field threshold deliberately.
3. Select managed entities or add custom patterns. Choose detection-only results when review must precede redaction; choose a transformation action when the output should already be protected.
4. Enable entity detection explicitly in DataBrew profiles. A profile without that configuration does not perform the detection.
5. Route Macie finding events to a Lambda handler when a response needs automation. Lake Formation LF-Tags can express catalog access rules, but tagging and permission grants are separate work from discovery.

| Data or task | Tool | Scope |
|---|---|---|
| Sensitive content already in S3 | Macie discovery job | Findings for objects; one-time or recurring analysis |
| Personal values inside an ETL job | Glue Detect PII | Detection and transformations on job data |
| Text columns in a Data Wrangler flow | Custom transform calling Comprehend | Redaction as a preparation step |
| Likely personal columns in a profile | DataBrew entity detection | Explicitly configured profile analysis |
| Personal entities in English or Spanish documents | Comprehend | Detection or asynchronous redaction |
| Identifying information in clinical text | Comprehend Medical DetectPHI | PHI detection with confidence evaluation |

### Exam cues

- If the question says rare identifiers were missed in sampled fields, think sample coverage and detection threshold, because only enough matches in sampled rows label the column.
- If the question says act when Macie finds sensitive content, think EventBridge and a Lambda handler, because findings are published as events.
- If the question says a profile must identify personal columns, think DataBrew entity configuration, because detection is disabled without it.
- If the question says clinical-text compliance, think DetectPHI with accuracy review, because detection confidence needs evaluation.
- If the question says redact text columns inside a Data Wrangler flow, think a custom transform with Comprehend, because the data is cleaned before later steps use it.

### Remember

- Full-row coverage does not remove false positives; Glue provides detection sensitivity settings.
- Sample percentage and column detection threshold control different parts of field detection.
- LF-Tags and IAM tags are separate mechanisms.
- A Macie finding starts a response workflow; the handler performs the response.

> **Trap:** Sampled field detection can leave a column unlabeled when matches fall below its threshold.

> **Trap:** A catalog tag is not a redaction operation. LF-Tag access depends on matching permission grants.
