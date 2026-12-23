---
title: Redriving failed executions and passing large data
level: associate
order: 90
facts:
  - id: redrive-what
    text: Redrive continues a failed, aborted or timed out Standard execution from the unsuccessful step with the same input, for executions that did not complete successfully in the last 14 days.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html
  - id: redrive-keeps
    text: A redrive does not rerun successful steps, keeps the execution ARN and resets the state machine timeout.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html
  - id: redrive-definition
    text: A redriven execution uses the original state machine definition, so a changed definition needs a new execution.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html
  - id: redrive-map
    text: Redriving a parent with a failed Distributed Map reruns the unsuccessful child executions of the Map Run.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html#redrive-behavior-states
  - id: redrive-datalimit
    text: If a Distributed Map state failed with States.DataLimitExceeded, a redrive reruns the whole state, including children that had succeeded.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html#redrive-behavior-states
  - id: redrive-permissions
    text: When a Map Run did not start because the role could not read the items or write the results, adding the permission and redriving the parent starts it.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/redrive-map-run.html
  - id: express-no-redrive
    text: Redrive is not supported for Express workflows.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html#service-limits-state-machine-executions
  - id: payload-limit
    text: The input or output of a task, state or execution is limited to 256 KiB.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html#service-limits-task-executions
  - id: history-limit
    text: A Standard execution history holds at most 25,000 events, and the execution fails when it reaches that quota.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html#service-limits-state-machine-executions
  - id: history-split
    text: To stay under the history quota, AWS suggests splitting work with a Distributed Map or by starting new executions, such as nested workflows.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html#bp-history-limit
  - id: s3-reference
    text: For data that may pass 256 KiB, AWS recommends storing it in S3 and passing the bucket and key between states.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html#avoid-exec-failures
  - id: field-filters
    text: In JSONPath workflows, ResultSelector selects parts of a result, ResultPath combines it with the state input and OutputPath filters what is passed on.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-input-output-filtering.html
  - id: lifecycle
    text: An S3 Lifecycle configuration can delete expired objects for you.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
cards:
  - id: step-functions-052
    q: A Step Functions Standard execution failed at step eight yesterday because a downstream service was down. The service is back. How do you finish it without repeating steps one to seven?
    a: "**Redrive** the execution.\nIt continues from the failed step with the same input and ARN.\nSuccessful steps are not run again."
    facts: [redrive-what, redrive-keeps]
  - id: step-functions-053
    q: A Step Functions execution failed because of a wrong value in the state machine definition. You fix the definition. Does a redrive use the fix?
    a: "**No**.\nA redrive keeps the original definition. Start a new execution."
    facts: [redrive-definition]
    trap: true
  - id: step-functions-054
    q: A Step Functions Express execution failed. Can you redrive it?
    a: "**No**.\nRedrive covers Standard workflows only. Start the work again from its source event, so keep that event."
    facts: [express-no-redrive]
  - id: step-functions-055
    q: A Step Functions Distributed Map failed after most child executions succeeded, for a reason now fixed. What does a redrive of the parent rerun?
    a: "The **unsuccessful child executions**.\nThe exception is `States.DataLimitExceeded`, which reruns the whole Map state."
    facts: [redrive-map, redrive-datalimit]
  - id: step-functions-056
    q: A Step Functions Map Run never started because the state machine role could not read the S3 dataset. After adding the permission, is a new execution needed?
    a: "**No**, redrive the parent.\nThe redrive starts the Map Run for the first time."
    facts: [redrive-permissions]
  - id: step-functions-057
    q: A Step Functions task returns a 2 MB document that the next task must read. How should the workflow pass it?
    a: "**Write it to S3 and pass the bucket and key.**\nState input and output stop at 256 KiB.\nDeleting old objects is a job for an S3 Lifecycle rule."
    facts: [payload-limit, s3-reference, lifecycle]
  - id: step-functions-058
    q: A Step Functions JSONPath task returns a large result, but later states need only two fields of it. Which field trims the result before it is merged into the state input?
    a: "**`ResultSelector`**.\nIt picks parts of the result, then `ResultPath` places them and `OutputPath` filters the whole output."
    facts: [field-filters]
  - id: step-functions-059
    q: A Step Functions Standard workflow loops thousands of times and fails although every task succeeds. Which limit is the likely cause?
    a: "The **25,000-event history** of one execution.\nSplit the work into child executions, for example with a Distributed Map or a nested workflow."
    facts: [history-limit, history-split]
---
Two things go wrong in long workflows: a step fails after much work is done, and the data grows past what a state can carry. Redrive handles the first. Passing a reference instead of the data handles the second.

Passing a reference is often called the claim check pattern: store the item, hand on the ticket.

### How it works

1. A Standard execution fails, times out or is aborted.
2. Fix the cause outside the definition, such as a permission or a broken dependency.
3. Redrive within the 14-day period. The execution continues from the unsuccessful step.
4. For large data, a task writes to S3 and returns only the bucket and key.
5. Later tasks read the object. A lifecycle rule removes it when it is no longer needed.

| What broke | Action |
| --- | --- |
| Permission or downstream outage | Redrive |
| State machine definition | New execution |
| Express execution | Start again from the source event |

### Exam cues

- If the question says resume from the failed step without repeating work, think redrive, because successful steps are kept.
- If it says the definition was corrected, think a new execution, because a redrive keeps the old one.
- If it says large payload between states, think S3 plus a reference, because the limit is 256 KiB.
- If it says only some fields are needed, think `ResultSelector`, `ResultPath` and `OutputPath`, or `Output` in JSONata workflows.

### Remember

- Redrive: Standard only, 14 days, same input, definition and ARN.
- State and execution input or output: 256 KiB.
- History: 25,000 events.

> **Trap:** Redrive does not pick up a new definition or a moved alias. It replays with what the first attempt used.

> **Trap:** `States.DataLimitExceeded` on a Distributed Map reruns the successful children too. Make child work safe to repeat.
