---
title: Activities and heartbeats
level: associate
order: 35
facts:
  - id: activity-what
    text: A Step Functions activity ties a Task state to work done by an activity worker that you host, such as an application on EC2, a Lambda function or a mobile device that can make HTTP calls.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-activities.html#activities-overview
  - id: create-activity
    text: An activity must be created with CreateActivity or the console before first use; its ARN goes in the Task state's Resource field.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html#state-task-activity
  - id: standard-only
    text: Activities work only in Standard Workflows, not Express Workflows.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html#state-task-activity
  - id: get-task
    text: A worker polls with GetActivityTask using the activity ARN and receives the task input plus a task token.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-activities.html#activities-overview
  - id: report
    text: The worker reports the outcome with SendTaskSuccess or SendTaskFailure, passing the task token, and sends SendTaskHeartbeat while it is still working.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-activities.html#activities-api
  - id: heartbeat-seconds
    text: HeartbeatSeconds on a Task state sets the longest allowed gap between worker heartbeats and must be lower than TimeoutSeconds; if a gap is longer, the state fails with States.Timeout.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html#task-state-fields
  - id: timeout-seconds
    text: TimeoutSeconds caps how long a task may run before States.Timeout; activities have no default timeout, so they can wait until the execution's maximum duration.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html#task-state-fields
cards:
  - id: step-functions-027
    q: Activity workers on tablets sometimes die mid-task (for example, a dead battery). The workflow must hand the task to another worker quickly and fail after three tries. What should the Task state set?
    a: A short HeartbeatSeconds so a silent worker fails the state with States.Timeout, plus a Retry with MaxAttempts 3.
    facts: [heartbeat-seconds]
  - id: step-functions-028
    q: An app on employee devices acts as a Step Functions activity worker. Which API calls does it make?
    a: GetActivityTask to receive work, SendTaskHeartbeat while working, and SendTaskSuccess or SendTaskFailure when done (after the activity exists, created with CreateActivity).
    facts: [get-task, report, create-activity]
  - id: step-functions-029
    q: Without HeartbeatSeconds or TimeoutSeconds, how long does an activity task wait for a worker's result?
    a: There is no default timeout, so it can wait until the execution reaches its maximum duration.
    trap: true
    facts: [timeout-seconds]
  - id: step-functions-030
    q: Can an Express Workflow use an activity task?
    a: No. Activities are supported only in Standard Workflows.
    trap: true
    facts: [standard-only]
---
Activities let a Step Functions Task state wait for work done by your own code anywhere: a server, a container or a phone app. The worker pulls tasks and reports back.

### How it works

1. Create the activity (`CreateActivity` or console) and put its ARN in a Task state of a Standard Workflow.
2. The worker calls `GetActivityTask` with the activity ARN and gets the input and a task token.
3. While working, it calls `SendTaskHeartbeat` more often than `HeartbeatSeconds`.
4. It finishes with `SendTaskSuccess` or `SendTaskFailure`, using the task token.
5. A missed heartbeat or an exceeded `TimeoutSeconds` fails the state with `States.Timeout`.

### Exam cues

- If the question says workers may vanish and the task must be reassigned fast, think a short `HeartbeatSeconds` with `Retry`, because a silent worker times out without waiting for the full task timeout.
- If the question says list the calls an activity worker makes, think `GetActivityTask`, `SendTaskHeartbeat`, `SendTaskSuccess` and `SendTaskFailure`, because the worker pulls work and reports it.
- If the question says an activity in an Express Workflow, think not supported, because activities need Standard Workflows.

### Remember

- `HeartbeatSeconds` must be lower than `TimeoutSeconds`.
- Activities have no default timeout.

> **Trap:** A worker that keeps working but stops sending heartbeats still fails the state. Only heartbeats within `HeartbeatSeconds` keep the task alive.
