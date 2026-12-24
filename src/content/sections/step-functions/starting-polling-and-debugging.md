---
title: "Starting, polling and debugging executions"
level: associate
order: 45
facts:
  - id: start-standard
    text: "StartExecution returns the execution ARN and start date of a Step Functions execution, not its result; the ARN identifies the execution in later status calls."
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_StartExecution.html
  - id: history-events
    text: "GetExecutionHistory returns the events of a Step Functions execution, including the input of entered states and the error and cause of failures; reverseOrder returns the latest events first."
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_GetExecutionHistory.html
  - id: describe-execution
    text: "DescribeExecution returns the status, input, output, error and cause of a whole Step Functions execution, not the events of its states."
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_DescribeExecution.html
  - id: poll-loop
    text: "A Step Functions workflow can poll an asynchronous service with a Wait state, a task that checks the result and a Choice state that repeats the loop while the result is not ready; the loop also needs a timeout."
    source: https://aws.amazon.com/blogs/compute/composing-aws-step-functions-to-abstract-polling-of-asynchronous-services/
  - id: getitem-missing
    text: "When no item matches the key, DynamoDB GetItem returns a response with no Item element."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_GetItem.html
  - id: role-source-arn
    text: "The trust policy of a Step Functions execution role can use aws:SourceArn, with the state machine ARN, and aws:SourceAccount to prevent the confused deputy problem."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/procedure-create-iam-role.html
cards:
  - id: step-functions-109
    q: "A Step Functions Standard execution failed. Which API call shows the name and input of the state that failed?"
    a: "`GetExecutionHistory`, with `reverseOrder` to see the latest events first.\n`DescribeExecution` shows the input and error of the whole execution."
    facts: [history-events, describe-execution]
  - id: step-functions-110
    q: "An application calls `StartExecution` on a Step Functions Standard workflow and expects the result in the response. What does it get?"
    a: "The execution ARN and the start date. The call does not return the result.\nUse the ARN with `DescribeExecution` to check the status later."
    trap: true
    facts: [start-standard]
  - id: step-functions-111
    q: "A Step Functions workflow starts a job on a service with no built-in job integration. How can it wait for the result without a running function?"
    a: "Loop through a Wait state, a check task and a Choice state until the result is ready.\nAdd a timeout, so that the loop can end."
    facts: [poll-loop]
  - id: step-functions-107
    q: "A Step Functions workflow polls a DynamoDB table with `GetItem` until a result item exists. Will a Catch detect the missing item?"
    a: "No. A missing item is not an error: the response has no `Item` element.\nTest for `Item` in a Choice state and loop back through a Wait state."
    trap: true
    facts: [getitem-missing, poll-loop]
  - id: step-functions-108
    q: "Which condition limits a Step Functions execution role to one state machine?"
    a: "`aws:SourceArn` with the ARN of the state machine, in the role trust policy."
    facts: [role-source-arn]
---
After a workflow starts, someone must find out how it ended. This section covers what the start call returns, how a workflow waits for a job that has no built-in integration, and which API call shows the state that failed.

### How it works

1. Call `StartExecution` and store the execution ARN.
2. For a service with a job integration, use it. For any other service, loop: Wait, check, Choice.
3. Check the status with `DescribeExecution`. For a failure, read `GetExecutionHistory` in reverse order to find the failed state and its input.

### Exam cues

- If the question says find the input of the failed state, think `GetExecutionHistory`, because `DescribeExecution` covers the execution as a whole.
- If the question says poll a third-party job, think Wait and Choice states, because the workflow then waits without compute of your own.
- If the question says a missing DynamoDB item should trigger another try, think a Choice on `Item`, because `GetItem` does not fail.

### Remember

- `StartExecution` returns an ARN, not a result.
- `reverseOrder` lists the newest history events first.

> **Trap:** Catch handles errors. An empty `GetItem` response is a success, so only a Choice state sees it.
