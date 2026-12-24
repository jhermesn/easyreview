---
title: "Triggers and workflows"
level: associate
order: 70
facts:
  - id: triggers
    text: "Glue supports scheduled cron triggers, conditional triggers that watch job or crawler states, and on-demand triggers; workflow start triggers also support EventBridge events."
    source: https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html
  - id: conditions
    text: "Conditional triggers can wait for any or all watched conditions; supported job states include SUCCEEDED, FAILED, STOPPED and TIMEOUT."
    source: https://docs.aws.amazon.com/glue/latest/dg/about-triggers.html
  - id: chain
    text: "Dependent jobs and crawlers start only when their predecessor was started by a trigger; all members of a dependency chain must descend from one scheduled or on-demand trigger."
    source: https://docs.aws.amazon.com/glue/latest/dg/about-triggers.html
  - id: activation
    text: "Scheduled and conditional triggers can be activated at creation; on-demand triggers remain in CREATED rather than entering ACTIVATED or DEACTIVATED."
    source: https://docs.aws.amazon.com/glue/latest/dg/about-triggers.html
  - id: schedule
    text: "Glue schedules use UTC cron expressions and cannot run more frequently than every five minutes."
    source: https://docs.aws.amazon.com/glue/latest/dg/monitor-data-warehouse-schedule.html
  - id: properties
    text: "A Glue workflow graphs jobs, crawlers and triggers; workflow run properties are shared name-value pairs that jobs can retrieve and update for later jobs."
    source: https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html
  - id: batch
    text: "EventBridge workflow batching starts a run when either the event count or time window is reached; the window begins at the first event and defaults to a maximum of 900 seconds."
    source: https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html
  - id: s3-events
    text: "S3 data events can notify a Glue workflow through a CloudTrail trail and an EventBridge rule that targets the workflow with a role allowed to call glue:notifyEvent."
    source: https://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html
  - id: delivery
    text: "Glue does not guarantee EventBridge message delivery or deduplicate repeated messages."
    source: https://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html
  - id: resume
    text: "Resuming a workflow reruns selected job or crawler nodes and their downstream nodes under a new run ID; other nodes and their prior details are copied into its graph."
    source: https://docs.aws.amazon.com/glue/latest/dg/resuming-workflow.html
  - id: resume-state
    text: "A workflow must be COMPLETED to resume; that state does not prove all nodes succeeded, and resuming does not roll back partially processed data."
    source: https://docs.aws.amazon.com/glue/latest/dg/resuming-workflow.html
  - id: step-functions
    text: "Step Functions can start a Glue job run as a task and, with the .sync pattern, wait for it to finish before the next state."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html
  - id: blueprints
    text: "A Glue blueprint is a parameterized template that generates workflows with their jobs and crawlers, so one blueprint serves many similar pipelines."
    source: https://docs.aws.amazon.com/glue/latest/dg/blueprints-overview.html
  - id: file-gateway
    text: "S3 File Gateway can send an event when one file, or a whole working set, has finished uploading to S3; a CloudWatch Events (now Amazon EventBridge) rule routes it to a target."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/monitoring-file-gateway.html#get-notification
