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
---
Step Functions can pause a Standard workflow for an external approval, and it can orchestrate a pipeline that includes services beyond AWS Glue.

### How it works

1. Use a supported callback task in a Standard workflow when work must wait for an external process.
2. The `.waitForTaskToken` pattern waits for that process to return the task token with `SendTaskSuccess` or `SendTaskFailure`.
3. `SendTaskHeartbeat` resets the task heartbeat timer, but does not complete the task.
4. AWS Glue workflows coordinate Glue jobs and crawlers. Step Functions can orchestrate pipelines that involve additional services.

### Exam cues

- If a question says a Standard workflow must wait for an outside approval, think a supported callback task, because the external process returns its task token.
- If a question asks whether `SendTaskHeartbeat` completes a callback task, think no, because it only resets the heartbeat timer.
- If a pipeline includes services beyond Glue, think Step Functions, because it can orchestrate work involving additional services.

### Remember

- `.waitForTaskToken` waits for an external process to return the token.
- `SendTaskSuccess` and `SendTaskFailure` return the token to complete the callback task.
- A Glue workflow coordinates Glue jobs and crawlers.

> **Trap:** `SendTaskHeartbeat` does not complete a callback task. It resets the heartbeat timer.
