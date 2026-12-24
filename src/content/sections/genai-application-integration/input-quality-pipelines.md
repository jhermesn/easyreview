---
title: "Improving input before inference"
level: professional
order: 40
facts:
  - id: validation
    text: "API Gateway request validation for REST APIs checks required parameters and a JSON Schema model, and rejects failures with 400 before the backend is called."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html#api-gateway-method-request-validation
  - id: glue-dq
    text: "AWS Glue Data Quality applies rules written in DQDL to Data Catalog tables and to data in Glue ETL pipelines."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html#glue-data-quality
  - id: glue-quarantine
    text: "Glue Data Quality can identify the records that lowered a quality score, so they can be quarantined and fixed."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html#glue-data-quality
  - id: wrangler
    text: "SageMaker Data Wrangler, now part of SageMaker Canvas, imports, cleans and transforms datasets for machine learning with little or no code."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html#data-wrangler
  - id: custom-metrics
    text: "Applications can publish custom CloudWatch metrics with dimensions, with PutMetricData or the embedded metric format."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#publishingMetrics
  - id: entities
    text: "Comprehend detects entities such as dates, places, persons and commercial items, each with a confidence score that can be used to filter."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html#how-entities
  - id: dlq
    text: "An SQS dead-letter queue receives messages that were not processed after maxReceiveCount receives."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html#sqs-dead-letter-queues
  - id: doc-name
    text: "The name of a Converse document block is open to prompt injection, so AWS recommends a neutral name."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_DocumentBlock.html#API_runtime_DocumentBlock
  - id: s3-trigger
    text: "An S3 trigger runs a Lambda function each time an object is added to the bucket."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-s3-example.html
  - id: job-overhead
    text: "AWS Glue jobs of version 2.0 and later are billed for at least 1 minute."
    source: https://aws.amazon.com/glue/pricing/
  - id: processing-start
    text: "A SageMaker Processing job launches compute instances for the job and releases them when it ends."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html
  - id: language
    text: "Amazon Comprehend can determine the dominant language of a text."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html
  - id: pii-realtime
    text: "Comprehend can locate PII in a single document in real time, in English or Spanish text."
    source: https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html
cards:
  - id: genai-application-integration-031
    q: "Requests to a model API often lack fields or have the wrong shape. Where can an Amazon API Gateway REST API reject them before tokens are used?"
    a: "Request validation with required parameters and a JSON Schema model. It returns 400 without calling the backend."
    facts:
      - validation
  - id: genai-application-integration-032
    q: "A nightly table feeds summaries written by a model, and bad rows must be found before the run. Which service checks data at rest with rules?"
    a: "AWS Glue Data Quality, with DQDL rules on the Data Catalog table or in the ETL job."
    facts:
      - glue-dq
  - id: genai-application-integration-033
    q: "A Glue pipeline prepares records for a model, and a few bad records should not stop the good ones. What should happen to them?"
    a: "Identify them with Glue Data Quality and write them to a quarantine location with the reason. Continue with the rest."
    facts:
      - glue-quarantine
  - id: genai-application-integration-034
    q: "A data scientist must clean and reshape a training dataset visually, with little code. Is that a job for a Lambda function per record?"
    a: "No. Use SageMaker Data Wrangler in SageMaker Canvas for dataset preparation.\nLambda fits checks on single requests."
    trap: true
    facts:
      - wrangler
  - id: genai-application-integration-035
    q: "A team wants to know when more inputs start being rejected before a model call, and why. What should the validator emit?"
    a: "A custom CloudWatch metric with the reject reason as dimension, then an alarm on a change."
    facts:
      - custom-metrics
  - id: genai-application-integration-036
    q: "Support emails mention products, dates and places in free text, and answers from a model vary. Which managed step gives these as fields for the prompt?"
    a: "Amazon Comprehend entity detection. Keep only entities above a chosen confidence score."
    facts:
      - entities
  - id: genai-application-integration-037
    q: "A queue of texts is sent to a model, and some texts fail every time and block progress. What should the queue have?"
    a: "A dead-letter queue with a `maxReceiveCount`, so they are set aside for review."
    facts:
      - dlq
  - id: genai-application-integration-038
    q: "Users upload files that the application passes to an Amazon Bedrock model with their original file names. What risk does the name carry?"
    a: "Prompt injection, because the model may read the name as instructions. Pass a neutral name."
    trap: true
    facts:
      - doc-name
  - id: genai-application-integration-070
    q: "Small files arrive in S3 all day and each must be checked within seconds before a model uses it. A Lambda function or an AWS Glue job for each file?"
    a: "A **Lambda function** started by the S3 event.\nA Glue or SageMaker Processing job has start-up time, and Glue bills at least 1 minute. Use them for larger batches."
    facts: [s3-trigger, job-overhead, processing-start]
  - id: genai-application-integration-071
    q: "Uploaded texts come in several languages and may hold personal data. What can a function between S3 and an Amazon Bedrock model call to handle both?"
    a: "**Amazon Comprehend**, to detect the language and locate PII, then redact or route the text.\nThe same step works for knowledge base files and for uploads that go into a prompt."
    facts: [language, pii-realtime]
---

A model cannot repair what it never gets right: empty, duplicated, stale or messy input gives poor answers and still costs tokens. Check and normalize first, and reject early with a clear message.

### How it works

1. Validate shape, size, language, encoding, duplicates and age of the data.
2. Normalize Unicode, spaces, dates and units, and strip HTML, repeated headers and signatures.
3. Extract fields such as product or date, and pass them in the prompt.
4. Send bad records aside with the reason and continue with the good ones.
5. Count rejects by reason, and keep a step only if evaluation shows it helps, because each adds latency.

| Input | Tool |
| --- | --- |
| Single API request | API Gateway validation, then Lambda |
| Tables at rest or in ETL | Glue Data Quality |
| Dataset preparation for ML | Data Wrangler |
| Entities in free text | Comprehend |
| Steady flow of small files | S3 event and Lambda |
| Language, PII | Comprehend, called from Lambda |

A small model can rewrite messy text into a fixed form. Keep the original, because a rewrite can lose or invent facts.

### Exam cues

- If the question says rules on tables before use, think Glue Data Quality.
- If the question says reject bad requests with no code, think request validation.
- If the question says reduce failed records without stopping the batch, think quarantine.
- If the question says consistent extraction of dates and names, think Comprehend entities.

### Remember

- Request validation returns 400 before the integration.
- Comprehend entities carry a confidence score.
- Dead-letter queues take messages after `maxReceiveCount` receives.

> **Trap:** A rewritten input is not the source. Store the original and check that the rewrite did not add facts.
