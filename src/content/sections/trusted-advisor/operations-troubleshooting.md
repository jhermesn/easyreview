---
title: AWS Trusted Advisor operations and troubleshooting
level: associate
order: 55
facts:
  - id: check-severity
    text: Trusted Advisor uses green for no problems detected, yellow for investigation recommended, and red
      for action recommended.
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#view-check-categories
  - id: eventbridge
    text: EventBridge rules can match Trusted Advisor check status changes and invoke targets such as Lambda
      or SNS. Creating these rules needs a Business Support+, Enterprise Support or Unified Operations plan.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: event-region
    text: Trusted Advisor events are emitted to EventBridge in US East (N. Virginia), and delivery is best effort.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: service-limit-usage
    text: "The CloudWatch metric ServiceLimitUsage of Trusted Advisor gives the use of a resource as a percentage of its service quota."
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-metrics-ta.html#trusted-advisor-servicelevel-metrics
cards:
  - id: trusted-advisor-026
    q: "An AWS Trusted Advisor service limit check turns yellow. What operational response does that status call for?"
    a: "Investigate the quota usage. Yellow means investigation is recommended."
    facts: [check-severity]
  - id: trusted-advisor-027
    q: "A team wants an automated notification when an AWS Trusted Advisor check changes status. Which notification path should it configure?"
    a: "Create an EventBridge rule in US East (N. Virginia) matching Trusted Advisor check status changes and target SNS. The account needs a Business Support+, Enterprise Support or Unified Operations plan, and event delivery is best effort."
    facts: [eventbridge, event-region]
  - id: trusted-advisor-030
    q: "Operators want a CloudWatch alarm before an account reaches a service quota that Trusted Advisor checks. Which metric do they use?"
    a: "`ServiceLimitUsage` in the Trusted Advisor namespace, filtered by service, limit and Region.\nIt is a percentage of the quota, so set the threshold at, for example, 80."
    facts: [service-limit-usage]
---
AWS Trusted Advisor check statuses indicate when investigation or action is recommended. EventBridge can route check status changes to notification or automation targets.

### How it works

1. Interpret green as no problems detected, yellow as investigation recommended, and red as action recommended.
2. Create an EventBridge rule in US East (N. Virginia) to match Trusted Advisor check status changes.
3. Select a target such as SNS or Lambda. Event delivery is best effort.

### Exam cues

- If the question says a Trusted Advisor service limit check turns yellow, think investigate, because yellow recommends investigation.
- If the question says send an automated notification for a check status change, think EventBridge targeting SNS, because rules can match Trusted Advisor status changes.
- If the question says where to receive Trusted Advisor events, think US East (N. Virginia), because Trusted Advisor emits them there.

### Remember

- Green: no problems detected. Yellow: investigate. Red: act.
- Trusted Advisor events use US East (N. Virginia).
- Event delivery is best effort.
- `ServiceLimitUsage` is a percentage of the quota, not a count.

> **Trap:** An EventBridge rule does not make Trusted Advisor event delivery guaranteed; delivery remains best effort.
