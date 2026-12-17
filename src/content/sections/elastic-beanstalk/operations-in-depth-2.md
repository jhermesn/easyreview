---
title: "PLACEHOLDER elastic-beanstalk/operations-in-depth-2"
level: professional
order: 110
facts:
  - id: separate-update
    text: Changes submitted with the decouple operation, including a new deletion policy, are ignored; apply them in a separate earlier update.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.db.html#using-features.decoupling.db
  - id: retiring-group
    text: An external reference to a retiring environment's security group can prevent termination; preserve replacement environment access before removing the old dependency.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.terminating.html#using-features.terminating
  - id: external-access
    text: External databases can serve multiple environments and require appropriate security group and connection string configuration.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.db.html#using-features.managing.db
  - id: worker-ack
    text: Only HTTP 200 OK acknowledges successful processing and causes the daemon to delete the SQS message.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#worker-daemon
  - id: worker-error
    text: A non-200 response retries after ErrorVisibilityTimeout; no response retries after InactivityTimeout.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#worker-daemon
  - id: worker-post
    text: The worker daemon reads SQS messages and POSTs their bodies to the local application; the default path is / and port 80 is fixed.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features-managing-env-tiers.html#using-features-managing-env-tiers
cards:
  - id: elastic-beanstalk-020
    q: An Elastic Beanstalk team selects Retain and Decouple database in one update. Which policy applies?
    a: The previously active policy. The pending deletion policy is ignored. Apply Retain first, then decouple in a separate update.
    trap: true
    facts:
      - separate-update
  - id: elastic-beanstalk-052
    q: An old Elastic Beanstalk environment cannot terminate because another security group references its group. What should be checked?
    a: Preserve database access from the replacement environment, then remove the reference to the retiring environment group that blocks termination.
    facts:
      - retiring-group
      - external-access
  - id: elastic-beanstalk-053
    q: An Elastic Beanstalk worker returns 202 after accepting an SQS job. Will the daemon delete the message?
    a: No. Only 200 OK deletes it. A different response retries after ErrorVisibilityTimeout.
    trap: true
    facts:
      - worker-ack
      - worker-error
  - id: elastic-beanstalk-054
    q: An Elastic Beanstalk worker app listens on a custom port. Can the queue daemon be reconfigured to use it?
    a: No. The daemon always posts to port 80. Make the application or its proxy listen on port 80; the URL path is configurable.
    trap: true
    facts:
      - worker-post
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