cards:
  - id: glue-055
    q: "An AWS Glue downstream job should run after both upstream jobs succeed. How should its trigger be configured?"
    a: "Use a conditional trigger requiring all watched jobs to reach SUCCEEDED."
    facts: ["conditions"]
  - id: glue-056
    q: "An AWS Glue job succeeds after being started manually, but its conditional dependent job does not start. Why?"
    a: "The predecessor must have been started by a trigger to continue the dependency chain."
    facts: ["chain"]
    trap: true
  - id: glue-057
    q: "An AWS Glue workflow must pass an output location between jobs in one run. What feature fits?"
    a: "Workflow run properties. Jobs can retrieve and modify shared name-value pairs."
    facts: ["properties"]
  - id: glue-058
    q: "An AWS Glue event trigger has a batch count and a time window. Must both conditions be met?"
    a: "No. The first condition reached starts the workflow; the window begins with the first event."
    facts: ["batch"]
    trap: true
  - id: glue-059
    q: "S3 uploads recorded by AWS CloudTrail should start an AWS Glue workflow through Amazon EventBridge. What does the EventBridge rule need?"
    a: "The workflow as its target, with a role that allows `glue:notifyEvent` on it.\nThe CloudTrail trail must log the S3 data events."
    facts: [s3-events]
  - id: glue-060
    q: "Does AWS Glue deduplicate repeated EventBridge notifications for a workflow?"
    a: "No. Design idempotent processing for repeated events."
    facts: ["delivery"]
    trap: true
  - id: glue-061
    q: "An AWS Glue workflow resumes from a failed job after its problem is fixed. Which nodes rerun and which run ID is used?"
    a: "The selected job and its downstream nodes rerun under a new workflow run ID."
    facts: ["resume"]
  - id: glue-062
    q: "An AWS Glue workflow says COMPLETED. Does that prove every job and crawler succeeded?"
    a: "No. Inspect individual nodes; partially executed workflows can also be COMPLETED."
    facts: ["resume-state"]
    trap: true
  - id: glue-063
    q: "An AWS Glue scheduled trigger uses cron. Which timezone and minimum interval apply?"
    a: "UTC and a minimum interval of five minutes."
    facts: ["schedule"]
  - id: glue-108
    q: "A pipeline must run an AWS Glue job, wait for it and then call other AWS services. What can orchestrate it?"
    a: "Step Functions, with the Glue .sync task. Glue workflows chain Glue jobs and crawlers."
    facts: ["step-functions", "properties"]
  - id: glue-142
    q: "Many teams need almost the same AWS Glue workflow with different paths and tables. What avoids building each one by hand?"
    a: "An AWS Glue blueprint. Each run with new parameters generates a workflow with its jobs and crawlers."
    facts: [blueprints]
  - id: glue-143
    q: "An AWS Glue pipeline must start only after S3 File Gateway has uploaded a whole set of files. Which signal fits?"
    a: "The working file set upload notification of the gateway, matched by an Amazon EventBridge rule.\nA notification for each file would fire before the set is complete."
    facts: [file-gateway]
---
AWS Glue workflows coordinate jobs and crawlers through triggers. Shared run properties carry values between jobs, and the run graph shows which nodes completed.

### How it works

1. Choose a scheduled, on-demand or EventBridge start trigger. Activate scheduled and conditional triggers when they should run.
2. Add conditional triggers for success or failure states, choosing whether any or all watched conditions must match.
3. Share values through workflow run properties and inspect the graph for individual failures.
4. After correcting a failure, resume from selected attempted job or crawler nodes. Those nodes and their descendants run under a new ID.

Glue workflows chain Glue jobs and crawlers. When the pipeline includes other services, Step Functions can start a Glue job and wait for it.

| Start condition | Control | Detail |
|---|---|---|
| Fixed time | Scheduled trigger | Cron uses UTC |
| Manual start | On-demand trigger | Remains in CREATED |
| Job or crawler completion | Conditional trigger | Any or all watched states |
| Incoming events | EventBridge start trigger | Optional count and time batching |

To start a workflow from S3 data events, configure a CloudTrail trail and an EventBridge rule whose target role can notify the workflow. Processing must tolerate duplicate notifications. For files that arrive through S3 File Gateway, use its upload notifications, which can cover one file or a whole working set.

When many workflows differ only in their inputs, write one blueprint and generate them from parameters.

### Exam cues

- If the question says a manually started job does not continue a trigger chain, think trigger ancestry, because dependent jobs require a triggered predecessor.
- If the question says many events should share one run, think event batching, because count or elapsed time starts the run.
- If the question says repair only part of a workflow, think resume, because selected nodes and descendants rerun.

- If the question says create many similar workflows, think blueprints, because parameters replace copies.

### Remember

- Watched job states: SUCCEEDED, FAILED, STOPPED and TIMEOUT.
- Default and maximum event batch window: 900 seconds.
- Cron minimum interval: five minutes, using UTC.
- A resumed run has a new ID and does not roll back partial output.

> **Trap:** COMPLETED describes workflow execution status. Check the graph to determine whether individual jobs and crawlers succeeded.
