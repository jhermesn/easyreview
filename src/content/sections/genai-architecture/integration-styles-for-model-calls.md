---
title: Integration styles for model calls
level: professional
order: 10
facts:
  - id: stream-rest
    text: With response transfer mode STREAM, a REST API proxy integration sends the response before it is complete, which lowers time to first byte and allows streaming for up to 15 minutes.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
  - id: batch-s3
    text: Bedrock batch inference takes many prompts from files in S3, processes them asynchronously and writes the responses to S3; provisioned models are not supported.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: aws-integration
    text: An API Gateway AWS integration can expose AWS service actions directly, and you configure the request and response mappings.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-integration-types.html
  - id: sfn-s3
    text: The Step Functions optimized InvokeModel integration accepts an inline body of up to 256 KiB and can read input from S3 and write output to S3.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
  - id: sfn-duration
    text: Step Functions Standard Workflows can run for up to one year and Express Workflows for up to five minutes.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - id: lambda-billing
    text: Lambda event functions are priced by the number of requests and by the duration the code runs, in GB-seconds.
    source: https://aws.amazon.com/lambda/pricing/
  - id: queue-buffer
    text: The Generative AI Lens advises considering a queue between applications and models, so that throughput limits do not cause requests to be denied or dropped.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genrel01-bp01.html
  - id: sqs-concurrency
    text: The maximum concurrency setting of an SQS event source mapping, from 2 to 1,000, limits how many instances of the Lambda function that queue can invoke.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html
  - id: acl-pattern
    text: An anti-corruption layer is a mediation layer that translates the model of one system to another, so callers do not have to change.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/acl.html
  - id: kb-sync
    text: After files change in a knowledge base data source you must sync it, and the sync processes only added, modified or deleted documents.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
  - id: bedrock-or-sagemaker
    text: In a multi-tenant AI platform, Bedrock suits most general-purpose applications, SageMaker AI suits extensive customization or specialized pipelines, and a common inference interface hides which one serves a request.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/multi-tenant-generative-ai-platform-scenario.html
  - id: cost-units
    text: Managed models on Bedrock charge for input and output tokens, while self-hosted models on EC2 or SageMaker AI endpoints charge for uptime.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html
  - id: sqs-decouple
    text: "Amazon SQS decouples producers from consumers; a message stays in the queue while it is processed, and the consumer deletes it afterwards."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html
  - id: loose-coupling
    text: "Loose coupling through a queue, a stream or a workflow keeps a failure in one component from affecting the ones that depend on it."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp02.html
cards:
  - id: genai-architecture-001
    q: An API must pass a request body straight to an Amazon Bedrock model, with no validation, prompt building or other logic. Is an AWS Lambda function required?
    a: "No. An **API Gateway AWS integration** can call the service action.\nYou configure the mappings. Add a function when there is real logic."
    facts: [aws-integration]
  - id: genai-architecture-002
    q: An AWS Lambda function calls a slow Amazon Bedrock model and only waits for the answer before saving it. What design stops paying for the wait?
    a: "Let a **Step Functions** task call the model.\nLambda bills the duration your code runs, waiting included."
    facts: [lambda-billing, sfn-s3]
  - id: genai-architecture-003
    q: A workflow sends a document of several megabytes to an Amazon Bedrock model from AWS Step Functions. How should the data travel?
    a: "Through **S3**: give the task input and output S3 locations.\nAn inline body is limited to 256 KiB."
    facts: [sfn-s3]
  - id: genai-architecture-004
    q: A chain of Amazon Bedrock calls can take 12 minutes and nobody waits on the connection. Is a Step Functions Express Workflow a fit?
    a: "No. Express runs for up to **five minutes**.\nUse a Standard Workflow."
    facts: [sfn-duration]
    trap: true
  - id: genai-architecture-006
    q: A legacy system cannot change its data format, and new Amazon Bedrock features need its records. What goes between them?
    a: "A **translation layer** (anti-corruption layer) behind an API or event.\nThe old system keeps its contract and stays the source of truth."
    facts: [acl-pattern]
  - id: genai-architecture-007
    q: Records change in the source files of an Amazon Bedrock knowledge base, but answers still use old content. What is missing?
    a: "A **sync** of the data source.\nIt processes only added, modified and deleted documents."
    facts: [kb-sync]
  - id: genai-architecture-008
    q: A company uses general foundation models and also a specialized model that needs its own training loop. Must it pick only Amazon Bedrock or only Amazon SageMaker AI?
    a: "No. Use **both** behind one internal interface.\nBedrock for general models, SageMaker AI for specialized work."
    facts: [bedrock-or-sagemaker]
    trap: true
  - id: genai-architecture-009
    q: A model hosted on an Amazon SageMaker AI endpoint gets very few requests. Does its cost fall with the number of tokens, as on Amazon Bedrock?
    a: "**No**. A self-hosted endpoint is charged for **uptime**.\nBedrock managed models charge per input and output token."
    facts: [cost-units]
    trap: true
  - id: genai-architecture-010
    q: A company must run one Amazon Bedrock model over a large set of stored prompts, with no user waiting. Which call style fits?
    a: "**Batch inference**: input files in S3, results in S3.\nIt is asynchronous and does not support provisioned models."
    facts: [batch-s3]
  - id: genai-architecture-072
    q: "Answers from an Amazon Bedrock model must be written to an external ticket system that is often down. How do you avoid calling the model again after each failed write?"
    a: "Put the **finished answer in an SQS queue**, and let a consumer write it to the ticket system.\nA failed write is retried from the queue; the answer already exists."
    facts: [sqs-decouple, loose-coupling]
---
An integration style is the way a request reaches a model and the answer comes back. The choice depends on who waits, for how long, how many requests arrive and where the data is.

### How it works

1. Ask who waits. A person reading wants streaming. A program that needs a short answer can call synchronously.
2. Ask how long. Long work moves off the open connection to a workflow, a queue or a job.
3. Ask how much. Estimate requests, input and output tokens and the peak, then compare with quota and price.
4. Ask where the data is. Large input and output travel as S3 references.

| Situation | Style |
| --- | --- |
| Short answer inside the timeout | Synchronous call |
| A person reads as it is written | Streaming |
| Long or bursty work | Queue and worker |
| Reaction to a data change | Event |
| Large set with no one waiting | Batch inference |

### Exam cues

- If the question says no logic between the API and the model, think direct service integration, because a function adds code to run and pay for.
- If it says validate, build the prompt or log in a custom way, think Lambda, because a direct integration only maps.
- If it says the function mostly waits, think Step Functions, a container or an asynchronous design, because Lambda bills duration.
- If it says peaks throttle the model, think a queue with limited consumer concurrency.
- If it says the target system is slow or down, think a queue after the model, because the answer waits there and is not generated again.
- If it says a legacy system cannot change, think an adapter in front of it.

### Remember

- REST API streaming: up to 15 minutes.
- Step Functions InvokeModel: 256 KiB inline, S3 for more.
- Express: five minutes. Standard: one year.
- SQS maximum concurrency: 2 to 1,000.
- Bedrock: tokens. Self-hosted endpoint: uptime.

> **Trap:** Asynchronous does not mean batch. A queue serves single requests as they arrive. Batch inference is a job over files.
