---
title: Choosing a Textract API
level: associate
order: 20
facts:
  - id: detect
    text: DetectDocumentText returns the lines and words of a document and where they are, and StartDocumentTextDetection is its asynchronous form.
    source: https://docs.aws.amazon.com/textract/latest/dg/how-it-works-detecting.html
  - id: features
    text: AnalyzeDocument returns extra results only for the feature types you request, such as TABLES, FORMS, QUERIES and LAYOUT, where QUERIES finds what a natural language question asks for, and it can also detect signatures.
    source: https://docs.aws.amazon.com/textract/latest/dg/how-it-works-analyzing.html
  - id: price
    text: Textract is billed per page by API and feature, and Layout is free when combined with Forms, Tables or Queries.
    source: https://aws.amazon.com/textract/pricing/
  - id: queries
    text: Textract Queries cannot extract entire tables, or whole rows or columns of them.
    source: https://docs.aws.amazon.com/textract/latest/dg/bestqueries.html
  - id: query-limit
    text: Textract sets a quota of 15 queries per page for synchronous operations and 30 for asynchronous operations.
    source: https://docs.aws.amazon.com/textract/latest/dg/limits-document.html
  - id: adapters
    text: Adapters trained on your own annotated documents customize Queries results and are referenced by AnalyzeDocument or StartDocumentAnalysis.
    source: https://docs.aws.amazon.com/textract/latest/dg/textract-using-adapters.html
  - id: identity
    text: AnalyzeID extracts information from identity documents issued by the US government, such as passports and driver's licenses, with standardized key names.
    source: https://docs.aws.amazon.com/textract/latest/dg/how-it-works-identity.html
  - id: sync
    text: Synchronous Textract operations take single-page documents, with a 10 MB limit.
    source: https://docs.aws.amazon.com/textract/latest/dg/limits-document.html
  - id: async
    text: Multipage PDF or TIFF files need asynchronous Start operations on a document in Amazon S3, with completion published to an Amazon SNS topic.
    source: https://docs.aws.amazon.com/textract/latest/dg/api-async.html
  - id: rekognition
    text: Rekognition DetectText reads text in images and video, up to 100 words per image or frame.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/text-detection.html
  - id: confidence
    text: Textract returns confidence scores, and results below your threshold can be discarded or sent for human review.
    source: https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html
  - id: throttle
    text: Exceeding the transactions-per-second quota makes Textract throttle calls, which you handle with automatic retries and backoff.
    source: https://docs.aws.amazon.com/textract/latest/dg/handling-errors.html
cards:
  - id: textract-015
    q: A pipeline only needs the plain text of single-page scans in Amazon Textract, with no tables or fields. Which call fits?
    a: "**DetectDocumentText**.\nAnalyzeDocument features add work and charges you do not need."
    facts: [detect, features, price]
  - id: textract-016
    q: A field sits in a different place on each vendor's document. Which Amazon Textract feature finds it from a plain question?
    a: "**Queries** in AnalyzeDocument or StartDocumentAnalysis."
    facts: [features]
  - id: textract-017
    q: A team wants one Amazon Textract query to return a whole table with all its rows. Will it work?
    a: "**No.** Queries do not extract whole tables.\nRequest the `TABLES` feature."
    trap: true
    facts: [queries, features]
  - id: textract-018
    q: Amazon Textract Queries often answer wrongly on a company's own form layout. What improves them without building a model from scratch?
    a: "A trained **adapter** for Queries, built from annotated samples."
    facts: [adapters]
  - id: textract-019
    q: A 40-page PDF must be processed by Amazon Textract. Can a synchronous call take it?
    a: "**No.** Synchronous calls take one page.\nStore it in S3 and use a `Start` operation with an SNS notification."
    trap: true
    facts: [sync, async]
  - id: textract-020
    q: An app must read US driver's licenses and passports and get the same key names for both. Which Amazon Textract API fits?
    a: "**AnalyzeID**."
    facts: [identity]
  - id: textract-012
    q: An application reads the few words on street signs in photos. Is Amazon Textract or Amazon Rekognition the better fit?
    a: "**Rekognition DetectText**, for short text in images.\nTextract is for documents."
    facts: [rekognition]
  - id: textract-013
    q: Some values that Amazon Textract extracts feed payments. How should uncertain ones be handled?
    a: "Set a **confidence threshold** and send results below it to a person."
    facts: [confidence]
  - id: textract-014
    q: A burst of uploads makes Amazon Textract calls fail with throttling. What should the client do?
    a: "Retry with **exponential backoff**.\nThe calls exceeded the transactions-per-second quota."
    facts: [throttle]
---
Textract has several APIs, and the right one depends on what you need back and how long the document is. Ask for the least that answers the question.

### How it works

| Need | Use |
|---|---|
| Lines and words | DetectDocumentText |
| Key-value pairs, tables, layout, signatures | AnalyzeDocument with feature types |
| A specific value wherever it sits | Queries, with adapters for your own forms |
| Invoices and receipts | AnalyzeExpense |
| US identity documents | AnalyzeID |
| Mortgage packages | Analyze Lending |
| Short text in photos or video | Rekognition, not Textract |

1. Single page: call the synchronous API.
2. Many pages: put the file in S3, start a job, receive the SNS message, get the results.
3. Read the blocks and check confidence.
4. Send doubtful results to a person.

### Exam cues

- If the question says only the text, think DetectDocumentText.
- If the question says multipage PDF, think asynchronous operations.
- If the question says varying position of a field, think Queries.
- If the question says text in a street photo, think Rekognition.

### Remember

- Synchronous: one page.
- Queries per page: 15 synchronous, 30 asynchronous.
- Rekognition: up to 100 words per image.

> **Trap:** Queries answer questions about values. They do not return whole tables.
