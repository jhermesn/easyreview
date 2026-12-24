---
title: "Blueprint fields, API limits and Region routing"
level: professional
order: 30
facts:
  - id: idp
    text: "Intelligent document processing (IDP) covers classifying, extracting, normalizing and validating document content; BDA automates such workflows without separate services to orchestrate."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html
  - id: one-blueprint
    text: "A project takes up to 40 document blueprints but only one image, one audio and one video blueprint."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-custom-output-idp.html
  - id: explicit
    text: "An explicit field holds information that is plainly visible in the document, and an implicit field holds information that must be transformed, such as a number without its dashes."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: table-group
    text: "A blueprint can have table fields with their own columns, groups that collect related fields, and custom types such as an address that several fields can reuse."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: prompt-blueprint
    text: "A blueprint can be generated from a prompt, built field by field or written as JSON; audio blueprints cannot be generated from a prompt."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: field-limits
    text: "A blueprint for the asynchronous API can have up to 100 fields, and one for the synchronous API up to 15."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: sync-limits
    text: "The synchronous InvokeDataAutomation call takes documents of up to 10 pages and 50 MB in PDF, TIFF, JPEG or PNG, with no document splitting."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-limits.html
  - id: async-limits
    text: "The asynchronous API takes documents of up to 500 MB, and up to 3,000 pages with the splitter on, in PDF, TIFF, JPEG, PNG, DOC or DOCX."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-limits.html
  - id: media-formats
    text: "BDA reads images as JPEG or PNG, video in MP4, MOV, AVI, MKV or WEBM containers, and audio as AMR, FLAC, M4A, MP3, Ogg or WAV."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-limits.html
  - id: cris
    text: "BDA requires cross-Region inference: data is stored only in the source Region, but requests and results may be processed in other Regions of the geography, at no extra cost."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-cris.html
  - id: cris-iam
    text: "The IAM policy for BDA names an inference profile; the global profile is opt-in and, for now, only for requests in Asia Pacific (Singapore)."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-cris.html
cards:
  - id: bedrock-data-automation-018
    q: "What does intelligent document processing mean, and which AWS service covers it with the least orchestration?"
    a: "**Classify, extract, normalize and validate** documents automatically.\n**Bedrock Data Automation** does it behind one API. With Textract and a model, you connect the steps yourself."
    facts: [idp]
  - id: bedrock-data-automation-019
    q: "One project in Amazon Bedrock Data Automation needs separate blueprints for three kinds of images. Will it accept them?"
    a: "No. A project has **one image blueprint**, and likewise one for audio and one for video.\nUse several projects. Only documents can have many, up to 40."
    trap: true
    facts: [one-blueprint]
  - id: bedrock-data-automation-020
    q: "A form shows an ID with dashes, and the target system needs digits only. Which kind of Amazon Bedrock Data Automation field is this?"
    a: "An **implicit** field, because the value has to be transformed.\nAn explicit field returns what the page shows."
    facts: [explicit]
  - id: bedrock-data-automation-021
    q: "Every invoice has a list of items with quantity and price, plus two addresses. How should an Amazon Bedrock Data Automation blueprint model them?"
    a: "A **table field** for the items and a **custom type** for the addresses.\nSeparate plain fields cannot hold a varying number of rows."
    facts: [table-group]
  - id: bedrock-data-automation-022
    q: "A web page waits for data from a 4-page PDF processed by Amazon Bedrock Data Automation. Asynchronous job or synchronous call?"
    a: "The **synchronous** `InvokeDataAutomation`, which takes up to 10 pages and 50 MB.\nLonger files or files that need splitting go to the asynchronous API."
    facts: [sync-limits, async-limits]
  - id: bedrock-data-automation-023
    q: "Users upload slide decks for processing by Amazon Bedrock Data Automation. What must the pipeline do first?"
    a: "**Convert them**, for example to PDF.\nAccepted documents are PDF, TIFF, JPEG, PNG, DOC and DOCX."
    facts: [async-limits]
  - id: bedrock-data-automation-024
    q: "Data processed by Amazon Bedrock Data Automation must never leave one Region of a multi-Region geography. Can cross-Region inference be turned off?"
    a: "No, BDA **requires** it. Data is stored in the source Region but may be processed elsewhere in the geography.\nChoose another service if processing is also restricted."
    trap: true
    facts: [cris]
---
A blueprint decides which fields come back. The limits of the two APIs and the Region routing decide whether Bedrock Data Automation (BDA) fits the workload at all.

### How it works

1. Pick a catalog blueprint, or create one from a prompt, by hand or as JSON.
2. Add fields: explicit for visible values, implicit for derived ones, tables for rows.
3. Choose the API by size and by whether someone waits.
4. Allow the inference profile in the IAM policy, because processing may run in another Region.

| | Synchronous | Asynchronous |
|---|---|---|
| Pages per document | 10 | 3,000 with splitting |
| File size | 50 MB | 500 MB |
| DOC and DOCX | No | Yes |
| Splitting | No | Yes |
| Fields per blueprint | 15 | 100 |

### Exam cues

- If the question says classify, extract and validate documents, think intelligent document processing with BDA, because it covers the steps in one service.
- If the question says answer while the user waits, think the synchronous API, because small documents come back in the response.
- If the question says large files with mixed documents, think the asynchronous API, because only it can split.
- If the question says strict single-Region processing, check the inference profile, because BDA routes within its geography.

### Remember

- Blueprints per project: 40 for documents, one each for image, audio and video.
- Explicit: as shown. Implicit: transformed.
- Slide decks are not an accepted format.

> **Trap:** Storage in one Region does not mean processing in one Region. BDA needs cross-Region inference.
