---
title: Scheduler
level: associate
order: 60
facts:
  - id: schedule-precision
    text: Scheduler invokes targets with 60-second precision when no flexible time window is set.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#schedule-types
  - id: dst-skip
    text: A cron invocation at a nonexistent local time during the spring daylight saving transition is skipped.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#daylist-savings-time
  - id: dst-once
    text: A cron invocation at a repeated local time during the autumn daylight saving transition runs only once, at the second occurrence after the shift.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#daylist-savings-time
  - id: schedule-types
    text: Scheduler supports recurring rate and cron schedules and one-time at schedules.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#schedule-types
  - id: schedule-zones
    text: Cron and one-time schedules can use an IANA time zone.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#time-zones
  - id: rate-start
    text: A rate schedule without StartDate begins invoking its target immediately.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#rate-based
  - id: cron-fields
    text: "Scheduler cron expressions have six fields: minutes, hours, day of month, month, day of week, and year."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#cron-based
  - id: rate-day
    text: A day in a rate schedule is a 24-hour duration even across daylight saving changes.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html#daylist-savings-time
  - id: window
    text: A flexible time window spreads target invocation within the configured window; choose OFF to disable it.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-schedule-flexible-time-windows.html
  - id: execution-role
    text: Scheduler assumes an execution role trusting scheduler.amazonaws.com to call the target.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/setting-up.html
  - id: schedule-retries
    text: Scheduler retry policy accepts an event age of 60 to 86400 seconds and 0 to 185 retries; retries stop
      when either limit is reached.
    source: https://docs.aws.amazon.com/scheduler/latest/APIReference/API_RetryPolicy.html
  - id: schedule-dlq
    text: Scheduler supports a standard SQS DLQ and its execution role needs sqs:SendMessage permission to deliver
      failed invocations there.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/configuring-schedule-dlq.html
  - id: scheduled-lambda
    text: An EventBridge scheduled event can invoke a Lambda function on a cron schedule.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/example_cross_LambdaScheduledEvents_section.html
  - id: legacy-rules
    text: Scheduled rules are a legacy feature limited to the default bus, use UTC, and have one-minute minimum
      precision; AWS recommends Scheduler for scheduled target invocation.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html
  - id: snapshot-target
    text: An EventBridge rule can target the EBS CreateSnapshot API directly.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html#eb-console-targets
  - id: scheduler-input
    text: "An EventBridge Scheduler schedule names its target, an execution role and an optional input that it delivers to the target, such as a JSON payload for a Lambda function."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-targets-templated.html
  - id: metric-alarm-threshold
    text: A CloudWatch metric alarm evaluates metric data against a configured threshold.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html
  - id: metric-query
    text: The CloudWatch GetMetricData API retrieves metric data programmatically.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-classic-getdata.html
  - id: legacy-rate
    text: EventBridge scheduled rules support rate expressions for recurring invocations with a minimum interval of one minute.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html
  - id: scheduler-lambda-recurring
    text: "EventBridge Scheduler can invoke a Lambda function on a recurring rate or cron schedule."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-eventbridge-scheduler.html
  - id: lambda-console-schedule
    text: "The Lambda console Add trigger flow can create an EventBridge Scheduler schedule for a function."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-eventbridge-scheduler.html
  - id: rds-snapshot-api
    text: "The RDS CreateDBSnapshot API creates a DB instance snapshot."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBSnapshot.html
  - id: schedule-groups
    text: A schedule group organizes EventBridge Scheduler schedules, carries the tags for them, and deletes all its schedules when it is deleted.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-schedule-group.html
  - id: group-fixed
    text: A schedule joins a group only when the schedule is created; it cannot be moved to another group later.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-schedule-group-delete.html
  - id: universal-target
    text: "A universal target lets a schedule call an API operation of many AWS services directly. The target ARN names the service and the operation, Input holds the request parameters and the execution role must allow the call."
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-targets-universal.html
cards:
  - id: eventbridge-058
    q: What is the shortest recurring rate supported by an Amazon EventBridge scheduled rule?
    a: One minute. Scheduled rules are a legacy feature.
    facts: [legacy-rate, legacy-rules]
  - id: eventbridge-037
    q: Does disabling the EventBridge Scheduler flexible time window guarantee invocation at an exact second?
    a: No. Scheduler still invokes with 60-second precision.
    trap: true
    facts:
      - schedule-precision
      - window
  - id: eventbridge-034
    q: An EventBridge Scheduler cron time occurs twice when clocks move backward. How many scheduled invocations
      occur for that local time?
    a: One. A repeated autumn time runs only once; a nonexistent spring time is skipped.
    trap: true
    facts:
      - dst-once
      - dst-skip
  - id: eventbridge-013
    q: Which EventBridge feature supports one-time schedules, local time zones, and flexible delivery windows?
    a: EventBridge Scheduler. Use `at` for one-time execution, `cron` for calendar schedules, and `rate` for
      regular intervals.
    facts:
      - schedule-types
      - schedule-zones
      - window
  - id: eventbridge-033
    q: A team needs a daily EventBridge job at a local wall-clock time across daylight saving changes. Which
      schedule should it choose?
    a: Use Scheduler with a cron expression and the required IANA time zone. A rate day is always 24 hours and can
      shift relative to local wall-clock time.
    facts:
      - schedule-zones
      - rate-day
      - schedule-types
  - id: eventbridge-035
    q: A team needs EventBridge Scheduler failures retained after retries. Which configuration and permissions are
      needed?
    a: Configure a standard SQS DLQ and give the Scheduler execution role `sqs:SendMessage` permission. The role
      must also authorize the target invocation.
    facts:
      - schedule-dlq
      - execution-role
  - id: eventbridge-036
    q: An existing scheduled EventBridge rule must create EBS snapshots without a Lambda function. Which target is
      available?
    a: Use the built-in EBS `CreateSnapshot` target. Scheduled rules use the default bus and UTC; AWS recommends
      Scheduler for new scheduled invocations.
    facts:
      - snapshot-target
      - legacy-rules
  - id: eventbridge-053
    q: "A Lambda function invoked by Amazon EventBridge Scheduler needs a customer ID on each run. How can the schedule pass it?"
    a: "Set the schedule target's input; Scheduler delivers that payload to the function."
    facts: [scheduler-input]
  - id: eventbridge-057
    q: How can an EventBridge scheduled rule run a Lambda metric query, and what evaluates a metric threshold directly?
    a: Set the Lambda function as the scheduled target and query CloudWatch with GetMetricData. A CloudWatch metric alarm evaluates a threshold.
    facts: [legacy-rules, scheduled-lambda, metric-query, metric-alarm-threshold]
  - id: eventbridge-061
    q: "How can an EventBridge Scheduler schedule invoke a Lambda function repeatedly?"
    a: "Set the function as the target and choose a recurring cron or rate expression."
    facts: [scheduler-lambda-recurring]
  - id: eventbridge-080
    q: An application creates many Amazon EventBridge Scheduler schedules per environment. How can a team tag them and remove them together when the environment ends?
    a: "Create the schedules in one schedule group per environment.\nTags go on the group, not on single schedules, and deleting the group deletes its schedules."
    facts: [schedule-groups]
  - id: eventbridge-081
    q: EventBridge Scheduler schedules were created in the default schedule group. Can they be moved to a new group?
    a: "No. The group is chosen when the schedule is created.\nCreate the schedules again in the new group."
    trap: true
    facts: [group-fixed]
  - id: eventbridge-099
    q: "EventBridge Scheduler must call one AWS API operation every night. Is a Lambda function needed to make the call?"
    a: "No, when a universal target supports the operation.\nGive the target ARN with service and operation, the request parameters in `Input` and an execution role that allows the call."
    trap: true
    facts: [universal-target]
