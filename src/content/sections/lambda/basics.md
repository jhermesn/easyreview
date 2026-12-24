---
title: "Lambda basics"
level: foundational
order: 5
facts:
  - id: serverless
    text: "AWS Lambda runs code without provisioning or managing servers; AWS handles capacity, scaling and patching."
    source: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html#welcome
  - id: triggers
    text: "A Lambda function runs in response to events or API calls from triggers such as API Gateway, Amazon S3, Amazon SQS and EventBridge."
    source: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html#welcome
  - id: serverless-2
    text: AWS Lambda runs code without servers to provision or manage; AWS handles server maintenance, capacity provisioning and scaling, and you pay only for the resources used.
    source: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
  - id: triggers-2
    text: Other AWS services, such as Amazon S3 and Amazon DynamoDB, can invoke Lambda functions with events.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-services.html
  - id: edge
    text: Lambda@Edge runs Lambda functions at AWS locations closer to CloudFront viewers.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-at-the-edge.html
  - id: edge-events
    text: Lambda@Edge runs functions for CloudFront events without requiring customers to manage servers.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-at-the-edge.html
  - id: image-ecr
    text: A Lambda function can use a container image stored in an Amazon ECR repository in the same Region.
    source: https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-create
  - id: five-minute-task
    text: "A five-minute job fits within Lambda's configurable function timeout; set the timeout high enough for the expected work."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html#configuration-timeout
  - id: configured-runtime
    text: "A Lambda function uses a selected runtime for its language, and Lambda invokes it inside an isolated execution environment."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
  - id: billing-dimensions
    text: "AWS Lambda Event Functions are priced by the number of requests and by how long the code runs."
    source: https://aws.amazon.com/lambda/pricing/
cards:
  - id: lambda-081
    q: "How does billing work for AWS Lambda compute resources?"
    a: "You pay only for the compute resources used when your code runs, with no servers to provision or manage."
    facts: [serverless-2]
  - id: lambda-071
    q: "A small piece of code must run each time a file lands in an S3 bucket, with no servers to manage. Which service fits?"
    a: "AWS Lambda, triggered by the S3 event."
    facts: [serverless, triggers]
  - id: lambda-072
    q: "Who patches and scales the servers that run AWS Lambda functions?"
    a: "AWS. Lambda is serverless; you supply only the code."
    facts: [serverless]
  - id: lambda-057
    q: A company wants to run code in response to new uploads to an Amazon S3 bucket, with no servers to manage. Which service fits?
    a: "AWS Lambda, triggered by S3 events.\nAWS manages the servers, capacity and scaling."
    facts: [serverless-2, triggers-2]
  - id: lambda-058
    q: Who patches and scales the servers that run AWS Lambda functions?
    a: AWS. Lambda is serverless; you manage only your code.
    facts: [serverless-2]
  - id: lambda-100
    q: "Can an AWS Lambda function handle a scheduled task expected to finish in five minutes?"
    a: "Yes. Set the function timeout to allow the expected runtime and a margin for variation."
    facts: [five-minute-task]
  - id: lambda-240
    q: "Which two usage measures set the price of AWS Lambda Event Functions?"
    a: "The number of requests and the duration that the code runs."
    facts: [billing-dimensions]
revised:
  - date: 2026-12-17
    note: "Added the relationship between the selected runtime and the execution environment."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [lambda-081]
  - date: 2026-12-14
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: []
---
AWS Lambda runs your code when an event happens, with no servers for you to manage.

### How it works

1. Write a function and choose a trigger.
2. When the event happens, Lambda runs the function.
3. Lambda scales the number of runs with the events.

Lambda@Edge runs functions for CloudFront events near viewers without servers to manage. Lambda also supports function deployment from an Amazon ECR container image.

Choose a runtime for the function language. Lambda runs the function in an isolated execution environment.

### Exam cues

- If the question says a scheduled task lasts five minutes, think Lambda with an adequate timeout, because that runtime is within the configurable limit.
- If the question says run code on an event without managing servers, think Lambda.
- If the question says run code near CloudFront viewers, think Lambda@Edge, because its functions run at nearby AWS locations.

### Remember

- The selected runtime supplies the function language environment.
- Serverless: no servers to provision or patch.
- You pay for the number of requests and the run time of your code.

> **Trap:** Lambda is serverless compute for event-driven code; long-running servers you control are EC2.
