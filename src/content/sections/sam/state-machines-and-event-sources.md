---
title: State machines, policy templates and events in SAM
level: associate
order: 40
facts:
  - id: definition
    text: AWS::Serverless::StateMachine takes an inline Definition or a DefinitionUri; a local file path in DefinitionUri is transformed only when the template goes through sam deploy or sam package.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-statemachine.html
  - id: substitutions
    text: DefinitionSubstitutions maps placeholders in a state machine definition to values such as the results of intrinsic functions.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-statemachine.html
  - id: policies
    text: Policies on a SAM state machine are appended to its default execution role and can be policy templates, managed policies or inline policies; the property is ignored when Role is set.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-statemachine.html
  - id: events
    text: A SAM state machine can be started by Api, Schedule, ScheduleV2, EventBridgeRule or CloudWatchEvent event sources.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-statemachine-statemachineeventsource.html
  - id: templates
    text: SAM policy templates are named permission sets whose placeholders, such as Region and account ID, SAM fills in.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-policy-template-list.html
  - id: named-templates
    text: StepFunctionsExecutionPolicy allows starting a state machine execution, and DynamoDBCrudPolicy allows create, read, update and delete on a DynamoDB table.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-policy-template-list.html
  - id: connectors
    text: AWS::Serverless::Connector composes scoped Read or Write permissions between a source and a destination resource.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/managing-permissions-connectors.html
  - id: stream-source
    text: A SAM Kinesis event source passes settings such as BatchSize, FilterCriteria and StartingPosition to a Lambda event source mapping.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-kinesis.html
  - id: stream-failures
    text: A SAM Kinesis event source can split a failing batch with BisectBatchOnFunctionError and send discarded records to an SQS queue or SNS topic with DestinationConfig.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-kinesis.html
  - id: log-policy
    text: CloudWatch Logs allows ten resource policies per Region per account, which can block enabling logging on a state machine; log group names prefixed with /aws/vendedlogs/states help avoid the policy size limit.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/cw-logs.html
  - id: test-state
    text: The Step Functions TestState API tests a state without creating or updating a state machine, and Step Functions Local is unsupported.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-local.html
  - id: local-invoke
    text: sam local invoke runs function code in the local environment.
    source: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-using-invoke.html
cards:
  - id: sam-030
    q: A SAM state machine definition lives in its own file and must call a Lambda function whose ARN is known only at deployment. How is the ARN passed in?
    a: "Point `DefinitionUri` to the file and use `DefinitionSubstitutions`.\nA placeholder in the definition receives the value from an intrinsic function."
    facts: [definition, substitutions]
  - id: sam-031
    q: A SAM state machine sets both `Role` and `Policies`, and the listed permissions are missing at run time. Why?
    a: "`Policies` is ignored when `Role` is set.\nPut the permissions on that role, or remove `Role` so that SAM builds one."
    trap: true
    facts: [policies]
  - id: sam-032
    q: A SAM state machine must run every night. Where is the schedule declared?
    a: "In the state machine's `Events`, with a `ScheduleV2` or `Schedule` event."
    facts: [events]
  - id: sam-033
    q: A SAM Lambda function only needs to start one Step Functions workflow. Which permission shortcut fits?
    a: "The `StepFunctionsExecutionPolicy` policy template for that state machine.\nIt is narrower than a managed Step Functions full access policy."
    facts: [named-templates, templates]
  - id: sam-034
    q: A SAM application needs write permission from a function to a table, without anyone writing IAM statements. Which resource describes that relationship?
    a: "`AWS::Serverless::Connector` with the function as source, the table as destination and `Write`."
    facts: [connectors]
  - id: sam-035
    q: In SAM, a Lambda function reading a Kinesis stream keeps failing on one bad record and blocks the rest of the batch. Which event source settings help?
    a: "Turn on `BisectBatchOnFunctionError` and set `DestinationConfig` for discarded records.\nSplitting narrows down the bad record. Set retry limits so that it is eventually discarded."
    facts: [stream-failures]
  - id: sam-036
    q: A team wants to test the logic of one Step Functions state before deploying a SAM state machine. Is `sam local invoke` the tool?
    a: "No. Use the **TestState API** for states. `sam local invoke` runs function code.\nStep Functions Local is unsupported."
    trap: true
    facts: [test-state, local-invoke]
  - id: sam-037
    q: Enabling logging fails when a new Step Functions state machine is deployed with SAM in an account that already logs many state machines. What limit is likely?
    a: "The CloudWatch Logs **resource policy** limits.\nThere are ten policies per Region, so merge them or use the `/aws/vendedlogs/states` prefix for the size limit."
    facts: [log-policy]
---
SAM describes workflows and event-driven functions in short declarations that become CloudFormation resources. The mental model: say what triggers it and what it may touch, and let SAM write the plumbing.

### How it works

1. Declare the state machine and point to its definition.
2. Pass deployment values through substitutions.
3. Give permissions with policy templates, or connectors, instead of long IAM documents.
4. Add events to start the workflow or to feed a function.
5. Test states and functions, then deploy.

| Permission style | Fits when |
|---|---|
| Policy template | A common access pattern on one resource |
| Connector | Describing that one resource reads or writes another |
| Inline or managed policy | Access that no template or connector expresses |
| `Role` | A role managed outside the template |

### Exam cues

- If the question says scheduled or event-driven workflow in SAM, think `Events` on the state machine.
- If the question says least effort scoped permissions, think policy templates or connectors.
- If the question says failing stream batches, think bisect and a failure destination.

### Remember

- `Role` overrides `Policies`.
- A local definition file needs `sam deploy` or `sam package`.
- State machine logging can hit CloudWatch Logs resource policy limits.

> **Trap:** `sam local` runs your function code. It does not run the whole workflow for you.

> **Trap:** Adding `Policies` next to `Role` changes nothing.
