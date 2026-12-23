---
title: Operational notifications, filter changes and cross-Region delivery
level: professional
order: 40
facts:
  - id: propagation
    text: Filter policy additions or changes can take up to 15 minutes to fully take effect.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-subscription-filter-policies.html#sns-subscription-filter-policies
  - id: scaling-success
    text: Auto Scaling SNS notification types autoscaling:EC2_INSTANCE_LAUNCH and
      autoscaling:EC2_INSTANCE_TERMINATE report successful instance launch and termination.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-sns-notifications.html#ec2-auto-scaling-sns-notifications
  - id: scaling-failure
    text: Auto Scaling SNS notification types autoscaling:EC2_INSTANCE_LAUNCH_ERROR and
      autoscaling:EC2_INSTANCE_TERMINATE_ERROR report failed launch and termination.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-sns-notifications.html#ec2-auto-scaling-sns-notifications
  - id: commands
    text: Systems Manager Run Command and Maintenance Windows can publish command or per-node invocation status
      changes to SNS Standard topics.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-sns-notifications.html
  - id: organization
    text: Organizations activity can trigger EventBridge rules in us-east-1 with SNS as a notification target.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_cloudwatch-integration.html#orgs_cloudwatch-integration
  - id: advisor
    text: Trusted Advisor check metrics in us-east-1 can be monitored by CloudWatch alarms that notify SNS.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-metrics-ta.html#cloudwatch-metrics-ta
  - id: database
    text: Aurora event notifications use an SNS destination topic whose policy allows the RDS event service to
      publish.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.GrantingPermissions.html#USER_Events.GrantingPermissions
  - id: cross-region
    text: "An SNS topic can deliver to an SQS queue or a Lambda function in another Region. Create the subscription in the Region of the topic."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-cross-region-delivery.html
  - id: cross-region-opt-in
    text: "For SNS delivery between a default Region and an opt-in Region, the SQS queue policy must name a Regional service principal, such as sns.ap-east-1.amazonaws.com, that uses the opt-in Region."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-cross-region-delivery.html
cards:
  - id: sns-016
    q: A new SNS subscription filter seems to behave inconsistently immediately after an update. What documented
      behavior explains this?
    a: Eventual consistency. Filter policy changes can take up to 15 minutes to fully take effect.
    facts:
      - propagation
  - id: sns-010
    q: Which Auto Scaling notification types send successful launch and termination events to SNS?
    a: autoscaling:EC2_INSTANCE_LAUNCH and autoscaling:EC2_INSTANCE_TERMINATE. Failure variants end in _ERROR.
    facts:
      - scaling-success
      - scaling-failure
  - id: sns-011
    q: A Systems Manager operator needs SNS notifications for failed commands on individual nodes. What should be
      configured?
    a: Run Command SNS status notifications at invocation level, selecting the failure states, with an SNS
      Standard topic.
    facts:
      - commands
  - id: sns-012
    q: A team needs SNS notifications for Organizations account activity or Trusted Advisor check changes. Where
      should the routing be configured?
    a: In us-east-1. Use Organizations EventBridge rules targeting SNS, or CloudWatch alarms on Trusted Advisor
      metrics with an SNS action.
    facts:
      - organization
      - advisor
  - id: sns-013
    q: Aurora event notifications must reach an SNS topic. What access policy is required at the destination?
    a: The SNS topic policy must allow the RDS event service to publish the database event notifications.
    facts:
      - database
  - id: sns-041
    q: "A design needs one Amazon SNS topic to feed SQS queues in three Regions. Must it add a topic in each Region or a forwarding function?"
    a: "No. SNS delivers to SQS queues in other Regions directly.\nSubscribe each queue from the topic Region, and let its queue policy accept the topic."
    trap: true
    facts: [cross-region]
  - id: sns-042
    q: "An Amazon SNS topic in an opt-in Region cannot deliver to an SQS queue in US East (N. Virginia), although the queue policy allows `sns.amazonaws.com`. What is wrong?"
    a: "The service principal.\nUse the one for the opt-in Region, in the form `sns.<opt-in-region>.amazonaws.com`."
    trap: true
    facts: [cross-region-opt-in]
---
Amazon SNS can carry operational notifications from several AWS services. The configuration depends on the event source, and subscription filter changes need time to take effect.

### How it works

1. Select the event source and its notification path:

   | Event source | Path to SNS |
   |---|---|
   | EC2 Auto Scaling | Select launch or termination notification types, including error types for failures. |
   | Systems Manager | Send Run Command or Maintenance Windows status changes to an SNS Standard topic. An invocation is a command sent to an individual node. |
   | AWS Organizations | Configure an EventBridge rule in `us-east-1` with SNS as the target. |
   | AWS Trusted Advisor | Monitor check metrics with a CloudWatch alarm in `us-east-1` and notify SNS. |
   | Amazon Aurora | Allow the RDS event service to publish in the destination topic policy. |

2. When a subscription filter policy is added or changed, allow for eventual consistency: the change can take up to 15 minutes to fully take effect.

3. To deliver to an SQS queue or Lambda function in another Region, create the subscription in the topic Region and allow the topic in the queue or function policy. When one of the Regions is opt-in, use the Regional SNS service principal in that policy.

### Exam cues

- If the question says an Auto Scaling launch or termination failed, think notification types ending in `_ERROR`, because the types without that suffix report success.
- If the question says a command failed on an individual node, think Systems Manager invocation status notifications on a Standard topic, because an invocation is the per-node command.
- If the question says Organizations account activity or Trusted Advisor check changes need SNS notifications, think `us-east-1`, because the paths use an EventBridge rule or a CloudWatch alarm there, respectively.
- If the question says Aurora event notifications need to reach SNS, think the destination topic policy, because it must allow the RDS event service to publish.
- If the question says one topic must reach queues in several Regions, think direct cross-Region delivery, because SNS supports it for SQS and Lambda.
- If the question says a filter behaves inconsistently just after an update, think eventual consistency, because the change may still be propagating.

### Remember

- Auto Scaling success types: `autoscaling:EC2_INSTANCE_LAUNCH` and `autoscaling:EC2_INSTANCE_TERMINATE`. Failure types add `_ERROR`.
- Systems Manager status notifications use SNS Standard topics.
- Filter policy additions and changes can take up to 15 minutes to fully take effect.

> **Trap:** A newly changed filter policy may not take effect immediately. Allow up to 15 minutes before judging its behavior.
