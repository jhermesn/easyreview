---
title: Service integration patterns
level: associate
order: 30
facts:
  - id: asl-definition
    text: Amazon States Language is a JSON-based language for defining state machines, their work, and
      their transitions.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html#concepts-amazon-states-language
  - id: task-work
    text: A Task represents one unit of work, using an activity, Lambda, a supported service, or an
      HTTPS API.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html#state-task
  - id: request-response
    text: Request-response proceeds after the API responds and does not wait for a submitted background
      job to finish.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-default
  - id: sync-job
    text: The .sync suffix waits for completion of a supported job, including Batch, ECS, Glue,
      CodeBuild, or a nested Step Functions execution.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync
  - id: callback-pattern
    text: The .waitForTaskToken suffix waits for an external process to return its task token using
      SendTaskSuccess or SendTaskFailure.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: integration-support
    text: Express supports request-response only; Standard also supports job and callback patterns for
      integrations that provide them.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-to-services-integration-patterns
  - id: sync-monitor
    text: Same-account .sync monitoring uses API polling and EventBridge events; cross-account .sync
      uses polling only.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync
  - id: sync-cancel
    text: When a .sync task is aborted, cancellation is best effort and the external job can keep
      running.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync
  - id: choice-state
    text: Choice selects a branch by evaluating conditions; no match without a Default causes an error.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html#state-choice
  - id: wait-state
    text: Wait delays execution for a duration or until a timestamp without invoking a worker for the
      delay; maximum waits are one year for Standard and five minutes for Express.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-wait.html#state-wait
  - id: parallel-state
    text: Parallel runs separate branches concurrently and waits for all branches to terminate before
      continuing.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-parallel.html#state-parallel
  - id: map-state
    text: Map repeats a set of steps for each input item; Inline is the default mode and Distributed
      runs child workflows.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map.html#concepts-map-process-modes
  - id: map-concurrency
    text: Inline Map supports up to 40 concurrent iterations; Distributed Map supports up to 10,000
      parallel child workflow executions.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map.html#concepts-map-process-modes
  - id: execution-role
    text: The state machine IAM execution role grants permission to call integrated AWS resources.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/procedure-create-iam-role.html#procedure-create-iam-role
  - id: event-target
    text: An EventBridge rule can target a Step Functions state machine and start a workflow when
      another service event matches.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/eventbridge-integration.html#eventbridge-stepfunctions-as-target
  - id: exposed-key-event
    text: AWS Health emits AWS_RISK_CREDENTIALS_EXPOSED when AWS detects an exposed IAM access key; AWS
      documents routing that event to a Step Functions remediation workflow.
    source: https://aws.amazon.com/blogs/compute/automate-your-it-operations-using-aws-step-functions-and-amazon-cloudwatch-events/
  - id: batch-scheduler
    text: "The AWS Batch scheduler decides when and where queued batch jobs run."
    source: https://docs.aws.amazon.com/batch/latest/userguide/job_scheduling.html
  - id: sns-publish-task
    text: "An AWS Step Functions request-response Task can call Amazon SNS Publish directly and proceeds after the Publish API responds."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-default
  - id: service-pattern-matrix
    text: "Step Functions optimized integrations support request-response for Batch, DynamoDB, ECS, SNS, SQS, Glue and SageMaker AI; Standard also supports job waiting for Batch, ECS, Glue and SageMaker AI, and task-token callbacks for ECS, SNS and SQS."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-to-services-integration-patterns
  - id: iot-start
    text: "An AWS IoT rule has a Step Functions action, so a device message can start a state machine execution through an IAM role."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/stepfunctions-rule-action.html
  - id: sdk-integration
    text: "A Task state can call almost any AWS service API, such as Amazon S3 GetObject, through the AWS SDK integration, with no Lambda function in between."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/supported-services-awssdk.html
cards:
  - id: step-functions-037
    q: "What role does AWS Batch play in a Step Functions workflow that submits batch work?"
    a: "AWS Batch schedules queued computing jobs; Step Functions can coordinate the workflow around them."
    facts: [batch-scheduler, sync-job]
  - id: step-functions-007
    q: How do Step Functions request-response, .sync, and .waitForTaskToken integrations differ?
    a: Request-response waits for the API response. .sync waits for a supported job to finish.
      .waitForTaskToken waits for a token callback. Express supports request-response only.
    facts:
      - request-response
      - sync-job
      - callback-pattern
      - integration-support
  - id: step-functions-008
    q: A team chains Lambda functions and needs branching, retries, and delays between calls. How should
      it coordinate the process?
    a: Define a Step Functions state machine in Amazon States Language. Task states call the functions;
      Choice selects branches and Wait implements delays without a worker.
    facts:
      - asl-definition
      - task-work
      - choice-state
      - wait-state
  - id: step-functions-015
    q: A Step Functions workflow must process each item in an array, then run two different checks
      concurrently. Which states fit?
    a: Map repeats the processing steps for each item. Parallel runs the different checks in separate
      branches and joins after all branches terminate.
    facts:
      - map-state
      - parallel-state
  - id: step-functions-017
    q: A Step Functions state machine definition calls a service, but the call is denied. Which identity
      needs permission?
    a: The state machine IAM execution role. Its policies must authorize access to the integrated AWS
      resource.
    facts:
      - execution-role
  - id: step-functions-022
    q: A team must coordinate credential remediation after AWS Health reports an exposed IAM access key.
      How can it start a Step Functions workflow?
    a: Match AWS_RISK_CREDENTIALS_EXPOSED with an EventBridge rule targeting the remediation state
      machine. The workflow can coordinate the response tasks.
    facts:
      - event-target
      - exposed-key-event
  - id: step-functions-041
    q: "An AWS Step Functions branch only needs to publish an Amazon SNS notification. Is a Lambda function required for that API call?"
    a: "No. Use a Task that calls SNS `Publish` directly. With request-response, the next state runs after the API response."
    facts: [sns-publish-task]
  - id: step-functions-042
    q: "An AWS Step Functions workflow must pause for several hours before its next task. Which workflow type and state fit?"
    a: "A Standard workflow with a Wait state. Standard supports waits up to one year; Express waits are limited to five minutes."
    facts: [wait-state]
  - id: step-functions-043
    q: "Can an AWS Step Functions Standard workflow use the optimized `.sync` pattern for both an ECS task and a DynamoDB item operation?"
    a: "No. ECS supports `.sync` job waiting. The optimized DynamoDB integration supports request-response, without job waiting or task-token callbacks."
    trap: true
    facts: [service-pattern-matrix]
  - id: step-functions-103
    q: "Messages that devices publish to AWS IoT Core must start a multi-step process. What starts the Step Functions workflow without custom code?"
    a: "An AWS IoT rule with the Step Functions action. The rule uses an IAM role to start the state machine."
    facts: [iot-start]
  - id: step-functions-104
    q: "A Step Functions workflow must read a small object from Amazon S3 before its next step. Does it need a Lambda function for the call?"
    a: "No. A **Task** state can call `GetObject` through the AWS SDK integration.\nIt covers almost any AWS service API."
    facts: [sdk-integration]
