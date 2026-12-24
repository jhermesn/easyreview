---
title: "Structured text, change signals and self-built indexing"
level: professional
order: 57
facts:
  - id: markdown-out
    text: "Amazon Textract Insights returns each document as Markdown and HTML that can go straight into a prompt, while the Textract Core APIs return linked blocks that you assemble yourself."
    source: https://docs.aws.amazon.com/textract/latest/dg/insights-compared-core.html
  - id: bda-format
    text: "Bedrock Data Automation standard output for documents gives text with Markdown by default, and can also give plain text, HTML and CSV for tables."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html
  - id: headings
    text: "Clear headings and subheadings help a RAG application understand how a document is structured and extract information from it."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/writing-best-practices-rag/best-practices.html
  - id: header-split
    text: "An AWS example uses Textract layout elements to start a new chunk at each section header, saves the chunks to S3 and ingests them with the no chunking option."
    source: https://aws.amazon.com/blogs/machine-learning/accelerate-performance-using-a-custom-chunking-mechanism-with-amazon-bedrock/
  - id: own-logic
    text: "With the no chunking option and a transformation Lambda function, a knowledge base splits files by your own rules during ingestion."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html
  - id: webhook
    text: "A webhook tells you at once about an event in another system, and a Lambda function URL or API Gateway can receive it."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-webhook-tutorial.html
  - id: schedule
    text: "EventBridge Scheduler is a serverless scheduler that can invoke more than 270 AWS services on the schedules you set."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html
  - id: custom-source
    text: "Documents sent to a custom data source with the direct ingestion operations need no sync."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html
  - id: start-job
    text: "StartIngestionJob starts a sync of a data source."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
  - id: s3-lambda-index
    text: "New objects in S3 can trigger a Lambda function that runs your code and indexes the data in an OpenSearch Service domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-s3-lambda.html
  - id: invoke-embed
    text: "InvokeModel is used to generate embeddings as well as text and images."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/apis.html
cards:
  - id: bedrock-knowledge-bases-095
    q: "Text taken from reports by plain OCR goes into an Amazon Bedrock prompt, and the model mixes up sections and table cells. What should change before the prompt?"
    a: "Rebuild the structure as **Markdown or HTML**.\nTextract Insights and Bedrock Data Automation can return it; plain text loses headings and tables."
    facts: [markdown-out, bda-format, headings]
  - id: bedrock-knowledge-bases-096
    q: "Chunks for an Amazon Bedrock knowledge base must follow the headings of long manuals, whatever their length. Which design does this?"
    a: "**Mark or split at each heading yourself**, then ingest with no chunking.\nA transformation Lambda function can also split at the markers during ingestion."
    facts: [header-split, own-logic]
  - id: bedrock-knowledge-bases-097
    q: "A partner system has no S3 bucket but can call a URL when an article changes. How does the change reach an Amazon Bedrock knowledge base without a fixed schedule?"
    a: "The **webhook** calls a Lambda function that fetches the article.\nIt sends it to a custom data source, or stores it in S3 and starts an ingestion job."
    facts: [webhook, custom-source, start-job]
  - id: bedrock-knowledge-bases-098
    q: "A source for an Amazon Bedrock knowledge base offers neither events nor webhooks. What is the change signal?"
    a: "A **scheduled poll**: EventBridge Scheduler starts a function that asks for changes since the last run.\nPolling is as fresh as its interval, so prefer a webhook when one exists."
    facts: [schedule]
  - id: bedrock-knowledge-bases-099
    q: "A team must control every step from file to vector and will not use Amazon Bedrock Knowledge Bases. What does the pipeline look like?"
    a: "S3 event, **Lambda**, an embedding model through InvokeModel, then a write to the **OpenSearch** vector index.\nParsing, retries, deletes and re-embedding are now yours to build."
    facts: [s3-lambda-index, invoke-embed]
  - id: bedrock-knowledge-bases-100
    q: "Does a document that a function sends to a custom data source of an Amazon Bedrock knowledge base wait for the next sync?"
    a: "No. Direct ingestion into a **custom data source** needs no sync.\nWith an S3 data source, keep the bucket up to date as well."
    trap: true
    facts: [custom-source]
---
A managed connector with a sync is the default. This section is for the cases it does not cover: text that has lost its structure, sources that give no S3 event, and pipelines you must own from file to vector.

### How it works

1. A signal says that something changed: an S3 event, a webhook or a scheduled poll.
2. A function fetches the item and turns it into Markdown or HTML, so headings and tables survive.
3. Split at the headings if the built-in strategies cut in the wrong places.
4. Hand the result to the knowledge base, or embed and index it yourself.

| Source offers | Signal |
|---|---|
| Files in S3 | S3 event |
| Calls to a URL | Webhook to Lambda or API Gateway |
| Only an API to read | EventBridge Scheduler and a polling function |

| Pipeline | You build | Fits |
|---|---|---|
| Knowledge base with sync | Nothing | Supported sources and strategies |
| Knowledge base with custom data source | Fetch and transform | Unusual sources, managed index |
| S3, Lambda, embedding model, OpenSearch | Everything | Full control of index and mapping |

### Exam cues

- If the question says headings or tables are lost before the prompt, think Markdown or HTML output, because plain text drops them.
- If the question says chunks must follow document sections, think a split at headings with no chunking, because built-in sizes ignore your markers.
- If the question says update as soon as the partner system changes, think webhook, because a schedule waits for its next run.
- If the question says least operational work, think a knowledge base, because a self-built pipeline has to handle deletes and failures too.

### Remember

- Bedrock Data Automation document text: Markdown by default.
- Custom data source: direct ingestion, no sync.

> **Trap:** A webhook or an S3 event only says that something changed. Without an ingestion call, the index stays old.
