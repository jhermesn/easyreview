---
title: Activities, callbacks, variables, and terminal states
level: professional
order: 50
facts:
  - id: activity-worker
    text: An activity worker polls GetActivityTask with the activity ARN, receives input and a
      taskToken, then reports using SendTaskSuccess or SendTaskFailure.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-activities.html#activities-overview
  - id: workflow-variables
    text: Workflow variables store values for later steps without passing them through every
      intermediate state output.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/workflow-variables.html#workflow-variables
  - id: pass-state
    text: Pass forwards input without doing work and can transform or add data to output.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-pass.html#state-pass
  - id: succeed-state
    text: Succeed ends a workflow, branch, or iteration successfully.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-succeed.html#state-succeed
  - id: fail-state
    text: Fail stops execution with failure unless enclosing error handling catches it.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-fail.html#state-fail
  - id: swf-signals
    text: "An Amazon SWF signal lets any process add information to a running workflow execution, and the decider must be programmed to handle it."
    source: https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-adv-signals.html
  - id: callback-pattern
    text: The .waitForTaskToken suffix waits for an external process to return its task token using
      SendTaskSuccess or SendTaskFailure.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token
  - id: no-mturk
    text: "Amazon Mechanical Turk is not in the list of services that Step Functions AWS SDK integrations support."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/supported-services-awssdk.html
cards:
  - id: step-functions-014
    q: An on-premises worker must pull Step Functions work when it has capacity. How does an activity
      supply and complete a task?
    a: Poll GetActivityTask using the activity ARN. Process the returned input and use its taskToken in
      SendTaskSuccess or SendTaskFailure.
    facts:
      - activity-worker
  - id: step-functions-016
    q: A Step Functions workflow must keep an API result for a later step without forwarding it through
      every intermediate step. What feature fits?
    a: Workflow variables. Store the result once and reference it in later steps.
    facts:
      - workflow-variables
  - id: step-functions-018
    q: Which Step Functions states transform data without external work and explicitly end a workflow?
    a: Pass forwards or transforms data. Succeed ends successfully; Fail ends with failure unless
      enclosing error handling catches it.
    facts:
      - pass-state
      - succeed-state
      - fail-state
  - id: step-functions-101
    q: "An external system must send data into a running workflow. What does Amazon SWF offer, and what is the closest pattern in Step Functions?"
    a: "Amazon SWF has **signals**, which the decider must handle.\nIn Step Functions, use a `.waitForTaskToken` task: the external system returns the token with its result."
    facts: [swf-signals, callback-pattern]
  - id: step-functions-102
    q: "A Step Functions Standard workflow must wait for people who do tasks in Amazon Mechanical Turk. Can a Task state call Mechanical Turk as an AWS SDK integration?"
    a: "No. Mechanical Turk is not among the supported services.\nCall it from a component such as a Lambda function, and resume the workflow with a task token callback."
    trap: true
    facts: [no-mturk, callback-pattern]
---
Step Functions can coordinate work pulled by an activity worker, wait for a callback from an outside system, retain values for later states, and control how a workflow ends. These features separate task execution, data handling, and completion.

### How it works

1. An activity worker polls `GetActivityTask` with the activity ARN. It receives input and a task token, then uses the token with `SendTaskSuccess` or `SendTaskFailure` to report the result.
2. Store a result in a workflow variable for a later step without passing it through every intermediate state output.
3. Use Pass to forward input without doing work, or to transform or add output data. Succeed ends a workflow, branch, or iteration successfully. Fail stops execution with failure unless enclosing error handling catches it.

### Exam cues

- If the question says an on-premises worker pulls tasks when it has capacity, think activity, because the worker polls for input and reports the result with its task token.
- If the question says keep an API result for a later step, think workflow variables, because intermediate states need not pass the value through their outputs.
- If the question says transform data without external work, think Pass. If it says explicitly end successfully or signal failure, think Succeed or Fail, respectively.
- If the question says an outside system sends data into a running workflow, think a `.waitForTaskToken` task, because the system returns the token with its result. The Amazon SWF equivalent is a signal.
- If the question says call Amazon Mechanical Turk from a workflow, think your own component plus a task token, because the AWS SDK integrations do not support it.

### Remember

- `GetActivityTask` uses the activity ARN; the response includes input and a task token.
- `SendTaskSuccess` and `SendTaskFailure` use the task token to report the result.
- Fail stops execution with failure unless enclosing error handling catches it.

> **Trap:** Pass handles data without doing work; it does not report an activity result. The worker reports success or failure using the task token.
