---
title: "Trusted Advisor basics"
level: foundational
order: 5
facts:
  - id: recommends
    text: "AWS Trusted Advisor inspects an AWS environment and recommends ways to save money, improve availability and performance, and close security gaps."
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html#trusted-advisor
  - id: basic-checks
    text: "With Basic Support, Trusted Advisor offers all Service Limits checks and selected Security and Fault Tolerance checks."
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html#trusted-advisor
  - id: categories
    text: Checks cover Security, Performance, Cost optimization, Service limits, Fault tolerance and Operational Excellence.
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#view-check-categories
  - id: eventbridge
    text: EventBridge rules can match Trusted Advisor check status changes and invoke targets such as Lambda or SNS.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: event-region
    text: Trusted Advisor events are emitted to EventBridge in US East (N. Virginia), and delivery is best effort.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: event-support
    text: Creating an EventBridge rule for Trusted Advisor checks requires Business Support+, Enterprise Support or Unified Operations.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: basic-security-examples
    text: Basic Support includes checks for S3 bucket permissions, MFA on the root account and security groups with specific unrestricted ports.
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html
  - id: cloudtrail-check
    text: The AWS CloudTrail Management Event Logging security check checks whether CloudTrail is recording management events in the account.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#aws-cloudtrail-man-events-log
  - id: ebs-underutilized
    text: The Underutilized Amazon EBS volumes check flags volumes that are unattached or have had very low write activity.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cost-optimization-checks.html#underutilized-amazon-ebs-volumes
  - id: idle-load-balancers
    text: Trusted Advisor identifies idle Classic Load Balancers as a potential cost optimization opportunity.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cost-optimization-checks.html#idle-load-balancers
  - id: low-utilization-criteria
    text: The original low utilization check for EC2 flags an instance whose daily CPU use was 10% or less and network traffic 5 MB or less on at least 4 of the last 14 days.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cost-optimization-checks.html#low-utilization-amazon-ec2-instances
  - id: ec2-cost-check
    text: AWS calls that check legacy and recommends its newer EC2 cost check, which shows recommendations from Cost Optimization Hub and needs Compute Optimizer turned on.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cost-optimization-checks.html
cards:
  - id: trusted-advisor-016
    q: "Which AWS service recommends cost savings, security fixes and service limit warnings based on AWS best practices?"
    a: "AWS Trusted Advisor."
    facts: [recommends]
  - id: trusted-advisor-017
    q: "Does an account on Basic Support get every AWS Trusted Advisor check?"
    a: "No. Basic Support gets all Service Limits checks and selected Security and Fault Tolerance checks; the full set needs a higher support plan."
    trap: true
    facts: [basic-checks]
  - id: trusted-advisor-001
    q: What does Trusted Advisor check, and how can its check events trigger automation?
    a: "Trusted Advisor recommends improvements in security, performance, cost, service limits, fault tolerance and operational excellence. EventBridge rules in us-east-1 can invoke targets such as Lambda or SNS; eligible support is required."
    facts: [categories, eventbridge, event-region, event-support]
  - id: trusted-advisor-013
    q: "A company wants to identify idle Classic Load Balancers that may add unnecessary cost. Which AWS Trusted Advisor check helps?"
    a: "The Idle Load Balancers check identifies idle Classic Load Balancers for cost optimization."
    facts: [idle-load-balancers]
  - id: trusted-advisor-015
    q: "AWS Trusted Advisor flags unattached Amazon EBS volumes and idle Classic Load Balancers. Which check category do these findings belong to?"
    a: "Cost optimization. Those checks point to resources that may cost money without doing useful work."
    facts: [categories, ebs-underutilized, idle-load-balancers]
  - id: trusted-advisor-014
    q: Which AWS Trusted Advisor check finds EBS volumes that are unattached or barely used?
    a: Underutilized Amazon EBS volumes, a cost optimization check.
    facts: [ebs-underutilized]
  - id: trusted-advisor-028
    q: AWS Trusted Advisor flags an EC2 instance for low utilization, but the application on it uses most of its memory. How can both be true?
    a: "The low utilization check looks at CPU and network use, not at memory inside the instance.\nLook at memory separately before you choose a smaller type."
    trap: true
    facts: [low-utilization-criteria]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [trusted-advisor-013, trusted-advisor-015]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [trusted-advisor-013, trusted-advisor-015]
---
AWS Trusted Advisor checks an account against AWS best practices and recommends improvements in six areas: security, fault tolerance, cost, performance, operational excellence and service limits.

### How it works

1. Trusted Advisor inspects the resources in the account.
2. Each check reports items that need attention, with a recommendation.
3. The support plan decides how many checks are available.

### Exam cues

- If the question says best-practice recommendations to cut cost or close security gaps, think Trusted Advisor.

### Remember

- Basic Support: Service Limits checks plus selected Security and Fault Tolerance checks.
- The low utilization check for EC2 uses CPU and network, not memory.

> **Trap:** Trusted Advisor recommends; it does not fix resources by itself.
