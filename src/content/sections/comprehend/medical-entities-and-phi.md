---
title: Comprehend Medical
level: associate
order: 50
facts:
  - id: operations
    text: "In Comprehend Medical, DetectPHI finds only protected health information (PHI), while DetectEntitiesV2 also finds medical conditions, medication, anatomy, tests, treatments and procedures, and other categories."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-entitiesv2.html
  - id: context
    text: "Entities carry attributes such as dosage, traits from context such as negation, and relationships between an entity and its attributes."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-entitiesv2.html
  - id: icd
    text: "InferICD10CM detects medical conditions and links them to ICD-10-CM codes."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/ontology-icd10.html
  - id: rxnorm
    text: "InferRxNorm detects medications and links them to RxNorm concept identifiers."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/ontology-RxNorm.html
  - id: snomed
    text: "InferSNOMEDCT links medical conditions, anatomy, tests, treatments and procedures to SNOMED CT concepts, and is available to customers in the US."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/ontology-linking-snomed.html
  - id: batch
    text: "For many documents there are asynchronous batch jobs, such as StartPHIDetectionJob and StartEntitiesDetectionV2Job."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-entitiesv2.html
  - id: english-text
    text: "Comprehend Medical analyzes unstructured clinical text and detects medical entities only in US English."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/comprehendmedical-welcome.html
  - id: review
    text: "Detected PHI has confidence scores, does not map one to one to the HIPAA Safe Harbor identifiers, and for compliance uses AWS recommends extra human review or other checks."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/textanalysis-phi.html
  - id: eligible
    text: "Comprehend Medical is a HIPAA eligible service."
    source: https://docs.aws.amazon.com/comprehend-medical/latest/dev/comprehendmedical-welcome.html
  - id: baa
    text: "A Business Associate Addendum (BAA) is the AWS contract required under HIPAA for protected health information; you review and accept it in AWS Artifact."
    source: https://aws.amazon.com/compliance/hipaa-compliance/
  - id: speech
    text: "Amazon Transcribe Medical converts medical speech to text, from live streams or uploaded files, in US English."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-medical.html
  - id: scans
    text: "Amazon Textract extracts text from images and scans of documents."
    source: https://docs.aws.amazon.com/textract/latest/dg/what-is.html
cards:
  - id: comprehend-026
    q: "Clinical notes must be de-identified, and no other medical information is needed. Which Amazon Comprehend Medical operation fits?"
    a: "`DetectPHI`.\nIt looks only for protected health information. `DetectEntitiesV2` returns the other categories too."
    facts: [operations]
  - id: comprehend-027
    q: "A note says \"patient is not taking warfarin\". How does Amazon Comprehend Medical keep this from counting as a current drug?"
    a: "It marks the medication with a **NEGATION** trait.\nRead traits and attributes, not only the entity text."
    trap: true
    facts: [context]
  - id: comprehend-028
    q: "Which Amazon Comprehend Medical operations link conditions to billing diagnosis codes and drugs to standard drug identifiers?"
    a: "`InferICD10CM` for conditions and `InferRxNorm` for medications."
    facts: [icd, rxnorm]
  - id: comprehend-029
    q: "Clinical terms in text, including procedures and anatomy, must be mapped to SNOMED CT concepts with an AWS API. What fits and what limits it?"
    a: "Amazon Comprehend Medical `InferSNOMEDCT`.\nIt is available to customers in the US."
    facts: [snomed]
  - id: comprehend-030
    q: "Scanned referral letters must be analyzed for medical conditions on AWS. Can Amazon Comprehend Medical read them directly?"
    a: "No. Extract the text first, for example with **Amazon Textract**.\nComprehend Medical analyzes text."
    trap: true
    facts: [english-text, scans]
  - id: comprehend-031
    q: "Recorded physician dictation must end up as coded medical data on AWS. Which service comes before Amazon Comprehend Medical?"
    a: "**Amazon Transcribe Medical**.\nIt turns medical speech into the text that Comprehend Medical analyzes."
    facts: [speech, english-text]
  - id: comprehend-032
    q: "A team plans to send patient data to Amazon Comprehend Medical because it is HIPAA eligible. Is that enough for compliance?"
    a: "No. You also need the **BAA**, accepted through AWS Artifact, and your own safeguards and review."
    trap: true
    facts: [eligible, baa, review]
  - id: comprehend-033
    q: "Thousands of clinical notes in S3 need PHI detection with Amazon Comprehend Medical. What do you run?"
    a: "A batch job with `StartPHIDetectionJob`."
    facts: [batch]
---
Amazon Comprehend Medical reads clinical text and returns medical entities, protected health information (PHI) and links to standard code systems.

### How it works

1. Turn scans or speech into text first.
2. Detect PHI, or all entities with their attributes and traits.
3. Link conditions, drugs and other concepts to a code system.
4. Filter by confidence score and have people review what matters.

| Need | Operation |
|---|---|
| Only PHI | `DetectPHI` |
| All medical entities | `DetectEntitiesV2` |
| Diagnosis codes | `InferICD10CM` |
| Drug identifiers | `InferRxNorm` |
| SNOMED CT concepts | `InferSNOMEDCT` |

### Exam cues

- If the question says find or remove patient identifiers in clinical notes, think `DetectPHI`.
- If the question says diagnosis codes, think ICD-10-CM linking.
- If the question says drug names to standard codes, think RxNorm.
- If the question says the input is audio, think Transcribe Medical first.

### Remember

- US English text only.
- Traits such as negation change the meaning of an entity.
- HIPAA eligible is not the same as compliant.

> **Trap:** An entity found in a note is not always a finding about the patient now. Check traits such as negation before using it.
