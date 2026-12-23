---
title: "Durable functions: replay, determinism and limits"
level: professional
order: 970
facts:
  - id: replay
    text: "When a durable execution resumes, Lambda runs the function from the beginning and replays the checkpoint log, using stored results for completed operations."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-basic-concepts.html
  - id: determinism
    text: "Durable function code must be deterministic during replay, so avoid getting the current time or generating random numbers outside a step."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-basic-concepts.html
  - id: operations
    text: "Durable operations include step, invoke, wait, waitForCallback, parallel and map."
    source: https://docs.aws.amazon.com/help-panel/lambda/latest/console/durable-operations.html
  - id: config-creation
    text: "Durable execution can be enabled only when a function is created, with an ExecutionTimeout that is required and a history retention of 1 to 90 days (14 by default)."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-configuration.html
  - id: sync-limit
    text: "A synchronous invocation of a durable function is limited to 30 minutes, while asynchronous invocations support executions of up to 1 year."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-invoking.html#durable-invoking-methods
  - id: esm-limit
    text: "Event source mappings invoke durable functions synchronously, so the whole execution is limited to 30 minutes on on-demand capacity (90 on Managed Instances, except MQ and DocumentDB); an intermediary function that invokes asynchronously removes the limit."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-invoking-esm.html
  - id: version-pinning
    text: "An execution is pinned to the version that started it, but one started with $LATEST resumes on whatever code is current."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-invoking.html#durable-invoking-qualified-arns
  - id: rename-steps
    text: "Renaming a step or changing its behavior while executions are in progress can make them fail to resume or give incorrect results."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-best-practices.html
  - id: step-semantics
    text: "Steps are at least once per retry by default, re-running if a replay happens before the result is checkpointed; at most once per retry is the option for side effects."
    source: https://docs.aws.amazon.com/durable-execution/sdk-reference/operations/step/#stepsemantics
  - id: async-no-retry
    text: "Unlike ordinary asynchronous invocations, Lambda does not automatically retry a failed durable execution, so a dead-letter queue should capture the event."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-best-practices.html
  - id: choose-durable
    text: "AWS suggests durable functions for logic mostly inside Lambda written in a programming language."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html
  - id: choose-sfn
    text: "AWS suggests Step Functions for visual workflows, native integrations across many AWS services or non-technical stakeholders."
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html
cards:
  - id: lambda-181
    q: "A Lambda durable function generates an order ID with a random value outside any step, then waits for approval. What goes wrong after it resumes?"
    a: "Replay runs the code again and produces a **different value**. Generate it inside a step so the stored result is reused."
    trap: true
    facts: [replay, determinism]
  - id: lambda-182
    q: "A team wants to turn on durable execution for an existing Lambda function by editing its configuration. Can it?"
    a: "**No.** It is enabled only at function creation, with an `ExecutionTimeout`. Create a new function."
    trap: true
    facts: [config-creation]
  - id: lambda-183
    q: "A client calls a Lambda durable function synchronously and the workflow waits two days for a callback. What should change?"
    a: "Invoke it **asynchronously** and track the execution. A synchronous invocation is limited to 30 minutes."
    facts: [sync-limit]
  - id: lambda-184
    q: "An SQS event source mapping must start Lambda durable workflows that can take several hours. What design works?"
    a: "An intermediary function reads the queue and invokes the durable function asynchronously.\nThe mapping itself invokes synchronously, with a 30 minute limit on on-demand capacity."
    facts: [esm-limit]
  - id: lambda-185
    q: "A Lambda durable execution paused on a wait was started with `$LATEST`, and the code is then updated. Which code resumes it?"
    a: "The **new** code, which can break replay. Invoke a numbered version or an alias so the execution stays on the version that started it."
    trap: true
    facts: [version-pinning]
  - id: lambda-186
    q: "A Lambda durable function has executions in progress and a developer renames one of its steps in the same version. What is the risk?"
    a: "Those executions can fail to resume or return wrong results, because replay no longer matches the saved operations."
    facts: [rename-steps, replay]
  - id: lambda-187
    q: "A step in a Lambda durable function sends a charge request that must not repeat if the function is interrupted before the checkpoint. What should be set?"
    a: "At-most-once per retry semantics on that step. The default re-runs it. Retries can still run it again, so keep an idempotency key."
    facts: [step-semantics]
  - id: lambda-188
    q: "An asynchronously invoked Lambda durable execution fails. Does Lambda retry the whole execution, and how is the event kept?"
    a: "**No automatic retry.** Configure a dead-letter queue to capture the event of the failed execution."
    trap: true
    facts: [async-no-retry]
  - id: lambda-189
    q: "A workflow mostly calls many AWS services, and non-developers must review its visual history. Durable functions or Step Functions?"
    a: "**Step Functions**, for visual design and native integrations. Durable functions fit logic written as code inside Lambda."
    facts: [choose-durable, choose-sfn]
---
A durable function saves each completed operation as a checkpoint and, after a wait or a failure, runs the handler again from the top. Mental model: the code restarts, the finished work does not.

### How it works

1. You enable durable execution when creating the function and set its execution timeout.
2. The handler calls durable operations: step, wait, callback, invoke, parallel, map.
3. Lambda checkpoints each result.
4. On resume it replays from the first line and reads stored results.
5. Code between operations runs again, so it must give the same results every time.

| Invocation | Longest execution |
|---|---|
| Synchronous | 30 minutes |
| Asynchronous | 1 year |
| Event source mapping | 30 minutes on demand, 90 on Managed Instances (MQ and DocumentDB excluded) |

### Exam cues

- If the question says values change after a resume, think code outside a step, because replay runs it again.
- If the question says long workflow from a queue, think an intermediary function with async invoke, because the mapping is synchronous.
- If the question says deploy while executions are waiting, think versions or aliases, because pinned executions keep their code.
- If the question says a side effect must not rerun on interruption, think at-most-once semantics plus an idempotency key.
- If the question says visual history and many service integrations, think Step Functions.

### Remember

- Durable execution is set at creation only.
- History retention: 1 to 90 days, 14 by default.
- Synchronous limit: 30 minutes. Asynchronous: up to 1 year.
- Step default: at least once per retry.

> **Trap:** `$LATEST` does not pin code. A paused execution resumes on whatever `$LATEST` holds then.
