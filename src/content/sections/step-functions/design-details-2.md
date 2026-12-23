---
title: "Callback Tasks and Pipeline Scope"
level: associate
order: 70
facts:
  - id: callback-approval
    text: "A Standard workflow callback task can wait for a person to approve work before returning its task token."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: callback-pattern
    text: The .waitForTaskToken suffix waits for an external process to return its task token using
      SendTaskSuccess or SendTaskFailure.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: integration-support
    text: Express supports request-response only; Standard also supports job and callback patterns for
      integrations that provide them.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-to-services-integration-patterns
  - id: callback-heartbeat
    text: "SendTaskHeartbeat resets the task heartbeat timer without completing the task."
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_SendTaskHeartbeat.html
  - id: glue-orchestration
    text: "AWS Glue workflows coordinate Glue jobs and crawlers; Step Functions can orchestrate pipelines involving additional services."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modern-data-centric-use-cases/automation-access-control.html#automation
  - id: swf-decider
    text: "In Amazon SWF you write a decider program that holds the coordination logic, plus activity workers that poll SWF for tasks and do the work."
    source: https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-actors.html
  - id: swf-choice
    text: "AWS says to consider Step Functions for new applications, and Amazon SWF when Step Functions does not fit; SWF gives complete control over orchestration logic but makes development more complex."
    source: https://aws.amazon.com/swf/faqs/
  - id: swf-child
    text: "An Amazon SWF parent workflow can start child workflow executions, and their results are recorded in the parent history."
    source: https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-adv-child-workflows.html
  - id: nested-sync
    text: "A Step Functions Task can start another Step Functions execution and wait for it with .sync."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-stepfunctions.html
cards:
  - id: step-functions-038
    q: "How can a Step Functions Standard workflow wait for an approval outside the workflow?"
    a: "Use a supported callback task and return its token with the completion result."
    facts: [callback-approval, callback-pattern, integration-support]
  - id: step-functions-039
    q: "Does SendTaskHeartbeat finish a Step Functions callback task?"
    a: "No. It resets the heartbeat timer; completion requires a success or failure response."
    facts: [callback-heartbeat, callback-pattern]
  - id: step-functions-032
    q: "When should a pipeline use Step Functions instead of only an AWS Glue workflow?"
    a: "Use Step Functions when orchestration spans additional services outside AWS Glue."
    facts: [glue-orchestration]
  - id: step-functions-100
    q: "A new application needs a parent workflow that starts child workflows and waits for their results. Does that require Amazon SWF?"
    a: "No. A Step Functions Task can start a nested execution and wait for it with `.sync`.\nAmazon SWF also has child workflows, but you must write and run the decider and the workers."
    trap: true
    facts: [nested-sync, swf-child, swf-decider]
---
Step Functions can pause a Standard workflow for an external approval, and it can orchestrate a pipeline that includes services beyond AWS Glue.

### How it works

1. Use a supported callback task in a Standard workflow when work must wait for an external process.
2. The `.waitForTaskToken` pattern waits for that process to return the task token with `SendTaskSuccess` or `SendTaskFailure`.
3. `SendTaskHeartbeat` resets the task heartbeat timer, but does not complete the task.
4. AWS Glue workflows coordinate Glue jobs and crawlers. Step Functions can orchestrate pipelines that involve additional services.
5. Amazon SWF is the older alternative. You write a decider that holds the coordination logic, and workers that poll for tasks. Step Functions replaces the decider with a state machine definition.

| Need | Amazon SWF | Step Functions |
|---|---|---|
| Coordination logic | Decider program you write | State machine definition |
| Workflow inside a workflow | Child workflow | Nested execution with `.sync` |

### Exam cues

- If a question says a Standard workflow must wait for an outside approval, think a supported callback task, because the external process returns its task token.
- If a question asks whether `SendTaskHeartbeat` completes a callback task, think no, because it only resets the heartbeat timer.
- If a pipeline includes services beyond Glue, think Step Functions, because it can orchestrate work involving additional services.
- If the question says a new workflow, think Step Functions before Amazon SWF, because SWF needs a decider program and more development work.

### Remember

- `.waitForTaskToken` waits for an external process to return the token.
- `SendTaskSuccess` and `SendTaskFailure` return the token to complete the callback task.
- A Glue workflow coordinates Glue jobs and crawlers.
- Child workflows alone do not require Amazon SWF.

> **Trap:** `SendTaskHeartbeat` does not complete a callback task. It resets the heartbeat timer.
