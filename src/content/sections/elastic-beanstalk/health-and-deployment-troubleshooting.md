---
title: Health and deployment troubleshooting
level: associate
order: 80
facts:
  - id: health-inputs
    text: Enhanced health combines an instance agent's operating system metrics and request logs with load balancer, Auto Scaling, and deployment information.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html#health-enhanced
  - id: agent-frequency
    text: The enhanced health agent reports instance metrics to Beanstalk every 10 seconds.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html#health-enhanced-agent
  - id: health-causes
    text: The console Health page and eb health show health status and causes.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html#health-enhanced-factors
  - id: deployment-id
    text: Instance deployment IDs identify versions left after a failed rolling application deployment.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html#health-enhanced-factors
  - id: health-log
    text: Instances in a failed immutable update upload bundle logs to S3 before termination.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environmentmgmt-updates-immutable.html#environmentmgmt-updates-immutable
  - id: immutable-log-retention
    text: Failed immutable update logs remain in S3 for one hour, compared with the standard 15 minutes for bundle and tail logs.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environmentmgmt-updates-immutable.html#environmentmgmt-updates-immutable
  - id: event-types
    text: Beanstalk sends environment health transitions, operation state changes, resource state changes, and managed update events to EventBridge.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.eventbridge.html#AWSHowTo.eventbridge
  - id: event-response
    text: EventBridge rules match Beanstalk events and invoke targets such as SNS notifications or Lambda functions.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.eventbridge.html#AWSHowTo.eventbridge
  - id: event-delivery
    text: Beanstalk events use best-effort delivery to EventBridge; events may be delayed or not delivered.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.eventbridge.html#AWSHowTo.eventbridge
  - id: instance-logs
    text: Instance logs provide command and application output for investigating deployment failures.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customize-containers-ec2.html#linux-commands
  - id: cloudwatch-log-streaming
    text: When instance log streaming is enabled, Elastic Beanstalk sends environment instance log files to CloudWatch Logs.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.cloudwatchlogs.html#AWSHowTo.cloudwatchlogs.loggroups
  - id: cloudwatch-log-retention
    text: "Elastic Beanstalk can configure a retention period for instance logs streamed to CloudWatch Logs."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.cloudwatchlogs.html
  - id: sns-notifications
    text: "An environment can send notable events, such as errors and health changes, to an email address. Elastic Beanstalk creates and manages the SNS topic for it."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.sns.html
  - id: sns-all-or-nothing
    text: "These notifications can only be on or off. For chosen events, use EventBridge rules."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.sns.html
cards:
  - id: elastic-beanstalk-029
    q: How does Elastic Beanstalk enhanced health help troubleshoot a failed release?
    a: It combines request and operating system data with environment state. Inspect Health or eb health causes, compare instance deployment IDs, and retrieve logs.
    facts:
      - health-inputs
      - health-causes
      - deployment-id
      - health-log
      - instance-logs
  - id: elastic-beanstalk-056
    q: An Elastic Beanstalk environment should notify operators when health degrades. Which integration fits?
    a: Use an EventBridge rule matching environment health transitions and target SNS or Lambda. Delivery is best effort.
    facts:
      - event-types
      - event-response
      - event-delivery
  - id: elastic-beanstalk-057
    q: An Elastic Beanstalk immutable update failed and its replacement instances were removed. Where are the diagnostic logs and how long do they remain?
    a: The instances upload bundle logs to S3 before termination. Logs from a failed immutable update remain for one hour.
    facts:
      - health-log
      - immutable-log-retention
  - id: elastic-beanstalk-059
    q: A team wants Elastic Beanstalk environment instance logs sent to CloudWatch Logs for troubleshooting. What should it enable?
    a: Enable instance log streaming to CloudWatch Logs.
    facts:
      - cloudwatch-log-streaming
  - id: elastic-beanstalk-091
    q: "An operator wants an email when the health of an Elastic Beanstalk environment changes, with the least setup. What fits?"
    a: "Enter an email address in the notification settings of the environment.\nElastic Beanstalk creates the SNS topic and the subscription. Use an EventBridge rule only to choose certain events."
    facts: [sns-notifications, sns-all-or-nothing]
---
Elastic Beanstalk enhanced health explains an environment's or instance's health by combining instance metrics, request logs, and operation state.

### How it works

1. The instance health agent reads request logs and operating system metrics and sends metrics to Beanstalk every 10 seconds. Beanstalk combines these with load balancer, Auto Scaling, and deployment state.
2. Inspect **Health** in the console or `eb health` for causes. Compare each instance's deployment ID, the identifier of its last deployment, to locate versions left behind after a failed rolling deployment. Retrieve instance logs for the failure details.
3. Match health transitions or operation state changes with EventBridge rules to invoke SNS notifications or Lambda functions. Beanstalk events use best-effort delivery, so individual events can be delayed or missing.

Enable instance log streaming to send environment log files to CloudWatch Logs.

### Exam cues

- If the question says keep streamed instance logs for a selected period, think the CloudWatch Logs retention setting, because Elastic Beanstalk lets you configure it.
- If the question says failed rolling deployment with different versions across instances, think deployment IDs and health causes, because they identify which deployment reached each instance.
- If the question says notify on environment health or deployment failure, think EventBridge rules, because Beanstalk publishes health and operation transitions.
- If the question says failed immutable instances disappeared, think S3 bundle logs, because they are uploaded before termination.
- If the question says send instance logs to CloudWatch Logs, think instance log streaming, because Elastic Beanstalk sends the environment's log files when it is enabled.

### Remember

- Agent reports: every 10 seconds.
- Failed immutable logs: one hour in S3. Standard bundle and tail logs: 15 minutes.
- Environment notifications are on or off. EventBridge filters events.

> **Trap:** An EventBridge rule for Beanstalk health events is not a guaranteed record of every transition, because delivery is best effort.
