---
title: Managed rules for compute and network checks
level: professional
order: 75
facts:
  - id: ssl-only
    text: s3-bucket-ssl-requests-only checks that S3 bucket policies require SSL/TLS and marks a bucket noncompliant when its policy allows HTTP requests.
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-ssl-requests-only.html
  - id: tenancy-rule
    text: desired-instance-tenancy checks the tenancy of EC2 instances against DEFAULT, DEDICATED or HOST, with optional lists of host IDs and AMI IDs.
    source: https://docs.aws.amazon.com/config/latest/developerguide/desired-instance-tenancy.html
  - id: flow-logs-rule
    text: vpc-flow-logs-enabled is a periodic rule that finds VPCs with no flow logs.
    source: https://docs.aws.amazon.com/config/latest/developerguide/vpc-flow-logs-enabled.html
  - id: imdsv2-rule
    text: ec2-imdsv2-check marks an EC2 instance noncompliant when HttpTokens is optional.
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-imdsv2-check.html
  - id: imds-metrics
    text: The metric MetadataNoToken counts IMDSv1 calls that were made, while ImdsV1Enabled shows whether an instance allows IMDSv1 even with no calls.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-transition-to-version-2.html
  - id: profile-rule
    text: ec2-instance-profile-attached marks an EC2 instance noncompliant when it has no IAM instance profile.
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-instance-profile-attached.html
  - id: role-policy-rule
    text: iam-role-managed-policy-check checks that every managed policy in a list is attached to the IAM role.
    source: https://docs.aws.amazon.com/config/latest/developerguide/iam-role-managed-policy-check.html
  - id: asg-elb-rule
    text: autoscaling-group-elb-healthcheck-required flags an Auto Scaling group that is associated with a load balancer but does not use its health checks.
    source: https://docs.aws.amazon.com/config/latest/developerguide/autoscaling-group-elb-healthcheck-required.html
  - id: item-change-event
    text: EventBridge can match Config Configuration Item Change events to alert on any recorded change of a resource, and Config Rules Compliance Change events to alert on a compliance result.
    source: https://docs.aws.amazon.com/config/latest/developerguide/monitor-config-with-cloudwatchevents.html
cards:
  - id: config-086
    q: No instance made an IMDSv1 call last month, but the AWS Config rule `ec2-imdsv2-check` reports noncompliant instances. Is the rule wrong?
    a: "No. It checks the setting `HttpTokens`, not the usage.\nThe `MetadataNoToken` metric shows only the calls that were made."
    trap: true
    facts: [imdsv2-rule, imds-metrics]
  - id: config-087
    q: Every EC2 instance must have an IAM instance profile. Which AWS Config managed rule fits, `ec2-instance-profile-attached` or `iam-role-managed-policy-check`?
    a: "`ec2-instance-profile-attached`.\nThe other rule checks which policies a role has."
    facts: [profile-rule, role-policy-rule]
  - id: config-088
    q: Licenses require EC2 instances on named Dedicated Hosts. Is a custom AWS Config rule needed to check this?
    a: No. Use `desired-instance-tenancy` with tenancy `HOST` and the list of host IDs.
    facts: [tenancy-rule]
  - id: config-089
    q: New VPCs must get flow logs without manual work. How can AWS Config help?
    a: "Use the rule `vpc-flow-logs-enabled` and an Automation runbook that creates the flow log as remediation.\nThe rule runs periodically, so new VPCs are found at the next run."
    facts: [flow-logs-rule]
  - id: config-090
    q: A team wants a message for every change to a security group, even when all AWS Config rules stay compliant. Which event does EventBridge match?
    a: "Config Configuration Item Change.\nA compliance change event arrives only when a rule result changes."
    trap: true
    facts: [item-change-event]
  - id: config-091
    q: Which AWS Config managed rule finds S3 buckets whose policy allows plain HTTP?
    a: "`s3-bucket-ssl-requests-only`."
    facts: [ssl-only]
  - id: config-092
    q: An Auto Scaling group behind a load balancer keeps instances that fail the load balancer checks. Which AWS Config rule finds such groups?
    a: "`autoscaling-group-elb-healthcheck-required`."
    facts: [asg-elb-rule]
---
AWS Config has managed rules for many common checks, so a custom rule is the exception. The names look alike, so read what each rule evaluates: the setting itself, not how the resource is used.

### How it works

1. Search the managed rules first, and write a custom rule only when none evaluates the setting.
2. Check what triggers the rule. Most of these rules run on configuration changes, while `vpc-flow-logs-enabled` runs periodically.
3. Attach remediation that runs an Automation runbook, managed or your own.
4. Choose the EventBridge event for alerts: item change for every recorded change, compliance change for rule results.

### Exam cues

- If the question says allow only IMDSv2 on all instances, think `ec2-imdsv2-check`, because it reads the setting even when nothing calls IMDSv1.
- If the question says any change to a resource must raise an alert, think Config Configuration Item Change events, because rules report only their own results.
- If the question says check tenancy or host placement, think `desired-instance-tenancy`, because it accepts tenancy, host IDs and AMI IDs.

### Remember

- `HttpTokens: optional` is noncompliant for `ec2-imdsv2-check`.
- `vpc-flow-logs-enabled` is periodic.

> **Trap:** Zero IMDSv1 calls does not mean that IMDSv1 is off. Check the setting or the `ImdsV1Enabled` metric.
