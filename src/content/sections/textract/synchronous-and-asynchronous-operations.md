---
title: Synchronous and asynchronous operations
level: associate
order: 20
facts:
  - id: formats
    text: "Amazon Textract accepts JPEG, PNG, PDF and TIFF files; a PDF cannot be password-protected."
    source: https://docs.aws.amazon.com/textract/latest/dg/limits-document.html
  - id: sync
    text: "Textract synchronous operations, such as DetectDocumentText and AnalyzeDocument, take a single-page document and return the result in near real time."
    source: https://docs.aws.amazon.com/textract/latest/dg/sync.html
  - id: async
    text: "Multipage PDF and TIFF documents need the Textract asynchronous operations, which come in Start and Get pairs such as StartDocumentTextDetection and GetDocumentTextDetection."
    source: https://docs.aws.amazon.com/textract/latest/dg/async.html
  - id: async-flow
    text: "A Textract asynchronous job reads the document from an S3 bucket and publishes its completion status to an SNS topic. An SQS queue or a Lambda function can receive that status before the application calls the Get operation."
    source: https://docs.aws.amazon.com/textract/latest/dg/api-async.html
  - id: async-results
    text: "Textract keeps asynchronous results for 7 days in a bucket it owns, unless OutputConfig names one of your S3 buckets."
    source: https://docs.aws.amazon.com/textract/latest/dg/api-async.html
  - id: limits
    text: "Textract synchronous operations accept files up to 10 MB, with one page for PDF and TIFF. Asynchronous operations accept PDF and TIFF files up to 500 MB and 3,000 pages."
    source: https://docs.aws.amazon.com/textract/latest/dg/limits-document.html
  - id: id-normalized
    text: "AnalyzeID returns normalized field names, so a driver's license number and a passport number both come back as DOCUMENT_NUMBER."
    source: https://docs.aws.amazon.com/textract/latest/dg/identitydocumentfields.html
  - id: id-scope
    text: "AnalyzeID supports only U.S. passports and U.S. driver's licenses."
    source: https://docs.aws.amazon.com/textract/latest/dg/limits-document.html
cards:
  - id: textract-006
    q: "An application calls the Amazon Textract DetectDocumentText operation on a 40-page PDF and gets an error. What should it use?"
    a: "The asynchronous StartDocumentTextDetection operation, with the PDF in Amazon S3.\nSynchronous operations take one page."
    facts: [sync, async, async-flow, limits]
  - id: textract-007
    q: "A mobile app photographs a one-page receipt and must show the extracted text within seconds. Which kind of Amazon Textract operation fits?"
    a: "A synchronous one.\nIt handles a single page and returns the result in near real time."
    facts: [sync]
  - id: textract-008
    q: "A pipeline starts thousands of Amazon Textract asynchronous jobs. How can it learn that a job is done without polling the Get operation in a loop?"
    a: "Use the completion status that Textract publishes to an SNS topic.\nA Lambda function or an SQS queue subscribed to the topic starts the next step."
    facts: [async-flow]
  - id: textract-009
    q: "A sign-up form accepts U.S. driver's licenses and U.S. passports, which label their numbers differently. Must the application map the labels returned by Amazon Textract AnalyzeID?"
    a: "No. AnalyzeID normalizes the field names, and both numbers come back as `DOCUMENT_NUMBER`."
    facts: [id-normalized, id-scope]
  - id: textract-010
    q: "Results of an Amazon Textract asynchronous job must stay available for a year. Is the default storage enough?"
    a: "No. Textract keeps them for 7 days.\nSet OutputConfig to write them to your own S3 bucket."
    trap: true
    facts: [async-results]
  - id: textract-011
    q: "Can Amazon Textract AnalyzeID extract fields from any country's identity card?"
    a: "No. It supports U.S. passports and U.S. driver's licenses only."
    trap: true
    facts: [id-scope]
---
Amazon Textract has two ways to call the same extraction. Synchronous operations answer at once for one page. Asynchronous operations run a job for documents with many pages.

### How it works

1. Put the document in Amazon S3 and call a Start operation, such as `StartDocumentTextDetection`.
2. Textract processes the pages and publishes the completion status to an SNS topic.
3. A Lambda function or a consumer of an SQS queue receives the status and calls the matching Get operation.
4. Results stay in a Textract bucket for 7 days, or go to your bucket when you set `OutputConfig`.

| Need | Operation type | Limit |
|---|---|---|
| One page, answer right away | Synchronous | 10 MB, 1 page |
| Multipage PDF or TIFF | Asynchronous | 500 MB, 3,000 pages |

For identity documents, `AnalyzeID` is synchronous and gives the same field name to the same concept on different documents.

### Exam cues

- If the question says a long PDF or a large batch of scans, think Textract asynchronous operations with SNS, because synchronous operations take a single page.
- If the question says an immediate answer for one page, think synchronous operations, because they return in near real time.
- If the question says compare IDs that use different labels, think AnalyzeID, because its field names are normalized.

### Remember

- Formats: JPEG, PNG, PDF, TIFF.
- Synchronous: 10 MB and 1 page. Asynchronous PDF and TIFF: 500 MB and 3,000 pages.
- Asynchronous results: 7 days by default.
- AnalyzeID: U.S. passports and U.S. driver's licenses.

> **Trap:** A longer client timeout does not make a synchronous call accept a multipage PDF. The document needs a Start operation.
