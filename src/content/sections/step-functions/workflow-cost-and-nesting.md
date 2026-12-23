---
title: Standard, Express and nested workflow cost
level: professional
order: 110
facts:
  - id: standard-price
    text: Standard workflows are billed per state transition, including each retry; in US East (N. Virginia) the price is $0.000025 per transition after the free tier.
    source: https://aws.amazon.com/step-functions/pricing/
  - id: express-price
    text: Express workflows are billed per request and per duration, rounded up to 100 ms, for memory in 64 MB chunks; the US East examples use $1.00 per million requests and $0.00001667 per GB-second.
    source: https://aws.amazon.com/step-functions/pricing/
  - id: map-transitions
    text: A Distributed Map costs one state transition per iteration in the parent, and Express children add request and duration charges.
    source: https://aws.amazon.com/step-functions/pricing/
  - id: express-conditions
    text: AWS suggests moving a workflow to Express when it finishes within five minutes, tolerates steps running more than once and uses neither .sync nor .waitForTaskToken.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html#cost-opt-exp-wflow-conversion
  - id: nest-express
    text: A Standard parent can keep the non-idempotent actions, such as approvals and payments, and run the idempotent steps in a nested Express workflow.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html#cost-opt-exp-wflow-nesting
  - id: nested-sync
    text: The startExecution.sync:2 integration waits for a nested state machine and returns its output as JSON, while plain startExecution only starts it.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-stepfunctions.html#connect-stepfunctions-api-examples
  - id: sync-express-only
    text: StartSyncExecution runs a Synchronous Express workflow and returns its result; it is not available for Standard workflows.
    source: https://docs.aws.amazon.com/step-functions/latest/apireference/API_StartSyncExecution.html
  - id: express-logs
    text: Express workflow history is kept only in CloudWatch Logs, which is charged extra and delivered on a best-effort basis.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/cw-logs.html
  - id: log-levels
    text: The ALL log level records every event type, while ERROR records a smaller set of mainly failure events.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/cw-logs.html#cloudwatch-log-level
  - id: durable-pricing
    text: Lambda durable functions bill normal compute, durable operations and the data written and retained; on-demand functions pay no duration charge while waiting.
    source: https://aws.amazon.com/lambda/pricing/
  - id: durable-choice
    text: AWS positions durable functions for application logic written in code inside Lambda and Step Functions for visual orchestration across many AWS services.
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html
cards:
  - id: step-functions-068
    q: A Step Functions workflow with ten short states runs one million times a month and finishes in one second using 64 MB, with safe repeats. Which workflow type costs far less?
    a: "**Express**.\nStandard bills ten million transitions, about $250. Express bills requests and duration, about $2.\nUS East prices, before free tier and logs."
    facts: [standard-price, express-price]
  - id: step-functions-069
    q: A Step Functions workflow has four transitions but spends about five minutes waiting on a slow call. Is Express automatically cheaper than Standard?
    a: "**No**.\nAt 64 MB, five minutes of Express duration is about $0.0003 per run.\nFour Standard transitions are $0.0001, with no duration charge."
    facts: [standard-price, express-price]
    trap: true
  - id: step-functions-070
    q: A Step Functions order flow needs exactly-once payment and an approval wait, but also a busy chain of short repeatable steps. How do you lower cost without losing those guarantees?
    a: "**Nest an Express workflow** inside a Standard parent.\nThe parent keeps payment and approval. The child runs the repeatable steps."
    facts: [nest-express, express-conditions]
  - id: step-functions-071
    q: A Step Functions parent workflow must use the JSON output of a child Standard workflow in its next state. Which integration fits?
    a: "**`states:startExecution.sync:2`**.\nIt waits for the child and returns its output as JSON.\nPlain `startExecution` moves on once the child starts."
    facts: [nested-sync]
  - id: step-functions-072
    q: An API must return the result of a short ordered Step Functions flow in the same request. Can it call StartSyncExecution on a Standard workflow?
    a: "**No**.\n`StartSyncExecution` works only with Synchronous Express workflows.\nUse Express, or start Standard and fetch the result later."
    facts: [sync-express-only]
    trap: true
  - id: step-functions-073
    q: A busy Step Functions Express workflow logs at ALL level and its CloudWatch Logs bill is high. What is the usual steady-state change?
    a: "Log at **`ERROR`**.\nIt records far fewer events. Raise the level only while debugging.\nKeep some logging, since Express has no other history."
    facts: [log-levels, express-logs]
  - id: step-functions-074
    q: A team writes Lambda-centric multi-step logic in code and wants no per-transition charge. Which option besides Step Functions fits, and what does it bill?
    a: "**Lambda durable functions**.\nThey bill compute, durable operations and stored data.\nStep Functions fits better for visual, multi-service orchestration."
    facts: [durable-pricing, durable-choice]
---
The two workflow types bill different things. Standard charges for how many steps you take. Express charges for how many times you start and how long it runs. Count both before choosing, and remember that one design can use both.

### How it works

1. Count transitions per execution, including likely retries, for Standard.
2. Count executions, duration and memory for Express, then add log costs.
3. Check the hard limits: Express stops at five minutes and may repeat steps.
4. Keep the parts that need history, waits or exactly-once in Standard.
5. Move the busy, short, repeatable parts into a nested Express workflow.

| Shape of the load | Cheaper choice |
| --- | --- |
| Many short runs with many states | Express |
| Few transitions, long duration | Often Standard |
| Waits for people or jobs | Standard |
| Mix of both | Standard parent, Express child |

### Exam cues

- If the question says high volume, short and idempotent, think Express, because duration stays small while Standard pays for every transition.
- If it says audit history, long waits or `.sync`, think Standard, because Express supports neither of the last two.
- If it says reduce transitions, think direct service integrations instead of glue functions, intrinsic or JSONata expressions instead of tiny tasks, and callbacks instead of polling loops.
- If it says a synchronous response from an ordered flow, think Synchronous Express.

### Remember

- Standard: $0.000025 per transition, retries included (US East).
- Express: requests plus GB-second, rounded up to 100 ms.
- Express: five minutes at most, history only in CloudWatch Logs.

> **Trap:** "Express is always cheaper" is false. A long Express run with very few states can cost more than the Standard transitions.
