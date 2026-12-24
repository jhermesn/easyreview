---
title: Projects, blueprints and output
level: associate
order: 10
facts:
  - id: unified
    text: "Bedrock Data Automation (BDA) turns documents, images, video and audio into structured output through one interface, without you orchestrating several models and services."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html
  - id: standard-output
    text: "With no blueprint or project, BDA returns standard output for the file type, such as audio transcripts, video scene summaries and document summaries."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-how-it-works.html
  - id: blueprint
    text: "Custom output uses a blueprint, from the catalog or your own: a list of fields with names, data types and natural language descriptions for extraction, normalization and validation."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: confidence
    text: "Blueprint results can include a confidence score and page number; audio and image blueprints return no confidence score."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html
  - id: project
    text: "A project groups standard output settings (required) and blueprints (optional), and has DEVELOPMENT and LIVE stages so you can test without changing production."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-projects.html
  - id: matching
    text: "A project can hold up to 40 document blueprints and matches each document to one; it can also split a file that contains several documents."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-projects.html
  - id: async
    text: "InvokeDataAutomationAsync processes files from S3 and stores results in S3; you check status with GetDataAutomationStatus, and the request can enable EventBridge notifications."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-using-api.html
  - id: pii
    text: "BDA can detect and redact PII in its JSON results using Amazon Bedrock Guardrails filters; it is off by default and does not change the input files."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-sensitive-data.html
  - id: textract-core
    text: "Amazon Textract Core extracts text, handwriting, forms, tables and layout from document images and scans, and can respond synchronously for single pages."
    source: https://docs.aws.amazon.com/textract/latest/dg/what-is.html
  - id: textract-insights
    text: "Amazon Textract Insights, generally available since November 2026, also uses generative AI and blueprints to split and extract documents, in US East (N. Virginia) and US West (Oregon) only."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/textract-insights-ga/
cards:
  - id: bedrock-data-automation-001
    q: "A pipeline must get structured output from documents, images, audio and video on AWS with as few services to orchestrate as possible. What fits?"
    a: "**Amazon Bedrock Data Automation**.\nOne interface handles all four types."
    facts: [unified]
  - id: bedrock-data-automation-002
    q: "What does Amazon Bedrock Data Automation return for a file sent with no blueprint and no project?"
    a: "**Standard output** for that file type, such as a transcript or summaries."
    facts: [standard-output]
  - id: bedrock-data-automation-003
    q: "Invoices must yield your own field names, with dates rewritten in one format, using Amazon Bedrock Data Automation. What do you define?"
    a: "A **blueprint**.\nEach field has a name, type and a plain language instruction."
    facts: [blueprint]
  - id: bedrock-data-automation-004
    q: "One upload to Amazon Bedrock Data Automation can hold several kinds of documents in a single PDF. How do you process each with the right fields?"
    a: "A **project** with a blueprint per document type and document splitting.\nBDA splits the file and matches each part to a blueprint."
    facts: [matching]
  - id: bedrock-data-automation-005
    q: "How can a team change an Amazon Bedrock Data Automation project and test it while production requests keep the current settings?"
    a: "Edit the **DEVELOPMENT** stage and keep production on **LIVE**."
    facts: [project]
  - id: bedrock-data-automation-006
    q: "An application must be told when a long Amazon Bedrock Data Automation job on a video finishes. What do you use?"
    a: "`InvokeDataAutomationAsync` with **EventBridge** notifications enabled.\nResults are written to S3."
    facts: [async]
  - id: bedrock-data-automation-007
    q: "PII redaction is enabled in Amazon Bedrock Data Automation. Are the original files in S3 redacted too?"
    a: "No. Only the **JSON results** are redacted.\nProtect the source files separately."
    trap: true
    facts: [pii]
  - id: bedrock-data-automation-008
    q: "You only need the text and table cells of single-page scans, returned at once. Amazon Textract Core or Amazon Bedrock Data Automation?"
    a: "**Amazon Textract Core**.\nIt extracts text and tables and can answer synchronously. BDA adds value for derived fields and mixed media."
    facts: [textract-core, unified]
---
Bedrock Data Automation (BDA) is one managed API that turns unstructured files into structured data. You take the standard output, or describe the fields you want in a blueprint.

### How it works

1. Optionally create a project with output settings and blueprints.
2. Call `InvokeDataAutomationAsync` with the file in S3.
3. BDA picks the matching blueprint and writes the results to S3.
4. Check the status or react to the EventBridge notification.

| Need | Choose |
|---|---|
| Text, forms and tables from scans | Textract Core |
| Your own fields, mixed media, summaries | Bedrock Data Automation |
| Generative extraction for documents inside Textract | Textract Insights, in its two Regions |

### Exam cues

- If the question says documents, audio and video through one service, think Bedrock Data Automation.
- If the question says custom fields described in plain language, think a blueprint.
- If the question says several document types in one file, think a project with several blueprints and splitting.
- If the question says only text and tables from scanned pages, think Textract.

### Remember

- A blueprint defines custom output; a project groups settings and blueprints.
- Up to 40 document blueprints in a project.
- PII redaction is off by default and leaves inputs unchanged.

> **Trap:** A project with blueprints still returns standard output too. Custom output adds to it.