diagrams:
  - id: sfn-job-before-next-step
    title: Wait for the job before continuing
    width: 1000
    height: 230
    nodes:
      - id: sfn
        label: Step Functions
        icon: step-functions
        tone: integration
        x: 25
        y: 85
        w: 230
        h: 72
      - id: job
        label: ECS task
        icon: elastic-container-service
        tone: compute
        x: 365
        y: 85
        w: 230
        h: 72
      - id: next
        label: Next task
        icon: lambda
        tone: compute
        x: 705
        y: 85
        w: 230
        h: 72
    edges:
      - from: sfn
        to: job
        step: 1
        label: submit .sync
      - from: job
        to: next
        step: 2
        label: complete
    steps:
      - Step Functions starts an ECS task using the .sync pattern.
      - Step Functions waits for the job to finish before invoking the next task.
revised:
  - date: 2026-12-17
    note: "Wait states support delays up to one year on Standard and five minutes on Express."
    cards: []
---

Step Functions service integrations call work from a state machine, the definition of a workflow. Amazon States Language (ASL) is the JSON-based language that describes its steps and transitions. The integration pattern determines what completion means: an API response, a finished job, or an external callback.

### How it works

1. Define the work in a `Task` state. Grant its state machine an IAM execution role, the permission-bearing identity Step Functions uses to access AWS resources.
2. Choose the integration pattern below. Only use a job or callback pattern where that integration supports it. A notification task can call SNS `Publish` directly and advance after the API response.
3. Route results with `Choice`, delay with `Wait`, or coordinate concurrent work with `Parallel` and `Map`. Use Standard for delays lasting hours: a Wait can last up to one year on Standard, compared with five minutes on Express.

| Pattern | Continue when | Workflow support |
|---|---|---|
| Request-response | The API responds | Standard and Express |
| `.sync` | The supported job finishes | Standard |
| `.waitForTaskToken` | An external process reports using its token | Standard |

Optimized integrations support different patterns by service:

| Service | Request-response | Job waiting on Standard | Callback on Standard |
|---|---|---|---|
| Batch | Yes | Yes | No |
| DynamoDB | Yes | No | No |
| ECS | Yes | Yes | Yes |
| SNS | Yes | No | Yes |
| SQS | Yes | No | Yes |
| Glue | Yes | Yes | No |
| SageMaker AI | Yes | Yes | No |

| Flow state | Purpose |
|---|---|
| `Choice` | Select a branch from conditions; `Default` handles no match |
| `Wait` | Delay for a duration or until a timestamp |
| `Parallel` | Run different branches and wait for all to terminate |
| `Map` | Repeat steps for every dataset item |

### Exam cues

- If the question says schedule queued batch work within a Step Functions workflow, think AWS Batch, because its scheduler decides when and where jobs run.
- If the question says a Batch job must finish before the next step, think `.sync` on Standard, because submission success only means the API accepted the job.
- If the question says repeat steps for each record, think Map; if it says run different checks together, think Parallel, because their units of concurrency differ.
- If the question says call an AWS API from a workflow with the least code, think the AWS SDK integration, because the Task state makes the call itself.
- If the question says wait until a future time, think Wait, because it delays workflow progress without invoking a worker.
- If the question says coordinate remediation for an exposed IAM access key, think an EventBridge rule matching AWS Health `AWS_RISK_CREDENTIALS_EXPOSED` and targeting Step Functions, because service events can start a response workflow.
- If the question says a device message must start a workflow, think an AWS IoT rule with the Step Functions action, because no function is needed in between.

### Remember

- Wait maximums: one year on Standard, five minutes on Express.
- Inline Map is the default: up to 40 concurrent iterations. Distributed Map: up to 10,000 parallel child executions.
- Same-account `.sync` monitoring uses polling and EventBridge; cross-account monitoring uses polling only.
- `.sync` cancellation is best effort, so an aborted workflow can leave a job running.

> **Trap:** A successful request-response job submission does not mean the background job has completed. Choose a supported `.sync` integration when completion must precede the next step.
