---
title: FHIR data stores
level: associate
order: 10
facts:
  - id: what
    text: AWS HealthLake stores, analyzes and shares health data in the FHIR R4 standard, and is HIPAA eligible.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/what-is.html
  - id: import
    text: HealthLake imports FHIR R4 data in bulk from Amazon S3; data in another format must be converted to FHIR R4 first.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/importing-fhir-data.html
  - id: transform-agent
    text: A Data Transformation Agent that converts C-CDA and CSV data into FHIR R4 was released in preview in July 2026.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/releases.html
  - id: rest
    text: Applications create, read, update, delete and search HealthLake resources through FHIR R4 RESTful API interactions.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/managing-fhir-resources.html
  - id: nlp
    text: HealthLake integrated medical NLP, off by default and enabled through an AWS Support case, reads DocumentReference text with Amazon Comprehend Medical and adds results such as Condition and Observation resources.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/integrated-medical-nlp.html
  - id: athena
    text: HealthLake keeps an Apache Iceberg table for each FHIR resource type that engines such as Athena read in place, with access governed by Lake Formation.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/integrating-analytics.html
  - id: export
    text: HealthLake exports data in bulk with FHIR $export as NDJSON files in an Amazon S3 bucket.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/reference-fhir-operations-export.html
  - id: smart
    text: A SMART on FHIR enabled data store authenticates and authorizes requests through a third-party authorization server.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/reference-smart-on-fhir.html
  - id: kms
    text: HealthLake encrypts data at rest by default, supports customer managed KMS keys and does not allow the encryption setting to change after the data store is created.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/encryption-at-rest.html
  - id: review
    text: HealthLake is not a substitute for medical advice, diagnosis or treatment, and clinical use requires review by trained medical professionals.
    source: https://docs.aws.amazon.com/healthlake/latest/devguide/what-is.html
  - id: imaging
    text: AWS HealthImaging is the service to store, analyze and share medical images at petabyte scale.
    source: https://docs.aws.amazon.com/healthimaging/latest/devguide/what-is.html
  - id: comprehend-medical
    text: Amazon Comprehend Medical detects medical information, including protected health information, in English clinical text.
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/comprehendmedical-welcome.html
cards:
  - id: healthlake-001
    q: A hospital group needs a managed store where applications exchange and query whole patient records in a healthcare standard. Which AWS service fits?
    a: "AWS HealthLake.\nIt stores FHIR R4 data and offers FHIR APIs."
    facts: [what, rest]
  - id: healthlake-003
    q: Clinical notes are loaded into AWS HealthLake, but no conditions are extracted from them. What is a likely reason?
    a: "Integrated NLP is off by default.\nTurn it on through an AWS Support case."
    trap: true
    facts: [nlp]
  - id: healthlake-004
    q: Legacy records in another format must go into AWS HealthLake with a bulk import. What has to happen first?
    a: "Convert them to FHIR R4.\nThe bulk import takes FHIR R4 files from Amazon S3."
    facts: [import]
  - id: healthlake-005
    q: Analysts want to query AWS HealthLake data with SQL without copying it out. How?
    a: "With Amazon Athena on the Iceberg tables.\nLake Formation grants control who can read them."
    facts: [athena]
  - id: healthlake-006
    q: A machine learning team needs a bulk copy of AWS HealthLake resources as files for model training. What should it use?
    a: "FHIR `$export` to Amazon S3.\nIt writes NDJSON files."
    facts: [export]
  - id: healthlake-007
    q: A third-party clinical app must access AWS HealthLake through the healthcare OAuth framework, not IAM users. Which data store setting fits?
    a: "SMART on FHIR.\nA third-party authorization server authorizes the requests."
    facts: [smart]
  - id: healthlake-008
    q: An existing AWS HealthLake data store uses the default encryption key and must now use a customer managed KMS key. Can the setting be edited?
    a: "No. Encryption settings cannot change after creation."
    trap: true
    facts: [kms]
---
AWS HealthLake is a managed store for health records in FHIR, a standard that describes patients, conditions, medications and more as resources.

### How it works

1. Create a data store and choose its authorization and encryption.
2. Load records by bulk import from Amazon S3 or through FHIR API calls.
3. Optionally turn on integrated NLP to turn clinical notes into structured resources.
4. Search with FHIR requests or query with SQL.
5. Export to Amazon S3 for exchange or model training.

| Need | Choose |
|---|---|
| Store, exchange and query patient records | HealthLake |
| Extract medical facts from text only | Comprehend Medical |
| Store and view medical images | AWS HealthImaging |

For machine learning, exported records can supply features. If training does not need identities, de-identify first. Comprehend Medical can help find protected health information.

### Exam cues

- If the question says FHIR, think HealthLake.
- If the question says entities from clinical text only, think Comprehend Medical.
- If the question says SQL over health records with fine access control, think Athena with Lake Formation.
- If the question says medical images, think HealthImaging.

### Remember

- FHIR R4; HIPAA eligible.
- Integrated NLP is off by default.
- Encryption choice is fixed at creation.
- Results support people; they do not diagnose.

> **Trap:** HealthLake is not only a text extractor. If the task is just to read notes, Comprehend Medical is the smaller answer.