---
EventBridge Scheduler invokes a target at a chosen time or on a recurring schedule. It supports local time zones and flexible delivery windows, so a job can follow a calendar or run within an acceptable interval.

### How it works

1. Choose the schedule expression, text describing when the job runs.

   | Expression | Use | Timing |
   | --- | --- | --- |
   | `rate` | Regular intervals | Without `StartDate`, begins immediately |
   | `cron` | Calendar-based recurrence | Six fields: minutes, hours, day of month, month, day of week, year |
   | `at` | One-time invocation | Runs at the specified date and time |

2. For cron or one-time execution, choose an IANA time zone, a named set of local clock rules.
3. Set the flexible time window to `OFF` or choose a window within which invocation can occur.
4. Provide an execution role, an IAM role assumed by `scheduler.amazonaws.com`, with permission to call the target.
5. Configure retry age, retry count, and a standard SQS DLQ for failed invocations. Grant the execution role permission to send messages to the DLQ.
6. Choose the schedule group when you create the schedule. Groups organize, tag and delete schedules together.

Legacy scheduled rules use the default event bus, UTC, and at least one-minute precision. AWS recommends Scheduler for scheduled invocations. An existing rule can directly target the EBS `CreateSnapshot` API without a Lambda intermediary.

### Exam cues

- If the question says run an RDS API operation on a schedule, think a Scheduler target that invokes a Lambda function using an AWS SDK, because the function can call the RDS API.
- If the question says repeatedly invoke a Lambda function on a timetable, think EventBridge Scheduler with a cron or rate expression, because it supports recurring Lambda targets.
- If the question says create a schedule while configuring a Lambda function, think Add trigger in the Lambda console, because it can create an EventBridge Scheduler schedule.
- If the question says run an existing EventBridge scheduled rule every minute, think a rate expression, because one minute is its minimum interval.
- If the question says evaluate a metric threshold, think a CloudWatch alarm, because a scheduled rule invokes its target on a schedule and does not evaluate the threshold itself.
- If the question says run once in a named time zone, think Scheduler with `at`, because one-time scheduling and time zones are supported.
- If the question says keep the same local daily time, think cron with the local time zone, because a rate day is always 24 hours.
- If the question says distribute jobs within an acceptable interval, think a flexible time window, because Scheduler can spread invocations within it.
- If the question says retain failed scheduled invocations, think a standard SQS DLQ plus execution-role permissions, because Scheduler must deliver the failure there.
- If the question says call one AWS API on a schedule with the least code, think a universal target, because Scheduler makes the call itself.

### Remember

- Types: `rate`, `cron`, and `at`.
- Retry configuration: 60 to 86400 seconds of event age and 0 to 185 retries; the first exhausted limit stops retries.
- A rate day is 24 hours, including daylight saving transitions.
- A schedule can pass an input payload to its target.
- Schedule groups hold the tags. Deleting a group deletes its schedules, and a schedule cannot change group.

> **Trap:** A rate day is always 24 hours, so it can shift relative to local wall-clock time when daylight saving time changes.
